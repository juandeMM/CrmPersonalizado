# 00 — Resumen ejecutivo: funcionalidades para un CRM de agencia de IA

## Alcance de esta investigación

Este conjunto de documentos sintetiza cinco notas de investigación de mercado sobre CRMs y plataformas de gestión de agencias (CRMs de venta tipo HubSpot/Pipedrive/Salesforce/Zoho/Attio/monday/Close/folk/Copper/GoHighLevel; plataformas "agency-in-a-box" tipo SuiteDash/HoneyBook/Dubsado/Bonsai/Agiled/Clinked/Moxie/Plutio; y PSA de servicios profesionales tipo Productive.io/Scoro/Accelo/Teamwork/Function Point/Mission Control), con el objetivo de responder: **¿qué funcionalidades, interfaces y workflows debería integrar un CRM personalizado para una agencia que vende servicios y proyectos de IA/automatización a clientes?**

Las cinco notas originales viven en `research_notes/Funcionalidades CRM agencias IA/`:
- `pipeline_ventas_leads.md` — captura/cualificación de leads, pipeline de ventas, propuestas/contratos, frameworks de cualificación (BANT/MEDDIC).
- `gestion_clientes_proyectos.md` — onboarding, gestión de proyectos/fases, time tracking/recursos, facturación por hitos/retainer, gestión documental, customer success.
- `comunicacion_portal_cliente.md` — portal de cliente, email/bandeja compartida, mensajería interna vs. cliente, agendado, firma/aprobación, necesidades específicas de comunicación en IA.
- `automatizacion_ia_integraciones.md` — builders de automatización, IA embebida, "dogfooding" (meta-features para una agencia de IA), ecosistema de integraciones, billing por uso de IA.
- `analitica_integraciones_ux.md` — dashboards/reporting, vistas de UI, personalización (campos/objetos/permisos), móvil/offline, importación/exportación, navegación.

Este resumen va seguido de tres documentos de detalle:
1. **[01-funcionalidades-clave.md](./01-funcionalidades-clave.md)** — catálogo de funcionalidades por módulo.
2. **[02-interfaces-ux.md](./02-interfaces-ux.md)** — patrones de interfaz/UX (vistas, portal, dashboards, personalización, navegación, móvil).
3. **[03-workflows.md](./03-workflows.md)** — procesos de extremo a extremo como secuencias numeradas (venta, onboarding, entrega de proyecto IA, facturación recurrente, automatización interna, customer success).

Carpeta de notas originales (para verificar cualquier cita o profundizar): `../research_notes/Funcionalidades CRM agencias IA/`

Este documento es **puramente de planificación/investigación**: no contiene código, ni decisiones de arquitectura o stack técnico. Su función es que el desarrollador (o Claude Code en una sesión futura) decida, funcionalidad por funcionalidad, qué construir.

---

## Las 10 mayores oportunidades diferenciadoras (gaps de mercado)

Ninguna herramienta investigada cubre bien estos puntos de forma simultánea — son huecos de mercado identificados de forma consistente en las notas, no funcionalidades ya resueltas por un competidor. Se listan en orden aproximado de impacto/transversalidad.

