import { useQuery } from "@tanstack/react-query";
import { getProject } from "./projectApi";
import { projectKeys } from "./projectKeys";

// A consulta de um projeto, a mesma no detalhe, na edição e no título do sheet de editar: o cache do
// React Query responde as três com um pedido só.
export const useProjectQuery = (id: string) =>
  useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: ({ signal }) => getProject(id, signal),
  });
