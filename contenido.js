// Forja — contenido de estudio (semilla basada en el CV).
// Edita este archivo para agregar skills, tarjetas, preguntas, retos o lecciones animadas.
// Fórmulas laborales: verificar siempre contra el Código Sustantivo del Trabajo (CST) vigente.

window.FORJA_PROFILE = {
  name: "Valentina",
  headline: "People & Operations",
};

window.FORJA_SKILLS = [
  {
    id: "reclutamiento",
    name: "Reclutamiento y métricas de talento",
    cat: "Gestión humana",
    color: "#E8692C",
    cards: [
      ["¿Diferencia entre time to fill y time to hire?", "Time to fill: desde que se abre la vacante hasta que el candidato acepta la oferta. Time to hire: desde que el candidato entra al proceso (aplica o es contactado) hasta que acepta."],
      ["¿Cómo se calcula la tasa de aceptación de ofertas?", "Ofertas aceptadas ÷ ofertas emitidas × 100."],
      ["¿Para qué sirve medir el source of hire?", "Muestra de qué canal vienen las personas contratadas (no solo las que aplican). Así inviertes en los canales que producen contrataciones."],
      ["Etapas típicas de un embudo de selección", "Atracción → filtro de hojas de vida → entrevista inicial → prueba técnica o caso → entrevista final → oferta → contratación."],
      ["¿Cómo reduces la dependencia de un solo canal (p. ej. LinkedIn)?", "Diversificas fuentes (alianzas universitarias, Computrabajo, Indeed, APE-SENA, referidos) y mides la conversión de cada canal."],
    ],
    exam: [
      { q: "La vacante se abrió el 1 de marzo, la candidata aplicó el 10 y aceptó la oferta el 31. ¿Cuál es el time to fill?", o: ["30 días", "21 días", "10 días", "31 días"], a: 0, why: "Time to fill va de la apertura (1) a la aceptación (31): 30 días. El time to hire (desde el 10) sería 21." },
      { q: "Se emitieron 8 ofertas y se aceptaron 6. ¿Tasa de aceptación?", o: ["75%", "60%", "80%", "133%"], a: 0, why: "6 ÷ 8 = 0,75 → 75%." },
      { q: "¿Qué dato te dice mejor qué canal de atracción vale la pena?", o: ["La conversión de candidatos a contratados por canal", "El número de aplicaciones por canal", "El costo de publicar en cada canal", "Los seguidores de la empresa en cada red"], a: 0, why: "Muchas aplicaciones no sirven si nadie llega a contratación. Lo que importa es cuántas contrataciones produce cada canal." },
      { q: "En el método STAR, ¿qué significa la R?", o: ["Resultado", "Riesgo", "Reto", "Rol"], a: 0, why: "Situación, Tarea, Acción, Resultado. El resultado, idealmente con números, es lo que más pesa." },
      { q: "Tienes 14 vacantes abiertas al mismo tiempo. ¿Qué práctica reduce más el tiempo de contratación?", o: ["Definir criterios de filtro por vacante y tiempos máximos por etapa", "Entrevistar a todos los que aplican", "Esperar a tener todos los candidatos antes de filtrar", "Publicar solo en LinkedIn"], a: 0, why: "Con criterios claros y un tiempo máximo por etapa, los candidatos no se quedan estancados." },
    ],
    guide: [
      { q: "Si la CEO te pregunta «¿por qué tardamos tanto en contratar?», ¿qué datos mirarías primero?", kw: ["etapa", "tiempo", "embudo", "conversion", "canal", "cuello"], hints: ["Piensa en el proceso como una serie de etapas. ¿Dónde se queda la gente esperando?", "Mide cuánto tiempo pasa un candidato en cada etapa y qué porcentaje avanza a la siguiente."], explain: "Primero miras el tiempo por etapa y la conversión entre etapas del embudo. Así encuentras el cuello de botella (por ejemplo, candidatos que esperan 9 días por la entrevista con el líder). Después lo cruzas por canal para ver de dónde vienen los que sí avanzan.", apply: "Ejercicio: una vacante tiene 60 aplicaciones, 12 pasan el filtro, 3 llegan a la entrevista final y 0 aceptan. ¿Dónde intervienes primero y por qué?", applyAns: "En la oferta: hay candidatos que llegan al final pero ninguno acepta. Revisaría el salario frente al mercado, la experiencia del candidato y la velocidad de la oferta. Que pase el filtro el 20% (12 de 60) es razonable." },
      { q: "¿Para qué le sirve a un negocio distinguir time to fill de time to hire?", kw: ["vacante", "candidato", "apertura", "acepta", "proceso", "planea"], hints: ["Una métrica mira el proceso desde la vacante; la otra, desde el candidato.", "¿Cuál le sirve al líder que planea su equipo y cuál mide qué tan ágil es tu proceso con cada candidato?"], explain: "El time to fill (desde la apertura hasta la aceptación) le sirve al negocio para planear cuándo tendrá a la persona. El time to hire (desde que el candidato entra hasta que acepta) mide la agilidad del proceso y la experiencia del candidato.", apply: "Ejercicio: el time to fill es de 45 días y el time to hire de 12. ¿Qué te dice eso?", applyAns: "El proceso con cada candidato es ágil (12 días), pero se tarda mucho en encontrarlo (unos 33 días antes de que llegue el bueno). El problema está en la atracción, no en las entrevistas." },
    ],
    interview: {
      opening: "En tu CV dices que redujiste en un 30% el tiempo de contratación en Samay Health. Cuéntame cómo lo lograste.",
      tech: "¿Cómo calcularías y le presentarías a la CEO el time to fill del último trimestre?",
      techKw: ["apertura", "acepta", "promedio", "mediana", "vacante", "dias"],
      star: "Cuéntame de una vez en que un proceso de selección se complicó. Usa el método STAR.",
    },
    retos: [
      { lvl: "Fácil", title: "Tablero de métricas de reclutamiento", desc: "Arma en Notion o Google Sheets un tablero con time to fill, time to hire, tasa de aceptación y source of hire, usando datos ficticios de 5 vacantes.", criteria: ["Las 4 métricas calculadas con fórmula", "Una línea que explica cada métrica", "Una conclusión accionable"] },
      { lvl: "Medio", title: "Guía de entrevista estructurada", desc: "Diseña la guía de entrevista para una vacante real que conozcas, con preguntas por competencia y una rúbrica.", criteria: ["6 a 8 preguntas ligadas a competencias", "Rúbrica de 1 a 4 por pregunta", "Scorecard para comparar candidatos"] },
      { lvl: "Retador", title: "Caso de estudio: −30% en tiempo de contratación", desc: "Escribe un caso de una página (situación, acciones, resultados y aprendizajes) con números reales o aproximados.", criteria: ["Estructura STAR clara", "Al menos 3 números que respaldan el resultado", "Una sección de qué harías distinto", "Publicado o guardado como PDF en tu portafolio"] },
    ],
  },
  {
    id: "onboarding",
    name: "Onboarding y offboarding",
    cat: "Gestión humana",
    color: "#D9A13B",
    cards: [
      ["Fases de un buen onboarding", "Preboarding (contrato, equipos y accesos antes del día 1) → día 1 → primeras semanas (entrenamiento y objetivos) → seguimiento a 30, 60 y 90 días."],
      ["Checklist mínimo de offboarding", "Fecha y comunicación, traspaso de conocimiento, devolución de equipos, retiro de accesos, liquidación, certificado laboral y entrevista de salida."],
      ["¿Qué riesgo hay en Colombia si se retrasa el pago de la liquidación final?", "El art. 65 del CST contempla una indemnización moratoria si el empleador no paga salarios y prestaciones al terminar el contrato (salvo que demuestre buena fe). El paz y salvo debe gestionarse rápido y no puede ser excusa para retrasar el pago."],
      ["Indicadores de un onboarding", "Tiempo hasta la productividad, rotación temprana (salidas en los primeros 90 días) y satisfacción del nuevo ingreso."],
      ["¿Para qué sirve la entrevista de salida?", "Para detectar causas y patrones de retiro y mejorar la retención. Sirve más si se analiza en conjunto, no caso por caso."],
    ],
    exam: [
      { q: "¿Qué incluye el preboarding?", o: ["Contrato firmado, equipos y accesos listos antes del día 1", "La evaluación de desempeño del día 90", "La entrevista de salida", "La primera nómina"], a: 0, why: "El preboarding ocurre antes del primer día, para que la persona llegue y pueda trabajar." },
      { q: "¿Cuándo deberían retirarse los accesos a sistemas críticos?", o: ["El último día de trabajo, de forma coordinada y documentada", "Un mes después de la salida", "Cuando el colaborador lo pida", "Solo si hubo un conflicto"], a: 0, why: "Retirarlos tarde expone datos; retirarlos sin coordinar interrumpe la operación." },
      { q: "¿Cómo se suele medir la rotación temprana?", o: ["Salidas en los primeros 90 días ÷ ingresos del periodo", "Salidas totales ÷ empleados totales", "Días de vacaciones pendientes", "Número de entrevistas de salida"], a: 0, why: "Muestra si el problema está en la selección o en el onboarding." },
      { q: "Si la empresa retiene la liquidación hasta que el colaborador devuelva el portátil, ¿qué riesgo asume?", o: ["Una indemnización moratoria (art. 65 del CST)", "Ninguno: es obligatorio retenerla", "Solo una multa del Ministerio de Salud", "Que el colaborador pierda las cesantías"], a: 0, why: "Retrasar el pago final puede generar la sanción moratoria. Los equipos se gestionan con plazos claros y acuerdos escritos." },
      { q: "¿Cuál es el principal valor de la entrevista de salida?", o: ["Detectar patrones de retiro para mejorar la retención", "Convencer a la persona de que se quede", "Cumplir un requisito legal obligatorio", "Calcular la liquidación"], a: 0, why: "Su valor está en analizar los motivos en conjunto." },
    ],
    guide: [
      { q: "Un colaborador renuncia el viernes y su último día es en 15 días. ¿Qué harías primero?", kw: ["acceso", "equipo", "liquidacion", "conocimiento", "entrevista", "fecha", "paz", "traspaso"], hints: ["Piensa en tres frentes: la persona, la empresa (información y activos) y lo legal.", "¿Qué pasa con su trabajo, con sus equipos y accesos, y con su pago final?"], explain: "Confirmas la fecha por escrito y armas un plan de 15 días: traspaso de conocimiento, inventario de equipos y accesos, calendario de devolución, preparación de la liquidación para pagarla a tiempo y la entrevista de salida. El último día: retiro de accesos y paz y salvo.", apply: "Ejercicio: el colaborador no ha devuelto el portátil y hoy es su último día. ¿Qué haces?", applyAns: "Pagas la liquidación a tiempo para evitar la moratoria y gestionas la devolución por separado (acuerdo escrito con fecha y, si aplica, recogida). Bloqueas el equipo de forma remota y retiras los accesos de inmediato." },
      { q: "¿Cómo sabrías si tu onboarding funciona, más allá de que la gente diga que le gustó?", kw: ["productividad", "rotacion", "90", "seguimiento", "objetivo", "dato"], hints: ["La satisfacción es una señal, pero ¿qué resultado de negocio debería mejorar?", "Piensa en cuánto tarda en rendir la persona y en si se queda."], explain: "Mides el tiempo hasta la productividad (cuándo cumple sus primeros objetivos), la rotación temprana (si se va antes de 90 días) y la satisfacción a los 30, 60 y 90 días. Si la rotación temprana es alta, el problema puede venir de la selección o del onboarding.", apply: "Ejercicio: 3 de 10 ingresos se fueron antes de los 90 días. ¿Qué investigas?", applyAns: "Que el 30% se vaya pronto es una alerta. Revisas las entrevistas de salida, si la oferta coincidía con el rol real, la calidad del entrenamiento y la relación con el líder. Buscas un patrón común (mismo líder, mismo rol o mismo canal de origen)." },
    ],
    interview: {
      opening: "Lideraste el ingreso y retiro de más de 15 colaboradores. ¿Cómo era tu proceso de offboarding?",
      tech: "Si la empresa retiene la liquidación hasta que el colaborador devuelva el portátil, ¿qué riesgo legal existe y cómo lo manejarías?",
      techKw: ["65", "moratoria", "plazo", "buena fe", "acuerdo", "escrito"],
      star: "Cuéntame de un retiro difícil y cómo lo resolviste. Usa el método STAR.",
    },
    retos: [
      { lvl: "Fácil", title: "Checklist de offboarding en 4 pasos", desc: "Convierte tu protocolo de retiro en una plantilla reutilizable (Notion o Google Docs).", criteria: ["Los 4 pasos con su responsable", "Plazos por paso", "Nota legal sobre el pago oportuno de la liquidación"] },
      { lvl: "Medio", title: "Plan de onboarding 30-60-90", desc: "Diseña el onboarding de un rol de ventas o de soporte con objetivos medibles por etapa.", criteria: ["Preboarding definido", "Objetivos medibles a 30, 60 y 90 días", "Encuesta corta de seguimiento"] },
      { lvl: "Retador", title: "Mini-auditoría de riesgos de offboarding", desc: "Identifica 5 riesgos de un retiro (datos, equipos, legal, conocimiento, reputación) con su control.", criteria: ["5 riesgos con probabilidad e impacto", "Un control por riesgo", "Recomendación final de una página"] },
    ],
  },
  {
    id: "laboral",
    name: "Cumplimiento laboral (Colombia)",
    cat: "Gestión humana",
    color: "#C2553A",
    cards: [
      ["¿Cuántos días de vacaciones se causan por año de servicio?", "15 días hábiles consecutivos remunerados por cada año de servicio (art. 186 del CST)."],
      ["Fórmula de los días de vacaciones causados", "Días laborados × 15 ÷ 360. Al resultado le restas los días ya disfrutados o compensados."],
      ["Fórmula de las cesantías", "Salario mensual × días trabajados ÷ 360 (un mes de salario por año)."],
      ["Fórmula de los intereses sobre cesantías", "Cesantías × días trabajados × 12% ÷ 360."],
      ["Fórmula de la prima de servicios", "Salario mensual × días trabajados en el semestre ÷ 360."],
      ["¿Cuándo es obligatorio el Reglamento Interno de Trabajo?", "Según el art. 105 del CST: en empresas comerciales con más de 5 trabajadores permanentes, industriales con más de 10, y agrícolas, ganaderas o forestales con más de 20."],
    ],
    exam: [
      { q: "Una persona trabajó 288 días y no ha tomado vacaciones. ¿Cuántos días tiene causados?", o: ["12 días", "15 días", "9,6 días", "24 días"], a: 0, why: "288 × 15 ÷ 360 = 12." },
      { q: "Salario de $2.400.000 y 180 días trabajados en el año. ¿Cesantías?", o: ["$1.200.000", "$2.400.000", "$600.000", "$144.000"], a: 0, why: "2.400.000 × 180 ÷ 360 = 1.200.000." },
      { q: "Cesantías de $1.200.000 por 180 días. ¿Intereses sobre cesantías?", o: ["$72.000", "$144.000", "$36.000", "$120.000"], a: 0, why: "1.200.000 × 180 × 0,12 ÷ 360 = 72.000." },
      { q: "Vacaciones compensadas en dinero: salario de $3.600.000 y 240 días sin disfrutar. ¿Valor?", o: ["$1.200.000", "$2.400.000", "$1.800.000", "$600.000"], a: 0, why: "Salario × días ÷ 720 = 3.600.000 × 240 ÷ 720 = 1.200.000." },
      { q: "¿Desde cuántos trabajadores permanentes es obligatorio el RIT en una empresa comercial?", o: ["Más de 5", "Más de 10", "Más de 20", "Más de 50"], a: 0, why: "Art. 105 del CST: comerciales con más de 5, industriales con más de 10 y agrícolas con más de 20." },
    ],
    guide: [
      { q: "Un colaborador sale y el sistema dice que tiene 29,91 días de vacaciones pendientes. ¿Cómo verificarías si es correcto?", kw: ["historico", "laborado", "15", "360", "disfrut", "causa", "reconstru"], hints: ["El saldo del sistema es un resultado. ¿De qué datos sale?", "Necesitas los días laborados totales y los días ya tomados. ¿Qué fórmula los conecta?"], explain: "Reconstruyes el histórico: días laborados × 15 ÷ 360 = días causados, menos los días disfrutados o compensados (con soporte). Si el sistema arrastra errores, como vacaciones tomadas sin registrar, el saldo se infla. Así se corrige de 29,91 a 11,91.", apply: "Ejercicio: alguien trabajó 540 días y ha disfrutado 10. ¿Cuántos días tiene pendientes?", applyAns: "540 × 15 ÷ 360 = 22,5 días causados. Menos 10 disfrutados: 12,5 días pendientes." },
      { q: "¿Qué conceptos incluye una liquidación final de contrato?", kw: ["cesantia", "interes", "prima", "vacacion", "salario"], hints: ["Hay prestaciones que se acumulan día a día durante el contrato. ¿Cuáles recuerdas?", "Son cuatro más el salario pendiente: dos tienen que ver con cesantías, una se paga por semestre y otra es el descanso."], explain: "Salario pendiente + cesantías + intereses sobre cesantías + prima de servicios proporcional + vacaciones no disfrutadas (en dinero). Si el despido es sin justa causa, se suma la indemnización.", apply: "Ejercicio: ¿por qué las vacaciones en dinero se dividen entre 720 y no entre 360?", applyAns: "Porque por un año (360 días) corresponden 15 días de salario, es decir, medio mes. Salario × días ÷ 720 = salario × (días ÷ 360) × ½." },
    ],
    interview: {
      opening: "Corregiste una liquidación de vacaciones de 29,91 a 11,91 días. Explícame el método paso a paso.",
      tech: "Calcula los días de vacaciones pendientes de alguien que trabajó 540 días y ha disfrutado 10.",
      techKw: ["22", "12", "540", "360", "15"],
      star: "Cuéntame cómo redactaste el primer Reglamento Interno de Trabajo de la empresa. Usa el método STAR.",
    },
    retos: [
      { lvl: "Fácil", title: "Calculadora de liquidación en Sheets", desc: "Hoja con salario, fechas y días disfrutados que calcule cesantías, intereses, prima y vacaciones.", criteria: ["Las 4 fórmulas correctas", "Fechas → días automáticos", "Validada con 2 casos calculados a mano"] },
      { lvl: "Medio", title: "Política de vacaciones de una página", desc: "Redacta la política: causación, solicitud, aprobación, acumulación y compensación.", criteria: ["Base legal citada", "Flujo de solicitud y aprobación", "Lenguaje claro para los colaboradores"] },
      { lvl: "Retador", title: "Auditoría de 5 casos de vacaciones", desc: "Aplica tu método de reconstrucción del histórico a 5 casos ficticios con errores escondidos.", criteria: ["Los 5 casos con el saldo corregido", "Causa raíz de cada error", "Propuesta de control para evitarlo"] },
    ],
  },
  {
    id: "automatizacion",
    name: "Automatización con n8n e IA",
    cat: "Automatización e IA",
    color: "#3F8F7A",
    cards: [
      ["¿Qué es un workflow en n8n?", "Una secuencia de nodos conectados que procesa datos. Siempre empieza con un nodo disparador (trigger)."],
      ["Ejemplos de triggers", "Webhook (otra app envía datos), Schedule (a una hora programada) y eventos de apps (nuevo formulario, nuevo correo, nueva fila)."],
      ["¿Qué es human-in-the-loop?", "Un paso de aprobación humana antes de una acción externa (enviar un correo, publicar). Reduce el riesgo de errores de la IA."],
      ["¿Para qué sirve el prompt de sistema?", "Define el rol, las reglas y el formato de salida del modelo. Es la parte estable del prompt."],
      ["¿Qué es una alucinación y cómo se mitiga?", "Una respuesta plausible pero falsa. Se mitiga dándole contexto y fuentes al modelo, pidiendo salida estructurada y con revisión humana."],
      ["¿Por qué pedir salida en JSON?", "Para que el siguiente nodo use la respuesta directamente, sin tener que interpretar texto libre."],
    ],
    exam: [
      { q: "¿Qué nodo inicia un flujo cuando otra aplicación te envía datos?", o: ["Webhook", "Schedule", "Set", "Merge"], a: 0, why: "El webhook expone una URL que recibe datos de otra app." },
      { q: "Antes de que un agente de IA envíe correos a candidatos, ¿cuál es la mejor práctica?", o: ["Un paso de aprobación humana", "Subir la temperatura del modelo", "Enviar a todos y corregir después", "Quitar el prompt de sistema"], a: 0, why: "Toda acción externa pasa por revisión humana; así lo hiciste con tus 8 asistentes." },
      { q: "¿Por qué pedirle al modelo una salida en JSON con un esquema?", o: ["Para que los siguientes nodos la usen sin interpretar texto libre", "Porque el JSON es más barato", "Para que el modelo piense más", "Porque n8n no acepta texto"], a: 0, why: "La salida estructurada vuelve el flujo predecible y fácil de probar." },
      { q: "¿Cómo demuestras que una automatización redujo un 90% el trabajo?", o: ["Comparando las horas manuales antes y después en un mismo periodo", "Contando cuántos nodos tiene el flujo", "Preguntándole al equipo si le gusta", "Por el número de ejecuciones"], a: 0, why: "Línea base frente a resultado, con la misma unidad (horas por semana o tareas por día)." },
      { q: "Un flujo falla a la mitad cada cierto tiempo. ¿Qué agregas primero?", o: ["Manejo de errores con alertas y reintentos", "Más nodos de IA", "Un segundo trigger", "Nada: es normal"], a: 0, why: "Un flujo de error que avise (Slack o correo) y reintente evita fallas silenciosas." },
    ],
    guide: [
      { q: "Quieres que cada hoja de vida nueva se resuma y se clasifique automáticamente. Describe el flujo nodo por nodo.", kw: ["trigger", "webhook", "correo", "formulario", "ia", "prompt", "json", "notion", "aprob", "guardar"], hints: ["Empieza por el principio: ¿qué evento dispara el flujo?", "Después: ¿qué le pides al modelo, en qué formato lo devuelve y dónde queda guardado?"], explain: "Trigger (correo con adjunto, formulario o webhook del ATS) → extraer el texto del PDF → nodo de IA con un prompt de sistema y una rúbrica de la vacante, que devuelve JSON (puntaje, resumen, banderas) → guardar en Notion o el ATS → notificar en Slack. Las decisiones que afectan al candidato pasan por aprobación humana.", apply: "Ejercicio: ¿qué campos pondrías en el JSON de salida?", applyAns: "Por ejemplo: nombre, vacante, puntaje de 1 a 5 por criterio, puntaje total, resumen de 3 líneas, banderas (falta un requisito, salario fuera de rango) y una recomendación (avanzar, revisar o descartar), siempre sujeta a revisión humana." },
      { q: "¿Cómo evitarías que un agente de IA envíe algo incorrecto a un candidato?", kw: ["aprob", "humano", "revis", "prompt", "regla", "prueba", "borrador"], hints: ["¿Quién debería ver el mensaje antes de que salga?", "Piensa en controles antes (prompt, pruebas) y en el momento del envío (aprobación)."], explain: "Con reglas claras en el prompt de sistema, pruebas con casos reales y, sobre todo, un paso de aprobación humana: el agente prepara un borrador y una persona lo aprueba. También registras qué se envió.", apply: "Ejercicio: escribe una regla para el prompt de sistema de un agente que redacta correos de rechazo.", applyAns: "Por ejemplo: «Nunca menciones razones personales, salud, edad ni datos sensibles. Usa un tono cálido y breve. Devuelve solo un borrador; no envíes nada.»" },
    ],
    interview: {
      opening: "Dices que tus flujos con n8n, Claude y Gemini redujeron en un 90% el trabajo diario del CRM. ¿Cómo mediste ese 90%?",
      tech: "Diseña en voz alta un flujo que le envíe a la CEO un reporte diario del pipeline de candidatos.",
      techKw: ["schedule", "programad", "notion", "ats", "resumen", "correo", "slack", "json"],
      star: "Cuéntame de una automatización que falló y qué aprendiste. Usa el método STAR.",
    },
    retos: [
      { lvl: "Fácil", title: "Flujo n8n: formulario → Notion → Slack", desc: "Cada respuesta de un formulario se guarda en Notion y avisa en Slack.", criteria: ["Trigger funcionando", "Registro en Notion con los campos mapeados", "Captura o video corto del flujo"] },
      { lvl: "Medio", title: "Agente de filtro de hojas de vida con rúbrica", desc: "Un nodo de IA que puntúa hojas de vida ficticias contra una rúbrica y devuelve JSON.", criteria: ["Prompt de sistema versionado", "Salida JSON validada", "Probado con 5 hojas de vida", "Aprobación humana antes de cualquier acción"] },
      { lvl: "Retador", title: "Caso: de 14 proyectos de IA a 8 asistentes", desc: "Documenta cómo consolidaste los proyectos dispersos: criterios, arquitectura y gobierno.", criteria: ["Mapa antes y después", "Criterios de consolidación", "Reglas de aprobación humana", "Impacto medido"] },
    ],
  },
  {
    id: "crm",
    name: "CRM y relación con inversionistas",
    cat: "CRM y capital",
    color: "#5B6FD6",
    cards: [
      ["Etapas típicas de un pipeline de levantamiento de capital", "Prospecto → primer contacto → reunión → due diligence → compromiso o term sheet → cierre."],
      ["¿Cómo se calcula la tasa de respuesta?", "Respuestas ÷ contactos alcanzados × 100. Por ejemplo, 114 de 200 = 57%."],
      ["Higiene de datos en un CRM", "Deduplicar, usar campos obligatorios y estados claros, y registrar siempre la próxima acción con fecha."],
      ["Inversionista ángel frente a fondo", "El ángel invierte su propio dinero. Un fondo administra capital de terceros, con tesis y procesos más formales."],
      ["¿Qué incluye un investor update?", "Métricas clave, logros, retos, caja y runway, y pedidos concretos (asks)."],
    ],
    exam: [
      { q: "Contactaste a 200 inversionistas y respondieron 114. ¿Tasa de respuesta?", o: ["57%", "43%", "114%", "5,7%"], a: 0, why: "114 ÷ 200 = 0,57." },
      { q: "¿Qué campo evita más que se pierdan los seguimientos en un CRM?", o: ["Próxima acción con fecha", "Fecha de creación", "Ciudad del contacto", "Foto del contacto"], a: 0, why: "Sin una próxima acción con fecha, el contacto se enfría." },
      { q: "¿Qué es el runway?", o: ["Los meses que la empresa puede operar con la caja actual al ritmo de gasto actual", "El monto total levantado", "La valoración de la empresa", "El número de inversionistas"], a: 0, why: "Runway = caja ÷ quema (burn) mensual." },
      { q: "¿Qué causan los contactos duplicados en un CRM?", o: ["Mensajes dobles, métricas infladas y mala experiencia", "Más respuestas", "Ningún problema", "Mejor segmentación"], a: 0, why: "Un mismo inversionista contactado dos veces daña la relación y las métricas." },
      { q: "Un buen investor update debe incluir…", o: ["Métricas, logros, retos y pedidos concretos", "Solo buenas noticias", "El organigrama completo", "Las nóminas"], a: 0, why: "La transparencia sobre los retos y los asks concretos es lo que moviliza a los inversionistas." },
    ],
    guide: [
      { q: "¿Por qué crees que lograste un 57% de respuesta cuando el promedio es 20-30%?", kw: ["personaliz", "segment", "seguimiento", "timing", "relevan", "intro", "calid"], hints: ["Piensa en a quién le escribías y cómo elegías esa lista.", "Y después: ¿qué tan personal era el mensaje y cuántos seguimientos hacías?"], explain: "Normalmente se combinan tres cosas: segmentar bien (inversionistas con tesis afín), personalizar el mensaje y hacer seguimientos disciplinados con fechas. Las introducciones por contactos en común suben aún más la respuesta.", apply: "Ejercicio: escribe la primera línea de un correo frío para un inversionista ángel de salud.", applyAns: "Por ejemplo: «Vi que invirtió en [startup de salud]; en Samay estamos resolviendo [problema] con un sensor respiratorio y ya tenemos [tracción concreta].» Debe ser corta, específica y mostrar que conoces su tesis." },
      { q: "¿Qué pondrías en un investor update mensual?", kw: ["metrica", "logro", "reto", "caja", "runway", "pedido", "ask"], hints: ["Los inversionistas quieren saber cómo va el negocio, incluyendo lo que no va bien.", "Y algo que ellos puedan hacer por ti."], explain: "Un resumen en 3 líneas, las métricas clave frente al mes anterior, logros, retos (con honestidad), caja y runway, y 2 o 3 pedidos concretos (asks), como intros, contratos o talento.", apply: "Ejercicio: redacta un ask concreto.", applyAns: "Por ejemplo: «¿Nos pueden presentar a directores de neumología en clínicas de Bogotá? Buscamos 3 pilotos para el primer trimestre.»" },
    ],
    interview: {
      opening: "Gestionaste un CRM de más de 8.000 contactos para un levantamiento de US$4M. ¿Cómo lo organizabas?",
      tech: "¿Cómo calcularías la conversión entre etapas del pipeline de inversionistas?",
      techKw: ["etapa", "siguiente", "divid", "porcentaje", "avanz"],
      star: "Cuéntame de un seguimiento con el que reactivaste a un inversionista frío. Usa el método STAR.",
    },
    retos: [
      { lvl: "Fácil", title: "Plantilla de pipeline en Notion", desc: "Base de datos con etapas, próxima acción, fecha y vistas por etapa.", criteria: ["Las 6 etapas definidas", "Campo de próxima acción obligatorio", "Vista tablero y vista de seguimientos vencidos"] },
      { lvl: "Medio", title: "Investor update ficticio", desc: "Escribe un update mensual completo para una startup inventada.", criteria: ["Resumen de 3 líneas", "Métricas con comparación", "Retos honestos", "2 o 3 asks concretos"] },
      { lvl: "Retador", title: "Análisis de conversión del pipeline", desc: "Con datos ficticios de 300 contactos, calcula la conversión por etapa y propone mejoras.", criteria: ["Conversión por etapa", "Cuello de botella identificado", "3 acciones priorizadas"] },
    ],
  },
  {
    id: "operaciones",
    name: "Operación de tiendas e inventarios",
    cat: "Operaciones",
    color: "#8A6BC4",
    cards: [
      ["¿Qué es un conteo cíclico?", "Contar con frecuencia subconjuntos del inventario en vez de hacer un solo inventario total. Detecta las diferencias temprano."],
      ["¿Qué es la merma?", "La pérdida de inventario por robo, daño o error administrativo. Es la diferencia entre lo que dice el sistema y lo que hay en físico."],
      ["¿Qué significa PEPS (FIFO)?", "Primero en entrar, primero en salir: se vende o despacha primero la mercancía más antigua."],
      ["Fórmula de la rotación de inventario", "Costo de ventas ÷ inventario promedio."],
      ["¿Qué es un cuadre de caja?", "Comparar el efectivo y los demás medios de pago contra las ventas registradas en el POS al cierre."],
    ],
    exam: [
      { q: "Costo de ventas anual de $120 millones e inventario promedio de $20 millones. ¿Rotación?", o: ["6 veces al año", "2 veces", "100 veces", "0,16 veces"], a: 0, why: "120 ÷ 20 = 6." },
      { q: "El sistema dice 40 unidades y en físico hay 34. ¿Qué haces primero?", o: ["Reconteo y revisión de movimientos (traslados, devoluciones, ventas)", "Ajustar el sistema a 34 de inmediato", "Ignorarlo hasta el inventario anual", "Ajustar el físico a 40"], a: 0, why: "Antes de ajustar se busca la causa; si no se encuentra, se ajusta y se registra como merma." },
      { q: "¿Qué ventaja tiene el conteo cíclico?", o: ["Detecta las diferencias temprano sin cerrar la tienda", "Elimina la merma", "Reemplaza el POS", "No requiere registros"], a: 0, why: "Contar seguido y en partes pequeñas encuentra los errores a tiempo." },
      { q: "PEPS (FIFO) es especialmente importante en…", o: ["Productos con fecha de vencimiento o temporada", "Productos digitales", "Activos fijos", "Servicios"], a: 0, why: "Evita que la mercancía más antigua se dañe o pase de temporada." },
      { q: "Al cierre, la caja tiene $50.000 menos que lo registrado en el POS. ¿Primer paso?", o: ["Revisar vouchers, devoluciones y transacciones anuladas", "Descontárselo al cajero", "Ignorar el faltante", "Cerrar el POS sin registrar"], a: 0, why: "Muchas diferencias vienen de medios de pago o anulaciones mal registradas." },
    ],
    guide: [
      { q: "El sistema dice 40 unidades y en físico hay 34. ¿Qué haces?", kw: ["recont", "verific", "movimiento", "traslado", "devolucion", "ajuste", "causa", "merma"], hints: ["Antes de cambiar números, ¿puede haber un error en el conteo?", "¿Qué movimientos podrían no estar registrados en el sistema?"], explain: "Reconteo (idealmente por otra persona), revisión de movimientos pendientes (traslados, devoluciones, ventas sin registrar) y búsqueda de la causa. Si no aparece, haces el ajuste documentado como merma y analizas el patrón.", apply: "Ejercicio: la misma referencia tiene faltantes tres semanas seguidas. ¿Qué cambias?", applyAns: "Es un patrón, no un accidente. Revisas su ubicación (¿está en un punto ciego?), la cadena de recepción y quién la manipula. Puedes subir la frecuencia de su conteo cíclico o moverla a una zona más visible o protegida." },
      { q: "¿Cómo organizarías los turnos de una tienda con picos de fin de semana?", kw: ["trafico", "venta", "pico", "cobertura", "descanso", "hora", "dato"], hints: ["¿Qué dato te dice cuándo hay más clientes?", "Piensa en cómo cubrir los picos sin dejar a nadie sin descanso."], explain: "Usas los datos de tráfico y ventas por hora para identificar los picos, asignas más personas a esas franjas, garantizas los descansos legales y dejas a alguien con experiencia en cada turno.", apply: "Ejercicio: el sábado de 3 a 7 p. m. se vende el 35% de la semana. ¿Qué haces?", applyAns: "Refuerzas esa franja (turnos partidos o de medio tiempo), programas la reposición antes de las 3 y evitas tareas administrativas en ese horario." },
    ],
    interview: {
      opening: "En Coco Pink lideraste la operación diaria y el equipo. ¿Cómo mantenías conciliado el inventario?",
      tech: "Calcula la rotación: costo de ventas anual de $120 millones e inventario promedio de $20 millones. ¿Qué significa?",
      techKw: ["6", "seis", "veces", "rota"],
      star: "Cuéntame de un cliente escalado que resolviste sin afectar la operación. Usa el método STAR.",
    },
    retos: [
      { lvl: "Fácil", title: "Protocolo de cuadre de caja", desc: "Paso a paso de apertura y cierre con un formato de registro.", criteria: ["Pasos de apertura y cierre", "Formato de registro", "Qué hacer ante una diferencia"] },
      { lvl: "Medio", title: "Plan de conteo cíclico", desc: "Clasifica 30 referencias ficticias en ABC y define la frecuencia de conteo.", criteria: ["Clasificación ABC justificada", "Calendario de conteo", "Indicador de exactitud del inventario"] },
      { lvl: "Retador", title: "Caso: rediseño de la distribución de la tienda", desc: "Documenta el antes y después del rediseño de Coco Pink con su impacto.", criteria: ["Plano o fotos antes y después", "Objetivo del rediseño", "Impacto observado"] },
    ],
  },
  {
    id: "logistica",
    name: "Logística y fulfillment e-commerce",
    cat: "Operaciones",
    color: "#2F86B0",
    cards: [
      ["Etapas del fulfillment", "Recepción del pedido → alistamiento (picking) → empaque (packing) → despacho → transporte y última milla → entrega (y logística inversa si hay devolución)."],
      ["¿Qué es el OTIF?", "On Time In Full: el porcentaje de pedidos entregados a tiempo y completos."],
      ["¿Qué es la última milla?", "El tramo final, desde el centro de distribución hasta el cliente. Suele ser el más costoso."],
      ["¿Qué es la logística inversa?", "La gestión de devoluciones y cambios, desde el cliente de vuelta a la bodega."],
      ["¿Qué es la comunicación proactiva con el cliente?", "Avisarle el estado del pedido antes de que pregunte. Reduce los tickets y la ansiedad."],
    ],
    exam: [
      { q: "De 200 pedidos, 170 llegaron a tiempo y completos. ¿OTIF?", o: ["85%", "15%", "170%", "70%"], a: 0, why: "170 ÷ 200 = 0,85." },
      { q: "¿Qué etapa sigue al picking?", o: ["Packing (empaque)", "Recepción del pedido", "Logística inversa", "Facturación anual"], a: 0, why: "Primero se alista y después se empaca." },
      { q: "¿Por qué la última milla suele ser la más costosa?", o: ["Por las entregas individuales con rutas dispersas", "Porque usa aviones", "Porque no tiene costo", "Por los impuestos de importación"], a: 0, why: "Muchas paradas pequeñas y rutas dispersas." },
      { q: "Auditar los pedidos antes del despacho sirve para…", o: ["Detectar errores antes de que lleguen al cliente", "Aumentar el tiempo de entrega", "Reducir las ventas", "Eliminar la última milla"], a: 0, why: "Es más barato corregir antes de despachar que gestionar una devolución." },
      { q: "¿Qué mensaje proactivo reduce más los tickets de «¿dónde está mi pedido?»?", o: ["El aviso de despacho con número de guía y enlace de rastreo", "Un boletín de descuentos", "Una encuesta antes de la entrega", "Ninguno"], a: 0, why: "El cliente puede ver el estado sin tener que escribir." },
    ],
    guide: [
      { q: "Los clientes se quejan de retrasos. ¿Qué datos auditarías?", kw: ["tiempo", "etapa", "transportadora", "fecha", "promesa", "picking", "despacho", "otif"], hints: ["El pedido pasa por varias etapas. ¿En cuál se pierde el tiempo?", "Compara la fecha prometida con las fechas reales de cada etapa y con cada transportadora."], explain: "Mides el tiempo por etapa (pedido → picking → despacho → entrega) y lo comparas con la promesa al cliente. Segmentas por transportadora y por zona, calculas el OTIF y atacas la etapa o el aliado con más desviación.", apply: "Ejercicio: el 80% de los retrasos viene de una sola transportadora en una zona. ¿Qué haces?", applyAns: "Hablas con la transportadora con los datos en la mano (acuerdo de nivel de servicio), pruebas una alternativa para esa zona y ajustas la promesa de entrega mientras tanto." },
      { q: "¿Qué mensajes le enviarías al cliente y en qué momento?", kw: ["confirmacion", "despacho", "guia", "rastreo", "entrega", "retraso"], hints: ["Piensa en los momentos clave del viaje del pedido.", "¿Y qué pasa cuando algo sale mal?"], explain: "Confirmación del pedido → aviso de despacho con guía y rastreo → aviso de «en reparto» → confirmación de entrega. Si hay un retraso, avisas antes de que el cliente pregunte, con una nueva fecha.", apply: "Ejercicio: redacta el mensaje de retraso.", applyAns: "Por ejemplo: «Hola, [nombre]. Tu pedido tendrá un retraso por [causa breve]. La nueva fecha estimada es el [fecha]. Puedes rastrearlo aquí: [enlace]. Gracias por tu paciencia.»" },
    ],
    interview: {
      opening: "En Gorilla Bike estructuraste los flujos de despacho del e-commerce. ¿Cómo era el flujo de punta a punta?",
      tech: "De 200 pedidos, 170 llegaron a tiempo y completos. ¿Cuál es el OTIF y qué harías con ese dato?",
      techKw: ["85", "etapa", "causa", "transportadora"],
      star: "Cuéntame de un error logístico que detectaste antes de que llegara al cliente. Usa el método STAR.",
    },
    retos: [
      { lvl: "Fácil", title: "Mapa del flujo de fulfillment", desc: "Diagrama del flujo con responsables y tiempos objetivo (en Figma, Miro o papel).", criteria: ["Todas las etapas", "Responsable por etapa", "Tiempo objetivo por etapa"] },
      { lvl: "Medio", title: "Plantillas de comunicación proactiva", desc: "Los 5 mensajes del viaje del pedido, incluido el de retraso.", criteria: ["5 mensajes", "Variables definidas", "Tono de marca consistente"] },
      { lvl: "Retador", title: "Tablero de OTIF", desc: "Con datos ficticios de 200 pedidos, calcula el OTIF por transportadora y por zona.", criteria: ["OTIF total y segmentado", "Peor segmento identificado", "Plan de acción"] },
    ],
  },
  {
    id: "ingles",
    name: "Inglés profesional (B1–B2)",
    cat: "Idiomas",
    color: "#B0476E",
    cards: [
      ["Contar un logro con números en inglés", "«I reduced time-to-hire by 30% by opening five new sourcing channels.»"],
      ["¿Qué significa «reach out»?", "Contactar a alguien. «I reached out to over 200 angel investors.»"],
      ["¿Qué significa «follow up (on)»?", "Hacer seguimiento. «I followed up on every candidate within 48 hours.»"],
      ["¿«Responsible of» o «responsible for»?", "Responsible FOR: «I was responsible for onboarding and offboarding.»"],
      ["Estructura STAR en inglés", "Situation → Task → Action → Result. «The situation was… My task was… So I… As a result, …»"],
    ],
    exam: [
      { q: "Completa: «I ___ the recruitment process for 14 roles in 2025.»", o: ["led", "have led", "lead", "leading"], a: 0, why: "Hay un tiempo terminado (in 2025), así que va el pasado simple: led." },
      { q: "¿Qué significa «reach out to»?", o: ["Contactar a alguien", "Alcanzar una meta", "Salir de la oficina", "Renunciar"], a: 0, why: "«I reached out to investors» = contacté a inversionistas." },
      { q: "¿Cuál es la frase correcta?", o: ["I was responsible for offboarding.", "I was responsible of offboarding.", "I was responsible to offboarding.", "I was responsible in offboarding."], a: 0, why: "Responsible for." },
      { q: "«I reduced costs ___ 75%.»", o: ["by", "in", "on", "of"], a: 0, why: "Para expresar cuánto cambió algo se usa by: «reduced by 75%»." },
      { q: "Para hablar de algo que empezó en el pasado y sigue hoy, usas…", o: ["Present perfect: I have worked…", "Past simple: I worked…", "Future: I will work…", "Present continuous: I am work…"], a: 0, why: "«I have worked in People Ops since 2025.»" },
    ],
    guide: [
      { q: "Tell me about yourself in 3 sentences (in English).", kw: ["experience", "people", "operation", "recruit", "automat", "year", "since"], hints: ["Sentence 1: who you are and how many years of experience you have.", "Sentence 2: your biggest achievement with a number. Sentence 3: what you're looking for now."], explain: "Model: «I'm a People & Operations professional with experience since 2016 in retail, e-commerce and health tech. At Samay Health I reduced time-to-hire by 30% and automated CRM work by 90% using n8n, Claude and Gemini. I'm looking for a remote People Ops role where I can combine HR and automation.»", apply: "Exercise: say the same thing in 2 sentences only.", applyAns: "«I'm a People & Operations professional who combines recruiting with AI automation. I cut time-to-hire by 30% and manual CRM work by 90% at a health-tech startup.»" },
      { q: "Describe one achievement using numbers (in English).", kw: ["reduced", "increased", "%", "percent", "by", "over"], hints: ["Use a strong verb in the past: reduced, increased, built, led.", "Add the number with «by» and how you did it."], explain: "Structure: Verb + what + by X% + by doing Y. «I reduced equipment losses by 75% by implementing a device control process.»", apply: "Exercise: translate «Abrí 5 nuevos canales de atracción de talento».", applyAns: "«I opened five new talent sourcing channels, including university partnerships and job boards.»" },
    ],
    interview: {
      opening: "Tell me about your experience in People & Operations.",
      tech: "How would you explain time to fill to a hiring manager?",
      techKw: ["days", "open", "accept", "position", "offer"],
      star: "Tell me about a time you automated a process. Use the STAR method.",
    },
    retos: [
      { lvl: "Fácil", title: "Pitch personal en inglés (60 s)", desc: "Graba un audio o video de 60 segundos presentándote.", criteria: ["Tres partes: quién eres, un logro y qué buscas", "Al menos un número", "Grabación guardada"] },
      { lvl: "Medio", title: "5 historias STAR en inglés", desc: "Escribe 5 historias STAR con tus logros del CV.", criteria: ["5 historias completas", "Resultados con números", "Leídas en voz alta y cronometradas"] },
      { lvl: "Retador", title: "Entrevista simulada completa en inglés", desc: "Haz una entrevista con el Examinador en modo inglés y lleva tu puntaje a 3/4 o más.", criteria: ["Entrevista completada", "Puntaje de 3/4 o más", "Lista de errores frecuentes"] },
    ],
  },
];

