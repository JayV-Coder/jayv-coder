/** A menor largura em que a conversa e a caixa de escrever ainda se leem. */
export const CONVERSATION_MIN = 420;
export const PROGRESS_MIN = 220;
/** A faixa do painel de andamento recolhido. */
export const PROGRESS_RAIL = 40;
const LIVE_MIN = 340;
const LIVE_MAX = 520;

/** Quem cede quando falta largura: primeiro o andamento recolhe; se ainda não
 * couber, o código passa para cima da conversa. `progress` nulo é recolhido. */
export function chatColumns(width: number, wanted: { progressWidth: number; progressOpen: boolean; liveOpen: boolean }) {
  const liveWidth = Math.round(Math.min(LIVE_MAX, Math.max(LIVE_MIN, width * 0.38)));
  const live: "closed" | "inline" | "overlay" = !wanted.liveOpen ? "closed" : width - PROGRESS_RAIL - liveWidth >= CONVERSATION_MIN ? "inline" : "overlay";
  const room = width - CONVERSATION_MIN - (live === "inline" ? liveWidth : 0);
  const progress = wanted.progressOpen && room >= PROGRESS_MIN ? Math.min(wanted.progressWidth, room) : null;
  return { progress, live, liveWidth };
}
