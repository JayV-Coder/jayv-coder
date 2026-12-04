import type { AgentId, Chat, CustomModOptions, Project, View, WorkspaceData } from "@/modules/core";
import { isApiAgent, isCustomMod, isGateway, WORK_MODES } from "@/modules/core";
import { signOut } from "@/modules/auth";
import { showChanges } from "@/modules/changelog";
import { featureActions, fuzzyMatch, requestIntent, type Shortcut } from "@/modules/commands";
import { NARROW_WINDOW } from "@/modules/layout";
import { cancelLimitWait, cancelTurn, openChatFind, sendPrompt } from "@/modules/conversation";
import { notify, reportError } from "@/modules/feedback";
import { setLocale, useI18n, type Key, type LocaleOption } from "@/modules/i18n";
import { environmentOptions, organizationOf, switchEnvironment, useEnvironment } from "@/modules/environments";
import { setLivePanel, useLive } from "@/modules/live";
import { navigate } from "@/modules/navigation";
import { clearRead, markAllRead } from "@/modules/notifications";
import {
  acceptInvite, declineInvite, openOrganization, ORGANIZATION_TABS, organizationChatsOf, type IncomingInvite, type Organization,
} from "@/modules/organizations";
import { allows, inPlan, locks, settingsTabFeature, useEntitlements, type FeatureKey } from "@/modules/plans";
import { setConsent, useTelemetry } from "@/modules/telemetry";
import { restartFirstSteps } from "@/modules/firstSteps";
import { isInstalled, isOn, isRequired, modFeatures, modPagePath, modsSitePath, modText, pointsOf, setInstalledTab, setModEnabled, uninstallMod, usable, useMods } from "@/modules/mods";
import { agentIds, agentLabel, checkGateway, discardChanges, MAX_MODS, openSettingsTab, restoreDefaults, saveExpertiseAuto, saveSettings, undoExpertiseChange, updateOptions, useSettings, type SettingsTab } from "@/modules/settings";
import { orgExtensionsPath } from "@/modules/orgExtensions";
import { openDashboard, openSite, SITE_URL } from "@/modules/site";
import { setThemePreference, THEME_PREFERENCES } from "@/modules/theme";
import { resetTours, setAutoTours, startTour, startTourHere, tourForView, TOURS, useTutorial } from "@/modules/tutorial";
import { checkForUpdate, setInstallOnLaunch, useUpdate } from "@/modules/updates";
import { rollbackCheckpoint } from "@/modules/validation";
import { openStats, setPeriod, type Period } from "@/modules/usage";
import {
  chatsOf, chatTitle, createChat, findChat, leaveProject, openChat, openProject, openTurns, recentChats, setLayout, setWorkMode, type Layout,
} from "@/modules/workspace";

export interface Command {
  id: string;
  group: Key;
  label: string;
  /** Texto apagado ao lado do nome: o caminho do projeto, por exemplo. */
  hint?: string;
  /** A busca também acha o comando pelo `hint` ("acme mcp"): o nome da
   * organização fica fora do rótulo, mas continua servindo para achar. */
  findByHint?: boolean;
  shortcut?: Shortcut;
  run: () => void;
}

/** Onde a busca casa com o comando: no rótulo ou, para quem pede, no `hint`
 * antes dele. As posições marcadas são sempre as do rótulo. */
export function matchCommand(query: string, command: Command): ReturnType<typeof fuzzyMatch> {
  const direct = fuzzyMatch(query, command.label);
  if (direct || !command.findByHint || !command.hint) return direct;
  const offset = command.hint.length + 1;
  const both = fuzzyMatch(query, `${command.hint} ${command.label}`);
  return both && { score: both.score - 1, positions: both.positions.filter((at) => at >= offset).map((at) => at - offset) };
}

