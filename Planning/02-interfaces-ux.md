# 02 — Interfaces y patrones de UX

Catálogo de patrones de interfaz y experiencia de usuario relevantes para el CRM, con las fuentes que los documentan. Igual que en `01-funcionalidades-clave.md`, se marca **[Table-stakes]** vs. **[Diferenciador]** donde aplica. No se incluyen decisiones de stack/framework — solo qué debe existir a nivel de pantalla/interacción.

---

## 1. Vistas de datos (kanban, lista, calendario, pipeline/funnel, Gantt/timeline, mapa)

**[Table-stakes]** Conjunto estandarizado de 5-6 tipos de vista que se repite con nombres casi idénticos entre vendors:

| Vista | Uso principal | Ejemplos citados |
|---|---|---|
| **Kanban/board** | Gestionar flujo/etapas con drag-and-drop; distribución por etapa y cuellos de botella | Zoho (segrega por estado), HubSpot (board por etapa), Pipeline CRM, Attio (toggle tabla↔kanban), Pipedrive, ClickUp (con límites por columna) — `analitica_integraciones_ux.md`, `pipeline_ventas_leads.md` |
| **Lista/tabla** | Trabajo masivo, filtrado por criterios propios | Zoho módulo views, Attio — `analitica_integraciones_ux.md` |
| **Calendario** | Actividades/tareas con fecha | HubSpot (layout por fecha/hora), Pipeline CRM (actividades, no deals) — `analitica_integraciones_ux.md` |
| **Gantt/timeline** | Timelines de proyecto, deals, tickets junto a tareas asociadas | HubSpot (requiere plan Starter+), ClickUp — `analitica_integraciones_ux.md`, `gestion_clientes_proyectos.md` |
| **Mapa** | Pines de registros en mapa interactivo; planificación de rutas en campo | Zoho (CRM), Odoo (itinerarios), Pipeliner CRM — `analitica_integraciones_ux.md` |
| **Pipeline/funnel** | Aparece más como tipo de **gráfico de reporte** que como vista de datos navegable separada (ver sección de dashboards) | DealHub — `analitica_integraciones_ux.md` |

**Recomendación de patrón mínimo viable** (inferencia de la fuente, no cita única): kanban para pipeline de ventas **y** pipeline de proyectos/entregables; tabla/lista para clientes, contactos y facturas; calendario para reuniones, entregas y renovaciones de contrato; Gantt para el timeline de implementación de IA. El mapa es de bajo valor salvo que la agencia tenga reps en terreno — puede quedar como "nice to have" de baja prioridad (`analitica_integraciones_ux.md`, Inferences).

**Nota de monetización observada:** HubSpot limita la vista Gantt a planes pagos y Zoho limita el mapa según edición — la industria trata estas vistas "avanzadas" como premium, no como básicas; un CRM propio no tiene por qué replicar esa restricción (`analitica_integraciones_ux.md`).

**[Diferenciador]** Para el pipeline **de entrega/proyecto** (no solo de ventas), exponer al cliente una vista simplificada de "estado de pipeline de entrega" (discovery→desarrollo→pruebas→producción) dentro de su portal — ver sección 3 (`comunicacion_portal_cliente.md`).

**Gaps marcados en la fuente:** no se verificó cómo monday.com o Scoro/Productive.io nombran y presentan estas mismas vistas dentro de su propio producto (la evidencia viene sobre todo de Zoho, HubSpot, Pipeline CRM, Odoo, Pipeliner, Attio).

---

## 2. Dashboards de pipeline/ventas

**[Table-stakes]**
- Vista "Insights" con snapshots de performance, forecast de ingresos y metas vs. desempeño en el mismo dashboard — Pipedrive (`pipeline_ventas_leads.md`, `analitica_integraciones_ux.md`).
- Capas de forecast tipo "committed + best-case + pipeline-weighted" — Lovable (`pipeline_ventas_leads.md`).
- Tasa de conversión por etapa + tiempo en cada etapa mostrados juntos — monday (`pipeline_ventas_leads.md`).
- Etiquetas condicionales para deals que requieren atención inmediata — monday CRM (`pipeline_ventas_leads.md`).
- "Pipeline inspection" con insights/alertas de IA (stakeholders correctos involucrados, deals abiertos nuevos/ganados) — Salesforce (`analitica_integraciones_ux.md`).

