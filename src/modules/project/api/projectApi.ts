import { apiClient } from "@/shared";
import type {
  CreateProjectRequest,
  Project,
  ProjectFilters,
  UpdateProjectRequest,
} from "../types";

// Cada função devolve só os dados da resposta; uma falha chega como HttpError (ver o apiClient).

export const listProjects = async (
  filters: ProjectFilters = {},
  signal?: AbortSignal,
) => {
  // O Axios monta a query a partir do params e pula o que for undefined; o nome vazio também fica de fora.
  const params = {
    name: filters.name || undefined,
    onlyActive: filters.onlyActive,
  };

  const { data } = await apiClient.get<Project[]>("/projects", {
    params,
    signal,
  });

  return data;
};

export const getProject = async (id: string, signal?: AbortSignal) => {
  const { data } = await apiClient.get<Project>(`/projects/${id}`, { signal });

  return data;
};

export const createProject = async (request: CreateProjectRequest) => {
  const { data } = await apiClient.post<Project>("/projects", request);

  return data;
};

export const updateProject = async (
  id: string,
  request: UpdateProjectRequest,
) => {
  const { data } = await apiClient.put<Project>(`/projects/${id}`, request);

  return data;
};

export const deleteProject = async (id: string) => {
  await apiClient.delete(`/projects/${id}`);
};
