import { Card } from "@/shared";
import type { Route } from "../types";
import { HttpMethodBadge } from "./HttpMethodBadge";

interface Props {
  routes: Route[];
}

// Só leitura (mockup 15): o método com a cor do branding, o caminho em fonte de código e o nome da rota.
export function ProjectRoutes({ routes }: Props) {
  if (routes.length === 0) {
    return (
      <p className="py-6 text-center text-muted-foreground">
        Este projeto ainda não tem rotas.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        {routes.length} {routes.length === 1 ? "rota" : "rotas"}
      </p>
      <Card className="gap-0 divide-y py-0">
        {routes.map((route) => (
          <div key={route.id} className="flex items-center gap-4 p-4">
            <HttpMethodBadge method={route.httpMethod} />
            <div className="min-w-0">
              <p className="font-mono text-lg break-all">{route.path}</p>
              <p className="wrap-anywhere text-muted-foreground">
                {route.name}
              </p>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
