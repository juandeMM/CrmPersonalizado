import { z } from "zod";
import type { Client, Comment, Project } from "./types";

const commentSchema = z.object({
  id: z.string(),
  text: z.string(),
  createdAt: z.string(),
});

const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  comments: z.array(commentSchema),
});

const clientSchema = z.object({
  id: z.string(),
  name: z.string(),
  projects: z.array(projectSchema),
});

const clientsSchema = z.array(clientSchema);

function storageKey(uid: string): string {
  return `crm.clients.${uid}`;
}

function readAll(uid: string): Client[] {
  const raw = localStorage.getItem(storageKey(uid));
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    const result = clientsSchema.safeParse(parsed);
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

function writeAll(uid: string, clients: Client[]): void {
  localStorage.setItem(storageKey(uid), JSON.stringify(clients));
}

export function listClients(uid: string): Client[] {
  return readAll(uid);
}

export function getClient(uid: string, clientId: string): Client | undefined {
  return readAll(uid).find((client) => client.id === clientId);
}

export function createClient(uid: string, name: string): Client {
  const client: Client = { id: crypto.randomUUID(), name, projects: [] };
  const clients = readAll(uid);
  clients.push(client);
  writeAll(uid, clients);
  return client;
}

export function createProject(uid: string, clientId: string, name: string): Project {
  const project: Project = { id: crypto.randomUUID(), name, comments: [] };
  const clients = readAll(uid);
  const client = clients.find((c) => c.id === clientId);
  if (!client) throw new Error(`Client ${clientId} not found`);
  client.projects.push(project);
  writeAll(uid, clients);
  return project;
}

export function addComment(
  uid: string,
  clientId: string,
  projectId: string,
  text: string
): Comment {
  const comment: Comment = { id: crypto.randomUUID(), text, createdAt: new Date().toISOString() };
  const clients = readAll(uid);
  const client = clients.find((c) => c.id === clientId);
  const project = client?.projects.find((p) => p.id === projectId);
  if (!client || !project) throw new Error(`Project ${projectId} not found for client ${clientId}`);
  project.comments.push(comment);
  writeAll(uid, clients);
  return comment;
}
