# 01 — Funcionalidades clave por módulo

Catálogo de funcionalidades para el CRM de la agencia de IA, organizado por módulo. Para cada bloque se indica: qué hace, qué herramientas ya lo ofrecen (con cita a la nota de origen), y si es **[Table-stakes]** (esperado/universal, hay que tenerlo para ser competitivo) o **[Diferenciador]** (hueco de mercado, oportunidad de valor único). Ningún apartado incluye código ni decisiones de stack — solo qué debería existir funcionalmente.

Fuente de todas las citas: `research_notes/Funcionalidades CRM agencias IA/` (se referencia el archivo abreviado entre paréntesis).

---

## (a) Captura y cualificación de leads

**[Table-stakes]**
- Formularios con lógica condicional, acortamiento progresivo ("progressive profiling") y pop-ups/landing pages que intercambian contenido por datos de contacto — HubSpot (`pipeline_ventas_leads.md`).
- Chat/chatbot de calificación 24/7 que responde preguntas, cualifica contra criterios definidos y agenda reuniones o captura contacto — HubSpot AI Customer Agent (`pipeline_ventas_leads.md`).
- Lead scoring configurable combinando "fit" (encaja con ICP: tamaño, sector, presupuesto, stack) y "engagement" (aperturas, visitas, asistencia a demo), actualizado dinámicamente — HubSpot, Salesforce Einstein (Opportunity Scoring + "Hot Signal Score"), Zoho Zia, monday CRM (fórmula en tablero) (`pipeline_ventas_leads.md`).
- Enriquecimiento automático de datos de empresa/cargo/stack desde fuentes externas o IA — Attio (enriquecimiento + agentes "AI Research"/"Origami"), Attio+Clay (waterfall enrichment con 150+ proveedores), folk (extensión Chrome que importa desde LinkedIn) (`pipeline_ventas_leads.md`).
- Registro automático de actividad de leads (sin entrada manual) desde email/calendario/drive — Copper (`pipeline_ventas_leads.md`).
- Asignación/enrutamiento automático de leads por reglas (fuente, ubicación, tamaño de empresa, campo personalizado) — monday CRM automation builder (`pipeline_ventas_leads.md`).

**[Diferenciador]**
- **Separar explícitamente "fit score" de "engagement score"** (no fusionarlos en un solo número), replicando el patrón HubSpot, para que el equipo de ventas priorice sin perder matices (`pipeline_ventas_leads.md`, Inferences).
- **Asistente de IA que sugiera pesos de scoring** a partir de deals ganados/perdidos históricos — enfoque HubSpot, pero como función nativa en vez de depender de planes Professional/Enterprise (`pipeline_ventas_leads.md`).
- Campos de cualificación híbridos **BANT** (presupuesto, decisor, necesidad, urgencia) en la etapa de "lead cualificado" + **MEDDIC** (métricas de éxito esperadas, "champion" interno, proceso de evaluación) en etapas de negociación para deals grandes — ningún CRM revisado (HubSpot, Pipedrive, Close, Attio) tiene esto empaquetado nativamente; se implementa siempre como campos personalizados (`pipeline_ventas_leads.md`).

**Gaps/incertidumbre marcados en la fuente:** no hay benchmarks independientes (no vendor) sobre precisión real del lead scoring por IA; las cifras de mejora de conversión citadas por Salesforce (+32%, +14%, +10%) son autorreportadas, sin metodología publicada. La disponibilidad exacta de scoring nativo en GoHighLevel es contradictoria entre fuentes.

---

## (b) Pipeline de ventas, propuestas y contratos

