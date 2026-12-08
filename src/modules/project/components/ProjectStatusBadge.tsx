import { Badge } from "@/shared";
import { CheckCircleIcon, MinusCircleIcon } from "@phosphor-icons/react";

interface Props {
  active: boolean;
}

export function ProjectStatusBadge({ active }: Props) {
  if (active) {
    return (
      <Badge className="shrink-0 bg-success-subtle text-success">
        <CheckCircleIcon aria-hidden="true" />
        Ativo
      </Badge>
    );
  }

  return (
    <Badge className="shrink-0 bg-muted text-muted-foreground">
      <MinusCircleIcon aria-hidden="true" />
      Inativo
    </Badge>
  );
}
