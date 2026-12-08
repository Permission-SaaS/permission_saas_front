import { Button } from "@/shared";
import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md space-y-3 p-6 text-center">
      <h1 className="text-2xl font-semibold">Página não encontrada.</h1>
      <p className="text-muted-foreground">O endereço pode estar errado.</p>
      <Button asChild variant="outline">
        <Link to="/projects">
          <ArrowLeft aria-hidden="true" />
          Voltar para os projetos
        </Link>
      </Button>
    </div>
  );
}
