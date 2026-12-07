import { describeError, HttpStatus } from "@/shared";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { getProject, updateProject } from "../api/projectApi";
import { projectKeys } from "../api/projectKeys";
import {
  editProjectSchema,
  type ProjectFormInput,
  type ProjectFormValues,
} from "../schema";
import type { Project } from "../types";
import { ProjectForm } from "./ProjectForm";
import { ProjectNotFound } from "./ProjectNotFound";

interface Props {
  id: string;
}

const toProjectFormInput = (project: Project): ProjectFormInput => ({
  name: project.name,
  description: project.description ?? "",
  maxRoles: project.maxRoles.toString(),
});

export function ProjectEdit({ id }: Props) {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const {
    data: project,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: ({ signal }) => getProject(id, signal),
  });

  const { mutate: editProject, isPending: isEditing } = useMutation({
    mutationFn: (values: ProjectFormValues) => updateProject(id, values),
    onSuccess: (updatedProject: Project) => {
      queryClient.setQueryData(projectKeys.detail(id), updatedProject);

      navigate(`/projects/${id}`);

      queryClient.invalidateQueries({ queryKey: projectKeys.all });

      toast.success("Projeto salvo.");
    },
    onError: (error) => {
      switch (error.status) {
        case HttpStatus.NOT_FOUND:
          navigate("/projects");

          queryClient.invalidateQueries({ queryKey: projectKeys.all });

          toast.error("Não foi possível salvar o projeto.", {
            description: "O projeto não foi encontrado.",
          });
          break;

        case HttpStatus.CONFLICT:
          toast.error("Não foi possível salvar o projeto.", {
            description:
              "O máximo de cargos é menor que os cargos que o projeto já tem. Informe um valor maior.",
          });
          break;

        default:
          toast.error("Não foi possível salvar o projeto. Tente de novo.");
      }
    },
  });

  if (isPending) {
    return (
      <p className="text-sm text-gray-500">Carregando dados do projeto...</p>
    );
  }

  if (isError) {
    if (error.status === HttpStatus.NOT_FOUND) {
      return <ProjectNotFound />;
    }

    return (
      <div
        className="rounded-lg border border-red-200 bg-red-50 p-4"
        role="alert"
      >
        <p className="font-semibold text-red-800">Erro ao carregar o projeto</p>
        <p className="mt-1 text-sm text-red-700">{describeError(error)}</p>
      </div>
    );
  }

  return (
    <ProjectForm
      title={`Editando Projeto: ${project.name}`}
      initialValues={toProjectFormInput(project)}
      schema={editProjectSchema(Boolean(project.description))}
      submitLabel={isEditing ? "Salvando..." : "Salvar"}
      isSubmitting={isEditing}
      onSubmit={editProject}
      cancelTo={`/projects/${id}`}
    />
  );
}
