import {
  Alert,
  AlertDescription,
  AlertTitle,
  describeError,
  type HttpError,
} from "@/shared";
import { WarningCircle } from "@phosphor-icons/react";

interface Props {
  title: string;
  error: HttpError;
}

// O erro de leitura aparece na própria tela (regra do docs/ARCHITECTURE.md), com o texto escolhido pelo kind.
export function LoadError({ title, error }: Props) {
  return (
    <Alert variant="destructive">
      <WarningCircle aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{describeError(error)}</AlertDescription>
    </Alert>
  );
}
