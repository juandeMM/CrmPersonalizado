"use client";

import { useState } from "react";
import type { Client } from "./types";
import { useAuth } from "@/lib/auth/AuthContext";
import {
  listClients,
  createClient as createClientInRepo,
  createProject as createProjectInRepo,
  addComment as addCommentInRepo,
} from "./clientsRepository";

export function useClientsStore() {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [clients, setClients] = useState<Client[]>(() => (uid ? listClients(uid) : []));

  function refresh(currentUid: string) {
    setClients(listClients(currentUid));
  }

  function createClient(name: string) {
    if (!uid) return;
    createClientInRepo(uid, name);
    refresh(uid);
  }

  function createProject(clientId: string, name: string) {
    if (!uid) return;
    createProjectInRepo(uid, clientId, name);
    refresh(uid);
  }

  function addComment(clientId: string, projectId: string, text: string) {
    if (!uid) return;
    addCommentInRepo(uid, clientId, projectId, text);
    refresh(uid);
  }

  return { clients, createClient, createProject, addComment };
}
