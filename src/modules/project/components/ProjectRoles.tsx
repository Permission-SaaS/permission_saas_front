import { Card } from "@/shared";
import type { Role } from "../types";
import { ProjectStatusBadge } from "./ProjectStatusBadge";

interface Props {
  roles: Role[];
}

// Só leitura: os cargos e quantas rotas cada um pode chamar (concessões ativas).
export function ProjectRoles({ roles }: Props) {
  if (roles.length === 0) {
    return (
      <p className="py-6 text-center text-muted-foreground">
        Este projeto ainda não tem cargos.
      </p>
    );
  }

  return (
    <Card className="gap-0 divide-y py-0">
      {roles.map((role) => {
        const grants = role.permissions.filter(
          (permission) => permission.active,
        ).length;

        return (
          <div key={role.id} className="space-y-1 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate font-semibold">{role.name}</p>
              <ProjectStatusBadge active={role.active} />
            </div>
            {role.description && (
              <p className="text-sm text-muted-foreground">
                {role.description}
              </p>
            )}
            <p className="text-sm text-muted-foreground">
              Acesso a {grants} {grants === 1 ? "rota" : "rotas"}
            </p>
          </div>
        );
      })}
    </Card>
  );
}