**[Diferenciador de diseño, no de función]**
- El consejo de folk de "minimalismo por defecto, un gráfico solo cuando la lista no basta" es relevante para no sobrecargar la UI de un CRM pequeño/interno, en contraste con los dashboards densos de Salesforce/Dynamics pensados para equipos grandes (`pipeline_ventas_leads.md`, Inferences).
- Referencia de implementación técnica real e inspeccionable (código abierto) de kanban + tabla: **Twenty** (CRM open-source) — útil para el desarrollador más allá de capturas de marketing (`pipeline_ventas_leads.md`).

**Gaps:** no se pudo verificar con fuente primaria no promocional cómo se ve exactamente el dashboard de folk. No se profundizó en el repositorio/documentación de componentes de Twenty en esta investigación.

---

## 3. Portal de cliente

**[Table-stakes]** — patrón dominante en software "para agencias/freelancers" (HoneyBook, SuiteDash, Dubsado, Bonsai, Agiled, Clinked, Moxie, Plutio):
- Marca blanca: dominio propio, SSL, logo/colores extendidos a login y notificaciones por email; a veces app móvil propia — SuiteDash, Clinked (`comunicacion_portal_cliente.md`).
- Login sin fricción: enlace mágico o invitación por email, sin necesidad de crear cuenta — Moxie, Plutio (`comunicacion_portal_cliente.md`).
- Acceso a proyectos, facturas, contratos/propuestas y documentos, con pago y firma integrados en el mismo portal — Agiled, Bonsai, HoneyBook (`comunicacion_portal_cliente.md`).
- Activar/desactivar qué funciones ve cada cliente (facturas, presupuestos, citas, chat) — Agiled (`comunicacion_portal_cliente.md`).
- Permisos granulares, SSO y 2FA en el portal (en el extremo más robusto) — Clinked (`comunicacion_portal_cliente.md`).

**Suites horizontales (HubSpot, monday.com, ClickUp, Copper) no tienen "portal de cliente" como producto independiente**: lo resuelven con tableros/vistas compartidas para invitados (guests), con permisos definidos por tablero/item completo, no granular dentro del objeto — trade-off entre simplicidad y control (`comunicacion_portal_cliente.md`). Ejemplo: en monday.com, un guest ve todos los grupos/columnas del tablero al que se le invita (workaround habitual: tableros separados + columnas "Mirror"). En ClickUp, el acceso de "Guest" es por item, de solo lectura por defecto en planes de pago.

**[Diferenciador]**
- **Vista de "estado de pipeline de entrega"** para el cliente (discovery→desarrollo→pruebas→producción), más allá de solo facturas/documentos — la carencia más repetida en reseñas independientes de Dubsado y HoneyBook (`comunicacion_portal_cliente.md`).
- **"Bloque de entregable"** como tipo de objeto nativo del portal que admita: enlace de demo/sandbox interactivo, acceso gestionado y revocable al agente/chatbot desplegado, y métricas de uso en vivo — hoy se resuelve pegando enlaces sueltos (Loom, demo link) en mensajes o archivos genéricos; ninguna plataforma lo soporta como objeto propio (`comunicacion_portal_cliente.md`).
- **Chat en tiempo real cara al cliente** dentro del portal (no solo mensajería asíncrona) — Agiled (`comunicacion_portal_cliente.md`).
- Separación clara entre **vista interna del equipo** y **vista del portal del cliente** para el mismo proyecto/entregable, con un control explícito de qué documento es visible para el cliente y cuál es solo interno (p. ej. notas de arquitectura interna vs. manual de uso del chatbot entregado) (`comunicacion_portal_cliente.md`, `gestion_clientes_proyectos.md`).

