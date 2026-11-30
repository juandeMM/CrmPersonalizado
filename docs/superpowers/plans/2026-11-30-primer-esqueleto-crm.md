# Primer esqueleto del CRM Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first navigable version of the CRM: a public landing page, Firebase email/password
authentication (login + signup) against the existing `mkthacker-crm` Firebase project, and — once
authenticated — an app shell with a sidebar whose first tab, "Clientes", supports creating clients,
creating projects under a client, and adding comments under a project, all persisted client-side in
`localStorage` (no backend database yet).

**Architecture:** Next.js (App Router) + TypeScript, UI built from shadcn/ui components installed from
scratch. Firebase Auth is wrapped in a React context (`AuthProvider`) that every protected route reads
via a `useRequireAuth` guard. Client/project/comment data lives behind a small repository module
(`clientsRepository`) that persists to `localStorage`; a React hook (`useClientsStore`) is the only way
UI components touch that data, so swapping the repository for Firestore later touches one file, not the
UI.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Firebase JS SDK
v10+ (Auth), react-hook-form + zod for forms, Vitest + @testing-library/react + jsdom for tests.

**Spec:** [docs/superpowers/specs/2026-11-30-primer-esqueleto-crm-design.md](../specs/2026-11-30-primer-esqueleto-crm-design.md)

## Global Constraints

- Language: TypeScript everywhere (no `.js`/`.jsx` source files).
- Framework: Next.js with React, App Router (not Pages Router).
- UI: shadcn/ui, installed and documented in the README (per explicit requirement).
- Backend/auth: Firebase, using the existing Firebase project `mkthacker-crm`; register a new Web app in
  that project and use its SDK config.
- Auth method: Email/password only (Firebase Authentication).
- No Firestore or any other database yet — client/project/comment data is `localStorage`-only.
- No secrets committed: only the public Firebase Web SDK config goes in the repo (per `AGENTS.md`); no
  service-account keys, no `.env` with real secrets.
- Two distinct auth pages: Login (sign in) and Registro/Sign Up (create account) — not two copies of the
  same page.
- App name stays the repo's generic name; do not use "gestoriauto" anywhere in copy.

## Review Focus

- Empty state: a brand-new account has zero clients — the Clientes list must show a clear empty state,
  not an error or a blank screen (Task 11).
- Auth errors: wrong password, unknown email, or "email already in use" on signup must show a clear
  Spanish message, never a raw Firebase error code like `auth/invalid-credential` (Tasks 4, 6, 7).
- Direct deep link to a protected route (`/app/clientes`) while logged out must redirect to `/login`
  without flashing protected content (Task 8).
- Corrupted or hand-edited `localStorage` data (invalid JSON, wrong shape) must not crash the app — it
  should fall back to an empty dataset (Task 9).
- Submitting "Add project" / "Add comment" with empty or whitespace-only text must be rejected by
  validation, never create a blank entry (Tasks 12, 13).

---

## Task 1: Scaffold Next.js + TypeScript + test harness

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- Create: `vitest.config.ts`, `vitest.setup.ts`
- Test: `app/page.test.tsx`

**Interfaces:**
- Produces: a working `npm run dev`, `npm run build`, `npm run lint`, `npm run test` pipeline that every later task relies on.

- [ ] **Step 1: Scaffold the project**

Run: `npx create-next-app@latest . --typescript --eslint --tailwind --app --src-dir=false --import-alias "@/*" --yes`
(run inside the existing repo directory; it must not touch `.git`, `AGENTS.md`, `Planning/`, `research_notes/`, `docs/`)

- [ ] **Step 2: Add test tooling**

Run: `npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitejs/plugin-react`

Add an npm script `"test": "vitest run"` to `package.json`.

- [ ] **Step 3: Configure Vitest**

Create `vitest.config.ts` (React plugin, `environment: "jsdom"`, `setupFiles: ["./vitest.setup.ts"]`) and
`vitest.setup.ts` (`import "@testing-library/jest-dom"`).

