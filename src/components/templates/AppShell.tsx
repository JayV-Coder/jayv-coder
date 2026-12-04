import { useEffect, useState, type ReactNode } from "react";
import { PanelLeftOpenIcon } from "lucide-react";
import { AppHeader, CommandPalette, Sidebar, StatusBar } from "@/components/organisms";
import { BrandMark } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useIntentHandler } from "@/modules/commands";
import { useT } from "@/modules/i18n";
import { NARROW_WINDOW, useMediaQuery } from "@/modules/layout";
import { useNavigation } from "@/modules/navigation";
import { useWorkspace } from "@/modules/workspace";
import { cn } from "@/lib/utils";

/** A moldura do aplicativo, como a janela de um terminal: lateral à
 * esquerda (um trilho em janela estreita, que a abre por cima), cabeçalho e vista à direita e a barra de status no pé. Os chats
 * gerais de uma organização moram na lateral, no item "Chats" que abre e
 * fecha. A moldura ocupa a janela e nunca rola: a lateral, o cabeçalho e a
 * barra ficam fixos, e só a vista rola por baixo deles. A paleta de comandos
 * (⌘K) mora aqui para valer em qualquer tela. */
export function AppShell({ children }: { children: ReactNode }) {
  const narrow = useMediaQuery(NARROW_WINDOW);
  return (
    <div className={cn("relative grid h-full grid-rows-[minmax(0,1fr)_auto] overflow-hidden bg-background", narrow ? "grid-cols-[48px_minmax(0,1fr)]" : "grid-cols-[clamp(260px,22vw,340px)_minmax(0,1fr)]")}>
      {narrow ? <SidebarRail /> : <Sidebar />}
      <main className="flex min-h-0 min-w-0 flex-col">
        <AppHeader />
        {/* Uma vista sem rolagem própria rola aqui, sem levar a lateral junto.
            `relative` prende aqui dentro o que a vista posiciona: nada escapa
            para a janela. */}
        <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">{children}</div>
      </main>
      <div className="col-span-full"><StatusBar /></div>
      <CommandPalette />
    </div>
  );
}

/** A lateral recolhida: um botão abre a lateral inteira por cima da vista, e
 * escolher um destino a fecha. */
function SidebarRail() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const view = useNavigation((state) => state.view);
  const projectId = useWorkspace((state) => state.activeProjectId);
  const chatId = useWorkspace((state) => state.activeChatId);
  useEffect(() => setOpen(false), [view, projectId, chatId]);
  useIntentHandler("openMenu", () => setOpen(true));
  return (
    <aside className="flex min-h-0 flex-col items-center gap-3 border-e border-sidebar-border bg-sidebar pt-4">
      <BrandMark />
      <Button variant="ghost" size="icon-sm" aria-expanded={open} aria-label={t("nav.openMenu")} title={t("nav.openMenu")} onClick={() => setOpen(true)}>
        <PanelLeftOpenIcon aria-hidden="true" />
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" showCloseButton={false} aria-describedby={undefined} className="w-[300px] gap-0 p-0 sm:max-w-[300px]">
          <SheetTitle className="sr-only">{t("nav.openMenu")}</SheetTitle>
          <Sidebar />
        </SheetContent>
      </Sheet>
    </aside>
  );
}
