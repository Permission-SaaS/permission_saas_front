import type { Project } from "../types";

interface Props {
  project: Project;
}

// "4/5 cargos · 8 rotas": os cargos em uso contra o limite, e as rotas cadastradas.
export function ProjectUsage({ project }: Props) {
  const routes = project.routes.length;

  return (
    <p className="text-sm text-muted-foreground">
      {project.roles.length}/{project.maxRoles} cargos · {routes}{" "}
      {routes === 1 ? "rota" : "rotas"}
    </p>
  );
}
