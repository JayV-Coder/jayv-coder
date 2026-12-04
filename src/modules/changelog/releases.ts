/** O que cada versão publicada trouxe, da mais nova para a mais antiga. O
 * texto de cada item vem do i18n (`whatsNew.item.<id>.title` e `.detail`):
 * o inglês em `en.ts`, os outros idiomas na migração do JayV-Coder/supabase.
 *
 * Toda versão que sobe no `main` ganha a sua entrada aqui, no mesmo commit:
 * é o que a janela "Novidades" mostra depois da atualização. */

export type ChangeKind = "feature" | "fix";

export interface ReleaseItem {
  kind: ChangeKind;
  /** Pedaço da chave do i18n: `whatsNew.item.<id>.title` / `.detail`. */
  id: string;
  /** O inglês do item, quando ele vem de uma versão que este app ainda não
   * conhece (as notas do release novo): vale enquanto a chave não existe. */
  title?: string | null;
  detail?: string | null;
}

export interface Release {
  version: string;
  /** Dia da publicação, `AAAA-MM-DD`. */
  date: string;
  items: ReleaseItem[];
}

export const RELEASES: Release[] = [
  {
    version: "0.113.2", date: "2026-12-04",
    items: [
      { kind: "fix", id: "readableLayout" },
    ],
  },
  {
    version: "0.113.1", date: "2026-11-16",
    items: [
      { kind: "fix", id: "coderSchema" },
    ],
  },
  {
    version: "0.113.0", date: "2026-11-13",
    items: [
      { kind: "feature", id: "levelAuto" },
    ],
  },
  {
    version: "0.112.0", date: "2026-11-13",
    items: [
      { kind: "feature", id: "resumeModesDefault" },
    ],
  },
  {
    version: "0.111.3", date: "2026-11-10",
    items: [
      { kind: "fix", id: "gateFollowUp" },
    ],
  },
  {
    version: "0.111.2", date: "2026-11-10",
    items: [
      { kind: "fix", id: "ceilingFirstRequest" },
    ],
  },
  {
    version: "0.111.1", date: "2026-11-10",
    items: [
      { kind: "fix", id: "whyLeftover" },
    ],
  },
  {
    version: "0.111.0", date: "2026-10-27",
    items: [
      { kind: "feature", id: "firstSteps" },
      { kind: "feature", id: "ciRun" },
      { kind: "feature", id: "auditLog" },
      { kind: "feature", id: "memberAccess" },
      { kind: "feature", id: "securityPage" },
    ],
  },
  {
    version: "0.110.0", date: "2026-10-27",
    items: [
      { kind: "feature", id: "taskOutcomes" },
      { kind: "feature", id: "modelPrices" },
      { kind: "feature", id: "savingsBaseline" },
      { kind: "feature", id: "teamUsage" },
      { kind: "feature", id: "jevDailyRequests" },
      { kind: "feature", id: "featureTelemetry" },
      { kind: "feature", id: "benchValidator" },
    ],
  },
  {
    version: "0.109.0", date: "2026-10-26",
    items: [
      { kind: "feature", id: "buildValidation" },
      { kind: "feature", id: "buildCheckpoint" },
      { kind: "feature", id: "orgValidation" },
    ],
  },
  {
    version: "0.108.0", date: "2026-10-25",
    items: [
      { kind: "feature", id: "newAgentMods" },
      { kind: "feature", id: "acpAgents" },
      { kind: "feature", id: "apiProtocols" },
    ],
  },
  {
    version: "0.107.0", date: "2026-10-17",
    items: [
      { kind: "feature", id: "builtInJev" },
    ],
  },
  {
    version: "0.106.1", date: "2026-10-16",
    items: [
      { kind: "fix", id: "plainTexts" },
    ],
  },
  {
    version: "0.106.0", date: "2026-10-16",
    items: [
      { kind: "feature", id: "installFromSite" },
    ],
  },
  {
    version: "0.105.0", date: "2026-10-16",
    items: [
      { kind: "feature", id: "onlyEssentials" },
      { kind: "feature", id: "essentialsTab" },
    ],
  },
  {
    version: "0.104.2", date: "2026-10-16",
    items: [
      { kind: "fix", id: "syncRefresh" },
      { kind: "fix", id: "syncedHistoryQuiet" },
      { kind: "fix", id: "answerNoBlank" },
      { kind: "fix", id: "orgChatClones" },
      { kind: "fix", id: "modsKeepRemote" },
      { kind: "fix", id: "mcpDraftNoWait" },
      { kind: "fix", id: "editorNoFreeze" },
    ],
  },
  {
    version: "0.104.1", date: "2026-10-15",
    items: [
      { kind: "fix", id: "planRefusal" },
      { kind: "fix", id: "lateQuestion" },
      { kind: "fix", id: "modeKept" },
      { kind: "fix", id: "clearStops" },
      { kind: "fix", id: "retryNote" },
      { kind: "fix", id: "nestedFolders" },
      { kind: "fix", id: "stopUnstuck" },
    ],
  },
  {
    version: "0.104.0", date: "2026-10-15",
    items: [
      { kind: "feature", id: "codePanel" },
      { kind: "feature", id: "chatsMenu" },
      { kind: "feature", id: "modIcons" },
      { kind: "feature", id: "modDefaults" },
      { kind: "fix", id: "whatsNewAfterUpdate" },
    ],
  },
  {
    version: "0.103.0", date: "2026-10-15",
    items: [
      { kind: "feature", id: "reaSkill" },
      { kind: "feature", id: "modPages" },
    ],
  },
  {
    version: "0.102.0", date: "2026-10-14",
    items: [
      { kind: "feature", id: "limitResume" },
    ],
  },
  {
    version: "0.101.4", date: "2026-10-14",
    items: [
      { kind: "fix", id: "autoPlanContinues" },
    ],
  },
  {
    version: "0.101.3", date: "2026-10-14",
    items: [
      { kind: "fix", id: "chatPermissionsCommandsOn" },
    ],
  },
  {
    version: "0.101.2", date: "2026-10-14",
    items: [
      { kind: "fix", id: "modelsOffHint" },
    ],
  },
  {
    version: "0.101.1", date: "2026-10-14",
    items: [
      { kind: "fix", id: "policyBlameFix" },
    ],
  },
  {
    version: "0.101.0", date: "2026-10-14",
    items: [
      { kind: "feature", id: "chatPermissionsOn" },
    ],
  },
  {
    version: "0.100.0", date: "2026-10-14",
    items: [
      { kind: "feature", id: "chatPermissions" },
    ],
  },
  {
    version: "0.99.0", date: "2026-10-14",
    items: [
      { kind: "feature", id: "adminAllFeatures" },
    ],
  },
  {
    version: "0.98.1", date: "2026-10-14",
    items: [
      { kind: "feature", id: "featuresEditable" },
    ],
  },
  {
    version: "0.98.0", date: "2026-10-14",
    items: [
      { kind: "feature", id: "plansCurrencies" },
    ],
  },
  {
    version: "0.97.0", date: "2026-10-14",
    items: [
      { kind: "feature", id: "plansStripe" },
      { kind: "feature", id: "modsDocs" },
    ],
  },
  {
    version: "0.96.0", date: "2026-10-13",
    items: [
      { kind: "feature", id: "requiredMods" },
    ],
  },
  {
    version: "0.95.0", date: "2026-10-12",
    items: [
      { kind: "feature", id: "genericMods" },
    ],
  },
  {
    version: "0.94.0", date: "2026-10-11",
    items: [
      { kind: "feature", id: "featureMods" },
      { kind: "feature", id: "modsOnSite" },
    ],
  },
  {
    version: "0.93.0", date: "2026-10-10",
    items: [
      { kind: "feature", id: "llmMods" },
      { kind: "feature", id: "generalChatsColumn" },
    ],
  },
  {
    version: "0.92.0", date: "2026-10-10",
    items: [
      { kind: "feature", id: "settingsSaveOnly" },
      { kind: "feature", id: "orgProjectDeleteOnSite" },
      { kind: "fix", id: "settingsOwnExtensions" },
      { kind: "fix", id: "noWindowScroll" },
    ],
  },
  {
    version: "0.91.0", date: "2026-10-09",
    items: [
      { kind: "feature", id: "tutorialParts" },
    ],
  },
  {
    version: "0.90.0", date: "2026-10-09",
    items: [
      { kind: "feature", id: "orgProjectsHeading" },
      { kind: "feature", id: "noOrganizationsPage" },
    ],
  },
  {
    version: "0.89.0", date: "2026-10-09",
    items: [
      { kind: "feature", id: "orgEnvironmentMenu" },
      { kind: "fix", id: "launchCheckText" },
    ],
  },
  {
    version: "0.88.2", date: "2026-10-08",
    items: [
      { kind: "feature", id: "siteNotifications" },
    ],
  },
  {
    version: "0.88.1", date: "2026-10-08",
    items: [
      { kind: "fix", id: "environmentManual" },
    ],
  },
  {
    version: "0.88.0", date: "2026-10-08",
    items: [
      { kind: "fix", id: "environmentSwitchLoading" },
      { kind: "fix", id: "orgPendingInvites" },
    ],
  },
  {
    version: "0.87.1", date: "2026-10-08",
    items: [
      { kind: "fix", id: "environmentSwitchLogin" },
    ],
  },
  {
    version: "0.87.0", date: "2026-10-08",
    items: [
      { kind: "feature", id: "environmentUsage" },
    ],
  },
  {
    version: "0.86.0", date: "2026-10-08",
    items: [
      { kind: "feature", id: "environments" },
    ],
  },
  {
    version: "0.85.0", date: "2026-10-08",
    items: [
      { kind: "feature", id: "orgTabs" },
    ],
  },
  {
    version: "0.84.0", date: "2026-10-07",
    items: [
      { kind: "feature", id: "planFeatures" },
    ],
  },
  {
    version: "0.83.1", date: "2026-10-07",
    items: [
      { kind: "fix", id: "backMark" },
    ],
  },
  {
    version: "0.83.0", date: "2026-10-07",
    items: [
      { kind: "feature", id: "skillsHub" },
    ],
  },
  {
    version: "0.82.1", date: "2026-10-07",
    items: [
      { kind: "fix", id: "autoGrants" },
      { kind: "fix", id: "settingsApplied" },
      { kind: "fix", id: "skillsInParallel" },
    ],
  },
  {
    version: "0.82.0", date: "2026-10-07",
    items: [
      { kind: "feature", id: "mcpDefaults" },
    ],
  },
  {
    version: "0.81.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "mcpAllAgents" },
    ],
  },
  {
    version: "0.80.0", date: "2026-10-06",
    items: [
      { kind: "fix", id: "planFollowUp" },
      { kind: "feature", id: "quotaGuard" },
      { kind: "feature", id: "conversationFind" },
      { kind: "feature", id: "lockedWebview" },
    ],
  },
  {
    version: "0.79.1", date: "2026-10-06",
    items: [
      { kind: "fix", id: "liveFilesDiagnostics" },
    ],
  },
  {
    version: "0.79.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "chatWidePermissions" },
      { kind: "feature", id: "sidebarHeaderButtons" },
      { kind: "fix", id: "replyLanguageEverywhere" },
      { kind: "fix", id: "codeAndFiles" },
    ],
  },
  {
    version: "0.78.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "modelsOffByDefault" },
      { kind: "feature", id: "loadingSpinner" },
      { kind: "feature", id: "launchWithoutSkip" },
    ],
  },
  {
    version: "0.77.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "commandPermissions" },
    ],
  },
  {
    version: "0.76.2", date: "2026-10-06",
    items: [
      { kind: "fix", id: "envTemplates" },
    ],
  },
  {
    version: "0.76.1", date: "2026-10-06",
    items: [
      { kind: "fix", id: "progressAutoScroll" },
    ],
  },
  {
    version: "0.76.0", date: "2026-10-07",
    items: [
      { kind: "fix", id: "providerIcons" },
    ],
  },
  {
    version: "0.75.0", date: "2026-10-07",
    items: [
      { kind: "feature", id: "moreProviders" },
    ],
  },
  {
    version: "0.74.0", date: "2026-10-07",
    items: [
      { kind: "feature", id: "tutorials" },
    ],
  },
  {
    version: "0.73.0", date: "2026-10-07",
    items: [
      { kind: "feature", id: "updateOnLaunch" },
    ],
  },
  {
    version: "0.72.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "orgExtensions" },
    ],
  },
  {
    version: "0.71.1", date: "2026-10-06",
    items: [
      { kind: "feature", id: "settingsSideTabs" },
    ],
  },
  {
    version: "0.71.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "skills" },
    ],
  },
  {
    version: "0.70.1", date: "2026-10-06",
    items: [
      { kind: "fix", id: "replyLanguage" },
    ],
  },
  {
    version: "0.70.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "paletteEverything" },
    ],
  },
  {
    version: "0.69.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "orgGeneralChats" },
    ],
  },
  {
    version: "0.68.1", date: "2026-10-06",
    items: [
      { kind: "fix", id: "windowsInstallerKill" },
    ],
  },
  {
    version: "0.68.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "mcpServers" },
    ],
  },
  {
    version: "0.67.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "messagePermissions" },
      { kind: "fix", id: "blockedCommandAsks" },
    ],
  },
  {
    version: "0.66.0", date: "2026-10-06",
    items: [
      { kind: "feature", id: "progressResize" },
      { kind: "fix", id: "planApprovedAuto" },
    ],
  },
  {
    version: "0.65.1", date: "2026-10-06",
    items: [
      { kind: "fix", id: "githubApp" },
    ],
  },
  {
    version: "0.65.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "honestVerdicts" },
    ],
  },
  {
    version: "0.64.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "repositoriesFromSite" },
      { kind: "feature", id: "folderCompare" },
    ],
  },
  {
    version: "0.63.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "profilePhoto" },
      { kind: "feature", id: "onlineManual" },
      { kind: "fix", id: "updatesViaServer" },
    ],
  },
  {
    version: "0.62.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "parallelRequests" },
      { kind: "feature", id: "planLive" },
      { kind: "fix", id: "lightWorkspace" },
    ],
  },
  {
    version: "0.61.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "progressPanel" },
      { kind: "feature", id: "stopButton" },
      { kind: "fix", id: "liveEditor" },
    ],
  },
  {
    version: "0.60.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "requiredFeatures" },
      { kind: "feature", id: "stopRequest" },
      { kind: "feature", id: "protectedFiles" },
      { kind: "feature", id: "backgroundReview" },
      { kind: "fix", id: "fasterRequests" },
      { kind: "fix", id: "agentLogin" },
      { kind: "fix", id: "offlineQueue" },
      { kind: "fix", id: "agentFlags" },
    ],
  },
  {
    version: "0.59.1", date: "2026-10-05",
    items: [
      { kind: "fix", id: "liveClaudeText" },
      { kind: "fix", id: "gateDeadline" },
      { kind: "fix", id: "agentOutput" },
      { kind: "fix", id: "projectIndex" },
      { kind: "fix", id: "instantDelete" },
    ],
  },
  {
    version: "0.59.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "benchRounds" },
    ],
  },
  {
    version: "0.58.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "planToBuild" },
      { kind: "feature", id: "betterRetry" },
      { kind: "fix", id: "smallCuts" },
    ],
  },
  {
    version: "0.57.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "sessionModel" },
      { kind: "feature", id: "sessionsKept" },
    ],
  },
  {
    version: "0.56.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "gateAsks" },
      { kind: "feature", id: "followUps" },
    ],
  },
  {
    version: "0.55.0", date: "2026-10-05",
    items: [
      { kind: "feature", id: "roundMetrics" },
    ],
  },
  {
    version: "0.54.0", date: "2026-10-04",
    items: [
      { kind: "feature", id: "questionSteps" },
      { kind: "feature", id: "questionFold" },
      { kind: "fix", id: "codexNetwork" },
    ],
  },
  {
    version: "0.53.0", date: "2026-10-04",
    items: [
      { kind: "feature", id: "orgAdminOnSite" },
      { kind: "feature", id: "orgSettingsOnSite" },
      { kind: "feature", id: "accountOnSite" },
      { kind: "feature", id: "adminOnSite" },
    ],
  },
  {
    version: "0.52.4", date: "2026-10-04",
    items: [
      { kind: "fix", id: "planSessionInBuild" },
    ],
  },
  {
    version: "0.52.3", date: "2026-10-04",
    items: [
      { kind: "fix", id: "featureStatsPlans" },
    ],
  },
  {
    version: "0.52.2", date: "2026-10-04",
    items: [
      { kind: "fix", id: "featureSystem" },
    ],
  },
  {
    version: "0.52.1", date: "2026-10-04",
    items: [
      { kind: "fix", id: "coreOrchestration" },
    ],
  },
  {
    version: "0.52.0", date: "2026-10-04",
    items: [
      { kind: "feature", id: "agentMechanisms" },
      { kind: "feature", id: "thoughtsCollapsed" },
      { kind: "fix", id: "unsavedAbove" },
    ],
  },
  {
    version: "0.51.7", date: "2026-10-04",
    items: [
      { kind: "fix", id: "coreWorkspaceLive" },
    ],
  },
  {
    version: "0.51.6", date: "2026-10-04",
    items: [
      { kind: "fix", id: "coreCodeMemory" },
    ],
  },
  {
    version: "0.51.5", date: "2026-10-04",
    items: [
      { kind: "fix", id: "coreJevPlansOrgs" },
    ],
  },
  {
    version: "0.51.4", date: "2026-10-04",
    items: [
      { kind: "fix", id: "interruptedNotResumed" },
      { kind: "fix", id: "indexAfterBuild" },
      { kind: "fix", id: "settingsWhileWorking" },
      { kind: "fix", id: "policyAcrossOrgs" },
      { kind: "fix", id: "titlesWithCli" },
    ],
  },
  {
    version: "0.51.3", date: "2026-10-04",
    items: [
      { kind: "fix", id: "coreCloudAgents" },
    ],
  },
  {
    version: "0.51.2", date: "2026-10-04",
    items: [
      { kind: "fix", id: "coreCrates" },
    ],
  },
  {
    version: "0.51.1", date: "2026-10-04",
    items: [
      { kind: "fix", id: "coreLayers" },
    ],
  },
  {
    version: "0.51.0", date: "2026-10-04",
    items: [
      { kind: "feature", id: "plans" },
      { kind: "feature", id: "adminFeatures" },
    ],
  },
  {
    version: "0.50.1", date: "2026-10-04",
    items: [
      { kind: "fix", id: "queueUnstuck" },
      { kind: "fix", id: "editsKept" },
      { kind: "fix", id: "safetyFixes" },
    ],
  },
  {
    version: "0.50.0", date: "2026-10-04",
    items: [
      { kind: "feature", id: "parallelTasks" },
    ],
  },
  {
    version: "0.49.0", date: "2026-10-04",
    items: [
      { kind: "feature", id: "planFirst" },
    ],
  },
  {
    version: "0.48.0", date: "2026-10-04",
    items: [
      { kind: "feature", id: "secondOpinion" },
    ],
  },
  {
    version: "0.47.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "agentOrder" },
      { kind: "fix", id: "modelFamilies" },
    ],
  },
  {
    version: "0.46.0", date: "2026-10-03",
    items: [
      { kind: "fix", id: "fairRouting" },
      { kind: "feature", id: "agentFallback" },
    ],
  },
  {
    version: "0.45.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "trayBackground" },
      { kind: "fix", id: "updatesInBackground" },
      { kind: "fix", id: "liveFixes" },
      { kind: "fix", id: "chatFilterWidth" },
    ],
  },
  {
    version: "0.44.3", date: "2026-10-03",
    items: [
      { kind: "fix", id: "buildWrites" },
    ],
  },
  {
    version: "0.44.2", date: "2026-10-03",
    items: [
      { kind: "fix", id: "upcomingNotes" },
      { kind: "fix", id: "chatFits" },
    ],
  },
  {
    version: "0.44.1", date: "2026-10-03",
    items: [
      { kind: "fix", id: "answerNotBlocked" },
    ],
  },
  {
    version: "0.44.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "readableCode" },
    ],
  },
  {
    version: "0.43.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "workMode" },
    ],
  },
  {
    version: "0.42.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "chatBubbles" },
      { kind: "feature", id: "recentSteps" },
      { kind: "fix", id: "readableButtons" },
    ],
  },
  {
    version: "0.41.1", date: "2026-10-03",
    items: [
      { kind: "fix", id: "translationsComplete" },
      { kind: "fix", id: "updateEvery15s" },
      { kind: "fix", id: "translatedSteps" },
    ],
  },
  {
    version: "0.41.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "liveFiles" },
    ],
  },
  {
    version: "0.40.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "chatRepositories" },
      { kind: "feature", id: "updateInterval" },
      { kind: "fix", id: "missingTranslations" },
    ],
  },
  {
    version: "0.39.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "systemHealth" },
      { kind: "feature", id: "systemDiagnostics" },
    ],
  },
  {
    version: "0.38.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "repoAgent" },
      { kind: "feature", id: "projectFilters" },
      { kind: "feature", id: "updateChoice" },
      { kind: "fix", id: "orgPageTidy" },
    ],
  },
  {
    version: "0.37.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "terminalLook" },
      { kind: "feature", id: "commandPalette" },
      { kind: "feature", id: "statusBar" },
    ],
  },
  {
    version: "0.36.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "leanCode" },
      { kind: "feature", id: "symbolIndex" },
      { kind: "feature", id: "projectMap" },
      { kind: "feature", id: "symbolTools" },
    ],
  },
  {
    version: "0.35.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "projectNotes" },
      { kind: "feature", id: "gateLearning" },
      { kind: "feature", id: "routingFeedback" },
      { kind: "feature", id: "levelSuggestion" },
      { kind: "feature", id: "chatSearch" },
      { kind: "feature", id: "answerRecall" },
      { kind: "feature", id: "recipes" },
    ],
  },
  {
    version: "0.34.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "agentSessionResume" },
      { kind: "feature", id: "agentFileMap" },
      { kind: "feature", id: "parallelJev" },
      { kind: "feature", id: "promptCache" },
      { kind: "feature", id: "benchCommand" },
      { kind: "fix", id: "honestSavings" },
      { kind: "fix", id: "titleWithoutAgent" },
      { kind: "fix", id: "betterRetrieval" },
      { kind: "fix", id: "shortHistory" },
    ],
  },
  {
    version: "0.33.0", date: "2026-10-03",
    items: [
      { kind: "feature", id: "whatsNew" },
      { kind: "feature", id: "whatsNewHistory" },
    ],
  },
  {
    version: "0.32.1", date: "2026-10-02",
    items: [
      { kind: "fix", id: "fixedSidebar" },
    ],
  },
  {
    version: "0.32.0", date: "2026-10-02",
    items: [
      { kind: "feature", id: "orgChat" },
      { kind: "feature", id: "orgChatReach" },
      { kind: "feature", id: "orgChatPolicy" },
      { kind: "fix", id: "orgChatDashboard" },
    ],
  },
  {
    version: "0.31.0", date: "2026-10-02",
    items: [
      { kind: "feature", id: "twoFactor" },
      { kind: "feature", id: "twoFactorSignIn" },
      { kind: "feature", id: "twoFactorProtect" },
      { kind: "fix", id: "twoFactorPassword" },
    ],
  },
  {
    version: "0.29.0", date: "2026-10-02",
    items: [
      { kind: "feature", id: "lockdown" },
      { kind: "feature", id: "safeConnections" },
      { kind: "fix", id: "realtimeNotifications" },
    ],
  },
  {
    version: "0.27.0", date: "2026-10-02",
    items: [
      { kind: "feature", id: "orgStats" },
      { kind: "feature", id: "orgGate" },
    ],
  },
  {
    version: "0.26.0", date: "2026-10-02",
    items: [
      { kind: "feature", id: "usernameOnce" },
      { kind: "feature", id: "orgPolicyDefaults" },
      { kind: "fix", id: "agentIcons" },
      { kind: "fix", id: "agentExecutable" },
    ],
  },
  {
    version: "0.25.0", date: "2026-10-02",
    items: [
      { kind: "feature", id: "updateBanner" },
      { kind: "feature", id: "updateNotification" },
      { kind: "fix", id: "updateNoAutoInstall" },
    ],
  },
  {
    version: "0.24.0", date: "2026-10-02",
    items: [
      { kind: "feature", id: "orgFolderRemove" },
    ],
  },
  {
    version: "0.23.1", date: "2026-10-02",
    items: [
      { kind: "fix", id: "projectDeletion" },
    ],
  },
];