// Lecciones animadas (Narrador Visual). Tipos de escena: title, steps, formula, funnel, compare.
window.FORJA_VIDEOS = [
  {
    id: "retiro-4-pasos",
    skill: "onboarding",
    title: "Protocolo de retiro en 4 pasos",
    minutes: 1,
    scenes: [
      { type: "title", title: "Protocolo de retiro", sub: "Cómo cerrar una relación laboral sin perder equipos, datos ni tiempo", narr: "Hoy repasamos tu protocolo de retiro en cuatro pasos. La idea es simple: cerrar bien protege a la empresa y a la persona." },
      { type: "steps", title: "Los 4 pasos", items: ["Confirmar fecha y plan de traspaso", "Devolver equipos", "Retirar accesos", "Liquidar y entregar paz y salvo"], narr: "Primero, confirmas la fecha por escrito y armas el plan de traspaso. Segundo, la devolución de equipos. Tercero, el retiro de accesos. Y cuarto, la liquidación con su paz y salvo." },
      { type: "compare", title: "Ojo con lo legal", left: { h: "Riesgo", t: "Retrasar el pago final puede generar una indemnización moratoria (art. 65 del CST)" }, right: { h: "Buena práctica", t: "Pagar a tiempo y gestionar la devolución con un acuerdo escrito y fechas claras" }, narr: "Un detalle importante: en Colombia, retrasar la liquidación puede generar una indemnización moratoria. Por eso el paz y salvo se gestiona rápido y la liquidación se paga a tiempo." },
      { type: "title", title: "Resultado", sub: "−75% en pérdidas de equipos con control de entrada y salida", narr: "Así controlaste más de cincuenta dispositivos y redujiste las pérdidas en un setenta y cinco por ciento. Ese es el número que cuentas en la entrevista." },
    ],
  },
  {
    id: "vacaciones",
    skill: "laboral",
    title: "Cómo calcular vacaciones causadas",
    minutes: 1,
    scenes: [
      { type: "title", title: "Vacaciones causadas", sub: "El método para reconstruir un saldo correcto", narr: "Vamos a calcular las vacaciones causadas, el mismo método con el que corregiste una liquidación de veintinueve a once días." },
      { type: "formula", title: "La fórmula", formula: "días laborados × 15 ÷ 360", note: "15 días hábiles por cada año de servicio (art. 186 del CST)", narr: "La fórmula es: días laborados, por quince, dividido entre trescientos sesenta. Porque por cada año de servicio corresponden quince días hábiles." },
      { type: "formula", title: "Ejemplo", formula: "540 × 15 ÷ 360 = 22,5", note: "22,5 causados − 10 disfrutados = 12,5 pendientes", narr: "Ejemplo: quinientos cuarenta días laborados dan veintidós punto cinco días causados. Si ya disfrutó diez, quedan doce punto cinco pendientes." },
      { type: "steps", title: "Si el saldo no cuadra", items: ["Reconstruir el histórico de días laborados", "Verificar los días disfrutados con soporte", "Recalcular y documentar el ajuste"], narr: "Si el saldo del sistema no cuadra, reconstruyes el histórico, verificas cada periodo disfrutado con su soporte y documentas el ajuste." },
    ],
  },
  {
    id: "embudo",
    skill: "reclutamiento",
    title: "El embudo de selección y sus métricas",
    minutes: 1,
    scenes: [
      { type: "title", title: "El embudo de selección", sub: "Dónde se pierde el tiempo y cómo encontrarlo", narr: "Repasemos el embudo de selección y cómo encontrar el cuello de botella." },
      { type: "funnel", title: "Ejemplo de una vacante", bars: [["Aplicaciones", 100], ["Pasan filtro", 25], ["Entrevista", 12], ["Final", 4], ["Oferta aceptada", 1]], narr: "De cien aplicaciones, veinticinco pasan el filtro, doce llegan a entrevista, cuatro a la final y una acepta. Mira dónde cae más la conversión." },
      { type: "compare", title: "Dos métricas, dos preguntas", left: { h: "Time to fill", t: "Desde la apertura de la vacante hasta la aceptación. ¿Cuándo tendrá el líder a su persona?" }, right: { h: "Time to hire", t: "Desde que el candidato entra hasta que acepta. ¿Qué tan ágil es el proceso?" }, narr: "El time to fill responde cuándo tendrá el líder a su persona. El time to hire mide qué tan ágil es tu proceso con cada candidato." },
      { type: "title", title: "Tu historia", sub: "−30% en tiempo de contratación con 14 vacantes simultáneas", narr: "Con este análisis por etapa y por canal redujiste el tiempo de contratación en un treinta por ciento. Cuéntalo con datos." },
    ],
  },
];

