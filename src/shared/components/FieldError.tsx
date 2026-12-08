import { XCircleIcon } from "@phosphor-icons/react";

interface Props {
  message?: string;
}

// A mensagem de erro de um campo, com o ícone do mockup. Sem mensagem, não desenha nada.
export function FieldError({ message }: Props) {
  if (!message) {
    return null;
  }

  return (
    <p className="flex gap-1.5 text-sm wrap-anywhere text-destructive">
      <XCircleIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}
