# CRM para agencias de IA — app

Primer esqueleto navegable del CRM: landing pública, autenticación con Firebase (email/contraseña) y,
dentro de la app, la pestaña **Clientes** (cliente → proyecto → comentarios). El alcance completo de
funcionalidades investigadas está documentado en [`../Planning/`](../Planning/).

## Stack

- [Next.js](https://nextjs.org) (App Router) + [React](https://react.dev) + TypeScript
- [shadcn/ui](https://ui.shadcn.com/) para los componentes de interfaz
- [Firebase Authentication](https://firebase.google.com/docs/auth) (email/contraseña) sobre el proyecto
  `mkthacker-crm`
- [Vitest](https://vitest.dev) + [React Testing Library](https://testing-library.com/react) para tests

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Tests

```bash
npm run test
```

## Datos de clientes/proyectos: solo en el navegador (todavía)

Los clientes, proyectos y comentarios se guardan en el `localStorage` del navegador, no en una base de
datos. Si limpias los datos del sitio o cambias de navegador, se pierden. Firestore llegará en una fase
posterior (ver `docs/superpowers/specs/`).

## UI: shadcn/ui

Este proyecto construye su interfaz desde cero con [shadcn/ui](https://ui.shadcn.com/). No es una
dependencia de npm que se importa — la CLI de shadcn copia el código de cada componente directamente en
`components/ui/`, así que el código es propio y se puede editar.

- La configuración vive en `components.json` (estilo, color base, alias).
- Los componentes instalados viven en `components/ui/` (p. ej. `components/ui/button.tsx`) y se importan
  como `@/components/ui/<nombre>`.
- Para añadir otro componente: `npx shadcn@latest add <componente>` (p. ej. `npx shadcn@latest add select`).

## Firebase

La configuración pública del SDK web vive en `lib/firebase/config.ts` (no es secreta — ver `AGENTS.md`).
El contexto de autenticación está en `lib/auth/AuthContext.tsx` (`useAuth()` expone `user`, `loading`,
`signIn`, `signOut`).

No hay registro público (`/signup`): el proyecto tiene la creación de cuentas restringida a
administración, así que las cuentas se crean manualmente desde la
[consola de Firebase](https://console.firebase.google.com/) (Authentication → Users → Add user).
