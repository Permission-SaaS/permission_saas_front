import { Alert, AlertDescription, AlertTitle } from "@/shared";
import { WarningCircleIcon } from "@phosphor-icons/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { createProject } from "../api/projectApi";
import { projectKeys } from "../api/projectKeys";
import {
  projectSchema,
  type ProjectFormInput,
  type ProjectFormValues,
} from "../schema";
import type { CreateProjectRequest } from "../types";
import { ProjectForm } from "./ProjectForm";

const CLIENT_ID = import.meta.env.VITE_DEV_CLIENT_ID?.trim() ?? "";

const EMPTY_VALUES: ProjectFormInput = {
  name: "",
  description: "",
  maxRoles: "",
};

const toCreateProjectRequest = (
  values: ProjectFormValues,
): CreateProjectRequest => ({ clientId: CLIENT_ID, ...values });

interface Props {
  onCancel: () => void;
}

export function ProjectCreate({ onCancel }: Props) {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const { mutate: createNewProject, isPending: isCreating } = useMutation({
    mutationFn: (values: ProjectFormValues) =>
      createProject(toCreateProjectRequest(values)),
    onSuccess: (project) => {
      navigate(`/projects/${project.id}`);

      queryClient.invalidateQueries({ queryKey: projectKeys.all });

      toast.success("Projeto criado.");
    },
    onError: () => {
      toast.error("Não foi possível criar o projeto. Tente de novo.", {
        duration: Infinity,
      });
    },
  });

  if (CLIENT_ID === "") {
    return (
      <Alert variant="destructive">
        <WarningCircleIcon aria-hidden="true" />
        <AlertTitle>Não é possível criar projetos.</AlertTitle>
        <AlertDescription>
          Falta a variável VITE_DEV_CLIENT_ID com o id do cliente. Crie o
          arquivo .env.local a partir do .env.example.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <ProjectForm
      initialValues={EMPTY_VALUES}
      schema={projectSchema}
      errorTitle="Não foi possível criar o projeto."
      submitLabel={isCreating ? "Criando..." : "Criar projeto"}
      isSubmitting={isCreating}
      onSubmit={createNewProject}
      onCancel={onCancel}
    />
  );
}
