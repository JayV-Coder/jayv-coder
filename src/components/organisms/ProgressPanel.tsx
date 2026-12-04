import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowDownIcon, PanelLeftCloseIcon, PanelLeftOpenIcon } from "lucide-react";
import type { Chat } from "@/modules/core";
import { beatLines, liveOf, pendingWord, useConversation } from "@/modules/conversation";
import { openTurns } from "@/modules/workspace";
import { useT } from "@/modules/i18n";
import { LogoIcon, PulseDot } from "@/components/atoms";
import { CONVERSATION_MIN } from "@/modules/layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const OPEN_KEY = "jayv.progress.open";

/** Aberto ou recolhido como a pessoa deixou; sem escolha, abre se a janela
 * tem largura para a conversa e o painel lado a lado. */
function remembered(): boolean {
  try {
    const saved = localStorage.getItem(OPEN_KEY);
    if (saved !== null) return saved !== "0";
    return window.matchMedia("(min-width: 1024px)").matches;
  } catch {
    return true;
  }
}

const WIDTH_KEY = "jayv.progress.width";
const MIN_WIDTH = 220;
const MAX_WIDTH = 640;
const KEY_STEP = 16;
/** Até quantos pixels do fim ainda conta como "no fim da lista". */
const END_SLACK = 24;

/** Mantém a largura entre o mínimo do painel e o que ainda deixa lugar para a conversa. */
function clampWidth(width: number): number {
  const room = typeof window === "undefined" ? MAX_WIDTH : Math.max(MIN_WIDTH, window.innerWidth - CONVERSATION_MIN);
  return Math.round(Math.min(Math.max(width, MIN_WIDTH), Math.min(MAX_WIDTH, room)));
}

/** A largura que a pessoa deixou, ou a de antes do ajuste (18 rem; 20 rem em janela larga). */
function rememberedWidth(): number {
  try {
    const saved = Number(localStorage.getItem(WIDTH_KEY));
    if (saved > 0) return clampWidth(saved);
    return clampWidth(window.matchMedia("(min-width: 1280px)").matches ? 320 : 288);
  } catch {
    return 288;
  }
}

/** O painel à esquerda do chat, junto ao menu lateral: o andamento do JayV,
 * com cada etapa do Jev e da portaria numa linha só dela. Assim o balão do
 * chat fica só com a resposta. Recolhido, vira uma faixa fina que ainda mostra
 * se há pedido em andamento. Os repositórios da pasta moram no painel de
 * código, à direita. */
