# 03 — Workflows de extremo a extremo

Procesos completos que el CRM debería poder modelar, como secuencias numeradas. Cada workflow indica en qué notas de investigación se basa y qué pasos son inferencia editorial (combinando patrones observados) vs. cita directa de una fuente. No se incluye ninguna decisión de implementación técnica — solo la secuencia lógica de negocio.

---

## 1. Flujo de venta (lead → cualificación → propuesta → firma → cobro de depósito)

Basado en el patrón observado en Pipedrive/Productive/Copper y en las necesidades específicas de venta consultiva de IA (`pipeline_ventas_leads.md`).

1. **Captura del lead** vía formulario con lógica condicional, chat de calificación o enriquecimiento automático (LinkedIn/dominio/Clay) — HubSpot, Attio, folk.
2. **Enriquecimiento automático** del registro (empresa, cargo, stack tecnológico) antes de cualquier contacto manual — Attio+Clay.
3. **Cálculo de fit score + engagement score** por separado (no un único número) y asignación/enrutamiento automático según reglas (fuente, tamaño de empresa, ubicación) — HubSpot, monday CRM.
4. **Llamada de descubrimiento comercial** (agenda: rapport → necesidades → presupuesto/timeline → siguiente paso), idealmente liderada por humano con IA de apoyo para pre-research y redacción posterior — Contra/consultor practicante.
   - *Inferencia editorial*: aplicar campos tipo **BANT** en esta etapa (presupuesto estimado, decisor, necesidad, urgencia) como filtro rápido.
5. **Etapa de discovery técnico** (diferenciador propio de agencia de IA, no cita de un único vendor): checklist/formulario estructurado de sistemas actuales, volumen/calidad de datos, integraciones necesarias, stack tecnológico y madurez de datos del cliente — insumo directo para poder cotizar.
   - *Inferencia editorial*: para deals de mayor envergadura, añadir campos tipo **MEDDIC** (métricas de éxito esperadas, "champion" interno, proceso de evaluación del cliente).
6. **Generación de propuesta** con: (a) alcance técnico basado en el discovery, (b) caso de éxito relevante adjunto automáticamente según industria/tipo de proyecto, (c) línea de "fee único de implementación" y línea separada de "retainer mensual de mantenimiento" en el mismo documento.
7. **Envío y seguimiento de apertura** de la propuesta — notificación cuando el cliente la abre/firma — HoneyBook, SuiteDash.
8. **Negociación** (si aplica), con alertas de "rotting"/estancamiento si el deal lleva demasiado tiempo sin avanzar — Pipedrive.
9. **Firma electrónica del contrato** integrada en el mismo documento de propuesta — HoneyBook, Bonsai.
10. **Generación automática de factura de depósito** (30-50% según patrón de industria de diseño/construcción) inmediatamente tras la firma — Everhour, QuickBooks (patrón análogo de construcción).
11. **Disparo automático hacia el flujo de onboarding** (workflow 2) sin doble entrada de datos — patrón SuiteDash ("propuesta aceptada → proyecto + calendario de facturación").

**Gaps que afectan este flujo:** no existe plantilla de pipeline publicada específicamente para "agencias de servicios de IA" (los pasos 4-6 son inferencia razonada, no cita textual de una única fuente); no hay framework publicado para estimar esfuerzo/horas en el paso 5-6, identificado como hueco de mercado.

---

## 2. Flujo de onboarding (firma → kickoff → proyecto creado desde plantilla)

Basado en el patrón universal observado entre Dubsado, HoneyBook, SuiteDash, Accelo y monday.com (`gestion_clientes_proyectos.md`).