/** O que a paleta precisa saber do app para listar o que dá para fazer agora. */
export interface PaletteContext {
  t: (key: Key, params?: Record<string, string | number>) => string;
  data: WorkspaceData;
  project: Project | null;
  activeChatId: string | null;
  view: View;
  layout: Layout;
  locale: string;
  locales: LocaleOption[];
  organizations: Organization[];
  invites: IncomingInvite[];
  openOrganizationId: string | null;
  /** O ambiente aberto: `personal` ou o id de uma organização. */
  environment: string;
  settingsDirty: boolean;
  rights: Parameters<typeof allows>[0];
}

type PlanFeature = Parameters<typeof allows>[1];

const SETTINGS_TABS: { tab: SettingsTab; label: (t: PaletteContext["t"]) => string }[] = [
  { tab: "app", label: (t) => t("settings.tab.app") },
  { tab: "jev", label: (t) => t("settings.tab.jev") },
  { tab: "mcp", label: (t) => t("settings.tab.mcp") },
  { tab: "skills", label: (t) => t("settings.tab.skills") },
  { tab: "mods", label: (t) => t("settings.tab.mods") },
];

const PERIODS: Period[] = ["today", "7d", "30d", "all"];
const SEP = " › ";

/** Todos os comandos da paleta (Ctrl+K), na ordem dos grupos: tudo que tem
 * botão numa tela também tem nome aqui. O que o plano desliga some, como no
 * menu; o que destrói dados (limpar ou apagar chat e projeto) fica só nos
 * botões, que pedem confirmação. No ambiente de uma organização, como no menu
 * lateral, só aparece o que é dela: sem Sistema, Planos nem Novo projeto, e
 * as Estatísticas são as da organização. */