export function ProgressPanel({ chat, pageWidth, fitted, onLayout }: {
  chat: Chat | null;
  pageWidth: number;
  /** A largura que cabe ao lado da conversa; nulo é recolhido. */
  fitted: number | null;
  onLayout: (layout: { width: number; open: boolean }) => void;
}) {
  const t = useT();
  const scroller = useRef<HTMLDivElement>(null);
  // Acompanha o fim da lista enquanto a pessoa não rolar para cima.
  const [following, setFollowing] = useState(true);
  const [open, setOpen] = useState(remembered);
  const [width, setWidth] = useState(rememberedWidth);
  // Sem lugar ao lado, expandir mostra o painel por cima da conversa.
  const [peek, setPeek] = useState(false);
  useEffect(() => { onLayout({ width, open }); }, [width, open, onLayout]);
  useEffect(() => { if (fitted !== null) setPeek(false); }, [fitted]);
  const cramped = open && fitted === null;
  const shown = fitted !== null || peek;
  const shownWidth = fitted ?? Math.min(width, pageWidth - 48);
  const dragging = useRef<{ x: number; width: number } | null>(null);
  const turn = openTurns(chat)[0];
  const queued = openTurns(chat).length - 1;
  const live = useConversation((state) => (turn ? state.live[turn.id] : undefined));
  const { text, beats } = turn ? liveOf(turn, live) : { text: "", beats: [] };
  const lines = beatLines(beats);
  // A última etapa é a de agora e vai destacada embaixo; a resposta chegando
  // fecha todas as etapas.
  const done = text ? lines : lines.slice(0, -1);

  const current = pendingWord(text, beats);

  // Evento novo (etapa, texto da etapa de agora ou resposta) leva ao fim da
  // lista, a menos que a pessoa tenha rolado para cima.
  useEffect(() => {
    const element = scroller.current;
    if (element && following) element.scrollTop = element.scrollHeight;
  }, [done.length, current, text, turn?.id, shown, following]);

  // Pedido novo volta a acompanhar.
  useEffect(() => { setFollowing(true); }, [turn?.id]);

  const watchScroll = () => {
    const element = scroller.current;
    if (!element) return;
    setFollowing(element.scrollHeight - element.scrollTop - element.clientHeight <= END_SLACK);
  };

  const toggle = () => {
    if (cramped) return setPeek((value) => !value);
    if (!open && pageWidth - CONVERSATION_MIN < MIN_WIDTH) setPeek(true);
    setOpen((value) => {
      try { localStorage.setItem(OPEN_KEY, value ? "0" : "1"); } catch { /* fica só nesta sessão */ }
      return !value;
    });
  };

  // A janela encolhendo não deixa o painel comer a conversa.
  useEffect(() => {
    const fit = () => setWidth((value) => clampWidth(value));
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const save = (value: number) => {
    try { localStorage.setItem(WIDTH_KEY, String(value)); } catch { /* fica só nesta sessão */ }
  };
  const direction = () => (document.documentElement.dir === "rtl" ? -1 : 1);
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = { x: event.clientX, width };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragging.current;
    if (start) setWidth(clampWidth(start.width + (event.clientX - start.x) * direction()));
  };
  const endDrag = () => {
    if (!dragging.current) return;
    dragging.current = null;
    setWidth((value) => { save(value); return value; });
  };
  const nudge = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? KEY_STEP * direction() : event.key === "ArrowLeft" ? -KEY_STEP * direction() : 0;
    if (!step) return;
    event.preventDefault();
    const next = clampWidth(width + step);
    setWidth(next);
    save(next);
  };

  if (!shown) {
    return (
      <aside aria-label={t("progress.title")} className="flex min-h-0 w-10 flex-none flex-col items-center gap-3 border-e border-border bg-card py-2 font-mono">
        <Button size="icon-xs" variant="ghost" aria-expanded={false} aria-label={t("progress.expand")} title={t("progress.expand")} onClick={toggle}>
          <PanelLeftOpenIcon aria-hidden="true" />
        </Button>
        {turn && <PulseDot />}
      </aside>
    );
  }

  return (
    <aside aria-label={t("progress.title")} style={{ width: shownWidth }} className={cn("flex min-h-0 flex-none flex-col border-e border-border bg-card font-mono text-small", fitted === null ? "absolute inset-y-0 start-0 z-20 shadow-lg" : "relative")}>
      <header className="flex flex-none items-center gap-2 border-b border-border px-3 py-1.5">
        <span aria-hidden="true" className="text-primary">❯</span>
        <span className="text-foreground">{t("progress.title")}</span>
        <span className="ms-auto" />
        <Button size="icon-xs" variant="ghost" aria-expanded aria-label={t("progress.collapse")} title={t("progress.collapse")} onClick={toggle}>
          <PanelLeftCloseIcon aria-hidden="true" />
        </Button>
      </header>
      <div className="relative flex min-h-0 flex-1 flex-col">
      <div ref={scroller} onScroll={watchScroll} className="min-h-0 flex-1 overflow-y-auto">
        {!turn ? (
          <p className="px-3 py-3 text-muted-foreground">{t("progress.idle")}</p>
        ) : (
          <div className="animate-pending-in px-3 py-2.5 motion-reduce:animate-none">
            <div className="flex items-baseline gap-2">
              <PulseDot />
              <strong className="text-xs font-semibold text-foreground"><LogoIcon className="me-1.5 inline size-3.5 align-[-2px]" />JayV</strong>
              <span className="ms-auto text-caption text-muted-foreground">{queued > 0 ? t("pending.queued", { count: queued }) : t("pending.running")}</span>
            </div>
            <ol className="mt-2.5 grid gap-1.5">
              {done.map((line) => (
                <li
                  key={line.seq}
                  data-kind={line.kind}
                  className="flex gap-2 px-2 py-0.5 text-xs leading-[1.45] text-muted-foreground data-[kind=failed]:text-destructive"
                >
                  <span aria-hidden="true" className={cn("flex-none", line.kind === "failed" ? "text-destructive" : "text-go")}>{line.kind === "failed" ? "✕" : "✓"}</span>
                  <span className="min-w-0 break-words">{line.line}</span>
                </li>
              ))}
              <li className="flex gap-2 rounded-xs border border-primary/50 bg-background px-2 py-1.5 text-xs leading-[1.45]">
                <span aria-hidden="true" className="flex-none text-primary">❯</span>
                <span role="status" aria-live="polite" className="shimmer-text min-w-0 break-words">{current}</span>
              </li>
            </ol>
          </div>
        )}
      </div>
      {turn && !following && (
        <Button
          size="icon-xs"
          variant="secondary"
          aria-label={t("progress.scrollDown")}
          title={t("progress.scrollDown")}
          onClick={() => setFollowing(true)}
          className="absolute bottom-2 end-3 rounded-full shadow-none"
        >
          <ArrowDownIcon aria-hidden="true" />
        </Button>
      )}
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={t("progress.resize")}
        aria-valuemin={MIN_WIDTH}
        aria-valuemax={MAX_WIDTH}
        aria-valuenow={width}
        tabIndex={0}
        title={t("progress.resize")}
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={nudge}
        onDoubleClick={() => { const initial = clampWidth(320); setWidth(initial); try { localStorage.removeItem(WIDTH_KEY); } catch { /* ignora */ } }}
        className="absolute inset-y-0 -end-1 z-10 w-2 cursor-col-resize touch-none select-none transition-colors hover:bg-primary/30 focus-visible:bg-primary/40 focus-visible:outline-none active:bg-primary/50"
      />
    </aside>
  );
}