**Gaps:** no hay confirmación oficial reciente (2025-2026) de si HoneyBook ya añadió una vista de "project status" propia (solo evidencia indirecta de reseñas que la piden). No se pudo verificar de forma independiente el pricing exacto de cada plataforma por nivel de portal. No se encontró material sobre cómo Copper o HubSpot CRM core (fuera de Service Hub) implementan vistas de proyecto para cliente externo.

---

## 4. Mensajería interna vs. de cliente

**[Diferenciador — gap repetido]**
- La separación limpia entre comentario interno (solo equipo) y comentario de cliente (visible para ambos) dentro del **mismo objeto** (tarea, entregable, proyecto) no está resuelta de forma nativa ni en ClickUp: un feature request confirmado de ClickUp señala que no existe la posibilidad de escribir comentarios privados dentro del historial normal de comentarios de una tarea (`comunicacion_portal_cliente.md`).
- Workaround habitual reportado por agencias: tarea "padre" para revisión del cliente + subtareas para revisión interna, manteniendo al cliente en una sola tarea (ejemplo citado en comunidad de Wrike) (`comunicacion_portal_cliente.md`).
- Patrón de referencia más maduro: "internal then external review" con etapas de comentarios separadas antes de exponer el archivo al cliente — Adobe Workfront Proof (`comunicacion_portal_cliente.md`).
- **Recomendación de diseño concreta para el CRM propio**: un simple flag `visible_para_cliente` en cada comentario/nota — descrito en la fuente como "función de alto valor y relativamente fácil de construir" (`comunicacion_portal_cliente.md`, Inferences).

**[Table-stakes para colaboración interna]**
- Bandeja de equipo compartida (ventas@/soporte@) con @menciones, notas internas y notificaciones configurables — Nutshell, Salesmate, Pipedrive, HubSpot, Capsule (`comunicacion_portal_cliente.md`).
- Sync de email a la línea de tiempo del contacto/trato/proyecto — Copper (últimos 90 días o 1000 emails en sync inicial, excluye emails internos al dominio propio), Dubsado (sync bidireccional Gmail/Outlook + plantillas de email reutilizables) (`comunicacion_portal_cliente.md`).

**[Diferenciador — aprobación de entregables técnicos]**
- Para aprobar entregables de IA (flujo de automatización, dataset de entrenamiento, prompt/agente antes de producción), el patrón de referencia es: comentarios anclados a versiones específicas del archivo, separación interno/externo, y un estado de aprobación formal (aprobado/rechazado/cambios solicitados) visible en el timeline del proyecto — referencia ClickUp+Ziflow, Adobe Workfront Proof. Ninguna plataforma "agency-in-a-box" (HoneyBook, Dubsado, Bonsai) muestra un sistema de proofing tan robusto para archivos de trabajo iterativo — son más fuertes en documentos/contratos (`comunicacion_portal_cliente.md`).

**Gaps:** no se encontró confirmación directa de cómo HoneyBook/SuiteDash/Bonsai/Clinked/Dubsado separan comentarios internos vs. cliente (se asume "doble espacio" por diseño, sin cita directa). No hay dato sobre sistemas de notificación push/email configurables por el cliente (frecuencia, digest) en ninguna plataforma investigada.

---

## 5. Personalización (campos/objetos personalizados, permisos por rol)

**[Table-stakes]**
- Modelo de "objetos personalizados + campos personalizados + permisos por rol a nivel de objeto/campo/registro" — convergencia entre Attio, Zoho, HubSpot, monday CRM Enterprise (`analitica_integraciones_ux.md`).
- Zoho: módulos/campos/layouts personalizados sin código, controlado por permiso de admin; acceso a nivel de módulo, campo y registro; "Team Modules" con perfiles predefinidos (límite ejemplo: plan Standard, 10 team modules x 25 campos) (`analitica_integraciones_ux.md`).
- HubSpot: permisos granulares por objeto personalizado (ver "All [Object]" / "Their team's" / "Their [Object]") (`analitica_integraciones_ux.md`).
- monday CRM Enterprise: permisos granulares, logs de auditoría, acceso basado en rol (reps ven su pipeline, managers ven equipo, ejecutivos ven tendencias de ingresos) (`analitica_integraciones_ux.md`).

