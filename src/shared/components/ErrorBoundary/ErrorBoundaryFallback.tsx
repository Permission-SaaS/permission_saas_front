import { ArrowClockwiseIcon, WarningIcon } from "@phosphor-icons/react";
import { EmptyState } from "../EmptyState";
import { Button } from "../ui/button";

interface Props {
  onRetry: () => void;
}

// O <a href> (e não o Link) é de propósito: o ErrorBoundary de fora fica acima do BrowserRouter, onde o Link
// não funciona, e recarregar o app é justamente o que resolve um erro que voltou.
export function ErrorBoundaryFallback({ onRetry }: Props) {
  return (
    <EmptyState
      icon={<WarningIcon aria-hidden="true" />}
      tone="destructive"
      title="Algo deu errado nesta página"
      description="Não foi possível mostrar esta tela. Tente de novo. Se continuar, recarregue a página."
    >
      <Button onClick={onRetry}>
        <ArrowClockwiseIcon aria-hidden="true" />
        Tentar de novo
      </Button>
      <Button asChild variant="outline">
        <a href="/">Ir para Projetos</a>
      </Button>
    </EmptyState>
  );
}
