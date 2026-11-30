import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Project } from "@/lib/clients/types";

export function ProjectList({
  clientId,
  projects,
}: {
  clientId: string;
  projects: Project[];
}) {
  if (projects.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardDescription>Todavía no tienes proyectos.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Link key={project.id} href={`/app/clientes/${clientId}/${project.id}`}>
          <Card className="transition-colors hover:bg-muted/50">
            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
              <CardDescription>
                {project.comments.length}{" "}
                {project.comments.length === 1 ? "comentario" : "comentarios"}
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}
