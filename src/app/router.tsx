import { AccountPage, LoginPage, PrivateRoute } from "@/modules/identity";
import {
  ProjectCreatePage,
  ProjectDetailPage,
  ProjectEditPage,
  ProjectListPage,
} from "@/modules/project";
import { Navigate, Route, Routes } from "react-router";
import { AppLayout } from "./layout/AppLayout";
import { NotFoundPage } from "./NotFoundPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/projects" replace />} />
          {/* Criar e editar são rotas filhas: o sheet abre por cima da lista ou do detalhe, o link
              continua abrindo direto nele, e o voltar do navegador o fecha. */}
          <Route path="/projects" element={<ProjectListPage />}>
            <Route path="new" element={<ProjectCreatePage />} />
          </Route>
          <Route path="/projects/:id" element={<ProjectDetailPage />}>
            <Route path="edit" element={<ProjectEditPage />} />
          </Route>
          <Route path="/account" element={<AccountPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