**[Diferenciador]**
- **Modelo "todo-es-un-objeto-configurable" al estilo Attio** (en vez de un esquema fijo de Contacto/Oportunidad): permite modelar entidades propias de una agencia de IA — "Modelo de IA entregado", "Caso de uso", "Integración" — sin forzar el dato en módulos genéricos (`analitica_integraciones_ux.md`, Inferences).
- Restringir dashboards personalizados y permisos finos a planes "Enterprise" es práctica de monetización de los vendors, no limitación técnica — un CRM propio puede ofrecerlo desde el día uno (`analitica_integraciones_ux.md`).

**Gaps:** no se encontró documentación verificada y explícita de "pipelines personalizados por equipo" (distintos equipos con pipelines de venta distintos dentro de la misma cuenta) en Salesforce, Pipedrive o Scoro/Productive.io. La página de monday.com sobre "roles and permissions" no devolvió contenido verificable en la búsqueda.

---

## 6. Navegación y arquitectura de información

**[Table-stakes]**
- Sidebar de navegación primaria + command palette (Cmd/Ctrl+K) como capa de acceso rápido para power users — descrito como "table stakes" en una guía de patrones SaaS (`analitica_integraciones_ux.md`).
- En enterprise, combinación de top bar (contexto global) + sidebar (navegación primaria) (`analitica_integraciones_ux.md`).
- En móvil: sidebar colapsa a menú hamburguesa o barra de pestañas inferior (`analitica_integraciones_ux.md`).

**[Diferenciador de diseño]**
- Para un equipo pequeño/mediano (no un ejército de reps), el patrón más adecuado parece ser **sidebar simple y poco profunda + command palette**, replicando la simplicidad de folk/Attio en vez de los mega-menús/jerarquías profundas de Salesforce/HubSpot Enterprise — la complejidad de navegación es citada consistentemente como punto de dolor en herramientas grandes (`analitica_integraciones_ux.md`, Inferences). folk se describe en reseñas de Capterra como "uncluttered"; un usuario migrado desde HubSpot lo calificó de "demasiado complejo, con navegación poco intuitiva".
- **Navegación por rol**: mismos componentes/sistema de diseño, pero vista por defecto, navegación y acciones disponibles cambian según quién usa el CRM (vendedor ve pipeline, delivery ve proyectos, dirección ve finanzas/rentabilidad) — combina la recomendación general de SaaSUI con la necesidad de un CRM de agencia de mostrar tanto el lado comercial como el de entrega (`analitica_integraciones_ux.md`, Inferences).

**Gaps:** no se encontró un teardown de UX dedicado (tipo Mobbin) que analice específicamente la estructura de settings de HubSpot, Attio, Pipedrive o Salesforce. No se pudo confirmar si Attio, folk o monday.com implementan una command palette nativa — la evidencia es de una guía general, no de documentación específica de estos productos.

---

## 7. Móvil y offline

**[Table-stakes, pero de prioridad baja para este caso de uso]**
- Modo offline con sincronización automática al reconectar — HubSpot, Bitrix24, Pipedrive, Capsule (desde $18/usuario/mes) (`analitica_integraciones_ux.md`).
- Arquitectura "offline-first" (almacena y aplica lógica de negocio localmente, no solo cachea) — Resco, descrita como el estándar más robusto técnicamente (`analitica_integraciones_ux.md`).
- Funciones de campo recurrentes pero de bajo valor para esta agencia: planificación/optimización de rutas GPS, escaneo de tarjetas de visita — Bitrix24, Zoho card scanner (`analitica_integraciones_ux.md`).

