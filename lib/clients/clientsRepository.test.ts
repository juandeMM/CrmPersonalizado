import { listClients, createClient, createProject, addComment, getClient } from "./clientsRepository";

beforeEach(() => localStorage.clear());

test("starts empty", () => {
  expect(listClients()).toEqual([]);
});

test("createClient adds a client with no projects", () => {
  const client = createClient("Acme");
  expect(client.name).toBe("Acme");
  expect(client.projects).toEqual([]);
  expect(listClients()).toHaveLength(1);
});

test("createProject adds a project under the given client", () => {
  const client = createClient("Acme");
  const project = createProject(client.id, "Chatbot soporte");
  expect(getClient(client.id)!.projects).toEqual([{ ...project }]);
});

test("addComment appends a comment to the given project", () => {
  const client = createClient("Acme");
  const project = createProject(client.id, "Chatbot soporte");
  addComment(client.id, project.id, "Primera reunión hecha");
  const stored = getClient(client.id)!.projects.find((p) => p.id === project.id)!;
  expect(stored.comments).toHaveLength(1);
  expect(stored.comments[0].text).toBe("Primera reunión hecha");
});

test("falls back to an empty list when localStorage holds invalid JSON", () => {
  localStorage.setItem("crm.clients", "{not valid json");
  expect(listClients()).toEqual([]);
});
