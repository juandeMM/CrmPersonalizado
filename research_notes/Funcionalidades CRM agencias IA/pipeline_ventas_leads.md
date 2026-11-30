# Captura de leads, cualificación y pipeline de ventas en CRMs para agencias de servicios/consultoría (con foco en agencias de IA)

## ¿Cómo capturan y cualifican leads los CRMs modernos (formularios, chat, lead scoring, enriquecimiento, scoring con IA)?

### Takeaway
El patrón estándar de 2025-2026 es: capturar vía formularios/chat/landing con lógica condicional → enriquecer automáticamente el registro (datos de empresa, cargo, tecnología) con proveedores de datos o IA → asignar un lead score (basado en reglas o en IA) que combina "fit" (encaja con el ICP) y "engagement" (interacción) → enrutar/asignar automáticamente. La IA se está moviendo de "puntuar" a "actuar" (agentes que cualifican conversacionalmente y agendan reuniones).

### Cited Findings
- **HubSpot**: formularios con progressive profiling, acortamiento de formularios y lógica condicional que enruta leads; pop-ups, landing pages y chatbots intercambian contenido/ofertas por datos de contacto — [HubSpot Lead Capture](https://www.hubspot.com/products/marketing/lead-capture)
- **HubSpot AI Customer Agent**: atiende visitantes 24/7, responde preguntas de producto, cualifica según criterios definidos por el usuario y captura datos de contacto o agenda reuniones; se posiciona como alternativa "sin formularios" — [HubSpot AI Customer Agent](https://www.hubspot.com/products/artificial-intelligence/use-cases/capture-and-qualify-marketing-leads)
- **HubSpot Lead Scoring**: permite crear scores personalizados basados en "fit", "engagement" o ambos; incluye un modelo asistido por IA que analiza interacciones pasadas de leads que sí convirtieron para recomendar cómo construir el score; los scores se actualizan dinámicamente con emails, landing pages, formularios, anuncios y visitas web — [HubSpot Lead Scoring](https://www.hubspot.com/products/lead-scoring), [HubSpot Predictive Lead Scoring](https://www.hubspot.com/products/sales/predictive-lead-scoring)
- Lead scoring en HubSpot aparece ligado a planes Marketing Hub Professional / Sales Hub Professional (no en el tier gratuito) — [HubSpot Lead Scoring](https://www.hubspot.com/products/lead-scoring)
- **Attio**: enriquecimiento integrado desde "cientos de fuentes" para poblar registros del CRM; agente de IA "AI Research" para enriquecimiento/cualificación; el agente "Origami" verifica cada prospecto contra personas/empresas existentes en Attio antes de añadirlo a una lista — [Attio Enrichment](https://attio.com/platform/enrichment), [Sacra sobre Attio](https://sacra.com/chat/h/06d85267-0270-4db5-9db9-ba1674ee066e/)
- **Attio + Clay**: integración nativa que permite "waterfall enrichment" a través de 150+ proveedores de datos para completar tamaño de empresa, stack tecnológico, cargos y señales de intención antes de volcar los datos a Attio — [Clay changelog Attio](https://www.clay.com/changelog/attio)
- **Attio Workflows** (motor de automatización visual) disponible incluso en el plan gratuito; uno de sus usos es lead scoring; el plan Plus ($29/asiento/mes anual o $36/mes) añade email sequences, filtros avanzados, créditos de enriquecimiento e integraciones — [Attio Plus](https://sacra.com/chat/h/06d85267-0270-4db5-9db9-ba1674ee066e/)
- **folk**: extensión de Chrome ("folkX") que importa leads desde LinkedIn y enriquece datos automáticamente; "smart fields" para encontrar emails en 1 clic; integra Gmail, LinkedIn, WhatsApp — [folk Agency CRM](https://folk.app/crm-for-x/agencies)
- **Copper**: registra actividad de leads automáticamente desde Gmail, Calendar y Drive sin entrada manual; incluye "AI flags" para visibilidad instantánea — [Copper Lead Tracking](https://www.copper.com/track-leads), [Copper Lead Funnel](https://www.copper.com/lead-funnel)
- **Salesforce Einstein**: "Einstein Opportunity Scoring" estima la probabilidad de cierre de un lead/oportunidad considerando señales recientes positivas y negativas; vista "Intelligence View" muestra un grado de "Fit" (ej. A+) y un "Hot Signal Score" con razones de priorización — [Salesforce AI Lead Scoring](https://www.salesforce.com/au/artificial-intelligence/ai-lead-scoring/)
- Salesforce reporta (cifra propia, no auditada externamente) un aumento del 32% en conversión de prospecto a comprador con Einstein Lead Scoring, y clientes que combinan Einstein Opportunity Scoring con Sales Cloud/Forecasting reportan +14% en win rate — [Salesforce AI Lead Scoring](https://www.salesforce.com/au/artificial-intelligence/ai-lead-scoring/)
- Las funciones de IA de Sales Cloud dependen de la edición: la edición "Unlimited" incluye la suite completa de IA de ventas "out of the box"; otras ediciones requieren productos adicionales — [Salesforce AI Lead Scoring](https://www.salesforce.com/au/artificial-intelligence/ai-lead-scoring/)
- **Zoho CRM**: asistente de IA "Zia" analiza datos para detectar patrones; la automatización se reparte en cuatro mecanismos: Zia, Workflow Rules, Blueprints y Cadences; posicionado como "Zia AI for predictions & lead scoring" para equipos con presupuesto ajustado — [TechRepublic Zoho vs Monday](https://www.techrepublic.com/pt/article/monday-vs-zoho/)
- **monday CRM**: scoring de leads mediante una fórmula preestablecida en el tablero de leads que se actualiza automáticamente con datos y actividad; marketing describe "asignación automática de intent scores según nivel de engagement e intención de compra"; la asignación de leads se configura vía automation builder con criterios de fuente, ubicación, tamaño de empresa o campo personalizado — [monday Lead Scoring](https://monday.com/ap/llm/crm-llm/lead-scoring-crm)
- Reviews de G2 puntúan monday más alto en facilidad de uso (8.9) frente a Zoho CRM (8.3); una comparación de competidor (Pipedrive) argumenta que monday "empieza a quedarse corto" en funciones de ventas reales como forecasting o lead scoring frente a Zoho — [Pipedrive Zoho vs Monday](https://www.pipedrive.com/en/blog/zoho-vs.-monday-comparison)
- **GoHighLevel**: fuentes discrepan sobre si tiene scoring nativo; una guía dice que GHL "no tiene un campo de lead scoring nativo" y recomienda construirlo con campos personalizados y workflows; otras fuentes describen scoring nativo basado en comportamiento vía un menú "Settings > Manage Scoring" — [Ecosire sobre GHL Lead Scoring](https://ecosire.com/blog/gohighlevel-lead-scoring-automation)
- Agencias que usan GHL suelen construir su propio scoring: ejemplos de freelancers con lógica de scoring multi-rango y plantillas n8n que combinan GPT-4 + GoHighLevel + alertas de Slack — [n8n Lead Scoring GHL](https://scrapernode.github.io/awesome-n8n-templates/templates/lead-generation/11408-lead-scoring-auto-assignment-with-gpt-4-and-gohighlevel-slack-alerts/)
- GHL permite sub-cuentas de cliente con usuarios de staff, permisos personalizados y controles de visibilidad (relevante para agencias que revenden GHL a sus propios clientes, modelo "agencia dentro de agencia") — [Skool sobre GHL](https://www.skool.com/learn-ai/what-is-gohighlevel-and-why-should-you-care)
- **G2 State of AI in CRM 2026**: ~45% de profesionales de ventas usan IA al menos una vez por semana, mayormente dentro del CRM; se señala que datos mal estructurados y señales de pipeline desactualizadas limitan lo que las herramientas de IA pueden aportar — [G2 State of AI in CRM](https://learn.g2.com/state-of-ai-in-crm)

### Inferences
- Para un CRM a medida de agencia de IA, conviene separar el "fit score" (encaja con el perfil de cliente objetivo: tamaño de empresa, sector, presupuesto estimado, stack tecnológico) del "engagement score" (apertura de emails, visitas a la web, asistencia a demo), tal como hace HubSpot — permite priorizar sin depender de un solo número.
- El enriquecimiento automático (vía scraping de LinkedIn, dominio de la empresa o un proveedor tipo Clay) es un diferenciador real, no solo un feature "nice to have": reduce fricción en la captura y mejora la calidad del scoring sin pedir más campos al prospecto.
- Dado que muchas agencias pequeñas construyen su propio scoring a mano (GHL, n8n + GPT), un CRM propio puede diferenciarse ofreciendo scoring configurable por reglas + un "asistente IA" que sugiera pesos de scoring a partir de deals ganados/perdidos históricos (como el enfoque de HubSpot).

### Gaps
- No se encontraron benchmarks independientes y verificables (no vendor-sourced) sobre la precisión real del lead scoring por IA en estas plataformas; las cifras de aumento de conversión citadas (32%, 14%, 10%) son todas autoreportadas por los propios proveedores.
- No se encontró documentación oficial reciente y verificada sobre el menú exacto de scoring nativo de GoHighLevel (las fuentes se contradicen).

---

## ¿Qué estructuras de etapas de pipeline/deal son típicas en ventas basadas en servicios/proyectos (discovery call, propuesta enviada, negociación, contrato firmado) vs. venta de producto?

### Takeaway
Para negocios de servicios, la recomendación consistente entre CRMs (Pipedrive, Productive, agencias) es usar pocas etapas (5-7), nombradas por la acción concreta que marca el avance (ej. "Llamada de descubrimiento", "Propuesta enviada", "Negociación", "Contrato firmado") en vez de etiquetas vagas como "En progreso"; además, a diferencia de la venta de producto/retail, el pipeline de agencia de servicios suele conectar el cierre del deal con el arranque de un proyecto (staffing, presupuesto, onboarding), no con un simple "venta completada".

### Cited Findings
- Guía de Pipedrive: las etapas deben basarse en los pasos reales que atraviesa un deal y nombrarse con acciones concretas, ej. "Meeting scheduled" o "Proposal sent", evitando etiquetas vagas como "In progress" — [Pipedrive: qué es un sales pipeline](https://pipedrive.com/en/blog/sales-pipeline-fundamental-stages)
- Pipedrive recomienda mantener el número de etapas reducido, ya que un pipeline muy largo es más difícil de escanear visualmente — [Pipedrive Support](https://support.pipedrive.com/hc/en-us/articles/207365225-How-can-I-customize-my-pipeline-stages-)
- Un pipeline nuevo en Pipedrive arranca con una plantilla de 5 etapas editable; las etapas pueden renombrarse e insertarse nuevas entre existentes; se pueden tener múltiples pipelines para procesos distintos, pero un deal solo vive en un pipeline a la vez — [Pipedrive Pipeline View](https://support.pipedrive.com/en/article/pipeline-view)
- Pipedrive tiene una función "Rotting" que marca deals estancados demasiado tiempo en una etapa, y permite definir probabilidades de cierre por etapa o por deal individual (para forecasting) — [Pipedrive Pipeline Management](https://www.pipedrive.com/features/pipeline-management)
- **Productive** se posiciona como el "mejor CRM de consultoría para 2026" específicamente porque convierte un deal ganado en un proyecto con staff y presupuesto asignado — es decir, integra el pipeline de ventas con la ejecución del proyecto — [ClickUp: Best CRMs for Consulting 2026](https://clickup.com/blog/crm-for-consulting/)
- Copper permite crear tareas o enviar emails automáticamente cuando un deal avanza a la siguiente etapa del pipeline ("visual and customizable pipelines") — [Copper Lead Funnel](https://www.copper.com/lead-funnel)

### Inferences
- Para una agencia de IA, un pipeline razonable (sugerido por el propio patrón observado en las fuentes, no citado literalmente de una sola fuente) sería: **Lead entrante → Llamada de descubrimiento agendada → Discovery/diagnóstico técnico realizado → Propuesta/alcance enviado → Negociación → Contrato firmado → Proyecto iniciado (traspaso a delivery)**. Esto difiere de un pipeline de producto (que suele ser "Lead → Demo → Trial → Negociación → Cierre → Onboarding de producto") en que el paso de "discovery técnico" es mucho más pesado (requiere mapear sistemas/datos del cliente) y el "cierre" no es el final sino el disparador de un proyecto con fechas, hitos y recursos.
- El hecho de que Productive gane recomendaciones específicamente por conectar "deal ganado → proyecto presupuestado" sugiere que, para un CRM de agencia de IA, el pipeline de ventas no debería ser una isla: la etapa "Contrato firmado" debería poder generar automáticamente un proyecto/espacio de trabajo con el scope ya cargado desde la propuesta.
- La función "Rotting"/alertas de estancamiento es relevante para ventas consultivas de ciclo largo (semanas/meses), típicas de proyectos de IA a medida, donde es fácil que un lead se "enfríe" tras el discovery si no hay seguimiento.

### Gaps
- No se encontró una plantilla de pipeline publicada específicamente por un vendor para "agencias de servicios" (Pipedrive no publica una plantilla dedicada a esto en los resultados obtenidos); la estructura de etapas sugerida es una inferencia razonada, no una cita textual de una única fuente.
- No se encontraron datos sobre tasas de conversión típicas por etapa en ventas de proyectos de IA/automatización.

---

## ¿Qué funciones de propuestas, cotización y contrato/firma electrónica son comunes, y cómo se adaptan a agencias basadas en proyecto o retainer?

### Takeaway
Las herramientas "agency-specific" (SuiteDash, HoneyBook, Dubsado) integran propuesta → firma electrónica → facturación/cobro en un solo documento interactivo para el cliente, con distintos grados de flexibilidad vs. simplicidad; SuiteDash destaca por conectar la propuesta aceptada directamente con la creación de proyecto y calendario de facturación, lo cual es muy relevante para modelos de agencia de IA que mezclan fee de implementación (proyecto) + retainer mensual (soporte/mantenimiento).

### Cited Findings
- **SuiteDash**: las propuestas se alimentan de datos del CRM y una propuesta aceptada puede disparar automáticamente la creación de proyecto, calendario de facturación y acceso al portal de cliente — [SuiteDash Proposals](https://suitedash.com/?p=59492)
- **HoneyBook**: combina propuestas de marca, contratos con firma electrónica, facturación y cobro de pagos en un único "documento interactivo" cara al cliente; notifica cuando el cliente abre la propuesta — [HoneyBook vs Dubsado](https://pros.honeybook.com/blog/dubsado-vs-honeybook)
- Comparación (fuente con interés comercial — G2-sourced vía HoneyBook): HoneyBook tiene onboarding/configuración más simple y "generalmente más económico" que Dubsado — [HoneyBook vs Dubsado](https://pros.honeybook.com/blog/dubsado-vs-honeybook)
- **Dubsado**: descrito como "más flexible y más complejo" que HoneyBook; HoneyBook es "más rápido de lanzar y más opinado (prescriptivo)"; Dubsado ofrece plantillas de propuesta atractivas y firma de contrato integrada — [ClickUp: Dubsado vs HoneyBook](https://clickup.com/blog/?p=432173)
- Un blog vendor (2026, cifras no verificadas de forma independiente) menciona precios iniciales de referencia de $20 y $19/mes para estas herramientas, pero se recomienda verificar en la página de precios de cada vendor — [US Tech Automations: Dubsado vs HoneyBook 2026](https://ustechautomations.com/resources/blog/automate-dubsado-vs-honeybook-for-marketing-agencies-2026)

### Inferences
- El patrón "propuesta aceptada → dispara automáticamente proyecto + facturación" (SuiteDash) es el estándar a imitar para un CRM de agencia de IA: cuando el cliente firma, el sistema debería poder crear automáticamente el proyecto de implementación Y configurar el ciclo de facturación del retainer (si el servicio incluye soporte continuo), sin doble entrada de datos.
- Para un modelo mixto proyecto+retainer (muy común en agencias de IA, ver sección de pricing más abajo), la propuesta/contrato debería soportar líneas de ítems diferenciadas: un fee único de "setup/implementación" y un fee recurrente de "mantenimiento/soporte/retainer", algo que ni HoneyBook ni Dubsado parecen diferenciar explícitamente en las fuentes revisadas (son herramientas pensadas para fotógrafos/creativos con proyectos más simples, no multi-fase).
- Ninguna de estas herramientas (SuiteDash, HoneyBook, Dubsado) está diseñada pensando en servicios técnicos (IA/automatización); su diferenciador es la experiencia de cliente final (branding, portal), no la complejidad de scoping técnico — esto es un hueco de mercado relevante para un CRM a medida de agencia de IA.

### Gaps
- No se encontró información sobre plantillas de propuesta específicas para servicios de IA/automatización dentro de estas plataformas (SuiteDash, HoneyBook, Dubsado no tienen, según lo buscado, plantillas sectoriales para "AI services").
- No se verificaron independientemente los precios citados por el artículo vendor de 2026; se recomienda confirmar en las páginas oficiales.
- Bonsai no apareció con detalle propio en los resultados de búsqueda — se agrupó en comparativas genéricas sin citas específicas verificables; queda como gap.

---

## ¿Qué automatizaciones de ventas y flujos de seguimiento (secuencias, recordatorios, emails redactados por IA, agendado de reuniones) son estándar?

### Takeaway
Las secuencias multicanal (email + SMS + tareas) disparadas por comportamiento del lead (clic, apertura, respuesta) y el registro automático de actividad son ya estándar en CRMs orientados a ventas (Close, Pipedrive). La tendencia 2025-2026 es pasar de "secuencias programadas" a "agentes" que redactan, resumen y agendan de forma proactiva dentro del CRM o del cliente de email/calendario.

### Cited Findings
- **Close Workflows**: combinan email, SMS y recordatorios de tarea con plantillas, tiempos y triggers configurados de antemano; permiten lanzar follow-ups automáticos cuando un lead hace clic, abre o responde, y pueden disparar textos, asignar tareas o notificar a un rep — [Close Automation](https://close.com/automation)
- Close automatiza también la creación de oportunidades, actualización de campos y recordatorios cuando un deal se "estanca" ("stalled deals"); registra llamadas, emails, SMS y reuniones automáticamente sin entrada manual — [Close Workflows](https://www.close.com/workflows)
- Según Close, estas funciones de automatización (workflows, automatización de tareas, secuencias de outreach) están incluidas sin costo extra desde el plan "Professional/Growth" hacia arriba (una review de terceros afirma que el tier más bajo "Essentials" no tiene automatización) — [Close Automation](https://close.com/automation)
- **monday CRM**: automatización de asignación de leads vía "automation builder" con criterios de fuente, ubicación, tamaño de empresa, etc. — [monday Lead Scoring](https://monday.com/ap/llm/crm-llm/lead-scoring-crm)
- **Tendencia IA 2026 (CIO.com)**: la IA agentic en CRM se está moviendo hacia agentes que ejecutan tareas de ventas y servicio de extremo a extremo de forma autónoma, no solo sugiriendo — [CIO: 7 CRM trends for 2026](https://www.cio.com/article/1255983/customer-relationship-management-crm-trends.html)
- Funciones ya consideradas "base" en 2026 según prensa especializada: recomendaciones de "next-best action", resúmenes de llamadas, actualizaciones automáticas de registros, emails generados por IA, creación de conocimiento, forecasting predictivo y deal scoring — [CIO: 7 CRM trends for 2026](https://www.cio.com/article/1255983/customer-relationship-management-crm-trends.html)
- **Microsoft Dynamics 365 Copilot** trabaja dentro de Outlook y Teams para ayudar a redactar emails, resumir cuentas y preparar reuniones sin cambiar de herramienta — [Salesmate: future trends in CRM](https://www.salesmate.io/blog/future-trends-in-crm/)
- **Salesforce Agentforce**: listas priorizadas y continuamente actualizadas de cuentas de alta intención dentro de Salesforce o Slack; Salesforce reporta (cifra propia) "33% faster meeting prep" y un incremento del 10% en win rate atribuido a Agentforce — [Salesforce AI Lead Scoring](https://www.salesforce.com/au/artificial-intelligence/ai-lead-scoring/)
- **G2 State of AI in CRM 2026**: ~45% de profesionales de ventas usan funciones de IA del CRM al menos semanalmente — [G2 State of AI in CRM](https://learn.g2.com/state-of-ai-in-crm)

### Inferences
- Para un CRM de agencia de IA, el estándar mínimo competitivo en 2026 ya no es solo "secuencia de emails programada", sino: (1) triggers por comportamiento (apertura/clic/respuesta/no-show), (2) registro automático de actividad (llamadas, emails) sin trabajo manual, y (3) borradores de email/resúmenes de llamada generados por IA a partir de transcripciones. Omitir esto dejaría al producto por debajo del estándar de Close o Dynamics 365.
- Dado que el propio G2 señala que "datos mal estructurados y señales de pipeline desactualizadas" limitan lo que la IA puede ofrecer, la prioridad de ingeniería debería ser primero la calidad/estructura de los datos del pipeline, y solo después capas de IA generativa encima.

### Gaps
- No se encontró evidencia independiente (no vendor) sobre tasas de respuesta reales de secuencias de seguimiento automatizadas en contextos de venta de servicios/consultoría.
- No se encontró detalle específico sobre agendado de reuniones con IA conversacional (scheduling links tipo Calendly integrados nativamente) en los CRMs revisados más allá de menciones genéricas.

---

## ¿Qué necesidades específicas tienen las agencias que venden proyectos de IA/automatización a medida en su proceso de ventas (scoping, discovery técnico, estimación de esfuerzo, casos de éxito/portfolio)?

### Takeaway
El proceso de venta de una agencia de IA se diferencia del de una agencia de marketing tradicional por el peso del "discovery técnico" (mapear sistemas, datos y procesos del cliente antes de poder cotizar) y por un modelo de precio híbrido (fee de implementación + retainer de mantenimiento) que se ha vuelto el estándar de facto en 2026. Las automatizaciones alrededor de la llamada de descubrimiento (pre-research, transcripción, resumen, tareas) ya son comunes entre agencias que usan n8n/Make, pero la llamada en sí se mantiene humana.

### Cited Findings
- Práctica recomendada por un consultor practicante: mantener la llamada de descubrimiento liderada por humanos, usando IA para investigación previa (datos de empresa y CRM) y redacción posterior (transcripción → próximos pasos aprobados) — [Contra: Sales AI-Automation Discovery Call](https://contra.com/s/3LLcMrlM-sales-ai-automation-discovery-call)
- Ejemplo de automatización n8n para agencias: transcribe llamadas de Zoom, resume la llamada, redacta un email de seguimiento, crea tareas en Asana y publica un resumen en Slack — [Recapio: AI Automation Journey](https://recapio.com/digest/our-ai-automation-journey-an-example-of-how-we-re-automating-our-sales-process-at-myzone-by-myzone-a)
- Agenda típica de llamada de descubrimiento: generar rapport, descubrir necesidades del prospecto, cualificar presupuesto y timeline, y fijar un siguiente paso claro antes de cualquier pitch — [Taskade: sales discovery call agenda](https://www.taskade.com/templates/meeting-agenda/sales-discovery-call-agenda)
- Algunas agencias posicionan la propia llamada de descubrimiento como "sesión de evaluación gratuita" (30 min) para determinar si soluciones de IA a medida tienen sentido para el prospecto, entregando como follow-up un "outline estratégico" con oportunidades de automatización identificadas, herramientas recomendadas y próximos pasos — [Upwork: Discovery Call Automation](https://www.upwork.com/services/product/admin-customer-support-discovery-call-automation-system-from-zoom-teams-to-crm-1886825045496883139)
- **Modelos de precio en consultoría de IA (2026)**: tres modelos dominantes — tarifa por hora/día, fee de proyecto fijo (todo el proyecto o un bloque bien definido de trabajo con alcance/entregables cotizados de antemano), y retainer mensual — [Enterprise DNA: AI Automation Consulting Pricing](https://enterprisedna.co/resources/blog/consulting-ai-automation-consulting-pricing)
- El retainer se describe como "el modelo estándar de cómo las agencias de IA cobran a sus clientes" en 2026, por el flujo de caja predecible que ofrece — [Enterprise DNA: AI Pulse retainer](https://enterprisedna.co/resources/ai-pulse/ai-pulse-2026-08-25-the-ai-implementation-agency-retainer-model-has-settled-into)
- Rangos de precio citados (varían mucho entre fuentes, no verificados de forma cruzada): una guía 2026 cita $150-$500/hora para consultores independientes, $5,000-$50,000 para trabajo por proyecto y $3,000-$20,000/mes para retainers; otra fuente cita retainers de $500-$8,000/mes y proyectos de $1,500-$20,000+; una tercera sugiere un fee de setup de $5,000-$20,000 más retainer de $1,500-$4,000/mes para empresas mid-market — [Enterprise DNA](https://enterprisedna.co/resources/blog/consulting-ai-automation-consulting-pricing), [Digital Agency Network: AI Agency Pricing](https://digitalagencynetwork.com/ai-agency-pricing/)
- Práctica recomendada: fee de proyecto plano para el trabajo de setup inicial + retainer mensual para soporte continuo; al vender el retainer, presentarlo como alternativa a la relación "por proyecto" que el cliente ya tiene, no como un "upsell" adicional — [Enterprise DNA: AI Pulse retainer pricing](https://enterprisedna.co/resources/ai-pulse/ai-pulse-2026-08-08-retainer-pricing-is-now-the-default-ai-agency-model-with-a-d)
- **Casos de éxito/portfolio en ventas**: se recomienda tener una versión larga del caso de éxito (1,000-2,000 palabras) para anexos de propuesta, y versiones cortas (200-400 palabras) para follow-ups y cuerpo de la propuesta; la práctica más efectiva es adjuntar el caso de éxito más relevante como anexo a cada propuesta enviada — [Ciela.ai: AI Agency Case Study Formula](https://ciela.ai/blogs/ai-agency-case-study-formula)
- Un caso de éxito anonimizado (sin nombrar al cliente) pero con cifras reales sigue siendo "altamente efectivo" cuando el cliente no puede ser nombrado — [Ciela.ai: AI Agency Case Study Formula](https://ciela.ai/blogs/ai-agency-case-study-formula)
- Agencias sin muchos clientes aún (etapa temprana) pueden incluir mockups o ejemplos del marketing de la propia agencia como sustituto de portfolio — [Vendasta: Crafting Your Digital Marketing Portfolio](https://www.vendasta.com/blog/?p=101471)
- Ejemplos de métricas usadas como titular en portfolios de agencias de IA: "234% de aumento en citaciones", "70% de reducción en tickets de soporte" para un proyecto de chatbot de servicio al cliente (cifras de marketing de agencias, no auditadas) — resultados de búsqueda de portfolios de agencias

### Inferences
- Un CRM a medida para una agencia de IA debería tratar el "discovery técnico" como una etapa de pipeline con su propio formulario/checklist estructurado (sistemas actuales del cliente, volumen de datos, stack tecnológico, integraciones necesarias, nivel de madurez de datos), no simplemente como una nota de texto libre — porque es el insumo directo para poder cotizar.
- Dado que el modelo de precio dominante es híbrido (fee de implementación + retainer), el módulo de propuestas/cotización del CRM debe soportar nativamente dos tipos de línea de producto: "fee único de proyecto" y "cargo recurrente de retainer", con la posibilidad de generar ambos en un mismo documento de propuesta (algo que SuiteDash/HoneyBook no parecen resolver explícitamente para este caso).
- La vinculación "caso de éxito ↔ propuesta" debería ser una función de biblioteca dentro del CRM: permitir adjuntar/insertar automáticamente el caso de éxito más relevante (por industria o tipo de proyecto) al generar una propuesta, en vez de que el vendedor lo busque manualmente.
- La automatización pre/post-llamada (transcripción → resumen → tareas → email de seguimiento) es ya una práctica replicable con n8n entre agencias de automatización; un CRM propio podría internalizar este flujo como feature nativa en lugar de depender de una integración externa.

### Gaps
- No se encontraron frameworks publicados específicos para "estimar esfuerzo" en proyectos de IA a medida (p. ej. una calculadora de horas por tipo de agente/automatización); este parece ser un hueco no resuelto por el mercado y una oportunidad de diferenciación.
- No se encontró información sobre herramientas de "scoping" técnico específicas integradas en un CRM (p. ej. cuestionarios de madurez de datos o auditoría técnica previa a cotizar) — las menciones encontradas son genéricas de agencias de automatización, no features de producto CRM.
- Las cifras de pricing varían demasiado entre fuentes (factor de 3-10x) como para considerarlas un benchmark fiable; se recomienda tratarlas solo como rango orientativo.

---

## ¿Qué patrones de UI tipo kanban/pipeline y qué dashboards se usan para visualizar el funnel de ventas?

### Takeaway
El kanban (deals como tarjetas moviéndose entre columnas de etapa) es el patrón universal de visualización de pipeline, generalmente combinado con un dashboard de métricas (velocidad, conversión por etapa, forecast en bandas, tiempo en etapa) y alertas visuales sobre deals en riesgo o estancados.

### Cited Findings
- El kanban es el patrón central citado de forma consistente: Pipedrive estructura sus dashboards de "Insights" (velocidad, conversión por etapa, forecast) sobre la estructura de tarjetas moviéndose por columnas — [AdminLTE: CRM dashboard examples](https://adminlte.io/blog/crm-dashboard-examples/)
- ClickUp y plantillas de Lovable siguen el mismo modelo de "arrastrar y soltar deals a través de etapas"; ClickUp además permite fijar límites por columna del kanban para señalar sobrecarga — [ClickUp: Kanban Board Sales Pipelines](https://clickup.com/p/features/kanban-board/sales-pipelines)
- Se recomienda mostrar tasas de conversión por etapa junto con el tiempo en cada etapa, para una imagen más completa de la salud del pipeline — [monday: sales dashboard](https://monday.com/blog/crm-and-sales/sales-dashboard)
- Una guía de plantillas 2026 lista capas de forecast tipo "committed + best-case + pipeline-weighted" como estándar de un dashboard de pipeline — [Lovable: Dealflow CRM Pipeline Tracker](https://lovable.dev/templates/internal-tools/sales-crm/dealflow-visual-crm-pipeline-tracker-template)
- Bitrix24 recomienda cruzar forecasts con tasas de conversión por fuente/producto y ciclos de tiempo por etapa — [Bitrix24: CRM Dashboard](https://www.bitrix24.com/tools/crm/features/crm-dashboard.php)
- Salesforce usa vistas de reporte específicas por rol; folk se cita por mantener dashboards minimalistas, añadiendo un gráfico solo cuando una lista deja de responder a la pregunta que se necesita responder — [AdminLTE: sales dashboard templates](https://adminlte.io/blog/sales-dashboard-templates/)
- monday CRM usa etiquetas condicionales para marcar deals que requieren atención inmediata — [monday: sales dashboard templates](https://monday.com/blog/crm-and-sales/sales-dashboard-templates/)
- **Twenty** (CRM open-source) se cita como referencia de implementación inspeccionable de kanban y tabla, con el código completo público en GitHub — [AdminLTE: CRM dashboard examples](https://adminlte.io/blog/crm-dashboard-examples/)
- Microsoft Dynamics 365 (guía oficial de UI/UX) describe una vista de pipeline que muestra tendencias de forecast, desempeño contra objetivos y riesgos del pipeline — [Microsoft Learn: UI/UX guidance sales components](https://learn.microsoft.com/en-ca/dynamics365/guidance/develop/ui-ux-guidance-sales-components)

### Inferences
- Para un CRM de agencia de IA, el patrón mínimo competitivo es: vista kanban por defecto + vista de tabla/lista alternable, con al menos estas métricas visibles a nivel pipeline: valor total ponderado por probabilidad, tiempo promedio en cada etapa, tasa de conversión entre etapas, y alertas de deals "en riesgo" (estancados o sin actividad reciente — equivalente a "Rotting" de Pipedrive).
- La referencia de Twenty (open source) es útil como fuente de inspiración de implementación técnica real (código visible) para el desarrollador que construye el CRM a medida, más allá de solo capturas de marketing.
- El consejo de folk de "minimalismo por defecto, gráfico solo cuando la lista no basta" es relevante para no sobrecargar la UI de un CRM pequeño/interno (vs. los dashboards densos de Salesforce/Dynamics, pensados para equipos grandes).

### Gaps
- No se pudo verificar con una fuente primaria y no promocional cómo se ve exactamente el dashboard de folk (solo se citó una descripción de un artículo de terceros).
- No se encontró el repositorio o documentación de componentes de Twenty con suficiente detalle en esta pasada de investigación; se recomienda una revisión directa de su código en GitHub si se desea usar como referencia de implementación.

---

## ¿Qué frameworks de cualificación de leads (BANT, MEDDIC, etc.) usan o soportan estos CRMs?

### Takeaway
BANT (Budget, Authority, Need, Timeline) y MEDDIC son los dos frameworks de cualificación más citados, y la práctica recomendada es usarlos en dos fases: BANT como filtro rápido temprano (apto para ventas SMB/más simples) y MEDDIC como inspección profunda de oportunidades que ya pasaron el filtro inicial (más apto para ventas complejas/enterprise). Esto es directamente relevante para el diseño de campos de cualificación en el CRM.

### Cited Findings
- BANT actúa como filtro temprano en el funnel ("triaje de leads"); MEDDIC corre una cualificación más profunda sobre oportunidades que ya pasaron el filtro de BANT — [Salesforce: BANT vs MEDDIC](https://www.salesforce.com/blog/sales/bant-vs-meddic/)
- La elección entre ambos se liga a la complejidad del deal: MEDDIC es más apto para venta enterprise, BANT puede usarse para vender a pymes (SMB); algunas operaciones de venta combinan ambos frameworks en un proceso de dos etapas — [Salesforce: BANT vs MEDDIC](https://www.salesforce.com/blog/sales/bant-vs-meddic/)
- Campos de CRM sugeridos para BANT: presupuesto, decision maker, resumen del problema, fecha clave. Para MEDDIC: métricas base (baseline metrics), roles del comprador, puntos de evaluación, procesos mapeados, señales de "champion" interno — [resources.rework.com: Lead Qualification Frameworks](https://resources.rework.com/libraries/lead-management/lead-qualification-frameworks)
- Se recomienda rastrear en el CRM las tasas de conversión entre etapas de cualificación para detectar cuellos de botella y errores de progresión en el proceso — [Outreach: sales opportunity qualification](https://outreach.io/resources/blog/sales-opportunity-qualification)

### Inferences
- Para un CRM de agencia de IA, tiene sentido modelar un híbrido ligero: campos tipo BANT (presupuesto estimado, decisor identificado, necesidad/problema a resolver, urgencia/timeline) en la etapa de "lead cualificado" y campos tipo MEDDIC (métricas de éxito esperadas, "champion" interno en el cliente, proceso de evaluación/compra del cliente) en la etapa de "propuesta/negociación" para deals de mayor envergadura (ej. implementaciones enterprise de IA vs. automatizaciones pequeñas con n8n).
- La decisión de "qué se convierte en campo de CRM vs. qué queda en notas de llamada libres" (mencionada como un reto abierto en una de las fuentes) es un problema de diseño real a resolver: demasiados campos obligatorios fricciona el proceso de venta consultivo.

### Gaps
- No se encontró evidencia de que algún CRM mencionado (HubSpot, Pipedrive, Close, Attio, etc.) tenga soporte nativo "out of the box" con nombre explícito para BANT o MEDDIC como plantilla de campos; en la práctica, estos frameworks se implementan como campos personalizados/custom fields, no como una función empaquetada.

---

## Síntesis: qué es universal/esperado vs. qué es diferenciador para un CRM de agencia de IA

### Takeaway
Hay un conjunto de funciones ya "del montón" que cualquier CRM de 2026 debe tener (universal), y un conjunto más reducido de funciones que serían diferenciadoras específicamente para una agencia que vende servicios de IA/automatización a medida.

### Cited Findings / Inferences (síntesis, no una cita única)
**Universal / esperado (basado en la convergencia de todas las fuentes anteriores):**
- Captura vía formularios con lógica condicional + chat/chatbot de calificación — [HubSpot](https://www.hubspot.com/products/marketing/lead-capture)
- Lead scoring configurable (reglas, con opción de asistencia por IA) — [HubSpot Lead Scoring](https://www.hubspot.com/products/lead-scoring), [monday Lead Scoring](https://monday.com/ap/llm/crm-llm/lead-scoring-crm)
- Pipeline kanban con etapas personalizables, drag-and-drop — [Pipedrive](https://www.pipedrive.com/features/pipeline-management), [ClickUp Kanban](https://clickup.com/p/features/kanban-board/sales-pipelines)
- Secuencias de seguimiento multicanal activadas por comportamiento (apertura/clic/no-show) — [Close Workflows](https://www.close.com/workflows)
- Registro automático de actividad (llamadas, emails, reuniones) — [Close Workflows](https://www.close.com/workflows), [Copper](https://www.copper.com/track-leads)
- Propuestas con firma electrónica integrada y seguimiento de apertura — [HoneyBook](https://pros.honeybook.com/blog/dubsado-vs-honeybook), [SuiteDash](https://suitedash.com/?p=59492)
- Dashboard de pipeline con forecast, conversión por etapa, alertas de estancamiento — [AdminLTE](https://adminlte.io/blog/crm-dashboard-examples/), [Pipedrive Rotting](https://support.pipedrive.com/hc/en-us/articles/207365225-How-can-I-customize-my-pipeline-stages-)

**Diferenciador para una agencia de IA específicamente (inferencia propia basada en los gaps identificados, no cubierto nativamente por ningún producto revisado):**
- Checklist/formulario estructurado de **discovery técnico** (sistemas actuales, volumen y calidad de datos, integraciones necesarias, stack tecnológico del cliente) como parte formal de una etapa del pipeline, no solo notas libres.
- Propuestas que combinen nativamente **fee de proyecto único + retainer recurrente** en un mismo documento/flujo de aprobación y facturación, reflejando el modelo de precio híbrido que domina en agencias de IA en 2026.
- **Biblioteca de casos de éxito/portfolio** vinculable automáticamente a una propuesta según tipo de proyecto o industria del prospecto.
- Paso automático de "contrato firmado → proyecto creado con scope precargado" (al estilo SuiteDash pero adaptado a fases técnicas de un proyecto de IA: discovery, desarrollo, QA, despliegue, soporte).
- Una eventual "calculadora de esfuerzo/estimación" para traducir el discovery técnico en horas/costos estimados — identificado como un hueco no resuelto por ningún producto revisado.

### Gaps
- Esta síntesis es una inferencia editorial basada en el conjunto de hallazgos anteriores, no una cita de una fuente única que compare explícitamente "qué es universal vs. diferenciador para agencias de IA"; no se encontró un artículo que haga esa comparación directamente.
