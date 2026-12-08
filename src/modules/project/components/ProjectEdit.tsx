import { HttpStatus } from "@/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { updateProject } from "../api/projectApi";
import { replaceProjectInLists } from "../api/projectCache";
import { projectKeys } from "../api/projectKeys";
import { useProjectQuery } from "../api/useProjectQuery";
import {
  editProjectSchema,
  type ProjectFormInput,
  type ProjectFormValues,
} from "../schema";
import type { Project } from "../types";
import { LoadError } from "./LoadError";
import { ProjectForm } from "./ProjectForm";
import { ProjectNotFound } from "./ProjectNotFound";

interface Props {
  id: string;
  onCancel: () => void;
}

const toProjectFormInput = (project: Project): ProjectFormInput => ({
  name: project.name,
  description: project.description ?? "",
  maxRoles: project.maxRoles.toString(),
});

export function ProjectEdit({ id, onCancel }: Props) {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const {
    data: project,
    isPending,
    isError,
    error,
    refetch,
  } = useProjectQuery(id);

  const { mutate: editProject, isPending: isEditing } = useMutation({
    mutationFn: (values: ProjectFormValues) => updateProject(id, values),
    onSuccess: (updatedProject: Project) => {
      queryClient.setQueryData(projectKeys.detail(id), updatedProject);
      replaceProjectInLists(queryClient, updatedProject);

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
    return <p className="text-muted-foreground">Carregando o projeto...</p>;
  }

  if (isError) {
    if (error.status === HttpStatus.NOT_FOUND) {
      return <ProjectNotFound />;
    }

    return (
      <LoadError
        title="Não foi possível carregar o projeto."
        error={error}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <ProjectForm
      initialValues={toProjectFormInput(project)}
      schema={editProjectSchema({
        hadDescription: Boolean(project.description),
        rolesInUse: project.roles.length,
      })}
      errorTitle="Não foi possível salvar o projeto."
      maxRolesHint={`${project.roles.length} ${project.roles.length === 1 ? "cargo" : "cargos"} em uso.`}
      submitLabel={isEditing ? "Salvando..." : "Salvar"}
      isSubmitting={isEditing}
      onSubmit={editProject}
      onCancel={onCancel}
    />
  );
}
