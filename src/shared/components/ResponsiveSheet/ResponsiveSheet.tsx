import { XIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { Button } from "../ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "../ui/drawer";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";

interface Props {
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
}

// O md do Tailwind (768 px): abaixo dele, o celular.
const DESKTOP_QUERY = "(min-width: 48rem)";

// Um painel para formulário curto: sobe de baixo no celular (o Drawer, que fecha arrastando pela alça)
// e entra pela direita, com 480 px, a partir do md (o Sheet). Fica aberto enquanto estiver na tela:
// quem decide é a rota, e fechar (X, Esc, toque fora, arrastar) chama o onClose, que navega de volta.
// O conteúdo ocupa a altura que sobra, para o formulário poder pôr os botões no rodapé (mockups 32 e 33).
export function ResponsiveSheet({
  title,
  description,
  onClose,
  children,
}: Props) {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  if (isDesktop) {
    return (
      <Sheet open onOpenChange={handleOpenChange}>
        <SheetContent
          side="right"
          className="w-full gap-0 data-[side=right]:sm:max-w-[480px]"
        >
          <SheetHeader className="border-b">
            <SheetTitle className="text-xl">{title}</SheetTitle>
            {description && (
              <SheetDescription className="wrap-anywhere">
                {description}
              </SheetDescription>
            )}
          </SheetHeader>
          <div className="flex min-h-0 flex-1 flex-col px-4 pt-4 pb-4">
            {children}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Drawer open onOpenChange={handleOpenChange}>
      <DrawerContent>
        <DrawerHeader className="relative pr-14 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-left">
          <DrawerTitle className="text-xl">{title}</DrawerTitle>
          {description && (
            <DrawerDescription className="wrap-anywhere">
              {description}
            </DrawerDescription>
          )}
          <DrawerClose asChild>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2"
              aria-label="Fechar"
            >
              <XIcon className="size-6" aria-hidden="true" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pb-6">
          {children}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