1. **Trigger: contrato firmado** (fin del workflow 1).
2. **Generación de factura/depósito** (si no se generó ya en el paso de ventas) — Dubsado.
3. **Activación del portal del cliente** de marca propia — Dubsado, SuiteDash.
4. **Checklist de kickoff interno (traspaso ventas→entrega)** *antes* de exponer nada al cliente: qué se prometió, qué le importa al cliente, señales de alerta — recomendación de llamada interna de 15-45 min entre ventas y entrega, previa al kickoff con cliente — Copper sales-delivery playbook.
5. **Creación de proyecto desde plantilla** según tipo de servicio (chatbot, automatización, agente de IA, consultoría de datos), con scope precargado desde la propuesta — Accelo (estado "Requested" al cerrar el trato), monday.com (traspaso automático de historial de comunicación y tareas).
6. **Formulario de intake técnico específico de IA** enviado vía portal del cliente (acceso a datos, sistemas a integrar, stack actual) — paso diferenciador, inferido a partir de los patrones de intake genéricos de SuiteDash "FLOWs".
7. **Registro explícito del "modelo de custodia de credenciales"** acordado con el cliente (cliente posee su instancia/cuentas con acceso delimitado y revocable para la agencia, vs. cliente entrega todo) — patrón de comunidad n8n vs. Make.com.
8. **Kickoff formal con el cliente** (60-90 min, separado de la primera sesión de trabajo), repasando cronograma, hitos y entregables — Teamwork, Productive.io ("a signed contract is not a running project").
9. **Primer login del cliente al portal**, donde ya ve un proyecto configurado con hitos, listas de tareas y responsables — Teamwork ("transmite competencia desde el inicio").

**Duración de referencia observada:** ClickUp estima 10-15 días hábiles para una incorporación típica de cliente de agencia (cifra de guía de producto, no verificada de forma independiente).

**Gaps:** no se encontró un caso documentado de una agencia de IA específica describiendo su checklist de kickoff real (patrones extrapolados de agencias de marketing/creativas); no hay documentación oficial detallada sobre lógica condicional exacta de formularios de intake en SuiteDash.

---

## 3. Flujo de entrega de proyecto de IA (discovery → datos → construcción → pruebas → despliegue → traspaso → soporte)

Esta es la plantilla de fases que, según las notas, **ningún producto investigado ofrece pre-construida** — se construye combinando marcos técnicos documentados (CPMAI del PMI, Discovery-Alpha-Beta del gobierno del Reino Unido, ciclo DataCamp) con la estructura de hitos/Gantt de las PSA (`gestion_clientes_proyectos.md`).

1. **Discovery/Intake técnico**: evaluación de datos existentes y preparación del plan de modelado/automatización — GOV.UK guidance ("la fase de Discovery en IA suele ser más larga y costosa que en proyectos sin IA").
2. **Preparación de datos**: limpieza, etiquetado, estandarización, deduplicación — marco CPMAI del PMI.
3. **Diseño/Prototipo**: paso intermedio inferido (no nombrado explícitamente en los marcos de ciclo de vida de IA revisados) entre preparación de datos y construcción, para alinear expectativas del cliente antes de construir.
4. **Construcción (modelo/automatización)**: selección y entrenamiento del modelo o desarrollo del flujo de automatización, guiado por objetivos medibles definidos en fases previas — CPMAI; sprints iterativos tienen sentido aquí (p. ej. afinar un agente conversacional) — ClickUp Sprints.
5. **Pruebas (UAT, validación con el cliente)**: paso de validación con el cliente, con **hito de pago verificable** asociado (ej. "modelo/automatización validado en entorno de pruebas") — patrón de hitos facturables de Flowlu aplicado a este contexto.
6. **Despliegue**: integración del modelo/automatización en los sistemas/plataformas del cliente para que opere eficazmente — DataCamp AI project cycle, Emerj (modelo de 3 fases: PoC→piloto→producción).
7. **Traspaso/Documentación**: entrega formal de documentación de modelo/prompt, diagramas de automatización, manual de usuario — ningún marco de ciclo de vida de IA revisado nombra formalmente este paso como "handoff"; es una adición de las notas para cerrar el vacío comercial que los marcos técnicos (puramente técnicos, no comerciales) dejan abierto.
8. **Soporte y monitoreo (retainer)**: la fase post-despliegue se modela como **proyecto recurrente** (no como tarea suelta del proyecto original), con health checks periódicos y corrección de errores — patrón observado en retainers de automatización n8n/Make/Zapier y en el modelo de "mini-proyecto por periodo de facturación" de Scoro.

