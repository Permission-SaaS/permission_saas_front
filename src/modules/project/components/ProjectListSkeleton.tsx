import { Card, CardContent, Skeleton } from "@/shared";

const PLACEHOLDERS = [1, 2, 3];

// Os cards "fantasma" enquanto a lista carrega (mockup 09).
export function ProjectListSkeleton() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">Carregando projetos...</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDERS.map((placeholder) => (
          <Card key={placeholder}>
            <CardContent className="space-y-3">
              <div className="flex justify-between gap-4">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-5 w-16" />
              </div>
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