**[Recomendación de alcance para una agencia de IA]**
- Sin fuerza de ventas de campo tradicional, el valor del offline complejo es menor; priorizar: notificaciones push de actividad de cliente, acceso rápido a historial de cuenta/proyecto, y registro de notas/llamadas desde el móvil. Un enfoque simple de "cache de lectura + cola de escritura al reconectar" cubriría la mayoría de los escenarios reales, en vez de una arquitectura offline-first completa (`analitica_integraciones_ux.md`, Inferences).

**Gaps:** no se encontró información específica sobre funciones móviles de Scoro, Productive.io o Attio (las herramientas más "agencia/B2B"). Ninguna fuente aborda cómo se resuelven conflictos de sincronización cuando el mismo registro se edita offline desde dos dispositivos — punto de diseño abierto, no respondido por la investigación de mercado.

---

## 8. Importación/exportación de datos e integraciones (capa de UI/flujo, no API)

**[Table-stakes]**
- Importación CSV con auto-mapeo de campos estándar (nombre, email, teléfono, empresa) + mapeo manual para el resto, validación de obligatorios y deduplicación por email/teléfono — patrón GetApp/Freshworks (`analitica_integraciones_ux.md`).
- Límites de filas por plan como práctica de mercado (ej. Zoho: 10k-50k según edición) — no es una limitación técnica necesaria para un CRM propio (`analitica_integraciones_ux.md`).
- Imports API, Exports API, Search API y webhooks de cambios en tiempo real documentados públicamente — HubSpot como referencia (`analitica_integraciones_ux.md`).

**[Diferenciador de enfoque, no de UI en sí]**
- No se encontraron integraciones nativas directas entre CRMs de venta y QuickBooks/Stripe; el patrón real de mercado es CRM↔Zapier/Make↔Contabilidad/Pagos — sugiere priorizar una API REST + webhooks sólidos y apoyarse en Zapier/Make para contabilidad, en vez de construir integraciones 1:1 costosas de mantener (`analitica_integraciones_ux.md`, Inferences).

**Gaps:** no se encontró información directa sobre integraciones nativas de Attio, Scoro o Productive.io con QuickBooks/Stripe. No se profundizó en integraciones de marketing (Mailchimp, ActiveCampaign, Google Ads) más allá de mencionarlas como categoría.

---

## 9. Necesidades de interfaz específicas de una agencia de IA

**[Diferenciador — síntesis cruzada de varias notas]**
- **Vistas "traducidas" para cliente no técnico**: nunca exponer el canvas/builder técnico del workflow (n8n/Make) en una demo o en el portal del cliente — varias fuentes lo describen como "la forma más rápida de perder a un propietario no técnico"; mostrar el sistema funcionando en vivo, con resultado y lenguaje de negocio, no la arquitectura (`comunicacion_portal_cliente.md`).
- **Panel de uso/monitoreo narrado, no solo gráficos**: el consejo más consistente (InsertChat) es narrar qué cambió y qué acción tomar, no enviar capturas de métricas crudas — el CRM debería generar resúmenes automáticos sobre las métricas de uso del agente/bot, no solo visualizarlas (`comunicacion_portal_cliente.md`).
- **Bloque de "demo/acceso a agente desplegado"** en el portal (ver sección 3) como tipo de interfaz tan importante como el bloque de contrato o factura — ningún competidor investigado lo trata así (`comunicacion_portal_cliente.md`).
- Referencias parciales de mercado a considerar como inspiración de interfaz (no productos a copiar 1:1): ChatDash (dashboard de cliente "crafted for agencies that provide AI agents and chatbot services"), dashboard white-label para n8n construido por un desarrollador de la comunidad (login de cliente, ver bots, revisar uso y conversaciones), GoHighLevel "AI Usage Dashboard" (vista agencia del gasto/tokens por sub-cuenta, solo Agency Admins) (`comunicacion_portal_cliente.md`, `automatizacion_ia_integraciones.md`).

**Gaps:** no se encontró comparación verificada de ChatDash frente a alternativas (features/pricing/límites). No se encontró ejemplo documentado de cómo compartir un diagrama de arquitectura de automatización de forma simplificada/no técnica dentro de un portal — se sugiere como línea de investigación adicional si se prioriza esta funcionalidad.