**Nota de diseño explícita de la fuente:** los tableros kanban son más naturales para el día a día del equipo técnico (tareas de desarrollo); los hitos/Gantt comunican el avance al cliente; los sprints tienen sentido en fases de construcción iterativa — usar las tres estructuras según la fase, no una sola para todo el proyecto (`gestion_clientes_proyectos.md`, Inferences).

**Gaps:** ninguna plataforma investigada ofrece plantillas de fase pre-construidas para IA (todas son genéricas de "servicios profesionales"); no hay evidencia empírica de qué estructura (kanban vs. Gantt vs. sprints) prefieren en la práctica las agencias de IA para cada fase — esta secuencia de 8 pasos es una construcción propia a partir de marcos técnicos y patrones comerciales, no una cita única y verificada.

---

## 4. Flujo de facturación recurrente / retainer (incluyendo consumo de IA)

Basado en los tres modelos de pricing de IA observados y en el patrón PSA de "retainer como mini-proyecto por periodo" (`gestion_clientes_proyectos.md`, `automatizacion_ia_integraciones.md`).

1. **Conversión del proyecto a retainer** al llegar a la fase de soporte (fin del workflow 3, paso 8), reutilizando la misma lógica de "mini-proyecto por periodo de facturación" — Scoro.
2. **Configuración del modelo de facturación de IA para ese cliente**, eligiendo entre:
   - (a) *Pass-through + retainer*: se factura el uso a costo/markup declarado, más un retainer fijo por la gestión del agente.
   - (b) *Tarifa plana / costo absorbido*: el costo de tokens se incluye en la estimación inicial, sin desglose — requiere "guardrails" de uso para no erosionar margen.
   - (c) *Híbrido con umbral*: tarifa base + componente de uso o incentivo por desempeño, con términos y umbrales claros en contrato.
   — guía de pricing de agencias de IA (digitalagencynetwork.com).
3. **Emisión de API key separada por cliente/proyecto/workflow** para que el consumo de IA se pueda atribuir directamente — recomendación operativa (DEV Community).
4. **Monitoreo continuo de consumo**: costo por cliente (tenant), costo por modelo, tasa de consumo diaria ("daily burn rate").
5. **Registro de costos más allá del modelo/API**: herramientas, sub-agentes, voz, WhatsApp — el costo directo de modelo/API es solo 30-50% del TCO real de una carga de trabajo agéntica típica (Enterprise DNA).
6. **Comparación horas/uso reales vs. contratadas** cada periodo de facturación — señal de riesgo de no-renovación si el cliente usa consistentemente menos de lo contratado, o de oportunidad de upsell si lo supera — playbook de agencia (Enterprise DNA).
7. **Generación automática de la factura o línea de factura** del periodo, a partir del registro de consumo (horas + IA/API), con posibilidad de "arrastrar" horas no usadas según la configuración del contrato — patrón Scoro.
8. **Health check periódico** (revisión de salud del workflow/automatización, corrección de errores si cambia un modelo o una API upstream) — práctica de retainers de automatización (Contra).

**Gaps:** no se encontró ningún caso documentado y verificado (no "starting at" de freelancer) de cifras reales de retainers de IA contratados; no hay mecánica documentada de "generación automática de factura a partir de consumo de IA" ya implementada en ninguna herramienta — este workflow combina prácticas de pricing (documentadas) con una mecánica de automatización (no documentada como ya existente en el mercado), es decir, es en parte propuesta de diseño, no replicación de un flujo ya probado.

---

## 5. Flujo de automatización interna (triggers → condiciones → acciones)

Gramática estándar observada en HubSpot, Pipedrive, monday.com y GoHighLevel, aplicable a cualquier proceso interno que el CRM deba automatizar (`automatizacion_ia_integraciones.md`).

