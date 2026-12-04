import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** O cartão dos pátios de projetos e de chats: a parte grande abre, os botões
 * de baixo agem. O cartão ocupa a altura da linha da grade e o rodapé fica
 * sempre colado embaixo, alinhado com o dos vizinhos. */
export function YardCard({ onOpen, actions, corner, children }: { onOpen: () => void; actions?: ReactNode; corner?: ReactNode; children: ReactNode }) {
  return (
    <Card className="relative h-full gap-0 overflow-hidden py-0 transition-colors hover:border-muted-foreground/50">
      <button type="button" onClick={onOpen} className={cn("grid flex-1 content-start gap-2.5 px-5 pt-5 pb-4 text-start", corner && "pe-12")}>{children}</button>
      {corner && <div className="absolute end-2 top-2">{corner}</div>}
      {actions && <div className="mt-auto flex items-center gap-2 border-t border-border px-4 py-2.5">{actions}</div>}
    </Card>
  );
}
