import { ResponsiveSheet } from "@/shared";
import { useNavigate, useParams } from "react-router";
import { useProjectQuery } from "../api/useProjectQuery";
import { ProjectEdit } from "../components/ProjectEdit";

// Rota filha de /projects/:id: o sheet abre por cima do detalhe, e fechar volta para ele. O id já foi
// conferido pelo ProjectDetailPage, que só desenha esta rota quando ele é um UUID.
export function ProjectEditPage() {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // O nome embaixo do título (mockup 33). A consulta é a mesma do detalhe, então já vem do cache.
  const { data: project } = useProjectQuery(id);

  const handleClose = () => {
    navigate(`/projects/${id}`);
  };

  return (
    <ResponsiveSheet
      title="Editar projeto"
      description={project?.name}
      onClose={handleClose}
    >
      <ProjectEdit id={id} onCancel={handleClose} />
    </ResponsiveSheet>
  );
}
