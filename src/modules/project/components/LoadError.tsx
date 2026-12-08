import { Button, describeError, type HttpError } from "@/shared";
import { ArrowClockwiseIcon, XCircleIcon } from "@phosphor-icons/react";

interface Props {
  title: string;
  error: HttpError;
  onRetry: () => void;
}

// O erro de leitura aparece na própria tela (regra do docs/ARCHITECTURE.md), como no mockup: a caixa
// vermelho-clara, o título em vermelho, o texto escolhido pelo kind e o "Tentar de novo".
export function LoadError({ title, error, onRetry }: Props) {
  return (
    <div
      className="flex gap-3 rounded-xs bg-destructive-subtle p-4"
      role="alert"
    >
      <XCircleIcon
        className="mt-0.5 size-6 shrink-0 text-destructive"
        aria-hidden="true"
      />
      <div className="flex-1 space-y-3">
        <div className="space-y-1">
          <p className="font-semibold text-destructive">{title}</p>
          <p>{describeError(error)}</p>
        </div>
        <Button
          variant="outline"
          className="w-full md:w-auto"
          onClick={onRetry}
        >
          <ArrowClockwiseIcon aria-hidden="true" />
          Tentar de novo
        </Button>
      </div>
    </div>
  );
}
