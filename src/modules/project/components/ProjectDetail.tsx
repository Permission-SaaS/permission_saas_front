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
import {
  ArrowLeftIcon,
  PencilSimpleIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { deleteProject } from "../api/projectApi";
import { removeProjectFromLists } from "../api/projectCache";
import { projectKeys } from "../api/projectKeys";
import { useProjectQuery } from "../api/useProjectQuery";
import { describeUsage } from "../utils/describeUsage";
import { LoadError } from "./LoadError";
import { ProjectDeleteDialog } from "./ProjectDeleteDialog";
import { ProjectNotFound } from "./ProjectNotFound";
import { ProjectRoles } from "./ProjectRoles";
import { ProjectRoutes } from "./ProjectRoutes";
import { ProjectStatusBadge } from "./ProjectStatusBadge";

interface Props {
  id: string;
}

// Duas montagens do mesmo detalhe, como no mockup: no celular (13 a 15), o cabeçalho com ← e o nome e o
// card de excluir na aba Geral; a partir do md (31), o caminho, o título com o selo, os botões à direita e
// a aba Geral em colunas.
export function ProjectDetail({ id }: Props) {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const {
    data: project,
    isPending,
    isError,
    error,
    refetch,
  } = useProjectQuery(id);

  const { mutate: deleteProjectDetail, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteProject(id),
    onSuccess: () => {
      navigate("/projects");

      removeProjectFromLists(queryClient, id);
      queryClient.invalidateQueries({ queryKey: projectKeys.all });

      toast.success("Projeto excluído.");
    },
    onError: (error) => {
      if (error.status === HttpStatus.NOT_FOUND) {
        navigate("/projects");

        removeProjectFromLists(queryClient, id);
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
    return (
      <p className="p-4 text-muted-foreground md:p-6">
        Carregando o projeto...
      </p>
    );
  }

  if (isError) {
    if (error.status === HttpStatus.NOT_FOUND) {
      return <ProjectNotFound />;
    }

    return (
      <div className="mx-auto max-w-6xl p-4 md:p-6">
        <LoadError
          title="Não foi possível carregar o projeto."
          error={error}
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const usage = describeUsage(project);

  return (
    <>
      {/* Celular: o cabeçalho do detalhe, no lugar do da marca. */}
      <header className="flex items-center gap-1 border-b bg-card px-2 py-1 md:hidden">
        <Button
          asChild
          variant="ghost"
          size="icon"
          aria-label="Voltar para os projetos"
        >
          <Link to="/projects">
            <ArrowLeftIcon className="size-6" aria-hidden="true" />
          </Link>
        </Button>
        <h1 className="min-w-0 truncate text-xl font-semibold">
          {project.name}
        </h1>
      </header>

      <div className="mx-auto max-w-6xl space-y-5 p-4 md:p-6">
        <nav
          className="flex min-w-0 items-center text-sm max-md:hidden"
          aria-label="Caminho"
        >
          <Link to="/projects" className="text-link underline">
            Projetos
          </Link>
          <span className="px-2 text-muted-foreground">/</span>
          <span className="truncate">{project.name}</span>
        </nav>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-3 max-md:hidden">
              <h1 className="min-w-0 truncate text-3xl font-semibold">
                {project.name}
              </h1>
              <ProjectStatusBadge active={project.active} />
            </div>
            <div className="flex items-center gap-3 md:hidden">
              <ProjectStatusBadge active={project.active} />
              <span className="text-sm text-muted-foreground">{usage}</span>
            </div>
            {/* Um resumo: no máximo duas linhas; o texto inteiro está na aba Geral. */}
            <p className="line-clamp-2 wrap-anywhere text-muted-foreground max-md:hidden">
              {project.description ? `${project.description} · ` : ""}
              {usage}
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <Button asChild variant="outline" className="max-md:flex-1">
              <Link to="edit">
                <PencilSimpleIcon aria-hidden="true" />
                Editar
              </Link>
            </Button>
            <Button
              variant="danger-outline"
              className="max-md:hidden"
              onClick={() => setIsDeleteDialogOpen(true)}
            >
              <TrashIcon aria-hidden="true" />
              Excluir
            </Button>
          </div>
        </div>

        <Tabs defaultValue="general" className="gap-4">
          <TabsList
            variant="line"
            className="w-full justify-start border-b group-data-horizontal/tabs:h-11"
          >
            <TabsTrigger value="general" className="text-base md:flex-none">
              Geral
            </TabsTrigger>
            <TabsTrigger value="roles" className="text-base md:flex-none">
              Cargos
            </TabsTrigger>
            <TabsTrigger value="routes" className="text-base md:flex-none">
              Rotas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <Card>
              <CardContent>
                {/* A descrição ocupa 2 das 5 colunas. O min-w-0 deixa a coluna encolher, e o wrap-anywhere quebra
                    uma palavra longa sem espaço. */}
                <dl className="grid gap-4 md:grid-cols-5 [&>div]:min-w-0">
                  <div className="md:col-span-2">
                    <dt className="text-sm text-muted-foreground">Descrição</dt>
                    <dd className="text-lg wrap-anywhere">
                      {project.description ?? "Sem descrição."}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      Limite de cargos
                    </dt>
                    <dd className="text-lg">
                      {project.maxRoles} ({project.roles.length} em uso)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Criado em</dt>
                    <dd className="text-lg">
                      {formatDateTime(project.createdAt)}
                    </dd>
                  </div>
                  {project.updatedAt && (
                    <div>
                      <dt className="text-sm text-muted-foreground">
                        Atualizado em
                      </dt>
                      <dd className="text-lg">
                        {formatDateTime(project.updatedAt)}
                      </dd>
                    </div>
                  )}
                </dl>
              </CardContent>
            </Card>

            {/* No celular, a exclusão fica aqui; a partir do md, no botão ao lado do Editar. */}
            <Card className="md:hidden">
              <CardHeader>
                <CardTitle className="text-lg">Excluir projeto</CardTitle>
                <CardDescription className="text-base">
                  Os cargos, as rotas e as concessões deste projeto também são
                  excluídos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="danger-outline"
                  className="w-full"
                  onClick={() => setIsDeleteDialogOpen(true)}
                >
                  <TrashIcon aria-hidden="true" />
                  Excluir projeto
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roles">
            <ProjectRoles roles={project.roles} maxRoles={project.maxRoles} />
          </TabsContent>

          <TabsContent value="routes">
            <ProjectRoutes routes={project.routes} />
          </TabsContent>
        </Tabs>
      </div>

      <ProjectDeleteDialog
        project={project}
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={() => deleteProjectDetail()}
        isDeleting={isDeleting}
      />
    </>
  );
}