| # | Oportunidad | Por qué es un hueco | Fuente |
|---|---|---|---|
| 1 | **Discovery técnico como etapa de pipeline formal** (checklist/formulario de sistemas, datos, integraciones, madurez), no solo notas libres | Ningún CRM de venta (Pipedrive, HubSpot, Close) ni herramienta "agency-in-a-box" modela el discovery técnico como campo estructurado; se trata como texto libre | `pipeline_ventas_leads.md` |
| 2 | **Propuesta híbrida fee-proyecto + retainer en un mismo documento**, con generación automática de proyecto + calendario de facturación al firmar | SuiteDash dispara proyecto+facturación al aceptar propuesta, pero ni SuiteDash, HoneyBook ni Dubsado diferencian explícitamente línea de "setup" vs. "retainer" en el mismo flujo | `pipeline_ventas_leads.md`, `gestion_clientes_proyectos.md` |
| 3 | **Plantilla de fases nativa para proyectos de IA** (Discovery → Preparación de datos → Diseño/Prototipo → Construcción → Pruebas/UAT → Despliegue → Traspaso/Documentación → Soporte/Monitoreo) | Ninguna PSA investigada (Accelo, Productive, Teamwork, Scoro, Function Point, Mission Control, ClickUp) ofrece fases pre-construidas para IA; solo existen marcos técnicos genéricos (CPMAI del PMI, Discovery-Alpha-Beta del gobierno UK) sin paso de "traspaso al cliente" ni "soporte" | `gestion_clientes_proyectos.md` |
| 4 | **Entregables como entidad propia versionada** (tipo: spec funcional, documentación de modelo/prompt, diagrama de automatización, manual de usuario, informe de pruebas), vinculada a hito de facturación, con permisos diferenciados interno/cliente | Ninguna plataforma investigada versiona documentación técnica de IA; todas usan un "Docs"/repositorio de archivos genérico | `gestion_clientes_proyectos.md` |
| 5 | **Health score híbrido comercial + técnico** para clientes en retainer: combina consumo de horas/SLA (señal comercial) con uptime/tasa de error/drift del agente desplegado (señal técnica) | El scoring de salud maduro (HubSpot Service Hub) es para relaciones SaaS 1-a-muchos, no para servicios 1-a-1; ninguna PSA de agencia lo combina con monitoreo técnico del sistema entregado | `gestion_clientes_proyectos.md` |
| 6 | **Portal de cliente con vista de "estado de pipeline de entrega"** (discovery→desarrollo→pruebas→producción) + **"bloque de entregable"** que admita enlace de demo, acceso gestionado al agente/bot y métricas de uso en vivo | El seguimiento visual de estado de proyecto es la carencia más repetida entre reseñas independientes de HoneyBook/Dubsado; ninguna plataforma trata "demo/acceso a agente" como tipo de objeto nativo del portal | `comunicacion_portal_cliente.md` |
| 7 | **Separación nativa de comentarios internos vs. visibles para el cliente** dentro del mismo objeto (tarea/entregable/proyecto), con un simple flag `visible_para_cliente` | Incluso ClickUp (una de las suites de PM más completas) carece de esto de forma nativa; las agencias usan workarounds (tarea padre + subtareas) | `comunicacion_portal_cliente.md` |
| 8 | **Módulo "Automatizaciones de Cliente"**: biblioteca de plantillas reutilizables de workflows/agentes (al estilo "Snapshots" de GoHighLevel) + atribución de costo de IA/API por cliente con alertas + monitoreo de uptime/salud del agente desplegado, todo en un solo lugar | Hoy se resuelve combinando herramientas sueltas (dashboard de uso de GHL, plantillas de Taskade, monitoreo de uptime genérico); no existe producto que integre las tres piezas | `automatizacion_ia_integraciones.md` |
| 9 | **Facturación automática por consumo de IA/API**, configurable por cliente entre los 3 modelos del mercado (pass-through+retainer, tarifa plana, híbrido con umbral), con API key separada por cliente/proyecto para atribución de costo | Ninguna herramienta de billing genérica (Scoro, Productive, Teamwork, Stripe+Zapier) cubre bien el "costo de IA variable por cliente"; hoy se hace manualmente con hojas de cálculo | `automatizacion_ia_integraciones.md` |
| 10 | **Rentabilidad por cliente/proyecto incluyendo costos de IA variables** (tokens, APIs, sub-agentes) junto a horas y honorarios, con reporting avanzado disponible desde el día uno (sin las restricciones de tier Enterprise que imponen los vendors comerciales) | El patrón "cliente/proyecto = centro de profit" existe en Productive/Scoro pero sin partida de costo de IA variable; el reporting avanzado está artificialmente bloqueado por plan en casi todos los CRMs comerciales | `analitica_integraciones_ux.md` |

**Nota de honestidad epistémica:** estas 10 oportunidades son inferencias editoriales de las propias notas de investigación (marcadas allí como "Inferences"), no citas textuales de una fuente que compare explícitamente "qué falta en el mercado para agencias de IA". No se encontró ningún caso documentado de una agencia de IA describiendo la arquitectura real de su propio CRM interno — toda la evidencia es indirecta (plantillas genéricas, blogs de pricing, dashboards de terceros). Tratar estos 10 puntos como hipótesis de producto a validar, no como hechos de mercado comprobados.

---

## Funciones "de catálogo" / table-stakes (esperadas, no diferenciadoras)

Cualquier CRM de agencia en 2026 debe tener, como mínimo, estas funciones para no quedar por debajo del estándar de mercado (detalle completo con fuentes en `01-funcionalidades-clave.md`):

- Captura de leads vía formularios con lógica condicional + chat/chatbot de calificación.
- Lead scoring configurable por reglas, con asistencia opcional de IA para sugerir pesos.
- Pipeline kanban con etapas personalizables y drag-and-drop, más vista de tabla/lista alternable.
- Secuencias de seguimiento multicanal (email/SMS/tareas) activadas por comportamiento (apertura/clic/no-show).
- Registro automático de actividad (llamadas, emails, reuniones) sin entrada manual.
- Propuestas con firma electrónica integrada y seguimiento de apertura/firma.
- Portal de cliente de marca blanca (login sin fricción, facturas, contratos, archivos).
- Sincronización de email (Gmail/Outlook) con registro en la línea de tiempo del contacto/trato.
- Bandeja de equipo compartida con menciones internas y notas privadas.
- Agendado de reuniones con enlace de reserva público, recordatorios automáticos y sincronización de calendario.
- Builder visual de automatización (trigger → condición → acción), cada vez más asistido por IA generativa.
- Registro de horas (time tracking) con aprobación, ligado a presupuesto/facturación por horas, tarifa fija o retainer.
- Dashboard de pipeline con forecast, conversión por etapa y alertas de estancamiento.
- Vistas de lista/tabla, kanban, calendario y Gantt/timeline.
- Campos y objetos personalizados con permisos por rol/objeto/campo.
- API pública + webhooks, con Zapier/Make como capa conectora de "long tail".
- App móvil con al menos un modo offline básico (cache de lectura + cola de escritura).

---

## Cómo navegar el resto de la documentación

- Para decidir **qué construir primero módulo por módulo** → `01-funcionalidades-clave.md`.
- Para diseñar **pantallas y patrones de interacción** → `02-interfaces-ux.md`.
- Para modelar **la lógica de negocio end-to-end** (qué dispara qué) → `03-workflows.md`.
- Para verificar cualquier afirmación contra su fuente original → `../research_notes/Funcionalidades CRM agencias IA/`.