- [ ] **Step 4: Write the failing smoke test**

```tsx
// app/page.test.tsx
import { render, screen } from "@testing-library/react";
import Page from "./page";

test("renders the landing page without crashing", () => {
  render(<Page />);
  expect(screen.getByRole("main")).toBeInTheDocument();
});
```

- [ ] **Step 5: Run test to verify it fails**

Run: `npm run test`
Expected: FAIL (default `create-next-app` page has no `role="main"` element, or file doesn't match yet)

- [ ] **Step 6: Make it pass minimally**

Edit `app/page.tsx` so its root element is `<main>...</main>` (content can still be the default
placeholder — Task 5 replaces it with the real landing page).

- [ ] **Step 7: Run test to verify it passes**

Run: `npm run test`
Expected: PASS

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js + TypeScript app with Vitest test harness"
```

---

## Task 2: Install and document shadcn/ui

**Files:**
- Modify: `components.json` (created by shadcn init), `app/globals.css`, `tailwind.config.ts`
- Modify: `README.md`
- Create: `components/ui/*` (generated by the shadcn CLI — button, card, input, label, separator, avatar, dialog, form, textarea, sidebar, sonner)

**Interfaces:**
- Produces: `components/ui/button.tsx`, `card.tsx`, `input.tsx`, `label.tsx`, `separator.tsx`, `avatar.tsx`,
  `dialog.tsx`, `form.tsx`, `textarea.tsx`, `sidebar.tsx`, `sonner.tsx` — every later UI task imports from
  `@/components/ui/*`.

- [ ] **Step 1: Initialize shadcn**

Run: `npx shadcn@latest init` (defaults: TypeScript yes, base color neutral, CSS variables yes)

- [ ] **Step 2: Add the base components this plan needs**

Run: `npx shadcn@latest add button card input label separator avatar dialog form textarea sidebar sonner`

- [ ] **Step 3: Verify the project still builds**

Run: `npm run build`
Expected: build succeeds with no type errors.

- [ ] **Step 4: Document shadcn in the README**

Add a "UI: shadcn/ui" section to `README.md` explaining it's installed via the shadcn CLI, where
generated components live (`components/ui/`), and the command to add a new one
(`npx shadcn@latest add <component>`).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: install shadcn/ui and document it in the README"
```

---

## Task 3: Register a Firebase Web app in `mkthacker-crm` and wire the SDK config

**Files:**
- Create: `lib/firebase/config.ts`, `lib/firebase/client.ts`
- Test: `lib/firebase/config.test.ts`

**Interfaces:**
- Produces: `firebaseConfig: FirebaseOptions` (from `lib/firebase/config.ts`) and `getFirebaseApp(): FirebaseApp`,
  `getFirebaseAuth(): Auth` (from `lib/firebase/client.ts`) — Task 4's `AuthProvider` imports `getFirebaseAuth`.

- [ ] **Step 1: Install the Firebase CLI if missing**

Check: `firebase --version`. If not found, run (Windows): `winget install --id Firebase.FirebaseCLI -e --accept-package-agreements --accept-source-agreements`
(fallback if that package id doesn't exist: `npm install -g firebase-tools`).

- [ ] **Step 2: Authenticate — PAUSE for the human partner**

Open an interactive terminal tab and run `firebase login`. **Stop and ask the user to complete the
browser login in that tab** (same pattern as the earlier `gh auth login` flow in this project). Do not
proceed until `firebase projects:list` shows `mkthacker-crm`.

- [ ] **Step 3: Register the web app**

Run: `firebase apps:create WEB "CRM Web" --project mkthacker-crm`
Note the returned App ID.

- [ ] **Step 4: Fetch its SDK config**

Run: `firebase apps:sdkconfig WEB <appId> --project mkthacker-crm`

- [ ] **Step 5: Write the failing test**

```ts
// lib/firebase/config.test.ts
import { firebaseConfig } from "./config";

test("exposes a complete Firebase web config", () => {
  expect(firebaseConfig.projectId).toBe("mkthacker-crm");
  expect(firebaseConfig.apiKey).toBeTruthy();
  expect(firebaseConfig.appId).toBeTruthy();
});
```

- [ ] **Step 6: Run test to verify it fails**

Run: `npm run test -- lib/firebase/config.test.ts`
Expected: FAIL (`config.ts` doesn't exist yet)

- [ ] **Step 7: Implement `firebaseConfig` in `lib/firebase/config.ts`**

Paste the exact values returned in Step 4 into a `FirebaseOptions` object (this is the public web SDK
config — safe to commit per `AGENTS.md`). Also implement `getFirebaseApp(): FirebaseApp` and
`getFirebaseAuth(): Auth` in `lib/firebase/client.ts`, using `initializeApp`/`getApps` from `firebase/app`
and `getAuth` from `firebase/auth`, guarding against re-initializing on hot reload.

- [ ] **Step 8: Run test to verify it passes**

Run: `npm run test -- lib/firebase/config.test.ts`
Expected: PASS

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: register Firebase web app in mkthacker-crm and wire the SDK config"
```

---

## Task 4: Auth context, error mapping, and sign in/up/out

**Files:**
- Create: `lib/auth/mapFirebaseAuthError.ts`, `lib/auth/AuthContext.tsx`, `lib/auth/useRequireAuth.ts`
- Test: `lib/auth/mapFirebaseAuthError.test.ts`

**Interfaces:**
- Consumes: `getFirebaseAuth()` from Task 3.
- Produces: `mapFirebaseAuthError(code: string): string`; `AuthProvider` (React component) and
  `useAuth(): { user: User | null; loading: boolean; signIn(email, password): Promise<void>;
  signUp(email, password): Promise<void>; signOut(): Promise<void> }` from `AuthContext.tsx` — consumed by
  Tasks 6, 7, 8. `useRequireAuth(): { user: User | null; loading: boolean }` from `useRequireAuth.ts` —
  consumed by Task 8.

- [ ] **Step 1: Write the failing test for error mapping**

```ts
// lib/auth/mapFirebaseAuthError.test.ts
import { mapFirebaseAuthError } from "./mapFirebaseAuthError";

test.each([
  ["auth/invalid-credential", "Email o contraseña incorrectos."],
  ["auth/email-already-in-use", "Ya existe una cuenta con ese email."],
  ["auth/weak-password", "La contraseña debe tener al menos 6 caracteres."],
  ["auth/something-unmapped", "No se pudo completar la operación. Inténtalo de nuevo."],
])("maps %s to a Spanish message", (code, expected) => {
  expect(mapFirebaseAuthError(code)).toBe(expected);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- lib/auth/mapFirebaseAuthError.test.ts`
Expected: FAIL (module not defined)

- [ ] **Step 3: Implement `mapFirebaseAuthError(code: string): string`**

A lookup table for the four codes above plus a default fallback string.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- lib/auth/mapFirebaseAuthError.test.ts`
Expected: PASS

- [ ] **Step 5: Implement `AuthContext.tsx`**

`AuthProvider` subscribes to `onAuthStateChanged(getFirebaseAuth(), ...)` on mount, exposes `user`/`loading`
state, and `signIn`/`signUp`/`signOut` wrapping `signInWithEmailAndPassword`,
`createUserWithEmailAndPassword`, `signOut` from `firebase/auth`, catching errors and re-throwing
`new Error(mapFirebaseAuthError(error.code))` so callers can show `error.message` directly.

- [ ] **Step 6: Implement `useRequireAuth.ts`**

Thin hook on top of `useAuth()` that returns `{ user, loading }` unchanged — kept as its own module so
Task 8's layout and any future protected route import one small, obviously-named thing.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add Firebase AuthContext with Spanish error mapping"
```

---

## Task 5: Landing page

**Files:**
- Modify: `app/page.tsx`
- Test: `app/page.test.tsx` (extend the one from Task 1)

**Interfaces:**
- Consumes: shadcn `Button`, `Card` from Task 2.

- [ ] **Step 1: Write the failing test**

```tsx
test("landing page links to login and signup", () => {
  render(<Page />);
  expect(screen.getByRole("link", { name: /iniciar sesión/i })).toHaveAttribute("href", "/login");
  expect(screen.getByRole("link", { name: /crear cuenta/i })).toHaveAttribute("href", "/signup");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- app/page.test.tsx`
Expected: FAIL

- [ ] **Step 3: Build the landing page**

Hero section (headline + one-paragraph pitch for "CRM para agencias de IA", generic marketing copy — do
not invent features beyond what's in `Planning/`), a short "qué vas a poder hacer" section (3 feature
cards drawn loosely from `Planning/01-funcionalidades-clave.md`, written as present/future copy, not as
already-built claims), and two CTAs using shadcn `Button` wrapped in Next.js `Link`: "Iniciar sesión" →
`/login`, "Crear cuenta" → `/signup`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- app/page.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: build the public landing page"
```

---

## Task 6: Login page

**Files:**
- Create: `app/login/page.tsx`, `components/auth/LoginForm.tsx`
- Test: `components/auth/LoginForm.test.tsx`

**Interfaces:**
- Consumes: `useAuth()` from Task 4; shadcn `Form`, `Input`, `Button`, `Card` from Task 2.
- Produces: nothing other tasks import (leaf page).

- [ ] **Step 1: Write the failing tests**

```tsx
// components/auth/LoginForm.test.tsx
test("shows validation errors on empty submit", async () => {
  render(<LoginForm />);
  await userEvent.click(screen.getByRole("button", { name: /iniciar sesión/i }));
  expect(await screen.findByText(/email.*requerido/i)).toBeInTheDocument();
});

test("shows the mapped error message when signIn rejects", async () => {
  vi.spyOn(authContext, "useAuth").mockReturnValue({
    ...defaultAuthContextValue,
    signIn: vi.fn().mockRejectedValue(new Error("Email o contraseña incorrectos.")),
  });
  render(<LoginForm />);
  await userEvent.type(screen.getByLabelText(/email/i), "a@a.com");
  await userEvent.type(screen.getByLabelText(/contraseña/i), "123456");
  await userEvent.click(screen.getByRole("button", { name: /iniciar sesión/i }));
  expect(await screen.findByText("Email o contraseña incorrectos.")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm run test -- components/auth/LoginForm.test.tsx`
Expected: FAIL (component doesn't exist)

- [ ] **Step 3: Implement `LoginForm`**

react-hook-form + zod schema (`email: z.string().email()`, `password: z.string().min(1)`), shadcn `Form`
components for field/label/message, calls `useAuth().signIn(email, password)` on submit, shows
`error.message` in a shadcn-styled alert area on rejection, redirects to `/app/clientes` on success
(`useRouter().push`).

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm run test -- components/auth/LoginForm.test.tsx`
Expected: PASS

- [ ] **Step 5: Wire up `app/login/page.tsx`**

Renders `LoginForm` inside a centered shadcn `Card`, with a link to `/signup` ("¿No tienes cuenta? Crear
cuenta").

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add login page with Firebase email/password sign in"
```

---

## Task 7: Signup (Registro) page

**Files:**
- Create: `app/signup/page.tsx`, `components/auth/SignupForm.tsx`
- Test: `components/auth/SignupForm.test.tsx`

**Interfaces:**
- Consumes: `useAuth()` from Task 4; shadcn `Form`, `Input`, `Button`, `Card` from Task 2.

- [ ] **Step 1: Write the failing tests**

```tsx
test("shows validation error when password is shorter than 6 chars", async () => {
  render(<SignupForm />);
  await userEvent.type(screen.getByLabelText(/email/i), "a@a.com");
  await userEvent.type(screen.getByLabelText(/contraseña/i), "123");
  await userEvent.click(screen.getByRole("button", { name: /crear cuenta/i }));
  expect(await screen.findByText(/al menos 6 caracteres/i)).toBeInTheDocument();
});

test("shows the mapped error when signUp rejects with email-already-in-use", async () => {
  vi.spyOn(authContext, "useAuth").mockReturnValue({
    ...defaultAuthContextValue,
    signUp: vi.fn().mockRejectedValue(new Error("Ya existe una cuenta con ese email.")),
  });
  render(<SignupForm />);
  await userEvent.type(screen.getByLabelText(/email/i), "a@a.com");
  await userEvent.type(screen.getByLabelText(/contraseña/i), "123456");
  await userEvent.click(screen.getByRole("button", { name: /crear cuenta/i }));
  expect(await screen.findByText("Ya existe una cuenta con ese email.")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm run test -- components/auth/SignupForm.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement `SignupForm`**

Same shape as `LoginForm` (Task 6) with `password: z.string().min(6, "La contraseña debe tener al menos 6
caracteres")`, calls `useAuth().signUp(email, password)`, redirects to `/app/clientes` on success.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm run test -- components/auth/SignupForm.test.tsx`
Expected: PASS

- [ ] **Step 5: Wire up `app/signup/page.tsx`**

Renders `SignupForm` inside a centered shadcn `Card`, with a link to `/login` ("¿Ya tienes cuenta? Iniciar
sesión").

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add signup page with Firebase email/password registration"
```

---

## Task 8: Protected app shell (sidebar layout + auth guard)

**Files:**
- Create: `app/app/layout.tsx`, `components/app-shell/AppSidebar.tsx`
- Modify: `app/layout.tsx` (wrap with `AuthProvider` from Task 4)
- Test: `app/app/layout.test.tsx`

**Interfaces:**
- Consumes: `useRequireAuth()` from Task 4; shadcn `Sidebar` family (`SidebarProvider`, `Sidebar`,
  `SidebarContent`, `SidebarMenu*`) from Task 2.
- Produces: the `/app` route group shell that Tasks 11–13's pages render inside (via Next.js nested
  layout — they need no further wiring beyond living under `app/app/clientes/...`).

- [ ] **Step 1: Write the failing test**

```tsx
// app/app/layout.test.tsx
test("redirects to /login when there is no authenticated user", () => {
  vi.spyOn(authContext, "useRequireAuth").mockReturnValue({ user: null, loading: false });
  const push = vi.fn();
  vi.spyOn(navigation, "useRouter").mockReturnValue({ push } as any);
  render(<AppLayout><div>secret</div></AppLayout>);
  expect(push).toHaveBeenCalledWith("/login");
  expect(screen.queryByText("secret")).not.toBeInTheDocument();
});

test("renders children and the sidebar when authenticated", () => {
  vi.spyOn(authContext, "useRequireAuth").mockReturnValue({ user: { email: "a@a.com" } as any, loading: false });
  render(<AppLayout><div>secret</div></AppLayout>);
  expect(screen.getByText("secret")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /clientes/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm run test -- app/app/layout.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement `AppSidebar`**

shadcn `Sidebar` with one nav item so far: "Clientes" → `/app/clientes` (highlighted active via
`usePathname()`), plus a footer showing the user's email and a "Cerrar sesión" button calling
`useAuth().signOut()` then redirecting to `/`. Structured so a later task can add more `SidebarMenuItem`s
without touching this task's code.

- [ ] **Step 4: Implement `app/app/layout.tsx`**

While `loading` is true, render nothing (or a minimal spinner). Once resolved: if `user` is `null`,
`router.push("/login")` and render nothing; otherwise render `<SidebarProvider><AppSidebar />
<main>{children}</main></SidebarProvider>`.

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm run test -- app/app/layout.test.tsx`
Expected: PASS

- [ ] **Step 6: Wrap the root layout with `AuthProvider`**

Edit `app/layout.tsx` so `<body>` content is wrapped in `<AuthProvider>...</AuthProvider>` — every route,
protected or not, can call `useAuth()`.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add protected app shell with sidebar and auth guard"
```

---

## Task 9: Clients repository (localStorage-backed)

**Files:**
- Create: `lib/clients/types.ts`, `lib/clients/clientsRepository.ts`
- Test: `lib/clients/clientsRepository.test.ts`

**Interfaces:**
- Produces: types `Client { id: string; name: string; projects: Project[] }`,
  `Project { id: string; name: string; comments: Comment[] }`,
  `Comment { id: string; text: string; createdAt: string }` (all in `types.ts`); and from
  `clientsRepository.ts`: `listClients(): Client[]`, `createClient(name: string): Client`,
  `createProject(clientId: string, name: string): Project`,
  `addComment(clientId: string, projectId: string, text: string): Comment`,
  `getClient(clientId: string): Client | undefined`. Consumed by Task 10's `useClientsStore`.

- [ ] **Step 1: Write the failing tests**

```ts
// lib/clients/clientsRepository.test.ts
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm run test -- lib/clients/clientsRepository.test.ts`
Expected: FAIL (module not defined)

- [ ] **Step 3: Implement the types and repository**

Storage key `"crm.clients"`, JSON array of `Client`. `listClients` reads+parses, returning `[]` on
missing key or a `JSON.parse` failure (wrap in try/catch). Every mutating function reads the full list,
mutates the in-memory structure, writes it back with `JSON.stringify`, and returns the created entity.
IDs via `crypto.randomUUID()`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm run test -- lib/clients/clientsRepository.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add localStorage-backed clients/projects/comments repository"
```

---

## Task 10: `useClientsStore` hook

**Files:**
- Create: `lib/clients/useClientsStore.ts`
- Test: `lib/clients/useClientsStore.test.ts`

**Interfaces:**
- Consumes: every function from Task 9's `clientsRepository`.
- Produces: `useClientsStore(): { clients: Client[]; createClient(name: string): void;
  createProject(clientId: string, name: string): void; addComment(clientId: string, projectId: string,
  text: string): void }` — consumed by Tasks 11, 12, 13.

- [ ] **Step 1: Write the failing test**

```ts
// lib/clients/useClientsStore.test.ts
import { renderHook, act } from "@testing-library/react";
import { useClientsStore } from "./useClientsStore";

beforeEach(() => localStorage.clear());

test("createClient updates the returned clients array", () => {
  const { result } = renderHook(() => useClientsStore());
  expect(result.current.clients).toEqual([]);
  act(() => result.current.createClient("Acme"));
  expect(result.current.clients).toHaveLength(1);
  expect(result.current.clients[0].name).toBe("Acme");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- lib/clients/useClientsStore.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement `useClientsStore`**

`useState<Client[]>(() => listClients())` seeded on mount; each exposed action calls the matching
repository function then re-reads `listClients()` into state (simplest correct approach — no need for
optimistic updates at this scale).

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- lib/clients/useClientsStore.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add useClientsStore hook over the clients repository"
```

---

## Task 11: Clientes list page (`/app/clientes`)

**Files:**
- Create: `app/app/clientes/page.tsx`, `components/clientes/ClientList.tsx`, `components/clientes/AddClientDialog.tsx`
- Test: `components/clientes/ClientList.test.tsx`

**Interfaces:**
- Consumes: `useClientsStore()` from Task 10; shadcn `Card`, `Dialog`, `Form`, `Input`, `Button` from Task 2.
- Produces: nothing other tasks import (Task 12 links to it, not the reverse).

- [ ] **Step 1: Write the failing tests**

```tsx
test("shows an empty state when there are no clients", () => {
  render(<ClientList clients={[]} />);
  expect(screen.getByText(/todavía no tienes clientes/i)).toBeInTheDocument();
});

test("renders one card per client with a link to its detail page", () => {
  render(<ClientList clients={[{ id: "1", name: "Acme", projects: [] }]} />);
  expect(screen.getByRole("link", { name: /acme/i })).toHaveAttribute("href", "/app/clientes/1");
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm run test -- components/clientes/ClientList.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement `ClientList({ clients }: { clients: Client[] })`**

Empty state card with "Todavía no tienes clientes." when `clients.length === 0`; otherwise a grid of
shadcn `Card`s, each linking to `/app/clientes/[id]`, showing the client's name and project count.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm run test -- components/clientes/ClientList.test.tsx`
Expected: PASS

- [ ] **Step 5: Implement `AddClientDialog`**

shadcn `Dialog` + `Form` with one required `name` field (zod `z.string().trim().min(1, "El nombre es
obligatorio")`); on submit calls a passed-in `onCreate(name: string)` prop and closes the dialog.

- [ ] **Step 6: Wire up `app/app/clientes/page.tsx`**

Client component: reads `const { clients, createClient } = useClientsStore()`, renders
`<AddClientDialog onCreate={createClient} />` and `<ClientList clients={clients} />`.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add Clientes list page with empty state and add-client dialog"
```

---

## Task 12: Client detail page (`/app/clientes/[clientId]`)

**Files:**
- Create: `app/app/clientes/[clientId]/page.tsx`, `components/clientes/ProjectList.tsx`, `components/clientes/AddProjectDialog.tsx`
- Test: `components/clientes/ProjectList.test.tsx`, `components/clientes/AddProjectDialog.test.tsx`

**Interfaces:**
- Consumes: `useClientsStore()` from Task 10; shadcn `Card`, `Dialog`, `Form` from Task 2.

- [ ] **Step 1: Write the failing tests**

```tsx
// ProjectList.test.tsx
test("renders one card per project with a link to its detail page", () => {
  render(<ProjectList clientId="1" projects={[{ id: "p1", name: "Chatbot", comments: [] }]} />);
  expect(screen.getByRole("link", { name: /chatbot/i })).toHaveAttribute("href", "/app/clientes/1/p1");
});

// AddProjectDialog.test.tsx
test("rejects whitespace-only project names", async () => {
  const onCreate = vi.fn();
  render(<AddProjectDialog onCreate={onCreate} />);
  await userEvent.click(screen.getByRole("button", { name: /nuevo proyecto/i }));
  await userEvent.type(screen.getByLabelText(/nombre/i), "   ");
  await userEvent.click(screen.getByRole("button", { name: /crear/i }));
  expect(onCreate).not.toHaveBeenCalled();
  expect(await screen.findByText(/obligatorio/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm run test -- components/clientes/ProjectList.test.tsx components/clientes/AddProjectDialog.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement `ProjectList({ clientId, projects }: { clientId: string; projects: Project[] })`**

Same empty-state + card-grid pattern as Task 11's `ClientList`, linking to `/app/clientes/[clientId]/[projectId]`.

- [ ] **Step 4: Implement `AddProjectDialog({ onCreate }: { onCreate(name: string): void })`**

Same shape as `AddClientDialog` (Task 11), reusing the trimmed-non-empty zod rule.

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm run test -- components/clientes/ProjectList.test.tsx components/clientes/AddProjectDialog.test.tsx`
Expected: PASS

- [ ] **Step 6: Wire up `app/app/clientes/[clientId]/page.tsx`**

Reads `clientId` from route params, `const { clients, createProject } = useClientsStore()`, finds the
matching client (if missing, render a "Cliente no encontrado" message with a link back to
`/app/clientes`), renders the client's name as a heading, `<AddProjectDialog onCreate={(name) =>
createProject(clientId, name)} />`, and `<ProjectList clientId={clientId} projects={client.projects} />`.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add client detail page with project list and add-project dialog"
```

---

## Task 13: Project detail page — comments (`/app/clientes/[clientId]/[projectId]`)

**Files:**
- Create: `app/app/clientes/[clientId]/[projectId]/page.tsx`, `components/clientes/CommentThread.tsx`, `components/clientes/AddCommentForm.tsx`
- Test: `components/clientes/CommentThread.test.tsx`, `components/clientes/AddCommentForm.test.tsx`

**Interfaces:**
- Consumes: `useClientsStore()` from Task 10; shadcn `Card`, `Textarea`, `Form`, `Button` from Task 2.

- [ ] **Step 1: Write the failing tests**

```tsx
// CommentThread.test.tsx
test("shows an empty state when there are no comments", () => {
  render(<CommentThread comments={[]} />);
  expect(screen.getByText(/sin comentarios todavía/i)).toBeInTheDocument();
});

test("renders each comment's text", () => {
  render(<CommentThread comments={[{ id: "c1", text: "Primera reunión hecha", createdAt: new Date().toISOString() }]} />);
  expect(screen.getByText("Primera reunión hecha")).toBeInTheDocument();
});

// AddCommentForm.test.tsx
test("rejects empty comments and does not call onAdd", async () => {
  const onAdd = vi.fn();
  render(<AddCommentForm onAdd={onAdd} />);
  await userEvent.click(screen.getByRole("button", { name: /comentar/i }));
  expect(onAdd).not.toHaveBeenCalled();
});

test("calls onAdd with the trimmed text and clears the field", async () => {
  const onAdd = vi.fn();
  render(<AddCommentForm onAdd={onAdd} />);
  await userEvent.type(screen.getByLabelText(/comentario/i), "  Listo para producción  ");
  await userEvent.click(screen.getByRole("button", { name: /comentar/i }));
  expect(onAdd).toHaveBeenCalledWith("Listo para producción");
  expect(screen.getByLabelText(/comentario/i)).toHaveValue("");
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm run test -- components/clientes/CommentThread.test.tsx components/clientes/AddCommentForm.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement `CommentThread({ comments }: { comments: Comment[] })`**

Empty state "Sin comentarios todavía." when empty; otherwise a vertical list of shadcn `Card`s, each
showing `text` and a human-readable formatted `createdAt`, oldest first.

- [ ] **Step 4: Implement `AddCommentForm({ onAdd }: { onAdd(text: string): void })`**

shadcn `Textarea` + zod `z.string().trim().min(1)`; on valid submit calls `onAdd(trimmedText)` and resets
the field.

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm run test -- components/clientes/CommentThread.test.tsx components/clientes/AddCommentForm.test.tsx`
Expected: PASS

- [ ] **Step 6: Wire up `app/app/clientes/[clientId]/[projectId]/page.tsx`**

Reads `clientId`/`projectId` from route params, `const { clients, addComment } = useClientsStore()`,
finds the client then the project (render "Proyecto no encontrado" with a link back if missing), renders
the project name as heading, `<AddCommentForm onAdd={(text) => addComment(clientId, projectId, text)} />`,
and `<CommentThread comments={project.comments} />`.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add project detail page with comment thread"
```

---

## Task 14: Final docs, verification, and push

**Files:**
- Modify: `README.md`, `AGENTS.md`

**Interfaces:**
- None (final integration task).

- [ ] **Step 1: Correct `AGENTS.md`**

Change the "Sobre este proyecto" line from "CRM personalizado para agencias de viajes" to "CRM
personalizado para agencias de inteligencia artificial", matching the confirmed project scope.

- [ ] **Step 2: Write the README**

Cover: what this is, tech stack (Next.js, TypeScript, shadcn/ui — with the install/add commands from Task
2 — and Firebase), how to run it locally (`npm install`, `npm run dev`), how to run tests (`npm run
test`), and an explicit note that client/project/comment data lives in the browser's `localStorage` only
(no backend yet).

- [ ] **Step 3: Full verification**

Run, in order: `npm run lint`, `npm run build`, `npm run test`.
Expected: all three succeed with no errors.

- [ ] **Step 4: Manual smoke check**

Start `npm run dev`, open the app, sign up a test account, log in, create a client, create a project
under it, add a comment, reload the page, and confirm everything is still there (localStorage
persistence working end-to-end).

- [ ] **Step 5: Commit and push to main**

```bash
git add -A
git commit -m "docs: document the stack and fix the project description in AGENTS.md"
git push origin main
```