1. **Trigger**: evento (objeto creado/actualizado/eliminado: deal, persona, lead, proyecto, factura) o fecha (antes/en/después, con campo por defecto o personalizado) — Pipedrive.
2. **Condición/rama**: evaluación de criterios (ej. fuente del lead, tamaño de empresa, etapa del pipeline); una condición fallida detiene los pasos siguientes ("stop-on-fail") — Pipedrive.
3. **Acción(es) encadenadas**, ejecutadas en orden: crear/actualizar registro, enviar email/SMS, crear tarea, notificar a un canal (Slack/Teams), **disparar un webhook saliente** — Pipedrive, monday.com.
4. **(Opcional) Redacción asistida por IA del propio workflow**: generar trigger+ramas+acciones a partir de una instrucción en lenguaje natural — HubSpot Breeze, GoHighLevel Workflow AI Builder, monday AI Workflow Builder.
5. **Registro de auditoría de la ejecución**: qué trigger disparó, qué condiciones se evaluaron, qué acciones se ejecutaron — recomendación inferida a partir de la advertencia sobre fiabilidad del reporting de IA (Intercom) y la necesidad general de poder depurar automatizaciones.

**Aplicación recomendada para el caso específico de la agencia** (inferencia editorial, cruzando con el módulo (f) de `01-funcionalidades-clave.md`): el CRM no necesita un builder de automatización interno tan completo como HubSpot/Pipedrive si la agencia ya usa n8n como capa de orquestación externa; en ese caso, el paso 3 debería priorizar **webhooks entrantes/salientes bien documentados** sobre un builder visual propio, dejando que n8n sea el "cerebro" de automatización y el CRM solo emita/reciba eventos.

**Gaps:** no hay documentación oficial sobre límites de ejecuciones por plan en monday.com/Pipedrive (de todas formas no aplicable a un CRM propio sin restricciones de licencia); no se confirmó con fuente oficial la lista completa de modelos de IA usables en pasos de workflow de GoHighLevel.

---

## 6. Flujo de customer success / renovación

Basado en el patrón de agencias de servicios (más simple que el "health score" tipo SaaS de HubSpot Service Hub) combinado con la oportunidad de señal técnica propia de IA (`gestion_clientes_proyectos.md`).

1. **Cálculo continuo del ratio de consumo del retainer** (horas/alcance usado vs. contratado) — señal comercial principal, más accionable que un health score complejo tipo SaaS para una relación de servicio 1-a-1 (Enterprise DNA).
2. **Cruce con cumplimiento de SLA de soporte** (tiempos de respuesta ante fallos del agente/automatización) — segunda señal comercial.
3. **Incorporación de señal técnica del sistema desplegado**: uptime del agente, tasa de error de la automatización, drift del modelo — diferenciador propio de una agencia de IA, no ofrecido por ninguna plataforma genérica investigada.
4. **Cálculo de un health score combinado** (comercial + técnico) y actualización automática del estado del cliente — adaptación del patrón HubSpot Service Hub (scoring configurable con umbrales) a las señales propias del dominio de IA.
5. **Marcado de ventana de renovación por fecha de fin de contrato**, con alerta anticipada (ejemplo de referencia: alertar 120 días antes de la fecha de fin — afirmación de producto no verificada independientemente; otro ejemplo citado: de 40 cuentas, ~10 en ventana de renovación de 90 días en un momento dado) — Enterprise DNA, Fueler.
6. **Disparo de playbook de renovación o upsell** según el resultado: cliente con consumo consistentemente bajo del retainer → riesgo de no-renovación (acción: revisar valor entregado antes de la renovación); cliente que supera su asignación y paga recargos → candidato a upsell de automatizaciones adicionales — playbook de agencia (Enterprise DNA).
7. **(Opcional, inspirado en HubSpot)** Uso de "playbooks" con prompts y campos requeridos repetibles para las llamadas de renovación/revisión de cuenta, y plantillas de programa para onboarding/adopción/riesgo/renovación/expansión (SuccessBLOCs) — adaptar el concepto, no necesariamente la implementación de HubSpot (solo disponible en planes Professional/Enterprise).

**Gaps:** no se encontró ningún caso documentado de una agencia de automatización/IA usando explícitamente un health score formal (todas las fuentes de health score eran de SaaS B2B general o agencias de marketing/creativas); no se pudo verificar independientemente el rango de "tasa de éxito de upsell" (60-70%) citado en un blog sin fuente original clara — no debe tomarse como benchmark fiable. Accelo, Productive.io, Scoro, Function Point y Mission Control no mostraron evidencia de funciones de customer success post-venta (se enfocan en entrega de proyectos/PSA).
