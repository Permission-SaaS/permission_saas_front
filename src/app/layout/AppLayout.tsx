import { AccountMenu } from "@/modules/identity";
import { ErrorBoundary } from "@/shared";
import { FolderIcon, PlusIcon, UserIcon } from "@phosphor-icons/react";
import { Link, Outlet, useLocation } from "react-router";

const NEW_PROJECT_PATH = "/projects/new";

export function AppLayout() {
  const { pathname } = useLocation();

  // "Projetos" fica marcado na lista e no detalhe; o /projects/new marca o "Novo".
  const isNewProject = pathname === NEW_PROJECT_PATH;
  const isProjects = pathname.startsWith("/projects") && !isNewProject;
  const isAccount = pathname.startsWith("/account");

  // No celular, o detalhe de um projeto tem o próprio cabeçalho, com ← e o nome (mockup 13).
  const isProjectDetail = /^\/projects\/(?!new$)[^/]+/.test(pathname);

  const desktopLinkClasses = (active: boolean) =>
    `flex h-full items-center gap-2 border-b-2 px-1 text-sm ${active ? "border-foreground font-semibold" : "border-transparent text-muted-foreground hover:text-foreground"}`;

  // O traço da aba ativa é curto, do tamanho do ícone, como no mockup.
  const mobileTabClasses = (active: boolean) =>
    `relative flex flex-col items-center gap-1 pt-2 text-xs before:absolute before:top-0 before:h-0.5 before:w-16 ${active ? "font-semibold before:bg-foreground" : "text-muted-foreground"}`;

  return (
    <div className="min-h-screen">
      {/* Celular: cabeçalho fino só com a marca; a navegação fica na barra de baixo. */}
      {!isProjectDetail && (
        <header className="border-b bg-card px-4 py-3 md:hidden">
          <p className="text-lg font-bold">Permission SaaS</p>
        </header>
      )}

      {/* A partir do md: a marca, os links e a conta no mesmo cabeçalho. */}
      <header className="border-b bg-card max-md:hidden">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
          <p className="text-lg font-bold">Permission SaaS</p>
          <nav className="flex h-full gap-6" aria-label="Principal">
            <Link to="/projects" className={desktopLinkClasses(isProjects)}>
              <FolderIcon aria-hidden="true" />
              Projetos
            </Link>
            <Link
              to={NEW_PROJECT_PATH}
              className={desktopLinkClasses(isNewProject)}
            >
              <PlusIcon aria-hidden="true" />
              Novo projeto
            </Link>
          </nav>
          <div className="ml-auto">
            <AccountMenu />
          </div>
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
          <FolderIcon className="size-6" aria-hidden="true" />
          Projetos
        </Link>
        <Link to={NEW_PROJECT_PATH} className={mobileTabClasses(isNewProject)}>
          <span className="flex h-7 w-11 items-center justify-center rounded-xs bg-primary text-primary-foreground">
            <PlusIcon className="size-5" weight="bold" aria-hidden="true" />
          </span>
          Novo
        </Link>
        <Link to="/account" className={mobileTabClasses(isAccount)}>
          <UserIcon className="size-6" aria-hidden="true" />
          Conta
        </Link>
      </nav>
    </div>
  );
}