**[Table-stakes]**
- Pipeline kanban con pocas etapas (5-7) nombradas por acción concreta ("Llamada de descubrimiento", "Propuesta enviada", "Negociación", "Contrato firmado"), editable, con posibilidad de múltiples pipelines — Pipedrive (`pipeline_ventas_leads.md`).
- Alertas de deals estancados ("Rotting") y probabilidades de cierre configurables por etapa/deal — Pipedrive (`pipeline_ventas_leads.md`).
- Propuestas con firma electrónica integrada, notificación de apertura/firma, y conversión directa a factura — HoneyBook, Bonsai, SuiteDash (`pipeline_ventas_leads.md`).
- Automatización de tareas/emails al avanzar de etapa — Copper (`pipeline_ventas_leads.md`).
- Secuencias de seguimiento multicanal (email+SMS+tarea) activadas por comportamiento (clic/apertura/respuesta/no-show), con registro automático de actividad — Close Workflows (`pipeline_ventas_leads.md`).

**[Diferenciador]**
- **Pipeline con etapa de "discovery técnico"** explícitamente más pesada que en venta de producto, con checklist/formulario estructurado (sistemas actuales, volumen/calidad de datos, integraciones necesarias, stack tecnológico, madurez de datos) — ninguna plantilla de pipeline publicada por un vendor cubre esto; es una inferencia razonada a partir del patrón de servicios consultivos (`pipeline_ventas_leads.md`).
- **"Contrato firmado" como disparador automático de proyecto** con scope precargado desde la propuesta — patrón SuiteDash, pero adaptado a fases técnicas de IA en vez de genéricas (`pipeline_ventas_leads.md`).
- **Propuesta con líneas diferenciadas: fee único de implementación + cargo recurrente de retainer** en el mismo documento de aprobación/firma/facturación — ni HoneyBook ni Dubsado (pensadas para fotógrafos/creativos) lo resuelven explícitamente (`pipeline_ventas_leads.md`).
- **Biblioteca de casos de éxito/portfolio** vinculable automáticamente a una propuesta por industria/tipo de proyecto, con versión larga (1.000-2.000 palabras) para anexos y corta (200-400) para el cuerpo — recomendación observada en agencias de IA, no una función de producto existente (`pipeline_ventas_leads.md`).
- **Calculadora de esfuerzo/estimación** (horas por tipo de agente/automatización) para traducir el discovery técnico en una cotización — identificado explícitamente como hueco no resuelto por ningún producto revisado (`pipeline_ventas_leads.md`, Gaps).

**Gaps/contradicciones marcados en la fuente:** los rangos de precio de consultoría de IA citados varían 3-10x entre fuentes (p. ej. retainers de $500 a $20.000/mes según la fuente) — tratar solo como orientación, no benchmark. No se verificaron independientemente los precios de SuiteDash/HoneyBook/Dubsado citados por un blog vendor de 2026. Bonsai no tuvo fuente propia detallada, solo menciones agregadas.

---

## (c) Gestión de clientes y proyectos (onboarding, tareas, time tracking, recursos)

**[Table-stakes]**
- Flujo de onboarding: firma de contrato → factura/depósito automático → activación de portal → checklist de kickoff interno → proyecto creado desde plantilla — patrón consistente en Dubsado, HoneyBook, SuiteDash, Accelo, monday.com (`gestion_clientes_proyectos.md`).
- Plantillas de proyecto por tipo de servicio/paquete vendido, con traspaso automático de contexto (contactos, historial, tareas) de ventas a entrega — Accelo, monday.com (`gestion_clientes_proyectos.md`).
- Estructuras de gestión de tareas: kanban, Gantt, hitos, sprints con backlog/spillover/reportes — ClickUp, Teamwork (`gestion_clientes_proyectos.md`).
- Time tracking con marcado de horas facturables, aprobación antes de facturar, y vistas de carga de trabajo/utilización del equipo — Productive.io, Scoro, ClickUp, Mission Control (`gestion_clientes_proyectos.md`).
- Soporte nativo de los tres modelos de facturación (tarifa fija, tiempo-y-materiales, retainer) — Scoro, Teamwork.com, BigTime (`gestion_clientes_proyectos.md`).
- Filtrado de recursos por habilidad/skill para asignación — Productive.io (`gestion_clientes_proyectos.md`).

