import { useCallback, useState, useSyncExternalStore } from "react";

export * from "./columns";

/** Abaixo desta largura de janela a lateral vira um trilho. */
export const NARROW_WINDOW = "(max-width: 999px)";

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (changed) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", changed);
      return () => list.removeEventListener("change", changed);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** A largura de um elemento, acompanhando a janela e os painéis vizinhos. */
export function useElementWidth(): [(element: HTMLElement | null) => void | (() => void), number] {
  const [width, setWidth] = useState(0);
  const ref = useCallback((element: HTMLElement | null) => {
    if (!element) return;
    setWidth(element.clientWidth);
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}
