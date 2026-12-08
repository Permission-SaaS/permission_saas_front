import { Button, Card, CardContent } from "@/shared";
import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "react-router";

export function ProjectNotFound() {
  return (
    <Card>
      <CardContent className="space-y-3">
        <h2 className="text-lg font-semibold">Projeto não encontrado.</h2>
        <p className="text-muted-foreground">
          O endereço pode estar errado, ou o projeto já foi excluído.
        </p>
        <Button asChild variant="outline">
          <Link to="/projects">
            <ArrowLeft aria-hidden="true" />
            Voltar para os projetos
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
