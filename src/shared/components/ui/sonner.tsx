import {
  CheckCircleIcon,
  InfoIcon,
  SpinnerIcon,
  WarningIcon,
  XCircleIcon,
} from "@phosphor-icons/react";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import { useMediaQuery } from "../../hooks/useMediaQuery";

// O tema claro é o padrão do branding; o escuro fica fora do escopo por enquanto.
const Toaster = ({ ...props }: ToasterProps) => {
  const isDesktop = useMediaQuery("(min-width: 48rem)");

  return (
    <Sonner
      theme="light"
      // Decidido em 07/12: embaixo à direita no desktop; no topo no celular, onde o teclado aberto esconderia
      // um aviso embaixo. Sem o X: o aviso some sozinho, arrastando para o lado ou com um toque.
      position={isDesktop ? "bottom-right" : "top-center"}
      duration={6000}
      className="toaster group"
      icons={{
        success: <CheckCircleIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <WarningIcon className="size-4" />,
        error: <XCircleIcon className="size-4" />,
        loading: <SpinnerIcon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius-xs)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
