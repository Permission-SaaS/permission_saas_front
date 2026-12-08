import { Button, EmptyState } from "@/shared";
import { CompassIcon } from "@phosphor-icons/react";
import { Link } from "react-router";

export function ProjectNotFound() {
  return (
    <EmptyState
      icon={<CompassIcon aria-hidden="true" />}
      tone="muted"
      title="Projeto não encontrado"
      description="O endereço pode estar errado, ou o projeto foi excluído."
    >
      <Button asChild>
        <Link to="/projects">Ir para Projetos</Link>
      </Button>
    </EmptyState>
  );
}
