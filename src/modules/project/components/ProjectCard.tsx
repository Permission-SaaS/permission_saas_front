import { Card, CardContent } from "@/shared";
import { Link } from "react-router";
import type { Project } from "../types";
import { describeUsage } from "../utils/describeUsage";
import { ProjectStatusBadge } from "./ProjectStatusBadge";

interface Props {
  project: Project;
}

// O card inteiro é o link para o detalhe.
export function ProjectCard({ project }: Props) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="block min-w-0 rounded-xs focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <Card className="h-full transition-colors hover:border-primary">
        <CardContent className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h2 className="min-w-0 truncate text-lg font-semibold">
              {project.name}
            </h2>
            <ProjectStatusBadge active={project.active} />
          </div>
          {project.description && (
            <p className="line-clamp-2 wrap-anywhere text-muted-foreground">
              {project.description}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {describeUsage(project)}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