**[Diferenciador]**
- **Plantilla de fases propia para proyectos de IA**: Discovery/Intake técnico → Preparación de datos → Diseño/Prototipo → Construcción (modelo/automatización) → Pruebas (UAT con cliente) → Despliegue → Traspaso/Documentación → Soporte y monitoreo (retainer). Combina marcos técnicos (CPMAI del PMI, Discovery-Alpha-Beta del gobierno UK, ciclo DataCamp) con la estructura PSA; ninguna plataforma investigada ofrece esto pre-construido (`gestion_clientes_proyectos.md`).
- **Fase de "soporte y monitoreo" modelada como proyecto recurrente** (al estilo retainer de Teamwork/Scoro), no como tarea suelta dentro del proyecto original (`gestion_clientes_proyectos.md`).
- **Señal de rentabilidad en tiempo real por proyecto de tarifa fija** (margen real vs. estimado) y **alerta de consumo de retainer** (uso de horas por debajo/por encima del paquete contratado) — patrón Scoro/Productive aplicado a la relación comercial con el cliente (`gestion_clientes_proyectos.md`).
- **Entregables como entidad propia** con tipo (especificación funcional, documentación de modelo/prompt, diagrama de flujo de automatización, manual de usuario, informe de pruebas), vinculada a un hito de facturación y a un repositorio versionado, con permisos diferenciados interno/cliente — ninguna plataforma investigada (SuiteDash, Dubsado, HoneyBook, Bonsai, monday, ClickUp, Teamwork, Accelo, Productive, Scoro, Function Point, Mission Control, HubSpot Service Hub) tiene esto; todas usan "Docs" o adjuntos genéricos (`gestion_clientes_proyectos.md`).
- **Registro de "costo de cómputo/API de IA" como partida de rentabilidad del proyecto**, junto a horas y gastos — ninguna PSA genérica lo cubre (`gestion_clientes_proyectos.md`).
- **Health score híbrido** (consumo de retainer + cumplimiento de SLA + señal técnica de monitoreo del sistema de IA desplegado: uptime, tasa de error, drift) — más accionable para servicio 1-a-1 que el scoring tipo SaaS de HubSpot Service Hub, y no cubierto por ninguna plataforma de agencia investigada (`gestion_clientes_proyectos.md`).

**Gaps/contradicciones marcados en la fuente:** reseñas de Function Point se contradicen explícitamente sobre si su facturación de retainers es simple o "tosca" (clunky). No hay documentación primaria sobre cómo Scoro/Function Point calculan exactamente utilización facturable ni el "rollover" de horas no usadas en un retainer. No se encontró ningún caso documentado de una agencia de IA/automatización usando un health score formal — todas las fuentes de health score son de SaaS B2B general o agencias creativas.

---

## (d) Facturación y billing (proyecto, retainer, uso de IA)

**[Table-stakes]**
- Depósito inicial (30-50%) + pagos por hito ligados a entregables verificables + pago final — patrón de agencias de diseño/construcción (Everhour, QuickBooks) (`gestion_clientes_proyectos.md`).
- Hitos de facturación integrados con el seguimiento de tareas (no una herramienta de facturación aislada que cree silos) — Wrike, ClickUp, Flowlu (`gestion_clientes_proyectos.md`).
- Facturación recurrente tipo retainer tratada como "mini-proyecto por periodo de facturación" con factura programada automática — Scoro (`gestion_clientes_proyectos.md`).
- Integración de cobro (tarjeta, transferencia, Google/Apple Pay) directamente en el documento de propuesta/factura — HoneyBook, Bonsai (`pipeline_ventas_leads.md`, `comunicacion_portal_cliente.md`).

