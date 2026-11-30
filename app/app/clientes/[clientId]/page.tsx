"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useClientsStore } from "@/lib/clients/useClientsStore";
import { AddProjectDialog } from "@/components/clientes/AddProjectDialog";
import { ProjectList } from "@/components/clientes/ProjectList";

export default function ClienteDetailPage() {
  const { clientId } = useParams<{ clientId: string }>();
  const { clients, createProject } = useClientsStore();
  const client = clients.find((c) => c.id === clientId);

  if (!client) {
    return (
      <div className="flex flex-col gap-4">
        <p>Cliente no encontrado.</p>
        <Link href="/app/clientes" className="underline">
          Volver a clientes
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{client.name}</h1>
        <AddProjectDialog onCreate={(name) => createProject(clientId, name)} />
      </div>
      <ProjectList clientId={clientId} projects={client.projects} />
    </div>
  );
}
