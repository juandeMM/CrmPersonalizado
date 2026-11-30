# AGENTS.md

Instrucciones para agentes de IA (Claude, Codex, Copilot, etc.) que trabajen en este repositorio.

## Sobre este proyecto

CRM personalizado para agencias de inteligencia artificial. El backend/infraestructura se construye sobre
**Firebase** (Firestore, Authentication, Cloud Functions, Hosting, Storage, según se vaya necesitando).

## Repositorio público: cuidado con lo que se publica

Este repositorio es **público** en GitHub. Antes de hacer commit o push, cualquier agente debe asegurarse de que
no se suba:

- Credenciales, API keys, tokens o `serviceAccountKey.json` de Firebase/Google Cloud.
- Archivos `.env` con secretos (usar `.env.example` con valores ficticios como plantilla).
- Datos reales de clientes o de sus proyectos (nombres, emails, contratos, comentarios internos, etc.).
  Usar siempre datos de ejemplo/ficticios para pruebas y documentación.
- Configuración de reglas de seguridad de Firestore/Storage demasiado permisiva sin revisión.

Si no es evidente si algo es sensible, no se publica sin preguntar antes al usuario.

## Firebase

- La configuración pública del SDK de cliente (`apiKey`, `projectId`, etc.) no es secreta por sí misma, pero
  las reglas de seguridad de Firestore/Storage sí deben revisarse con cuidado antes de cada despliegue, ya que
  son las que realmente protegen los datos.
- Las credenciales de administrador (service account, claves privadas) nunca van en el repositorio.

## Estado del proyecto

Repositorio recién inicializado. Esta estructura (stack, comandos de build/test, arquitectura) se irá
documentando aquí a medida que el proyecto avance.