export function paletteCommands(ctx: PaletteContext): Command[] {
  const { t, data, project, view, rights } = ctx;
  const can = (feature: PlanFeature) => allows(rights, feature);
  const orgId = organizationOf(ctx.environment);
  const all: Command[] = [];
  const chat: Chat | null = findChat(data, ctx.activeChatId);

  if (project) {
    const group = "palette.group.project" as const;
    all.push(
      { id: "new-chat", group, label: t("common.newChat"), hint: project.name, shortcut: "newChat", run: () => void createChat(project.id) },
      { id: "chats", group, label: t("nav.chats"), hint: project.name, run: () => navigate("chats") },
    );
    if (can("gateBoard")) all.push({ id: "gate", group, label: t("nav.gate"), hint: project.name, shortcut: "gate", run: () => navigate("gate") });
    if (can("stats")) all.push({ id: "project-stats", group, label: t("nav.stats"), hint: project.name, run: () => openStats({ kind: "project", id: project.id }) });
    if (can("projectNotes")) all.push({ id: "project-notes", group, label: t("memory.open"), hint: project.name, run: () => { navigate("chats"); requestIntent("projectNotes"); } });
    if (can("chatSearch")) all.push({ id: "search-chats", group, label: t("search.label"), hint: project.name, run: () => { navigate("chats"); requestIntent("searchChats"); } });
    if (chat) {
      for (const mode of WORK_MODES) {
        if (mode === (chat.workMode ?? "auto")) continue;
        all.push({ id: `mode-${mode}`, group, label: t("palette.mode", { name: t(`mode.${mode}`) }), hint: t(`mode.${mode}.hint`), run: () => void setWorkMode(chat.id, mode) });
      }
      if (project.rootPath.trim()) {
        all.push({
          id: "live", group, label: t("palette.live"),
          run: () => { openChat(chat.id); setLivePanel(chat.id, useLive.getState().panel[chat.id] !== true); },
        });
      }
      if (project.rootPath.trim()) {
        all.push({ id: "project-validation", group, label: t("palette.validation"), hint: project.name, run: () => { openChat(chat.id); requestIntent("projectValidation"); } });
        const lastBuild = [...chat.turns].reverse().find((turn) => turn.validation?.some((event) => event.kind === "checkpoint"));
        const back = lastBuild && openTurns(chat).length === 0 && !lastBuild.validation?.some((event) => event.kind === "rolled_back");
        if (lastBuild && back) {
          all.push({
            id: "rollback-build", group, label: t("palette.rollbackBuild"),
            run: () => { rollbackCheckpoint(lastBuild.id).then((result) => notify(t(result.headMoved ? "validation.rolledBack.moved" : "validation.rolledBack", { count: result.files })), reportError); },
          });
        }
      }
      if (can("conversationFind")) all.push({ id: "find-in-chat", group, label: t("find.label"), shortcut: "find", run: () => { openChat(chat.id); openChatFind(); } });
      all.push({ id: "grants", group, label: t("palette.commandPermissions"), run: () => { openChat(chat.id); requestIntent("commandPermissions"); } });
      const flying = openTurns(chat).find((turn) => turn.status === "flying");
      if (flying) all.push({ id: "stop", group, label: t("palette.stop"), run: () => void cancelTurn(flying.id, chat.id) });
      // O pedido que espera o limite do agente voltar: retomar já ou deixar de esperar.
      const waiting = chat.turns.find((turn) => turn.status === "failed" && turn.limitWait);
      if (waiting) {
        const said = chat.messages.find((message) => message.turnId === waiting.id && message.role === "user");
        if (said) all.push({ id: "resume-now", group, label: t("palette.resumeNow"), run: () => void sendPrompt(said.content, chat.id, waiting.id) });
        all.push({ id: "cancel-limit-wait", group, label: t("palette.cancelLimitWait"), run: () => void cancelLimitWait(waiting.id, chat.id) });
      }
    }
    for (const recent of recentChats(chatsOf(data, project.id), ctx.activeChatId)) {
      all.push({ id: `chat-${recent.id}`, group: "palette.group.chats", label: chatTitle(recent), run: () => openChat(recent.id) });
    }
  }

  const go = "palette.group.navigate" as const;
  // Só em janela estreita a lateral está recolhida e há o que abrir.
  if (globalThis.matchMedia?.(NARROW_WINDOW).matches) all.push({ id: "open-menu", group: go, label: t("nav.openMenu"), run: () => requestIntent("openMenu") });
  all.push({ id: "projects", group: go, label: t("nav.projects"), shortcut: "projects", run: leaveProject });
  // Cada ambiente, menos o que está aberto.
  if (can("organizations")) {
    for (const item of environmentOptions(ctx.organizations)) {
      if (item.id === ctx.environment || ctx.organizations.length === 0) continue;
      all.push({ id: `environment-${item.id}`, group: go, label: t("palette.environment", { name: item.kind === "personal" ? t("environment.personal") : item.name ?? item.id }), run: () => void switchEnvironment(item.id) });
    }
  }
  if (can("stats")) {
    all.push({
      id: "stats", group: go, label: t("nav.stats"), shortcut: "stats",
      run: orgId ? () => void openOrganization(orgId, "stats").catch(reportError) : () => openStats({ kind: "global" }),
    });
  }
  if (!orgId) all.push({ id: "system", group: go, label: t("nav.system"), shortcut: "system", run: () => navigate("status") });
  all.push(
    { id: "settings", group: go, label: t("nav.settings"), shortcut: "settings", run: () => navigate("settings") },
    { id: "profile", group: go, label: t("nav.profile"), run: () => navigate("profile") },
    { id: "level-auto-on", group: go, label: t("palette.levelAutoOn"), run: () => void saveExpertiseAuto(true) },
    { id: "level-auto-off", group: go, label: t("palette.levelAutoOff"), run: () => void saveExpertiseAuto(false) },
    { id: "level-auto-undo", group: go, label: t("palette.levelAutoUndo"), run: () => void undoExpertiseChange() },
  );
  if (!orgId) all.push({ id: "plans", group: go, label: t("nav.plans"), run: () => navigate("plans") });

  const projects = "palette.group.projects" as const;
  // Na organização, os projetos chegam pelos repositórios dela (o chat dela clona).
  if (!orgId) all.push({ id: "new-project", group: projects, label: t("projects.new"), run: () => { leaveProject(); requestIntent("newProject"); } });
  for (const layout of ["grid", "list"] as Layout[]) {
    if (layout === ctx.layout) continue;
    all.push({ id: `layout-${layout}`, group: projects, label: `${t("layout.label")}: ${t(`layout.${layout}`)}`, run: () => { leaveProject(); setLayout(layout); } });
  }
  for (const item of data.projects) {
    if (item.id === project?.id) continue;
    all.push({ id: `project-${item.id}`, group: projects, label: item.name, hint: item.rootPath ?? undefined, run: () => openProject(item.id) });
  }

  const settings = "palette.group.settings" as const;
  // Uma aba por mod: os do app e os criados, com o nome que a pessoa deu.
  const agents = useSettings.getState().agents;
  const mods = agentIds(agents);
  const tabs = [...SETTINGS_TABS, ...mods.map((id) => ({ tab: id as SettingsTab, label: () => agentLabel(id, agents) }))];
  for (const { tab, label } of tabs) {
    const tabFeature = settingsTabFeature(tab);
    if (tabFeature && !can(tabFeature)) continue;
    all.push({ id: `settings-${tab}`, group: settings, label: `${t("nav.settings")}${SEP}${label(t)}`, run: () => openSettingsTab(tab) });
  }
  // Criar mod mora no site: abre a página de mods do painel no ambiente aberto.
  const environment = useEnvironment.getState().active;
  if (SITE_URL) {
    if (can("customMods") && mods.filter(isCustomMod).length < MAX_MODS) {
      all.push({ id: "mods-create", group: settings, label: t("mods.create"), run: () => void openDashboard(modsSitePath(environment, true)).catch(reportError) });
    }
    all.push({ id: "mods-site", group: settings, label: t("mods.site"), run: () => void openDashboard(modsSitePath(environment)).catch(reportError) });
  }
  // As duas abas da lista de instalados: os mods que a pessoa instalou e os
  // essenciais.
  const modsTab = `${t("nav.settings")}${SEP}${t("settings.tab.mods")}${SEP}`;
  all.push(
    { id: "mods-tab-installed", group: settings, label: `${modsTab}${t("mods.installedTitle")}`, run: () => { openSettingsTab("mods"); setInstalledTab("installed"); } },
    { id: "mods-tab-essentials", group: settings, label: `${modsTab}${t("mods.tab.essentials")}`, run: () => { openSettingsTab("mods"); setInstalledTab("essentials"); } },
  );
  // Instalar, ligar, desligar e desinstalar cada mod do catálogo: abrem a aba
  // Mods e mudam o rascunho; o Salvar grava.
  const locale = useI18n.getState().locale;
  const modsState = useMods.getState();
  for (const manifest of modsState.catalog ?? []) {
    const name = modText(manifest.title, locale);
    const id = manifest.id;
    const features = modFeatures(manifest);
    // A página do mod no site vale para todo mod, o essencial também.
    if (SITE_URL) all.push({ id: `mod-page-${id}`, group: "palette.group.help", label: t("palette.modPage", { name }), run: () => void openSite(modPagePath(locale, id)).catch(reportError) });
    // O essencial e o mod que só traz recursos travados pelo plano não têm o
    // que mudar.
    if (isRequired(modsState.catalog, id)) continue;
    if (features.length > 0 && pointsOf(manifest).length === 1 && features.every((feature) => locks(ctx.rights, feature))) continue;
    const reachable = (manifest.plan === null || inPlan(ctx.rights, manifest.plan as FeatureKey)) && usable(manifest, modsState.appVersion, modsState.points);
    const open = (change: () => void) => () => { openSettingsTab("mods"); change(); };
    // Instalar é na página do mod no site (a entrada acima); aqui, só o que
    // já está instalado.
    if (!isInstalled(modsState, id)) continue;
    const on = isOn(modsState, id);
    if (on || reachable) all.push({ id: `mod-toggle-${id}`, group: settings, label: t(on ? "palette.modOff" : "palette.modOn", { name }), run: open(() => setModEnabled(id, !on)) });
    all.push({ id: `mod-uninstall-${id}`, group: settings, label: t("palette.modUninstall", { name }), run: open(() => uninstallMod(id)) });
  }
  if (ctx.settingsDirty) {
    all.push(
      { id: "settings-save", group: settings, label: t("settings.save"), run: () => void saveSettings() },
      { id: "settings-discard", group: settings, label: t("settings.discard"), run: discardChanges },
    );
  }
  // O "Aprovar servidores MCP" de cada mod que recebe servidores: abre a aba
  // dele e vira a chave, e o Salvar da página (ou o comando dele) grava.
  const receivesMcp = (id: AgentId) => {
    if (!isCustomMod(id)) return true;
    const options = agents.find((agent) => agent.id === id)?.options as CustomModOptions | undefined;
    return options?.kind === "api" && options.protocol === "openai";
  };
  for (const id of mods) {
    const tabFeature = settingsTabFeature(id);
    if (!can("mcp") || (tabFeature && !can(tabFeature)) || !receivesMcp(id)) continue;
    const on = agents.find((agent) => agent.id === id)?.options as { approveMcps?: boolean } | undefined;
    all.push({
      id: `mcp-approve-${id}`, group: settings,
      label: t(on?.approveMcps ? "palette.mcpRevoke" : "palette.mcpApprove", { name: agentLabel(id, agents) }),
      run: () => { openSettingsTab(id); updateOptions(id, { approveMcps: !on?.approveMcps } as never); },
    });
  }
  // Conferir o endereço e a chave dos mods de API (o botão da aba deles): os
  // gateways e os mods criados de API.
  for (const id of mods) {
    const agent = agents.find((item) => item.id === id);
    const tabFeature = settingsTabFeature(id);
    if (!(agent ? isApiAgent(agent) : isGateway(id)) || (tabFeature && !can(tabFeature))) continue;
    all.push({ id: `gateway-check-${id}`, group: settings, label: t("gateway.check.named", { name: agentLabel(id, agents) }), run: () => { openSettingsTab(id); void checkGateway(id); } });
  }
  if (can("skills") && can("skillsHub")) all.push({ id: "skills-hub", group: settings, label: t("skills.hub.title"), run: () => { openSettingsTab("skills"); requestIntent("searchSkillHub"); } });
  if (can("skills")) all.push({ id: "skills-install", group: settings, label: t("skills.install"), run: () => { openSettingsTab("skills"); requestIntent("installSkill"); } });
  all.push({ id: "settings-defaults", group: settings, label: t("settings.defaults"), run: () => { navigate("settings"); restoreDefaults(); } });

  if (view === "stats" && can("stats")) {
    for (const period of PERIODS) {
      all.push({ id: `period-${period}`, group: "palette.group.stats", label: `${t("nav.stats")}${SEP}${t(`usage.period.${period}`)}`, run: () => setPeriod(period) });
    }
  }

  if (can("organizations")) {
    // No ambiente de uma organização, só ela; as outras se abrem trocando de ambiente.
    const shown = orgId ? ctx.organizations.filter((organization) => organization.id === orgId) : ctx.organizations;
    for (const organization of shown) {
      all.push({ id: `org-${organization.id}`, group: "palette.group.organizations", label: organization.name, run: () => void openOrganization(organization.id).catch(reportError) });
      // O que a organização dá aos membros (servidores MCP e skills) se cadastra no site.
      if (SITE_URL) {
        all.push(
          { id: `org-site-mcp-${organization.id}`, group: "palette.group.organizations", label: t("palette.orgSiteMcp", { org: organization.name }), hint: organization.name, findByHint: true, run: () => void openDashboard(orgExtensionsPath(organization.id, "mcp")).catch(reportError) },
          { id: `org-site-permissions-${organization.id}`, group: "palette.group.organizations", label: t("palette.orgSitePermissions", { org: organization.name }), hint: organization.name, findByHint: true, run: () => void openDashboard(orgExtensionsPath(organization.id, "permissions")).catch(reportError) },
          { id: `org-site-chat-${organization.id}`, group: "palette.group.organizations", label: t("palette.orgSiteChat", { org: organization.name }), hint: organization.name, findByHint: true, run: () => void openDashboard(orgExtensionsPath(organization.id, "permissions")).catch(reportError) },
          { id: `org-site-skills-${organization.id}`, group: "palette.group.organizations", label: t("palette.orgSiteSkills", { org: organization.name }), hint: organization.name, findByHint: true, run: () => void openDashboard(orgExtensionsPath(organization.id, "skills")).catch(reportError) },
          { id: `org-site-usage-${organization.id}`, group: "palette.group.organizations", label: t("palette.orgSiteUsage", { org: organization.name }), hint: organization.name, findByHint: true, run: () => void openDashboard(orgExtensionsPath(organization.id, "usage")).catch(reportError) },
          { id: `org-site-access-${organization.id}`, group: "palette.group.organizations", label: t("palette.orgSiteAccess", { org: organization.name }), hint: organization.name, findByHint: true, run: () => void openDashboard(orgExtensionsPath(organization.id, "access")).catch(reportError) },
          { id: `org-site-audit-${organization.id}`, group: "palette.group.organizations", label: t("palette.orgSiteAudit", { org: organization.name }), hint: organization.name, findByHint: true, run: () => void openDashboard(orgExtensionsPath(organization.id, "audit")).catch(reportError) },
        );
      }
      const general = organizationChatsOf(data, organization.id);
      for (const item of general.slice(0, 5)) {
        all.push({ id: `general-${item.id}`, group: "palette.group.general", label: chatTitle(item), hint: organization.name, run: () => openChat(item.id) });
      }
      if (general[0]) {
        all.push({ id: `general-new-${organization.id}`, group: "palette.group.general", label: t("palette.generalNew", { org: organization.name }), hint: organization.name, findByHint: true, run: () => void createChat(general[0].projectId) });
      }
    }
    // As abas da organização aberta ou, no ambiente dela, sempre as dela.
    const current = ctx.organizations.find((organization) => organization.id === (orgId ?? ctx.openOrganizationId));
    if (current) {
      for (const { tab, label, feature } of ORGANIZATION_TABS) {
        if (feature && !can(feature)) continue;
        all.push({ id: `org-tab-${tab}`, group: "palette.group.organization", label: `${current.name}${SEP}${t(label)}`, run: () => void openOrganization(current.id, tab).catch(reportError) });
      }
    }
    for (const invite of ctx.invites) {
      all.push(
        { id: `invite-accept-${invite.id}`, group: "palette.group.organizations", label: `${t("org.invites.accept")}${SEP}${invite.orgName}`, run: () => void acceptInvite(invite.id).catch(reportError) },
        { id: `invite-decline-${invite.id}`, group: "palette.group.organizations", label: `${t("org.invites.decline")}${SEP}${invite.orgName}`, run: () => void declineInvite(invite.id).catch(reportError) },
      );
    }
  }

  for (const preference of THEME_PREFERENCES) {
    all.push({ id: `theme-${preference}`, group: "palette.group.appearance", label: t("palette.theme", { name: t(`theme.${preference}`) }), run: () => setThemePreference(preference) });
  }
  for (const option of ctx.locales) {
    if (option.id === ctx.locale) continue;
    all.push({ id: `language-${option.id}`, group: "palette.group.language", label: t("palette.language", { name: option.name }), run: () => setLocale(option.id) });
  }

  const account = "palette.group.account" as const;
  all.push(
    { id: "notifications", group: account, label: t("notifications.title"), run: () => requestIntent("notifications") },
    { id: "notifications-read", group: account, label: t("notifications.markAllRead"), run: () => void markAllRead().catch(reportError) },
    { id: "notifications-clear", group: account, label: t("notifications.clearRead"), run: () => void clearRead().catch(reportError) },
    { id: "sign-out", group: account, label: t("auth.signOut"), run: () => void signOut() },
  );

  const help = "palette.group.help" as const;
  all.push(
    { id: "whats-new", group: help, label: t("palette.whatsNew"), run: () => void showChanges() },
    { id: "check-update", group: help, label: t("system.update.check"), run: () => void checkForUpdate(true) },
    { id: "update-on-launch", group: help, label: t("app.updates.launch"), run: () => setInstallOnLaunch(!useUpdate.getState().installOnLaunch) },
    ...(tourForView(ctx.view) ? [{ id: "tutorial-here", group: help, label: t("tutorial.here"), run: () => startTourHere(ctx.view) }] : []),
    ...TOURS.map((tour) => ({ id: `tutorial-${tour.id}`, group: help, label: t("tutorial.palette", { name: t(`tutorial.tour.${tour.id}` as never) }), run: () => startTour(tour.id) })),
    { id: "tutorial-auto", group: help, label: t("tutorial.auto"), run: () => setAutoTours(!useTutorial.getState().auto) },
    { id: "tutorial-reset", group: help, label: t("tutorial.reset"), run: () => resetTours() },
    { id: "first-steps", group: help, label: t("palette.firstSteps"), run: () => { restartFirstSteps(); navigate("projects"); } },
    { id: "system-copy", group: help, label: t("system.copy"), run: () => void featureActions.copySystemReport?.().catch(reportError) },
  );
  // Reler o sistema abre a tela Sistema, que só existe no ambiente pessoal.
  if (!orgId) all.push({ id: "system-reload", group: help, label: t("system.reload"), run: () => { navigate("status"); featureActions.reloadSystem?.(); } });
  if (SITE_URL) {
    all.push(
      { id: "site-docs", group: help, label: t("palette.docs"), run: () => void openSite("/docs").catch(reportError) },
      { id: "site-docs-ci", group: help, label: t("palette.docsCi"), run: () => void openSite("/docs#ciRun").catch(reportError) },
      { id: "site-security", group: help, label: t("palette.security"), run: () => void openSite("/security").catch(reportError) },
      { id: "site-releases", group: help, label: t("palette.releases"), run: () => void openSite("/releases").catch(reportError) },
      { id: "site-mods", group: help, label: t("palette.modsCatalog"), run: () => void openSite(modPagePath(useI18n.getState().locale)).catch(reportError) },
      { id: "site-dashboard", group: help, label: t("org.site.manage"), run: () => void openDashboard().catch(reportError) },
      { id: "site-account", group: help, label: t("palette.siteAccount"), run: () => void openDashboard("/account").catch(reportError) },
    );
    // O que o admin do sistema acompanha no site: preços, custo do Jev e uso dos recursos.
    if (useEntitlements.getState().admin) {
      all.push(
        { id: "admin-prices", group: help, label: t("palette.adminPrices"), run: () => void openDashboard("/admin?tab=prices").catch(reportError) },
        { id: "admin-jev-cost", group: help, label: t("palette.adminJevCost"), run: () => void openDashboard("/admin?tab=jevCost").catch(reportError) },
        { id: "admin-feature-usage", group: help, label: t("palette.adminFeatureUsage"), run: () => void openDashboard("/admin?tab=featureUsage").catch(reportError) },
      );
    }
  }
  // O consentimento da telemetria vale na hora, como na tela.
  const telemetry = useTelemetry.getState().granted;
  if (telemetry !== null) {
    all.push({ id: "telemetry-toggle", group: settings, label: t(telemetry ? "palette.telemetry.off" : "palette.telemetry.on"), run: () => void setConsent(!telemetry).catch(reportError) });
  }
  return all;
}
