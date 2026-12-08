import { Button, Checkbox, Input, Label, useDebounce } from "@/shared";
import { MagnifyingGlass, Plus } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link, Outlet } from "react-router";
import { listProjects } from "../api/projectApi";
import { projectKeys } from "../api/projectKeys";
import { LoadError } from "../components/LoadError";
import { ProjectList } from "../components/ProjectList";

export function ProjectListPage() {
  const [nameFilter, setNameFilter] = useState("");
  const [onlyActive, setOnlyActive] = useState(false);

  const debouncedNameFilter = useDebounce(nameFilter);

  // "Só ativos" desmarcado não filtra: a API recebe onlyActive só quando é true.
  const filters = {
    name: debouncedNameFilter,
    onlyActive: onlyActive || undefined,
  };

  const { isPending, isError, data, error } = useQuery({
    queryKey: projectKeys.list(filters),
    queryFn: ({ signal }) => listProjects(filters, signal),
  });

  const handleNameFilterChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setNameFilter(event.target.value);
  };

  const handleOnlyActiveChange = (checked: boolean | "indeterminate") => {
    setOnlyActive(checked === true);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 p-4 md:p-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Projetos</h1>
        <Button asChild size="lg" className="max-md:hidden">
          <Link to="new">
            <Plus weight="bold" aria-hidden="true" />
            Novo projeto
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative md:w-96">
          <MagnifyingGlass
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            className="h-11 pl-10"
            type="search"
            placeholder="Buscar por nome"
            aria-label="Buscar por nome"
            value={nameFilter}
            onChange={handleNameFilterChange}
            maxLength={120}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Checkbox
              id="onlyActive"
              checked={onlyActive}
              onCheckedChange={handleOnlyActiveChange}
            />
            <Label htmlFor="onlyActive" className="font-normal">
              Só ativos
            </Label>
          </div>
          {data && (
            <span className="text-sm text-muted-foreground">
              {data.length} {data.length === 1 ? "projeto" : "projetos"}
            </span>
          )}
        </div>
      </div>

      {isPending && <p className="text-muted-foreground">Carregando...</p>}

      {isError && (
        <LoadError
          title="Não foi possível carregar os projetos."
          error={error}
        />
      )}

      {data && <ProjectList projects={data} />}

      {/* /projects/new abre o sheet de criar por cima da lista. */}
      <Outlet />
    </div>
  );
}
