import { ArrowClockwise } from "@phosphor-icons/react";
import { Button } from "../ui/button";

interface Props {
  onRetry: () => void;
}

export function ErrorBoundaryFallback({ onRetry }: Props) {
  return (
    <div className="mx-auto max-w-md space-y-3 p-6 text-center">
      <h1 className="text-2xl font-semibold">Algo deu errado nesta página.</h1>
      <p className="text-muted-foreground">
        Não foi possível mostrar esta página. Tente de novo.
      </p>
      <Button variant="outline" onClick={onRetry}>
        <ArrowClockwise aria-hidden="true" />
        Tentar de novo
      </Button>
    </div>
  );
}