**[Diferenciador]**
- **Separación nativa de línea de "fee de construcción" vs. "retainer de mantenimiento/monitoreo"** en el mismo contrato — recomendación de pricing observada en agencias de IA (MindStudio/Ertas), no resuelta por ninguna herramienta genérica (`gestion_clientes_proyectos.md`).
- **Facturación por consumo de IA/API**, soportando los 3 modelos de mercado observados: (1) pass-through + retainer (se cobra el uso a costo/markup declarado más retainer de gestión), (2) tarifa plana que absorbe el costo (sin desglose, riesgo de margen si no hay "guardrails" de uso), (3) híbrido con umbral (`automatizacion_ia_integraciones.md`).
- **Atribución de consumo por cliente vía API key separada** (por cliente, proyecto o workflow), con monitoreo de costo por cliente, costo por modelo y "daily burn rate" para decidir upsell/limitar uso/ajustar facturación (`automatizacion_ia_integraciones.md`).
- **Registro de costos más allá del modelo/API** (herramientas, sub-agentes, voz, WhatsApp): el costo directo de modelo/API es solo 30-50% del TCO real de una carga de trabajo agéntica típica, según una fuente — la facturación basada solo en tokens de LLM subestima el costo real (`automatizacion_ia_integraciones.md`).
- **Generación automática de factura/línea de factura a partir del registro de consumo de IA en tiempo real** — no se encontró ningún caso que describa esta mecánica ya implementada; hoy se hace manualmente combinando hojas de cálculo con dashboards de cada proveedor (`automatizacion_ia_integraciones.md`, Gaps).

**Gaps/contradicciones marcados en la fuente:** hay desacuerdo entre fuentes sobre si aplicar markup al pass-through de costos de IA (una fuente dice que sin markup evita disputas; otra plantea que comprar tokens al por mayor con descuento podría justificar markup) — cuestión contractual no resuelta. Los rangos de precio de retainers de IA citados (500-20.000 USD/mes según la fuente) no están verificados cruzadamente.

---

## (e) Comunicación y portal de cliente

**[Table-stakes]**
- Portal de cliente de marca blanca (dominio propio, SSL, logo/colores, a veces app móvil propia) con acceso a proyectos, facturas, contratos/propuestas y documentos — SuiteDash, Agiled, Clinked, Moxie, Plutio, Bonsai (`comunicacion_portal_cliente.md`).
- Login sin fricción (enlace mágico o invitación por email, sin necesidad de crear cuenta) — Moxie, Plutio (`comunicacion_portal_cliente.md`).
- Firma, pago y aprobación de presupuestos/contratos integrados en el mismo flujo del portal — Agiled, HoneyBook, Bonsai (`comunicacion_portal_cliente.md`).
- Sincronización de email (Gmail/Outlook) con registro automático en la línea de tiempo del contacto/trato/proyecto — Copper, Dubsado (`comunicacion_portal_cliente.md`).
- Bandeja de equipo compartida (ventas@/soporte@) con menciones internas y notas privadas — Nutshell, Salesmate, Pipedrive, HubSpot (`comunicacion_portal_cliente.md`).
- Agendado de reuniones con enlace de reserva público, recordatorios/seguimientos automáticos y sincronización con el registro del CRM — Calendly + integraciones nativas con CRM (`comunicacion_portal_cliente.md`).
- Firma electrónica con seguimiento de apertura/firma/pago — HoneyBook, Bonsai (`comunicacion_portal_cliente.md`).

