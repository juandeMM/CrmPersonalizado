"use client";

import { useState } from "react";
import type { Client } from "./types";
import {
  listClients,
  createClient as createClientInRepo,
  createProject as createProjectInRepo,
  addComment as addCommentInRepo,
} from "./clientsRepository";

export function useClientsStore() {
  const [clients, setClients] = useState<Client[]>(() => listClients());

  function createClient(name: string) {
    createClientInRepo(name);
    setClients(listClients());
  }

  function createProject(clientId: string, name: string) {
    createProjectInRepo(clientId, name);
    setClients(listClients());
  }

  function addComment(clientId: string, projectId: string, text: string) {
    addCommentInRepo(clientId, projectId, text);
    setClients(listClients());
  }

  return { clients, createClient, createProject, addComment };
}
