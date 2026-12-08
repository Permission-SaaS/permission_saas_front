import { ResponsiveSheet } from "@/shared";
import { useNavigate, useParams } from "react-router";
import { ProjectEdit } from "../components/ProjectEdit";

// Rota filha de /projects/:id: o sheet abre por cima do detalhe, e fechar volta para ele. O id já foi
// conferido pelo ProjectDetailPage, que só desenha esta rota quando ele é um UUID.
export function ProjectEditPage() {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const handleClose = () => {
    navigate(`/projects/${id}`);
  };

  return (
    <ResponsiveSheet title="Editar projeto" onClose={handleClose}>
      <ProjectEdit id={id} onCancel={handleClose} />
    </ResponsiveSheet>
  );
}