**[Diferenciador]**
- **Vista de "estado de pipeline de entrega"** para el cliente (discovery→desarrollo→pruebas→producción), más allá de solo facturas/documentos — el hueco más repetido entre reseñas independientes de Dubsado y HoneyBook (`comunicacion_portal_cliente.md`).
- **Separación nativa de comentarios internos vs. de cliente** en el mismo objeto (flag `visible_para_cliente`), algo que ni ClickUp resuelve nativamente (solo vía workaround de tarea padre + subtareas) (`comunicacion_portal_cliente.md`).
- **Chat en tiempo real cara al cliente dentro del portal** — presente en Agiled, menos común en suites horizontales de PM (`comunicacion_portal_cliente.md`).
- **"Bloque de entregable" como tipo de objeto nativo del portal**: enlace de demo, acceso gestionado/revocable al agente o chatbot desplegado, y métricas de uso en vivo — hoy se resuelve pegando enlaces sueltos (Loom, demo link) en mensajes o archivos genéricos; ninguna plataforma lo trata como objeto propio (`comunicacion_portal_cliente.md`).
- **Registro explícito del "modelo de custodia de credenciales"** por cliente (quién posee las API keys/cuentas de las herramientas de IA desplegadas: cliente posee su instancia con acceso delimitado y revocable para la agencia, vs. cliente entrega todo) como parte formal del onboarding — decisión de producto y de comunicación, no resuelta por ninguna guía oficial (`comunicacion_portal_cliente.md`).
- **Resúmenes/narrativas automáticas sobre métricas de uso** en lugar de solo gráficos crudos, para presentar a clientes no técnicos (recomendación consistente: narrar el cambio y la acción siguiente, no solo mostrar la cifra) (`comunicacion_portal_cliente.md`).
- **Capa de "traducción" de conceptos técnicos**: evitar jerga (LLM, workflow, API, modelo) en la cara al cliente, usar analogías (agente de IA = "contratar" a alguien), nunca mostrar el canvas técnico del builder en una demo a un no técnico — recomendación de práctica, no función de software, pero debería informar cómo se diseñan las pantallas cara al cliente (`comunicacion_portal_cliente.md`).

**Gaps marcados en la fuente:** no hay confirmación directa de cómo HoneyBook/SuiteDash/Bonsai/Clinked separan comentarios internos vs. cliente en un mismo proyecto (se asume "doble espacio" por diseño, sin cita directa). No se encontró comparación verificada de ChatDash (dashboard de cliente para agencias de IA) frente a alternativas. No hay guía oficial (n8n/Make/Zapier) sobre custodia de credenciales — solo discusiones de comunidad.

---

## (f) Automatización de procesos internos

**[Table-stakes]**
- Builder visual tipo "if-this-then-that": trigger (evento o fecha) → condición/rama → acción(es) encadenadas multi-paso, con orden secuencial y stop-on-fail — HubSpot Workflows, Pipedrive Automations, monday.com board automations/recipes, GoHighLevel Workflow AI Builder (`automatizacion_ia_integraciones.md`).
- Triggers de evento (objeto creado/actualizado/eliminado) y de fecha (antes/en/después, con campos por defecto o personalizados) — Pipedrive (`automatizacion_ia_integraciones.md`).
- **Webhooks como trigger y como acción nativa** — añadido por Pipedrive en 2024; es la pieza que permite conectar con n8n sin depender de un conector propietario (`automatizacion_ia_integraciones.md`).
- Capa de IA generativa que redacta el workflow completo (trigger+ramas+acciones) a partir de una instrucción en lenguaje natural — HubSpot Breeze "Create workflow > With AI", GoHighLevel Workflow AI Builder, monday AI Workflow Builder (`automatizacion_ia_integraciones.md`).

**[Diferenciador]**
- Para una agencia cuya "capa de pegamento" externa ya es n8n, el CRM propio no necesita replicar un builder de automatización completo internamente: el valor diferenciador real es una **API pública + sistema de webhooks entrantes/salientes bien documentado**, para que n8n orqueste y el CRM solo reciba/emita eventos — evita depender de que el CRM tenga un "conector oficial de n8n" (mucho menos común que uno de Zapier/Make) (`automatizacion_ia_integraciones.md`).

**Gaps marcados en la fuente:** no hay documentación oficial sobre límites exactos de ejecuciones por plan en monday.com/Pipedrive. No se confirmó con fuente oficial la lista completa de modelos de IA en los pasos de workflow de GoHighLevel (solo posts de comunidad).

---

## (g) Funciones de IA embebidas en el propio CRM

