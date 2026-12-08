import { selectCurrentUser } from "@/modules/identity";
import { ErrorBoundary } from "@/shared";
import { Folder, Plus, User } from "@phosphor-icons/react";
import { useSelector } from "react-redux";
import { Link, Outlet, useLocation } from "react-router";

const NEW_PROJECT_PATH = "/projects/new";

// "Usuário Demo" vira "UD": as iniciais do botão da conta no desktop.
const initialsOf = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

export function AppLayout() {
  const { pathname } = useLocation();
  const currentUser = useSelector(selectCurrentUser);

  // "Projetos" fica marcado na lista e no detalhe; o /projects/new marca o "Novo".
  const isNewProject = pathname === NEW_PROJECT_PATH;
  const isProjects = pathname.startsWith("/projects") && !isNewProject;
  const isAccount = pathname.startsWith("/account");

  const desktopLinkClasses = (active: boolean) =>
    `flex h-full items-center gap-2 border-b-2 px-1 text-sm ${active ? "border-foreground font-semibold" : "border-transparent text-muted-foreground hover:text-foreground"}`;

  const mobileTabClasses = (active: boolean) =>
    `flex flex-col items-center gap-1 border-t-2 pt-2 text-xs ${active ? "border-foreground font-semibold" : "border-transparent text-muted-foreground"}`;

  return (
    <div className="min-h-screen">
      {/* Celular: cabeçalho fino só com a marca; a navegação fica na barra de baixo. */}
      <header className="border-b bg-card px-4 py-3 md:hidden">
        <p className="text-lg font-bold">Permission SaaS</p>
      </header>

      {/* A partir do md: a marca, os links e a conta no mesmo cabeçalho. */}
      <header className="border-b bg-card max-md:hidden">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
          <p className="text-lg font-bold">Permission SaaS</p>
          <nav className="flex h-full gap-6" aria-label="Principal">
            <Link to="/projects" className={desktopLinkClasses(isProjects)}>
              <Folder aria-hidden="true" />
              Projetos
            </Link>
            <Link
              to={NEW_PROJECT_PATH}
              className={desktopLinkClasses(isNewProject)}
            >
              <Plus aria-hidden="true" />
              Novo projeto
            </Link>
          </nav>
          <Link
            to="/account"
            className="ml-auto flex size-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold"
            aria-label={`Conta de ${currentUser?.name ?? ""}`}
          >
            {initialsOf(currentUser?.name)}
          </Link>
        </div>
      </header>

      {/* O espaço embaixo, no celular, é o da barra fixa. */}
      <main className="pb-24 md:pb-0">
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>

      {/* Celular: a barra de baixo, com o "Novo" em destaque no meio. */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t bg-card pb-2 md:hidden"
        aria-label="Principal"
      >
        <Link to="/projects" className={mobileTabClasses(isProjects)}>
          <Folder className="size-6" aria-hidden="true" />
          Projetos
        </Link>
        <Link to={NEW_PROJECT_PATH} className={mobileTabClasses(isNewProject)}>
          <span className="flex h-7 w-11 items-center justify-center rounded-xs bg-primary text-primary-foreground">
            <Plus className="size-5" weight="bold" aria-hidden="true" />
          </span>
          Novo
        </Link>
        <Link to="/account" className={mobileTabClasses(isAccount)}>
          <User className="size-6" aria-hidden="true" />
          Conta
        </Link>
      </nav>
    </div>
  );
}
