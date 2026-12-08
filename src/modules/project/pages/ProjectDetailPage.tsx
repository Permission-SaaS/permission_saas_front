import { isUuid } from "@/shared";
import { Outlet, useParams } from "react-router";
import { ProjectDetail } from "../components/ProjectDetail";
import { ProjectNotFound } from "../components/ProjectNotFound";

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="mx-auto max-w-3xl p-4 md:p-6">
      {id && isUuid(id) ? (
        <>
          <ProjectDetail id={id} />
          {/* /projects/:id/edit abre o sheet de editar por cima do detalhe. */}
          <Outlet />
        </>
      ) : (
        <ProjectNotFound />
      )}
    </div>
  );
}