**[Table-stakes — "básico esperado 2026" según convergencia de fuentes]**
1. Lead scoring predictivo — Salesforce Einstein, Zoho Zia (`automatizacion_ia_integraciones.md`).
2. Resumen y actualización automática del CRM tras una llamada/reunión (transcripción → próximos pasos → campos actualizados) — HubSpot "Smart Deal Progression", Fireflies "Autofill CRM" (`automatizacion_ia_integraciones.md`).
3. Redacción asistida de emails/seguimientos — HubSpot Breeze, Microsoft Dynamics 365 Copilot (`pipeline_ventas_leads.md`, `automatizacion_ia_integraciones.md`).
4. Chatbot/agente de calificación de leads entrantes — HubSpot AI Customer Agent, Intercom "Fin for Sales" (`pipeline_ventas_leads.md`, `automatizacion_ia_integraciones.md`).
5. Insights/anomalías generadas automáticamente sobre datos del CRM — Zoho Zia "composite AI architecture", Salesforce Agentforce (listas de cuentas priorizadas) (`automatizacion_ia_integraciones.md`).

**[Diferenciador / consideración de diseño]**
- La tendencia de 2025→2026 es pasar de "IA que sugiere" a **"IA que actúa"** (agentes que califican, agendan, actualizan el CRM y redactan sin intervención humana) — Gartner proyecta que el gasto en CRM con IA agéntica superará al gasto en CRM sin ella en 2028; diseñar el CRM pensando en agentes con permisos/guardrails desde el inicio, no solo asistentes pasivos (`automatizacion_ia_integraciones.md`).
- **Auditoría de las acciones que toma la IA** como requisito desde el día uno (no un "afterthought") — la fiabilidad del reporting de estas funciones es señalada como punto débil incluso por los propios proveedores (Intercom) (`automatizacion_ia_integraciones.md`).
- Dado que el propio G2 (State of AI in CRM 2026) señala que datos mal estructurados y señales de pipeline desactualizadas limitan lo que la IA puede aportar, la prioridad de ingeniería debería ser primero la calidad/estructura de los datos, y solo después las capas de IA generativa (`pipeline_ventas_leads.md`).

**Gaps marcados en la fuente:** no hay evaluación independiente (no-vendor) de la precisión real del scoring/calificación por IA; todas las cifras de efectividad (p. ej. "2x higher response rates" de HubSpot, 68.000 leads reenganchados por Agentforce de Salesforce) son autorreportadas sin metodología publicada.

---

## (h) Analítica y reporting

**[Table-stakes]**
- Dashboard de pipeline con forecast por etapa, tasas de conversión entre etapas, y metas vs. desempeño — Pipedrive "Insights", HubSpot, Salesforce (categorías de forecast: pipeline/best case/commit/closed), monday CRM (`analitica_integraciones_ux.md`).
- Fórmulas estándar de la industria: tasa de conversión por etapa = deals que avanzan ÷ deals en etapa actual; velocidad de pipeline = (oportunidades calificadas × tamaño promedio × win rate) ÷ duración del ciclo — Pipedrive (`analitica_integraciones_ux.md`).
- Reportes de utilización/rentabilidad/WIP (work-in-progress) y forecasting de ingresos por capacidad — Scoro, Productive.io ("cada cliente/proyecto = centro de profit" con overhead asignado) (`analitica_integraciones_ux.md`).
- Dashboards personalizables con widgets configurables — monday CRM, Scoro (`analitica_integraciones_ux.md`).
- Métricas de customer success: health score, churn/renovación en el tiempo, ingresos de expansión/contracción, CLV (fórmula Salesforce: Ingreso promedio × vida del cliente − costos de servicio) (`analitica_integraciones_ux.md`).

