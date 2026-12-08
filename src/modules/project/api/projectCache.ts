import type { QueryClient } from "@tanstack/react-query";
import type { Project } from "../types";
import { projectKeys } from "./projectKeys";

// O React Query guarda uma lista por combinação de filtros (com busca, "Só ativos"...). Invalidar só busca de
// novo a que está na tela; as outras continuam no cache e aparecem desatualizadas por um instante quando a
// pessoa troca o filtro. Por isso, depois de excluir ou salvar, o projeto é corrigido em todas elas.

export const removeProjectFromLists = (
  queryClient: QueryClient,
  id: string,
) => {
  queryClient.setQueriesData<Project[]>(
    { queryKey: projectKeys.lists() },
    (projects) => projects?.filter((project) => project.id !== id),
  );
  queryClient.removeQueries({ queryKey: projectKeys.detail(id) });
};

export const replaceProjectInLists = (
  queryClient: QueryClient,
  updated: Project,
) => {
  queryClient.setQueriesData<Project[]>(
    { queryKey: projectKeys.lists() },
    (projects) =>
      projects?.map((project) =>
        project.id === updated.id ? updated : project,
      ),
  );
};
