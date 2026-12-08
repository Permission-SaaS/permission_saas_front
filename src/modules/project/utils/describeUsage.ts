import type { Project } from "../types";

// "4/5 cargos · 8 rotas": os cargos em uso contra o limite, e as rotas cadastradas.
export const describeUsage = (project: Project) => {
  const routes = project.routes.length;

  return `${project.roles.length}/${project.maxRoles} cargos · ${routes} ${routes === 1 ? "rota" : "rotas"}`;
};
