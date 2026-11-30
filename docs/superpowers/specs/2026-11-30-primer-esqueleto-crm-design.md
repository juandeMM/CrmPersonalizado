# Diseño: primer esqueleto del CRM (landing + auth + pestaña Clientes)

## Intención y por qué

Primera versión navegable del CRM personalizado para agencias de IA: una landing, autenticación real
con Firebase (email/contraseña) y, ya dentro de la app, un layout con menú lateral cuya primera
funcionalidad es la gestión de clientes → proyectos → comentarios. Es el esqueleto sobre el que se irán
añadiendo el resto de pestañas/funcionalidades documentadas en `Planning/`.

## Objetivos

- Landing pública, bonita, con shadcn/ui.
- Registro e inicio de sesión con Firebase Authentication (email/contraseña) contra el proyecto Firebase
  existente `mkthacker-crm`, con una web app registrada en ese proyecto.
- Área autenticada (`/app`) con layout de menú lateral extensible (nuevas pestañas se añadirán después).
- Primera pestaña **Clientes**: crear clientes; dentro de un cliente, crear proyectos; dentro de un
  proyecto, añadir comentarios.
- Código 100% TypeScript, construido con Next.js (App Router) y shadcn/ui desde cero, documentado en el
  README.

## No-objetivos (por ahora)

- Firestore / persistencia en servidor (se añadirá en una fase posterior).
- Cualquier pestaña del menú lateral más allá de "Clientes".
- Roles/permisos, invitaciones de equipo, recuperación de contraseña, verificación de email.
- Despliegue (Firebase Hosting u otro) — solo desarrollo local por ahora.

## Anti-objetivos

- No añadir Firestore "de paso" ni otra pestaña no pedida: la idea es un esqueleto mínimo pero completo
  de punta a punta (landing → login → clientes), no una app grande a medias.

## Restricciones

- Repositorio público (ver `AGENTS.md`): no se publican credenciales ni la service account de Firebase;
  solo la config pública del SDK web (no es secreta por sí misma, pero igual se mantiene en un módulo
  propio para poder moverla a variables de entorno más adelante).
- Debe usarse el proyecto Firebase ya existente `mkthacker-crm`, registrando en él una nueva web app.

## Enfoques considerados

1. **Next.js Pages Router clásico.** Descartado: Next.js recomienda App Router para proyectos nuevos y
   es el estándar actual de shadcn/ui.
2. **Estado de clientes puramente en memoria (useState, sin persistencia).** Se pierde todo al refrescar
   la página; mala experiencia para ir probando la app mientras no hay base de datos.
3. **Estado de clientes respaldado en `localStorage` (elegido).** Sigue sin ser "base de datos", pero
   sobrevive a refrescos de página; se modela con una interfaz (`ClientsRepository`) que hace trivial
   sustituir el almacén por Firestore más adelante sin tocar los componentes.

## Decisiones ya tomadas (por el usuario / en conversación)

- Stack: Next.js + TypeScript + shadcn/ui + Firebase, confirmado explícitamente por el usuario.
- Firebase Auth: solo email/contraseña, usando el proyecto `mkthacker-crm` ya existente.
- Páginas de autenticación: Login (iniciar sesión) + Registro/Sign Up (crear cuenta) — aclarado con el
  usuario, no dos páginas de login duplicadas.
- Nombre de la app: se mantiene el nombre genérico del repo (no "gestoriauto" — aclarado con el usuario).
- Alcance de "Clientes": cliente → proyectos → comentarios, sin base de datos todavía.
- Persistencia temporal en `localStorage` en vez de solo memoria — propuesto por el asistente y aprobado.

## Lo que queda a decisión del implementador

- Estructura exacta de carpetas dentro de `app/`, nombres de componentes shadcn a instalar
  (`button`, `input`, `card`, `dialog`, `sidebar`, `form`, `textarea`, `avatar`, `separator`, etc.).
- Copys exactos de la landing (hero, secciones) — contenido de marketing genérico coherente con "CRM
  para agencias de IA", sin inventar funcionalidades que no estén en `Planning/`.
- Esquema de colores/tema de shadcn (se usará un tema neutro por defecto, ajustable después).
- Validaciones de formulario (zod + react-hook-form, patrón estándar de shadcn) para login/registro/
  alta de cliente/proyecto/comentario.
- Mensajes de error de Firebase Auth traducidos a español de forma genérica (sin mapear cada código,
  salvo los más comunes: email ya en uso, credenciales inválidas, contraseña débil).