// Profesores de las clases en vivo: uno por skill, cada uno con su apariencia, su voz y su estilo.
// avatar.hair: long | bob | bun | curly | short | gray. voice.prefer: nombres de voces del sistema, en orden de preferencia.
window.FORJA_TEACHERS = {
  reclutamiento: {
    name: "Mariana Ríos", role: "Head of Talent · 12 años contratando en startups", lang: "es",
    style: "Cálida y directa. Le encantan los datos y los ejemplos reales de procesos de selección.",
    greeting: "¡Hola, Valentina! Qué gusto verte. Soy Mariana y hoy vamos a hablar de reclutamiento con datos, que es lo que más diferencia a un buen equipo de talento.",
    avatar: { skin: "#C98E6B", hair: "long", hairColor: "#2B1B14", shirt: "#E8692C", bg: "#3B2418", species: "robot", fur: "#F2B48C", light: "#7FD9FF", lashes: true, kind: "Robot reclutadora", robot: { head: "round", antenna: "bulb", side: "bolts", eyes: "round", wear: "tie" }, eyes: "#5B3A1E", scene: "books", outfit: "blazer", glasses: false, beard: false },
    voice: { gender: "f", prefer: ["Paulina", "Soledad", "Google español de Estados Unidos", "Mónica"], pitch: 1.05, rate: 1.0 },
  },
  onboarding: {
    name: "Andrés Molina", role: "People Ops Lead · experto en experiencia del empleado", lang: "es",
    style: "Tranquilo y práctico. Todo lo baja a checklists y casos concretos.",
    greeting: "Hola, Valentina, bienvenida. Soy Andrés. Hoy vamos a trabajar cómo se recibe y cómo se despide bien a una persona, que dice mucho de una empresa.",
    avatar: { skin: "#A86F4C", hair: "short", hairColor: "#1C1410", shirt: "#3E6D9C", bg: "#1E2A36", species: "robot", fur: "#8FB4E3", light: "#6FF0E2", kind: "Robot guía", robot: { head: "capsule", antenna: "double", side: "lights", eyes: "capsule", wear: "bowtie" }, eyes: "#3D2616", scene: "window", outfit: "sweater", glasses: false, beard: true },
    voice: { gender: "m", prefer: ["Juan", "Carlos", "Jorge", "Diego", "Google español"], pitch: 0.95, rate: 0.98 },
  },
  laboral: {
    name: "Lucía Herrera", role: "Abogada laboralista · derecho laboral colombiano", lang: "es",
    style: "Precisa y paciente. Siempre cita la norma y hace las cuentas paso a paso.",
    greeting: "Buenas, Valentina. Soy la doctora Lucía Herrera. Hoy hacemos números de legislación laboral, con calma y paso a paso, como te los preguntarían en una entrevista.",
    avatar: { skin: "#E2B48F", hair: "bun", hairColor: "#5A3420", shirt: "#2F3A4A", bg: "#2A2230", species: "robot", fur: "#C9B6E4", light: "#9CCBFF", kind: "Robot abogada", robot: { head: "dome", antenna: "none", side: "bolts", eyes: "round", wear: "bowtie", glasses: true }, eyes: "#4E6B3A", scene: "office", outfit: "blazer", glasses: true, beard: false },
    voice: { gender: "f", prefer: ["Mónica", "Francisca", "Soledad", "Paulina"], pitch: 0.97, rate: 0.95 },
  },
  automatizacion: {
    name: "Tomás Vega", role: "Ingeniero de automatización e IA", lang: "es",
    style: "Entusiasta y rápido. Piensa en flujos, nodos y casos de uso.",
    greeting: "¡Qué más, Valentina! Soy Tomás. Hoy vamos a pensar como ingenieros de automatización: triggers, nodos, IA y, sobre todo, controles.",
    avatar: { skin: "#D9A27C", hair: "curly", hairColor: "#24180F", shirt: "#3F8F7A", bg: "#16302A", species: "robot", fur: "#C9DEE4", light: "#5FF2D8", kind: "Robot", robot: { head: "box", antenna: "bulb", side: "bolts", eyes: "capsule", wear: "" }, eyes: "#3A2A1A", scene: "plants", outfit: "sweater", glasses: true, beard: false },
    voice: { gender: "m", prefer: ["Diego", "Jorge", "Carlos", "Juan"], pitch: 1.08, rate: 1.05 },
  },
  crm: {
    name: "Camila Duarte", role: "Investor Relations · levantamiento de capital", lang: "es",
    style: "Estratégica y elegante. Habla de relaciones, seguimiento y narrativa.",
    greeting: "Hola, Valentina. Soy Camila. Hoy vamos a hablar de pipelines de inversionistas y de cómo se construye una relación que termina en un cheque.",
    avatar: { skin: "#F0C8A8", hair: "bob", hairColor: "#9A5B2E", shirt: "#5B6FD6", bg: "#1F2340", species: "robot", fur: "#E7C3E8", light: "#9CE7FF", lashes: true, kind: "Robot de relaciones", robot: { head: "round", antenna: "dish", side: "bolts", eyes: "round", wear: "" }, eyes: "#3E6E9E", scene: "window", outfit: "blazer", glasses: false, beard: false },
    voice: { gender: "f", prefer: ["Soledad", "Francisca", "Mónica", "Paulina"], pitch: 1.12, rate: 1.0 },
  },
  operaciones: {
    name: "Jaime Ortiz", role: "Gerente de tiendas retail · 25 años en piso de venta", lang: "es",
    style: "Veterano y con anécdotas. Muy práctico: «en la tienda esto se ve así».",
    greeting: "Hola, mija, ¿cómo vas? Soy Jaime Ortiz. Llevo media vida en tiendas, así que hoy hablamos de inventarios, caja y equipo como se viven en el piso de venta.",
    avatar: { skin: "#C48A62", hair: "gray", hairColor: "#B9B4AE", shirt: "#8A6BC4", bg: "#2A2238", species: "robot", fur: "#D9C49A", light: "#7CF0C0", kind: "Robot veterano", robot: { head: "tv", antenna: "rabbit", side: "bolts", eyes: "square", wear: "", mustache: true, glasses: true }, eyes: "#4A3524", scene: "books", outfit: "shirt", glasses: true, beard: true },
    voice: { gender: "m", prefer: ["Jorge", "Carlos", "Juan", "Diego"], pitch: 0.82, rate: 0.93 },
  },
  logistica: {
    name: "Sofía Patiño", role: "Gerente de logística e-commerce", lang: "es",
    style: "Organizada y concreta. Todo es un flujo con tiempos y responsables.",
    greeting: "Hola, Valentina, soy Sofía. Hoy seguimos un pedido de punta a punta, desde que el cliente compra hasta que lo tiene en sus manos.",
    avatar: { skin: "#8D5A3B", hair: "curly", hairColor: "#140D09", shirt: "#2F86B0", bg: "#15293A", species: "robot", fur: "#9ED8F0", light: "#8FE3FF", lashes: true, kind: "Robot dron", robot: { head: "capsule", antenna: "propeller", side: "lights", eyes: "capsule", wear: "scarf" }, eyes: "#2E1C10", scene: "plants", outfit: "shirt", glasses: false, beard: false },
    voice: { gender: "f", prefer: ["Francisca", "Paulina", "Soledad", "Mónica"], pitch: 1.0, rate: 1.03 },
  },
  ingles: {
    name: "Emily Carter", role: "English teacher · interview coach", lang: "en",
    style: "Friendly and encouraging. Speaks slowly and clearly, and corrects you gently.",
    greeting: "Hi Valentina, nice to see you! I'm Emily, your English teacher. Today we'll practice how to talk about your experience in job interviews. Don't worry about mistakes, that's how we learn.",
    avatar: { skin: "#F3D2B8", hair: "long", hairColor: "#C99A4B", shirt: "#B0476E", bg: "#38202C", species: "robot", fur: "#FFD1DC", light: "#7FE3FF", lashes: true, kind: "Robot de inglés", robot: { head: "round", antenna: "none", side: "headphones", eyes: "round", wear: "", bow: true }, eyes: "#4C7FA8", scene: "classroom", outfit: "sweater", glasses: false, beard: false },
    voice: { gender: "f", lang: "en-US", prefer: ["Samantha", "Google US English", "Karen", "Moira", "Ava", "Allison"], pitch: 1.05, rate: 0.92 },
    lesson: {
      points: [
        ["Talking about achievements", "Use a strong verb in the past, the number, and how you did it. For example: I reduced time to hire by thirty percent by opening five new sourcing channels."],
        ["Useful phrasal verbs", "Reach out means to contact someone. Follow up means to check again later. For example: I reached out to over two hundred investors and followed up every week."],
        ["Responsible for", "We say responsible FOR, not responsible of. For example: I was responsible for onboarding and offboarding."],
      ],
      homework: "Record a sixty second personal pitch in English: who you are, one achievement with a number, and what you are looking for.",
      check: { q: "Choose the correct sentence.", o: ["I was responsible for offboarding.", "I was responsible of offboarding.", "I was responsible to offboarding.", "I was responsible in offboarding."], a: 0, why: "We always say responsible for." },
    },
  },
};
