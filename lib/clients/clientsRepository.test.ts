import { listClients, createClient, createProject, addComment, getClient } from "./clientsRepository";

const UID = "user-1";

beforeEach(() => localStorage.clear());

test("starts empty", () => {
  expect(listClients(UID)).toEqual([]);
});

test("createClient adds a client with no projects", () => {
  const client = createClient(UID, "Acme");
  expect(client.name).toBe("Acme");
  expect(client.projects).toEqual([]);
  expect(listClients(UID)).toHaveLength(1);
});

test("createProject adds a project under the given client", () => {
  const client = createClient(UID, "Acme");
  const project = createProject(UID, client.id, "Chatbot soporte");
  expect(getClient(UID, client.id)!.projects).toEqual([{ ...project }]);
});

test("addComment appends a comment to the given project", () => {
  const client = createClient(UID, "Acme");
  const project = createProject(UID, client.id, "Chatbot soporte");
  addComment(UID, client.id, project.id, "Primera reunión hecha");
  const stored = getClient(UID, client.id)!.projects.find((p) => p.id === project.id)!;
  expect(stored.comments).toHaveLength(1);
  expect(stored.comments[0].text).toBe("Primera reunión hecha");
});

test("falls back to an empty list when localStorage holds invalid JSON", () => {
  localStorage.setItem(`crm.clients.${UID}`, "{not valid json");
  expect(listClients(UID)).toEqual([]);
});

test("falls back to an empty list when stored clients are missing required fields", () => {
  localStorage.setItem(`crm.clients.${UID}`, JSON.stringify([{ id: "1", name: "Acme" }]));
  expect(listClients(UID)).toEqual([]);
});

test("falls back to an empty list when a stored entry is not an object", () => {
  localStorage.setItem(`crm.clients.${UID}`, JSON.stringify([null]));
  expect(listClients(UID)).toEqual([]);
});

test("keeps each user's clients separate", () => {
  createClient(UID, "Acme");
  expect(listClients("user-2")).toEqual([]);
  expect(listClients(UID)).toHaveLength(1);
});
