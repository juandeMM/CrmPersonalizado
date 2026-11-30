"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useClientsStore } from "@/lib/clients/useClientsStore";
import { AddCommentForm } from "@/components/clientes/AddCommentForm";
import { CommentThread } from "@/components/clientes/CommentThread";

export default function ProyectoDetailPage() {
  const { clientId, projectId } = useParams<{ clientId: string; projectId: string }>();
  const { clients, addComment } = useClientsStore();
  const client = clients.find((c) => c.id === clientId);
  const project = client?.projects.find((p) => p.id === projectId);

  if (!client || !project) {
    return (
      <div className="flex flex-col gap-4">
        <p>Proyecto no encontrado.</p>
        <Link href="/app/clientes" className="underline">
          Volver a clientes
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href={`/app/clientes/${clientId}`} className="text-sm text-muted-foreground underline">
          {client.name}
        </Link>
        <h1 className="text-2xl font-semibold">{project.name}</h1>
      </div>
      <AddCommentForm onAdd={(text) => addComment(clientId, projectId, text)} />
      <CommentThread comments={project.comments} />
    </div>
  );
}