**[Diferenciador]**
- **Combinar la capa "ventas/CRM clásico"** (pipeline, conversión, forecast — referencia Pipedrive/Salesforce/HubSpot) **con la capa "operaciones de agencia/PSA"** (rentabilidad por cliente/proyecto, utilización facturable, WIP — referencia Scoro/Productive.io) en un solo producto: ningún CRM de venta puro cubre bien la capa 2 de forma nativa (`analitica_integraciones_ux.md`).
- **Rentabilidad por cliente/proyecto incluyendo costos de IA variables** (tokens, APIs, sub-agentes) junto a horas facturadas y honorarios — extensión del patrón Productive/Scoro que ninguna PSA genérica cubre (`analitica_integraciones_ux.md`, cruzando con `automatizacion_ia_integraciones.md`).
- **Reporting avanzado y dashboards personalizados disponibles desde el día uno**, sin la restricción artificial de "solo en planes Enterprise" que imponen casi todos los vendors comerciales — un CRM propio no tiene esa limitación de monetización (`analitica_integraciones_ux.md`).

**Gaps marcados en la fuente:** no hay documentación verificada (más allá de marketing) de churn/renewal metrics nativos como widgets listos en Pipedrive/Salesforce/Zoho/monday. No se pudo verificar con fuente independiente la profundidad real de reportes de Scoro vs. Productive.io (solo contenido del propio vendor). No se encontró información sobre reporting de "capacidad de equipo" en HubSpot/Pipedrive/Attio.

---

## (i) Funciones específicas para agencias de IA

Este bloque consolida lo que las notas identifican como necesidades de dominio exclusivas de una agencia que construye y mantiene agentes/automatizaciones de IA para clientes (no cubiertas por ningún CRM/PSA genérico investigado).

**[Diferenciador — núcleo del "dogfooding"]**
- **Biblioteca de plantillas de automatización/agentes reutilizables**, al estilo "Snapshots" de GoHighLevel (plantilla maestra → clon desplegado por cliente, con staging antes de producción y changelog de versiones), vinculando cada workflow de n8n/Make de la agencia a los clientes donde está desplegado (`automatizacion_ia_integraciones.md`).
- **Atribución de costo de IA/API por cliente**: API key separada por cliente/proyecto/workflow, con alertas de costo por cliente, costo por modelo y "daily burn rate" (`automatizacion_ia_integraciones.md`).
- **Monitoreo de uptime/salud específico de agentes de IA desplegados por cliente** (último error, tasa de error, estado activo) — no se encontró ninguna herramienta de uptime diseñada específicamente para esto; las genéricas (Spectate, Parny) no están especializadas (`automatizacion_ia_integraciones.md`).
- **Registro del "modelo de custodia de credenciales"** por cliente/proyecto (ver también módulo e) como parte del perfil del cliente, no solo del onboarding puntual (`comunicacion_portal_cliente.md`).
- **Entregables tipados específicos de IA** (documentación de modelo/prompt, diagrama de automatización, dataset/spec de datos) con versionado — ver módulo (c) (`gestion_clientes_proyectos.md`).
- **Facturación por consumo de IA configurable por cliente** entre los 3 modelos de pricing del sector — ver módulo (d) (`automatizacion_ia_integraciones.md`).
- Herramientas comparables parciales ya existentes en el mercado, útiles como referencia de diseño: GoHighLevel "AI Usage Dashboard" + "Agent Logs Metrics" (a nivel agencia, solo admins), plantilla Taskade "AI Agency Client Systems Dashboard" (board por cliente con qué "empleados de IA" están desplegados), Osher/administrate.dev (construido específicamente para que agencias atribuyan costos de workflow por cliente) (`automatizacion_ia_integraciones.md`).

**Gap central marcado explícitamente en la fuente:** no existe ningún caso de estudio publicado de una agencia de IA/automatización describiendo la arquitectura real de su propio CRM interno; toda la evidencia es indirecta. Esto confirma que el conjunto (biblioteca de plantillas + atribución de costo + monitoreo de uptime de agentes) es, a la fecha de esta investigación, un hueco de mercado real y no una funcionalidad "copiable" de un competidor líder — debe tratarse como apuesta de producto, con el riesgo de incertidumbre que eso implica.
