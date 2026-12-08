import { Card } from "@/shared";
import type { Role } from "../types";

interface Props {
  roles: Role[];
  maxRoles: number;
}

// Só leitura (mockup 14): o nome, a descrição e, à direita, quantas rotas o cargo pode chamar.
export function ProjectRoles({ roles, maxRoles }: Props) {
  if (roles.length === 0) {
    return (
      <p className="py-6 text-center text-muted-foreground">
        Este projeto ainda não tem cargos.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        {roles.length} de {maxRoles} cargos
      </p>
      <Card className="gap-0 divide-y py-0">
        {roles.map((role) => {
          const grants = role.permissions.filter(
            (permission) => permission.active,
          ).length;

          return (
            <div key={role.id} className="flex items-center gap-4 p-4">
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="truncate text-lg">
                  {role.name}
                  {!role.active && (
                    <span className="ml-2 text-sm text-muted-foreground">
                      (inativo)
                    </span>
                  )}
                </p>
                {role.description && (
                  <p className="wrap-anywhere text-muted-foreground">
                    {role.description}
                  </p>
                )}
              </div>
              <p className="shrink-0 text-sm text-muted-foreground">
                {grants} {grants === 1 ? "rota" : "rotas"}
              </p>
            </div>
          );
        })}
      </Card>
    </div>
  );
}
