import type { Client, Comment, Project } from "./types";

const STORAGE_KEY = "crm.clients";

function readAll(): Client[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Client[]) : [];
  } catch {
    return [];
  }
}

function writeAll(clients: Client[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
}

export function listClients(): Client[] {
  return readAll();
}

export function getClient(clientId: string): Client | undefined {
  return readAll().find((client) => client.id === clientId);
}

export function createClient(name: string): Client {
  const client: Client = { id: crypto.randomUUID(), name, projects: [] };
  const clients = readAll();
  clients.push(client);
  writeAll(clients);
  return client;
}

export function createProject(clientId: string, name: string): Project {
  const project: Project = { id: crypto.randomUUID(), name, comments: [] };
  const clients = readAll();
  const client = clients.find((c) => c.id === clientId);
  if (!client) throw new Error(`Client ${clientId} not found`);
  client.projects.push(project);
  writeAll(clients);
  return project;
}

export function addComment(clientId: string, projectId: string, text: string): Comment {
  const comment: Comment = { id: crypto.randomUUID(), text, createdAt: new Date().toISOString() };
  const clients = readAll();
  const client = clients.find((c) => c.id === clientId);
  const project = client?.projects.find((p) => p.id === projectId);
  if (!client || !project) throw new Error(`Project ${projectId} not found for client ${clientId}`);
  project.comments.push(comment);
  writeAll(clients);
  return comment;
}
