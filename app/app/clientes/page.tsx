"use client";

import { useClientsStore } from "@/lib/clients/useClientsStore";
import { AddClientDialog } from "@/components/clientes/AddClientDialog";
import { ClientList } from "@/components/clientes/ClientList";

export default function ClientesPage() {
  const { clients, createClient } = useClientsStore();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Clientes</h1>
        <AddClientDialog onCreate={createClient} />
      </div>
      <ClientList clients={clients} />
    </div>
  );
}
