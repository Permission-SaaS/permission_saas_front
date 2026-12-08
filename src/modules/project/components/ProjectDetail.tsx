import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  formatDateTime,
  HttpStatus,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared";
import { ArrowLeft, PencilSimple, Trash } from "@phosphor-icons/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { deleteProject, getProject } from "../api/projectApi";
import { projectKeys } from "../api/projectKeys";
import { LoadError } from "./LoadError";
import { ProjectDeleteDialog } from "./ProjectDeleteDialog";
import { ProjectNotFound } from "./ProjectNotFound";
import { ProjectRoles } from "./ProjectRoles";
import { ProjectRoutes } from "./ProjectRoutes";
import { ProjectStatusBadge } from "./ProjectStatusBadge";
import { ProjectUsage } from "./ProjectUsage";

interface Props {
  id: string;
}

export function ProjectDetail({ id }: Props) {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const {
    data: project,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: ({ signal }) => getProject(id, signal),
  });

  const { mutate: deleteProjectDetail, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: () => {
      navigate("/projects");

      queryClient.invalidateQueries({ queryKey: projectKeys.all });

      toast.success("Projeto excluído.");
    },
    onError: (error) => {
      if (error.status === HttpStatus.NOT_FOUND) {
        navigate("/projects");

        queryClient.invalidateQueries({ queryKey: projectKeys.all });

        toast.error("Não foi possível excluir o projeto.", {
          description: "O projeto não foi encontrado.",
        });
      } else {
        toast.error("Não foi possível excluir o projeto. Tente de novo.");
      }
    },
    onSettled: () => {
      setIsDeleteDialogOpen(false);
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
      <LoadError title="Não foi possível carregar o projeto." error={error} />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Button
          asChild
          variant="ghost"
          size="icon"
          aria-label="Voltar para os projetos"
        >
          <Link to="/projects">
            <ArrowLeft aria-hidden="true" />
          </Link>
        </Button>
        <h1 className="min-w-0 truncate text-2xl font-semibold">
          {project.name}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <ProjectStatusBadge active={project.active} />
        <ProjectUsage project={project} />
      </div>

      <Button asChild variant="outline" size="lg" className="w-full md:w-auto">
        <Link to="edit">
          <PencilSimple aria-hidden="true" />
          Editar
        </Link>
      </Button>

      <Tabs defaultValue="general">
        <TabsList className="w-full md:w-auto">
          <TabsTrigger value="general">Geral</TabsTrigger>
          <TabsTrigger value="roles">Cargos</TabsTrigger>
          <TabsTrigger value="routes">Rotas</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardContent>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm text-muted-foreground">Descrição</dt>
                  <dd>{project.description ?? "Sem descrição."}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">
                    Limite de cargos
                  </dt>
                  <dd>
                    {project.maxRoles} ({project.roles.length} em uso)
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Criado em</dt>
                  <dd>{formatDateTime(project.createdAt)}</dd>
                </div>
                {project.updatedAt && (
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      Atualizado em
                    </dt>
                    <dd>{formatDateTime(project.updatedAt)}</dd>
                  </div>
                )}
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Excluir projeto</CardTitle>
              <CardDescription>
                Os cargos, as rotas e as concessões deste projeto também são
                excluídos.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                size="lg"
                className="w-full border-destructive text-destructive hover:bg-destructive-subtle hover:text-destructive md:w-auto"
                onClick={() => setIsDeleteDialogOpen(true)}
              >
                <Trash aria-hidden="true" />
                Excluir projeto
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <ProjectRoles roles={project.roles} />
        </TabsContent>

        <TabsContent value="routes">
          <ProjectRoutes routes={project.routes} />
        </TabsContent>
      </Tabs>

      <ProjectDeleteDialog
        project={project}
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={() => deleteProjectDetail(project.id)}
        isDeleting={isDeleting}
      />
    </div>
  );
}
