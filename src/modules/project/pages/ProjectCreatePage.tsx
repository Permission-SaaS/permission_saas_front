import { ResponsiveSheet } from "@/shared";
import { useNavigate } from "react-router";
import { ProjectCreate } from "../components/ProjectCreate";

// Rota filha de /projects: o sheet abre por cima da lista, e fechar volta para ela.
export function ProjectCreatePage() {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate("/projects");
  };

  return (
    <ResponsiveSheet
      title="Novo projeto"
      description="Depois de criar, você cadastra os cargos e as rotas."
      onClose={handleClose}
    >
      <ProjectCreate onCancel={handleClose} />
    </ResponsiveSheet>
  );
}
