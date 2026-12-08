import { isUuid } from "@/shared";
import { Outlet, useParams } from "react-router";
import { ProjectDetail } from "../components/ProjectDetail";
import { ProjectNotFound } from "../components/ProjectNotFound";

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();

  if (!id || !isUuid(id)) {
    return <ProjectNotFound />;
  }

  return (
    <>
      <ProjectDetail id={id} />
      {/* /projects/:id/edit abre o sheet de editar por cima do detalhe. */}
      <Outlet />
    </>
  );
}
