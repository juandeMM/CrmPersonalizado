import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Client } from "@/lib/clients/types";

export function ClientList({ clients }: { clients: Client[] }) {
  if (clients.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardDescription>Todavía no tienes clientes.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {clients.map((client) => (
        <Link key={client.id} href={`/app/clientes/${client.id}`}>
          <Card className="transition-colors hover:bg-muted/50">
            <CardHeader>
              <CardTitle>{client.name}</CardTitle>
              <CardDescription>
                {client.projects.length}{" "}
                {client.projects.length === 1 ? "proyecto" : "proyectos"}
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}
