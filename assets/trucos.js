(() => {
  'use strict';
  const fuentes = {
  "cope1": {
    "date": "2026-10-29",
    "kind": "Oficial",
    "name": "Microsoft · Cómo dar contexto a Copilot",
    "url": "https://www.microsoft.com/insidetrack/blog/our-best-recipes-for-cooking-up-better-copilot-prompts/"
  },
  "coll0": {
    "date": "2026-10-05",
    "kind": "Testimonio en LinkedIn",
    "name": "Trang Nguyen Ngoc Thanh · Del dato a la decisión",
    "url": "https://www.linkedin.com/pulse/from-spreadsheet-business-insight-5-minutes-how-i-nguyen-ngoc-thanh-wufkc"
  },
  "coll4": {
    "date": "2026-10-03",
    "kind": "Testimonio en LinkedIn",
    "name": "Paul Hylenski · De la hoja de cálculo al panel",
    "url": "https://www.linkedin.com/pulse/ai-build-005-turn-excel-spreadsheet-interactive-365-copilot-hylenski-k4pee/"
  },
  "grb2": {
    "date": "2026-11-17",
    "kind": "Guía práctica",
    "name": "Ynteractive · Comprobar las fuentes de un informe",
    "url": "https://ynteractive.com/content/gemini-deep-research-cited-brief-before-a-meeting"
  },
  "grb4": {
    "date": "2026-10-20",
    "kind": "Guía práctica",
    "name": "Robert Breen · Preguntas para preparar una reunión",
    "url": "https://learn.ynteractive.com/content/blog/gemini-deep-research-prompts"
  },
  "msr3": {
    "date": "2026-11-29",
    "kind": "Guía práctica",
    "name": "Howtos.video · Investigar con Copilot y acotar las fuentes",
    "url": "https://howtos.video/how-to/use-microsoft-365-copilots-researcher-agent-to-build-a-sourced-briefing"
  },
  "clauderes1": {
    "date": "2026-10-30",
    "kind": "Guía práctica",
    "name": "Workbranch · Comparar competidores con IA",
    "url": "https://workbranch.ai/guides/competitor-research-with-ai"
  },
  "researchgem2": {
    "date": "2026-10-26",
    "kind": "Testimonio en Google",
    "name": "Annitha K. · Preparar el encargo antes de investigar",
    "url": "https://blog.google/products-and-platforms/products/gemini/college-student-favorite-features/"
  },
  "nb1": {
    "date": "2026-10-26",
    "kind": "Foro · Reddit",
    "name": "r/notebooklm · Ordenar publicaciones con fecha y autor",
    "url": "https://www.reddit.com/r/notebooklm/comments/1xftnt1/ive_been_feeding_my_x_bookmarks_into_notebooklm/"
  },
  "nb2": {
    "date": "2026-10-17",
    "kind": "Foro · Reddit",
    "name": "r/notebooklm · Crear un índice antes de resumir",
    "url": "https://www.reddit.com/r/notebooklm/comments/1wi0q1x/stop_asking_notebooklm_to_summarize_your_sources/"
  },
  "nb4": {
    "date": "2026-10-04",
    "kind": "Foro · Reddit",
    "name": "r/notebooklm · Comparar las fechas de los documentos",
    "url": "https://www.reddit.com/r/notebooklm/comments/1wxay01/since_drive_autosync_a_notebook_can_be_half_live/"
  },
  "n0": {
    "date": "2026-10-16",
    "kind": "Oficial",
    "name": "Google · Vídeos breves, guías y cuestionarios",
    "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/three-tips-study-gemini-notebook/"
  },
  "n1": {
    "date": "2026-11-16",
    "kind": "Oficial",
    "name": "Google · Páginas interactivas a partir de fuentes",
    "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/interactive-sites/"
  },
  "n2": {
    "date": "2026-12-09",
    "kind": "Oficial",
    "name": "Google · Citas y control de la búsqueda web",
    "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/"
  },
  "d2": {
    "date": "2026-12-02",
    "kind": "Oficial",
    "name": "OpenAI · Revisar entregas y compromisos con un dot",
    "url": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
  },
  "forum0": {
    "date": "2026-10-13",
    "kind": "Foro · OpenAI",
    "name": "Comunidad de OpenAI · Revisar tareas de un dot",
    "url": "https://community.openai.com/t/dots-received-another-round-of-updates/1405896"
  },
  "cla1": {
    "date": "2026-12-10",
    "kind": "Oficial",
    "name": "Anthropic · Qué puede hacer Claude Duet",
    "url": "https://claude.com/changelog/claude-duet-out-of-research-preview"
  },
  "gem1": {
    "date": "2026-11-17",
    "kind": "Oficial",
    "name": "Google · Tareas y comprobaciones en Gemini",
    "url": "https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/"
  },
  "muse0": {
    "date": "2026-12-07",
    "kind": "Oficial",
    "name": "Meta · Uso de Muse en la Unión Europea",
    "url": "https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/"
  },
  "x1": {
    "date": "2026-12-11",
    "kind": "Oficial",
    "name": "Grok · Mapas y rutinas de Grok Bot",
    "url": "https://grok.com/product/bot/changelog"
  },
  "official0": {
    "date": "2026-11-05",
    "kind": "Oficial",
    "name": "Google · Del dibujo al prototipo en Canvas",
    "url": "https://blog.google/innovation-and-ai/products/gemini-app/turn-drawings-into-apps-gemini/"
  },
  "official3": {
    "date": "2026-11-23",
    "kind": "Oficial",
    "name": "Google · Aplicaciones y calculadoras en Canvas",
    "url": "https://blog.google/innovation-and-ai/products/gemini-app/gemini-canvas-tasks/"
  },
  "canb3": {
    "date": "2026-11-10",
    "kind": "Guía práctica",
    "name": "NeoTeo · Probar y ajustar una inscripción",
    "url": "https://www.neoteo.com/en/how-to-turn-a-sketch-into-an-app-prototype-with-gemini-canvas"
  },
  "canx4": {
    "date": "2026-11-17",
    "kind": "Testimonio",
    "name": "Vlad Talks Tech · Crear y revisar una aplicación en Copilot",
    "url": "https://vladtalkstech.com/microsoft-copilot/copilot-cowork-apps-managed-runtime/"
  },
  "img3": {
    "date": "2026-12-08",
    "kind": "Oficial",
    "name": "Google · Estilos y retoques con Nano Banana 3",
    "url": "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/"
  },
  "ix0": {
    "date": "2026-11-04",
    "kind": "Oficial",
    "name": "OpenAI · Cambios sucesivos con Images 2.6",
    "url": "https://openai.com/index/introducing-images-2-6/"
  },
  "ico0": {
    "date": "2026-10",
    "kind": "Oficial",
    "name": "Microsoft · Imágenes, infografías y relatos visuales",
    "url": "https://support.microsoft.com/en-us/microsoft-365-copilot/copilot-create-video-tutorials"
  },
  "media4": {
    "date": "2026-12-11",
    "kind": "Testimonio en LinkedIn",
    "name": "Melissa Hallenslev Larsen · Diez ediciones sucesivas",
    "url": "https://dk.linkedin.com/posts/melissahallenslevlarsen_nanobanana3-ai-produktbilleder-activity-7537167105314656256-OyfE"
  },
  "media5": {
    "date": "2026-12-11",
    "kind": "Testimonio en LinkedIn",
    "name": "Gabriel Slompo · Cambiar el fondo sin mover el objeto",
    "url": "https://pt.linkedin.com/posts/gabriel-slompo-136531286_nanobanana3-googleflow-gemini-activity-7537151160206385152-N5iT"
  },
  "ag0": {
    "date": "2026-10-15",
    "kind": "Guía práctica",
    "name": "MyVenueHQ · Respuestas y datos de una sede",
    "url": "https://myvenuehq.com/blog/chatgpt-prompts-for-event-planners"
  },
  "ux2": {
    "date": "2026-10-07",
    "kind": "Prueba publicada",
    "name": "Appy Pie · Cómo describir un fallo en el móvil",
    "url": "https://www.appypie.com/blog/vibe-coding-prompts"
  },
  "ux5": {
    "date": "2026-12-11",
    "kind": "Guía práctica",
    "name": "Rough Works · Formulario, teclado y doble pulsación",
    "url": "https://roughworks.ca/blog/testing-vibe-coded-apps/"
  }
};
  const herramientas = [
  [
    {
      "label": "Copilot Chat",
      "ref": "cope1",
      "hint": "Abre un chat vacío de Microsoft 365 Copilot y usa únicamente el ejemplo de aula. Si partes de una tabla, pega también las cabeceras."
    }
  ],
  [
    {
      "label": "Gemini Deep Research",
      "ref": "researchgem2",
      "hint": "Para diseñar el encargo, empieza en el chat normal. Para investigar, abre otro chat, activa Deep Research y revisa el plan antes de iniciarlo."
    },
    {
      "label": "Copilot · Investigador",
      "ref": "msr3",
      "hint": "Abre Investigador en Microsoft 365 Copilot, indica que solo usarás la web pública y revisa qué fuentes propone. Si pide aclaraciones, concreta el mercado y la fecha."
    },
    {
      "label": "Claude · Investigación",
      "ref": "clauderes1",
      "hint": "En Claude, activa la búsqueda web y elige Investigación en el menú de herramientas. Limita el encargo a fuentes públicas y comprueba los enlaces citados."
    }
  ],
  [
    {
      "label": "Gemini Notebook",
      "ref": "n2",
      "hint": "Entra en el cuaderno de la pareja y selecciona las fuentes del ejercicio. Algunas opciones de chat y Studio dependen de la cuenta. En la guía anterior puede figurar como NotebookLM."
    }
  ],
  [
    {
      "label": "Dots de ChatGPT",
      "ref": "d2",
      "hint": "Abre tu dot y pídele una revisión puntual en pantalla. Usa solo la información de aula. Si no tienes acceso, prueba el ejemplo en un chat normal."
    },
    {
      "label": "Claude Duet",
      "ref": "cla1",
      "hint": "Para cuentas facturadas en el EEE, Duet aún no está disponible. Ensaya el ejemplo en un chat autorizado con texto ficticio y sin conectores."
    },
    {
      "label": "Tasks de Gemini",
      "ref": "gem1",
      "hint": "En Gemini elige Tarea solo si puedes trabajar sin activar servicios. Pide el análisis en pantalla. Si se ofrecen gestiones reales, vuelve al chat normal."
    },
    {
      "label": "Muse de Meta",
      "ref": "muse0",
      "hint": "Plantea un objetivo concreto en el chat de Muse con los datos simulados. Pide ver las suposiciones antes de continuar. No vincules cuentas para la práctica."
    },
    {
      "label": "Grok Bot de X",
      "ref": "x1",
      "hint": "Usa el chat para una prueba puntual. Para un trayecto puedes revisar un mapa si está disponible. No crees rutinas ni actives aprobaciones automáticas."
    }
  ],
  [
    {
      "label": "Gemini Canvas",
      "ref": "official0",
      "hint": "En Gemini selecciona Canvas y abre la vista previa. Para comprobar cambios, repite la misma acción antes y después de cada corrección."
    },
    {
      "label": "Copilot · Prototipos",
      "ref": "canx4",
      "hint": "En Copilot Chat pide un único archivo HTML y usa la vista previa de código si aparece. Si no está disponible, revisa el ejemplo local de la dinámica 4."
    }
  ],
  [
    {
      "label": "Gemini Nano Banana 3",
      "ref": "img3",
      "hint": "En Gemini elige Crear imágenes. Para una variante puedes adjuntar la referencia autorizada o describirla. Cambia un solo elemento por turno."
    },
    {
      "label": "ChatGPT Images 2.6",
      "ref": "ix0",
      "hint": "En Imágenes de ChatGPT, abre el original o crea la primera escena. Continúa en el mismo hilo y revisa la versión inicial junto a cada retoque."
    },
    {
      "label": "Copilot Imágenes",
      "ref": "ico0",
      "hint": "En Crear de Microsoft Copilot elige Imagen. Fija la proporción y el estilo si están disponibles. Si no admite un retoque local, genera solo la escena que falta."
    }
  ]
];
  const fichas = [
  {
    "id": "01",
    "group": 0,
    "title": "¿Más visitas o mejor tasa?",
    "why": "Las visitas por sí solas no indican qué formato atrae más tráfico por cada 100 impresiones.",
    "steps": [
      "Pega el ejemplo en un chat vacío.",
      "Pide los dos cocientes y la diferencia en puntos porcentuales.",
      "Repite el cálculo con una calculadora."
    ],
    "prompt": "Datos simulados. Vídeo A, 80 visitas y 8.000 impresiones. Carrusel B, 90 visitas y 6.000 impresiones. Calcula visitas por cada 100 impresiones, muestra las fracciones y explica qué métrica falta para saber si se leyó la guía.",
    "test": "A da un 1 % y B un 1,5 %. La diferencia es de 0,5 puntos. Visitar no prueba que alguien haya leído.",
    "refs": [
      "coll0",
      "coll4"
    ]
  },
  {
    "id": "02",
    "group": 0,
    "title": "La pregunta que falta en el encargo",
    "why": "Una sola pregunta bien elegida ahorra varias rondas con la agencia.",
    "steps": [
      "Escribe la decisión en una línea.",
      "Pide solo la duda que más cambiaría el encargo.",
      "Responde y pide una versión de seis líneas."
    ],
    "prompt": "Solo puedo encargar un carrusel o un vídeo para llevar visitas a una guía. Hazme una pregunta que pueda cambiar la decisión y espera. Con mi respuesta, escribe objetivo, audiencia, canal, fuentes, límite y comprobación.",
    "test": "Si ya recomienda una pieza sin saber el objetivo, vuelve al primer turno.",
    "refs": [
      "cope1"
    ]
  },
  {
    "id": "03",
    "group": 0,
    "title": "Cambia de audiencia sin cambiar los hechos",
    "why": "Un mismo mensaje puede acabar en la página equivocada cuando se adapta a otro público.",
    "steps": [
      "Toma los dos destinos W1 y W2 de la campaña «Te Toca».",
      "Pide dos llamadas a la acción separadas.",
      "Abre cada destino y lee su primer botón."
    ],
    "prompt": "W1 es una guía para usuarias. W2 ofrece un kit para profesionales. Escribe una llamada a la acción de seis palabras como máximo para cada público. Añade al lado la clave del destino y qué podría malinterpretarse.",
    "test": "La invitación a pedir el kit solo puede apuntar a W2.",
    "refs": [
      "cope1",
      "grb2"
    ]
  },
  {
    "id": "04",
    "group": 0,
    "title": "Detecta el verbo que promete demasiado",
    "why": "Cambiar un verbo puede convertir una observación en un resultado que no has medido.",
    "steps": [
      "Pega una frase y el dato que la respalda.",
      "Pide que señale la palabra problemática.",
      "Conserva la versión que puedas comprobar."
    ],
    "prompt": "Revisa «El carrusel consiguió que 90 personas aprendieran a usar la guía». Solo constan 90 visitas, sin datos de usuarios únicos ni de aprendizaje. Marca cada salto lógico y propón una frase de hasta 15 palabras.",
    "test": "La alternativa conserva las visitas, sin atribuir aprendizaje ni personas únicas.",
    "refs": [
      "cope1",
      "coll0"
    ]
  },
  {
    "id": "05",
    "group": 0,
    "title": "Agrupa comentarios sin borrar el desacuerdo",
    "why": "Una queja minoritaria puede revelar que el botón es difícil de encontrar.",
    "steps": [
      "Numera comentarios inventados.",
      "Pide un tema principal y una cita por fila.",
      "Busca el comentario que no encaja en el patrón mayoritario."
    ],
    "prompt": "Clasifica estas tres opiniones ficticias. A «Me gustó el vídeo». B «Buen ritmo». C «No vi dónde descargar la guía». Devuelve tema, identificador y fragmento. Sugiere una prueba de diseño para C.",
    "test": "Las tres letras deben aparecer una sola vez. No extrapoles tres opiniones al público general.",
    "refs": [
      "coll0"
    ]
  },
  {
    "id": "06",
    "group": 0,
    "title": "Comprueba el gráfico antes de copiarlo",
    "why": "Una barra alta puede reflejar más inversión o más exposición.",
    "steps": [
      "Da los datos y la unidad.",
      "Pide primero una tabla y después un gráfico con el mismo orden.",
      "Contrasta cada etiqueta con la tabla."
    ],
    "prompt": "Ejemplo simulado. A tiene 12 clics de 100 impresiones y B tiene 20 de 400. Representa la tasa de clics en barras con origen cero. Incluye los recuentos en la etiqueta y dame antes la tabla de cálculo.",
    "test": "A debe marcar 12 % y B, 5 %. Si el gráfico invierte el orden, se han usado los clics brutos.",
    "refs": [
      "coll0",
      "coll4"
    ]
  },
  {
    "id": "07",
    "group": 0,
    "title": "Lleva una sola decisión a Dirección",
    "why": "Repartir la información entre titular, evidencia y petición permite revisar cada parte por separado.",
    "steps": [
      "Pega el resultado del análisis.",
      "Pide una diapositiva con una sola decisión.",
      "Lee solo el titular y la última línea."
    ],
    "prompt": "Ejercicio simulado. La pieza A cuesta 400 € y lleva 80 visitas. B cuesta 540 € y lleva 90. Escribe un titular de 10 palabras, un dato con su fórmula y una petición para el comité. Señala qué desconocemos de la calidad de las visitas.",
    "test": "El coste por visita es 5 € y 6 € respectivamente. Eso no mide el valor de cada visita.",
    "refs": [
      "coll0",
      "cope1"
    ]
  },
  {
    "id": "08",
    "group": 0,
    "title": "Convierte una reunión en entregas comprobables",
    "why": "Un acuerdo, una sugerencia y una tarea pendiente merecen etiquetas distintas.",
    "steps": [
      "Pega una minuta inventada.",
      "Exige una fila por acción con cita literal.",
      "Deja en blanco los responsables que nadie ha designado."
    ],
    "prompt": "Minuta ficticia. Marketing prepara dos bocetos el jueves. Tal vez Ventas pruebe el formulario. Falta fijar la revisión. Devuelve acción, estado, responsable, plazo y frase de origen. Escribe «por asignar» si procede.",
    "test": "Solo hay un compromiso firme. La prueba de Ventas sigue siendo una propuesta.",
    "refs": [
      "cope1",
      "d2"
    ]
  },
  {
    "id": "09",
    "group": 0,
    "title": "Guarda el método y vacía los datos",
    "why": "Un encargo reutilizable no debe arrastrar cifras, fechas ni nombres de la campaña anterior.",
    "steps": [
      "Elige una instrucción que haya funcionado.",
      "Cambia las variables por campos entre corchetes.",
      "Pruébala en un chat vacío con otro canal."
    ],
    "prompt": "Convierte «Compara el vídeo de octubre y el carrusel de noviembre por visitas a la guía» en una plantilla con [piezas], [periodo], [objetivo] y [fuente]. Si falta un campo imprescindible, pregunta antes de comparar.",
    "test": "La plantilla se puede usar para un boletín sin que reaparezcan octubre ni el carrusel.",
    "refs": [
      "cope1",
      "coll4"
    ]
  },
  {
    "id": "10",
    "group": 0,
    "title": "Pide un motivo para cambiar de opinión",
    "why": "Una recomendación es más útil cuando sabes qué dato podría descartarla.",
    "steps": [
      "Anota la primera hipótesis.",
      "Pide una explicación rival que también encaje.",
      "Elige una sola medición que distinga ambas."
    ],
    "prompt": "Hipótesis de aula. El carrusel obtuvo más visitas porque explica mejor el destino. Propón otra explicación relacionada con la distribución. Indica qué mantendrías igual en la próxima prueba y qué resultado debilitaría cada hipótesis.",
    "test": "Las dos explicaciones deben admitir una prueba. Un resultado observado no demuestra su causa.",
    "refs": [
      "coll0"
    ]
  },
  {
    "id": "11",
    "group": 1,
    "title": "Diseña la pregunta antes de investigar",
    "why": "Un chat breve ayuda a concretar qué tendría que encontrar la búsqueda larga.",
    "steps": [
      "Empieza en un chat normal y copia el ejemplo.",
      "Lee el encargo que te devuelva y elimina las suposiciones.",
      "Pega la versión revisada en una investigación nueva."
    ],
    "prompt": "Redacta solo el encargo de investigación. Queremos decidir si probar vídeo o carrusel para llevar visitas a una guía pública en España. Pide tres campañas comparables, enlace directo, fecha, destino y limitaciones. No investigues todavía.",
    "test": "El texto resultante se puede pegar en un chat nuevo sin explicar de nuevo la decisión.",
    "refs": [
      "researchgem2",
      "grb4"
    ]
  },
  {
    "id": "12",
    "group": 1,
    "title": "Corrige el plan antes de gastar una búsqueda",
    "why": "Es más rápido cambiar un criterio de selección que rehacer un informe completo.",
    "steps": [
      "Abre el plan propuesto o pide un esquema previo.",
      "Comprueba país, fechas y motivo de exclusión.",
      "Sustituye la parte que mezcle formatos y lanza la búsqueda."
    ],
    "prompt": "Modifica solo el plan. Busca campañas publicadas en España del 1 de octubre al 14 de diciembre de 2026 que lleven desde redes a una guía. Descarta anuncios que solo lleven a una tienda. Si faltan casos, indícalo.",
    "test": "El plan debe explicar qué dejará fuera y cómo comprobará el destino.",
    "refs": [
      "grb2",
      "clauderes1"
    ]
  },
  {
    "id": "13",
    "group": 1,
    "title": "Separa la web de los documentos propios",
    "why": "Etiquetar la procedencia evita presentar una opinión del equipo como señal del mercado.",
    "steps": [
      "Elige solo web pública para esta práctica.",
      "Pide una columna de procedencia.",
      "Abre dos enlaces en una ventana sin sesión."
    ],
    "prompt": "Busca dos campañas educativas en redes con enlaces públicos. Incluye la página a la que Marketing dirige el tráfico. No consultes correo, archivos privados ni conversaciones. Separa observación verificable, interpretación del equipo y duda pendiente. Cita una URL por observación.",
    "test": "Si una afirmación solo existe en el encargo, no cuenta como prueba externa.",
    "refs": [
      "msr3"
    ]
  },
  {
    "id": "14",
    "group": 1,
    "title": "Sigue el enlace hasta la acción final",
    "why": "La página de llegada revela si el anuncio invita a leer, registrarse o pedir material.",
    "steps": [
      "Busca la página original de la campaña.",
      "Anota el verbo del botón y su destino.",
      "Comprueba a mano adónde lleva, sin enviar formularios."
    ],
    "prompt": "Compara https://cloud.tetocaporsalud.es/usuarias/inicio y https://cloud.tetocaporsalud.es/profesionales/inicio. Para cada página extrae público, primera acción visible y destino. Si algo no carga, márcalo como pendiente. No interactúes con formularios.",
    "test": "Un botón visible demuestra que la acción se ofrece. No acredita que alguien la haya completado.",
    "refs": [
      "grb2",
      "clauderes1"
    ]
  },
  {
    "id": "15",
    "group": 1,
    "title": "Rastrea una cifra hasta el estudio original",
    "why": "Varios artículos pueden repetir el mismo estudio y parecer pruebas independientes.",
    "steps": [
      "Escoge la cifra que sostiene la recomendación.",
      "Pide la ruta desde la noticia hasta el informe.",
      "Localiza la tabla original y comprueba la muestra."
    ],
    "prompt": "Para cada cifra de tu informe, sigue la cadena de citas hasta el origen. Devuelve autor, año, población, denominador y ubicación exacta. Agrupa las noticias que repiten la misma medición y marca los originales inaccesibles.",
    "test": "Tres noticias sobre una sola encuesta cuentan como una medición.",
    "refs": [
      "grb2",
      "msr3"
    ]
  },
  {
    "id": "16",
    "group": 1,
    "title": "Haz comparables tres campañas",
    "why": "Una tabla con idénticas preguntas deja a la vista qué casos no sirven de referencia.",
    "steps": [
      "Fija cuatro criterios antes de buscar.",
      "Pide el mismo orden para todos los casos.",
      "Retira de la comparación las métricas incompatibles."
    ],
    "prompt": "Crea una fila por campaña. Indica público, formato, destino y métrica con su denominador. Distingue impresiones de personas únicas. Pon «sin dato» donde falte evidencia y justifica qué dos campañas compararías primero.",
    "test": "Evita ordenar por rendimiento si una campaña informa de clics y la otra solo de alcance.",
    "refs": [
      "clauderes1",
      "grb4"
    ]
  },
  {
    "id": "17",
    "group": 1,
    "title": "Detecta una página antigua que parece nueva",
    "why": "Antes de citar una referencia en el plan de medios, distingue la fecha de publicación de la de la campaña.",
    "steps": [
      "Pide fecha del hecho y fecha de la fuente.",
      "Busca el anuncio de lanzamiento.",
      "Separa referencias históricas y actividad vigente."
    ],
    "prompt": "Para cada resultado identifica cuándo se lanzó la campaña, cuándo se publicó el artículo y qué prueba que sigue activa. Si solo encuentras la fecha de actualización de la web, no la uses como fecha de lanzamiento.",
    "test": "Abre un original. Una página visitable hoy puede describir una campaña cerrada.",
    "refs": [
      "clauderes1",
      "nb4"
    ]
  },
  {
    "id": "18",
    "group": 1,
    "title": "Busca el caso que contradiga tu propuesta",
    "why": "Una segunda búsqueda dirigida puede revelar cuándo el formato favorito deja de funcionar.",
    "steps": [
      "Copia la conclusión provisional sin los ejemplos.",
      "Pide una excepción con condiciones comparables.",
      "Comprueba si cambia la decisión o solo su alcance."
    ],
    "prompt": "Mi hipótesis es que un vídeo breve facilita las visitas a una guía. Busca un caso en que un carrusel tenga una tasa superior con público, canal y objetivo comparables. Si no hay comparación válida, diseña una prueba y separa propuesta de evidencia.",
    "test": "La ausencia de un contraejemplo no valida la hipótesis.",
    "refs": [
      "clauderes1",
      "grb4"
    ]
  },
  {
    "id": "19",
    "group": 1,
    "title": "Convierte un hallazgo en pregunta para la agencia",
    "why": "Aprovecha la investigación para pedir un dato que la web pública no ofrece.",
    "steps": [
      "Marca un hueco concreto del informe.",
      "Pide una pregunta que pueda responder la agencia.",
      "Añade el formato de respuesta esperado."
    ],
    "prompt": "El informe no separa visitas de pago y orgánicas. Escribe dos preguntas de menos de 20 palabras para la agencia. Para cada una, pide una tabla o captura concreta y explica qué decisión desbloquea.",
    "test": "La agencia debe poder contestar con un documento identificable.",
    "refs": [
      "grb4"
    ]
  },
  {
    "id": "20",
    "group": 1,
    "title": "Entrega tres líneas que se puedan auditar",
    "why": "Limitar el formato obliga a conservar la prueba más relevante para decidir.",
    "steps": [
      "Elige un hallazgo y abre el enlace.",
      "Pide tres líneas con funciones distintas.",
      "Haz que otra persona reconstruya el razonamiento."
    ],
    "prompt": "Reduce tu informe a tres líneas. Primera, una observación con enlace y fecha. Segunda, qué probarías en la próxima pieza. Tercera, una incertidumbre y el dato necesario para resolverla. No añadas cifras nuevas.",
    "test": "Si quitas la segunda línea, la primera sigue siendo un hecho verificable.",
    "refs": [
      "grb4",
      "msr3"
    ]
  },
  {
    "id": "21",
    "group": 2,
    "title": "Cierra la búsqueda antes de comparar",
    "why": "Si quieres saber qué dicen dos fichas concretas, empieza por limitar las fuentes.",
    "steps": [
      "Abre el primer cuaderno y selecciona S1 e I1.",
      "Desactiva la búsqueda web en el chat si aparece. Si no, pide solo esas dos fuentes.",
      "Abre las citas de la respuesta."
    ],
    "prompt": "Usa exclusivamente S1 e I1. Compara lo que dicen en los apartados 3, 4.1 y 4.2. Identifica el documento y el apartado en cada celda. Si falta una ficha o no encuentras el dato, detente y dilo.",
    "test": "Si aparece una tercera fuente, retírala y repite la consulta.",
    "refs": [
      "n2"
    ]
  },
  {
    "id": "22",
    "group": 2,
    "title": "Haz un índice antes del resumen",
    "why": "Antes de redactar un mensaje para revisión interna, localiza el apartado que podría respaldarlo.",
    "steps": [
      "Selecciona solo la ficha S1 del ejercicio.",
      "Pide los epígrafes sin interpretaciones.",
      "Escoge un epígrafe y abre la página correspondiente."
    ],
    "prompt": "Enumera los apartados principales del documento seleccionado. Usa los títulos originales y añade una cita por título. Señala dónde se describe la vía de administración. No resumas todavía.",
    "test": "Comprueba dos títulos en el PDF. Si el índice ya existe, úsalo como referencia.",
    "refs": [
      "nb2"
    ]
  },
  {
    "id": "23",
    "group": 2,
    "title": "Comprueba la antigüedad de cada fuente",
    "why": "Antes de reutilizar una frase en la presentación de Marketing, comprueba qué versión la respalda.",
    "steps": [
      "Pon a cada archivo un código corto y la fecha de versión conocida.",
      "Pide un inventario con fechas.",
      "Marca las comparaciones que mezclen versiones de épocas distintas."
    ],
    "prompt": "Para S1, I1 e I2 devuelve emisor, tipo de documento, fecha que figura dentro, apartado que la acredita y fecha ausente si procede. No confundas la fecha de descarga con la de revisión.",
    "test": "I2 es un informe de 2019. Comprueba la vigencia en el emisor antes de reutilizarlo.",
    "refs": [
      "nb4"
    ]
  },
  {
    "id": "24",
    "group": 2,
    "title": "Usa la misma pregunta en dos cuadernos",
    "why": "Conservar el mismo esquema evita que cada pareja compare atributos diferentes.",
    "steps": [
      "Prepara S1 e I1 en un cuaderno y S1 y V1 en el otro.",
      "Pega el mismo ejemplo en ambos.",
      "Compara la columna común S1 antes de unir tablas."
    ],
    "prompt": "Identifica las dos fichas seleccionadas. Pon en filas los apartados 3, 4.1 y 4.2. En cada celda incluye una descripción breve y su cita. No ordenes los productos por preferencia.",
    "test": "Si cambia la fila de S1 entre las dos respuestas, abre esa cita antes de seguir.",
    "refs": [
      "n2",
      "nb2"
    ]
  },
  {
    "id": "25",
    "group": 2,
    "title": "Prueba qué añade una fuente nueva",
    "why": "Añadir un informe por separado permite atribuirle solo el cambio que provoca.",
    "steps": [
      "Guarda la primera respuesta con S1 e I1.",
      "Incluye I2 y repite exactamente la pregunta.",
      "Pide las diferencias con su procedencia."
    ],
    "prompt": "Compara tu nueva respuesta con la anterior. Devuelve únicamente las frases que cambian al añadir I2. Di si cada cambio es una ampliación, una discrepancia o un matiz de fecha. Cita el fragmento.",
    "test": "Al quitar I2, las afirmaciones que dependían solo de ese informe deben quedar pendientes.",
    "refs": [
      "nb4",
      "n2"
    ]
  },
  {
    "id": "26",
    "group": 2,
    "title": "Divide una frase en hecho e hipótesis",
    "why": "Una cita válida puede respaldar solo media frase.",
    "steps": [
      "Selecciona las fichas que quieras contrastar.",
      "Separa el dato descriptivo de la hipótesis de experiencia.",
      "Pide qué evidencia adicional haría falta."
    ],
    "prompt": "Audita esta frase de aula «La vía es distinta, por eso las usuarias la prefieren». Divide las dos afirmaciones. Para cada una, muestra el fragmento que la respalda o escribe «no demostrado». Formula una pregunta neutral para comprobar la preferencia.",
    "test": "Una descripción de la vía no mide la preferencia de las usuarias.",
    "refs": [
      "n2",
      "nb2"
    ]
  },
  {
    "id": "27",
    "group": 2,
    "title": "Conserva el autor cuando agrupes publicaciones",
    "why": "Un enlace aislado puede perder el contexto de la conversación que lo explica.",
    "steps": [
      "Elige tres publicaciones públicas autorizadas.",
      "Crea una nota con un título por entrada, autor, fecha, URL y observación propia.",
      "Importa la nota y pide que devuelva las claves."
    ],
    "prompt": "Usa las entradas P1, P2 y P3 de mi nota. Identifica dos dudas recurrentes. Para cada duda devuelve el código de entrada y el enlace original. Distingue lo que dice el autor de mis anotaciones.",
    "test": "Abre una publicación original. Estas opiniones sirven para preparar preguntas, sin estimar frecuencia en la población.",
    "refs": [
      "nb1"
    ]
  },
  {
    "id": "28",
    "group": 2,
    "title": "Convierte la revisión en un cuestionario",
    "why": "Una pregunta corta revela si el equipo distingue una fuente primaria de una interpretación.",
    "steps": [
      "En Studio busca la opción de cuestionario.",
      "Si está disponible, elige respuesta breve o selección múltiple.",
      "Pide a tu pareja que explique una respuesta con su cita."
    ],
    "prompt": "Prepara tres preguntas sobre los documentos seleccionados. Una debe poder responderse con una sola ficha, otra requiere comparar dos y la última debe admitir «no se puede saber». Da la solución por separado.",
    "test": "La respuesta imposible debe explicar qué dato falta, sin inventarlo.",
    "refs": [
      "n0"
    ]
  },
  {
    "id": "29",
    "group": 2,
    "title": "Ensaya la explicación en un minuto",
    "why": "El formato breve permite detectar una conclusión que se ha quedado sin contexto.",
    "steps": [
      "Elige solo las fuentes revisadas.",
      "Si tu cuenta lo permite, crea un resumen de vídeo corto en Studio. En otro caso, pide el guion.",
      "Escucha el cierre y comprueba que conserva el límite."
    ],
    "prompt": "Prepara una explicación interna de un minuto. Empieza con «¿Una diferencia implica preferencia?». Identifica las dos fuentes, presenta un hecho y cierra con una pregunta pendiente. Sin testimonios ni recomendaciones clínicas.",
    "test": "El vídeo o el guion debe nombrar las fuentes y distinguir explícitamente lo desconocido.",
    "refs": [
      "n0"
    ]
  },
  {
    "id": "30",
    "group": 2,
    "title": "Explora las citas en una página privada",
    "why": "Una vista interactiva facilita revisar varias afirmaciones sin perder de dónde proceden.",
    "steps": [
      "Carga una tabla de aula con sus referencias.",
      "Pide al chat una página interactiva. Si esa opción no está habilitada, solicita una tabla.",
      "Abre la vista previa y filtra por fuente, sin compartirla."
    ],
    "prompt": "Crea una página interactiva de revisión con filtros por documento y estado. Muestra afirmación, apartado, cita y pregunta pendiente. Incluye el estado «sin respaldo» y conserva el código de origen. No publiques nada.",
    "test": "Filtra por «sin respaldo». Una frase dudosa no debe desaparecer por carecer de cita.",
    "refs": [
      "n1",
      "n2"
    ]
  },
  {
    "id": "31",
    "group": 3,
    "title": "Separa aforo y disponibilidad",
    "why": "Para la sesión de Marketing, comprueba por separado si caben 28 personas y si la sala está libre ese día.",
    "steps": [
      "Usa dos páginas públicas o los datos ficticios del ejemplo.",
      "Separa montaje, aforo y disponibilidad.",
      "Comprueba el tipo de sala en el original."
    ],
    "prompt": "Preparo un taller interno de Marketing. Solo analiza este caso de aula. Sala A admite 32 personas en teatro y 22 en escuela. Sala B admite 28 en escuela. Se necesitan 28 con mesas. Devuelve capacidad válida y disponibilidad por separado. No hagas gestiones.",
    "test": "Solo B acredita aforo en escuela. Ninguna acredita disponibilidad.",
    "refs": [
      "ag0",
      "d2"
    ]
  },
  {
    "id": "32",
    "group": 3,
    "title": "Calcula el efecto del mínimo facturable",
    "why": "Con cuatro asistentes más, la oferta más económica puede cambiar.",
    "steps": [
      "Separa costes fijos y precio por persona.",
      "Pide totales para 24 y 28 personas.",
      "Repite la multiplicación aplicando el mínimo antes de comparar."
    ],
    "prompt": "Ofertas simuladas con IVA. A cobra 720 € fijos y 44 € por persona con mínimo de 30. B cobra 920 € fijos y 42 € por persona. Calcula ambos totales para 24 y 28, con fórmula. No reserves nada.",
    "test": "A cuesta 2.040 € en ambos casos. B pasa de 1.928 € a 2.096 €. Cambia la opción más barata.",
    "refs": [
      "coll0",
      "ag0"
    ]
  },
  {
    "id": "33",
    "group": 3,
    "title": "Pon precio al dato que falta",
    "why": "El máximo admisible de un suplemento es una pregunta más útil que pedir una rebaja sin referencia.",
    "steps": [
      "Parte del mejor importe completo para cada aforo.",
      "Resta el coste conocido de C.",
      "Convierte el resultado en un límite para decidir."
    ],
    "prompt": "C cobra 650 € más 39 € por persona y un audiovisual desconocido. Para igualar 1.928 € con 24 asistentes y 2.040 € con 28, ¿cuánto puede costar como máximo el audiovisual? Muestra cada resta. Solo es una simulación.",
    "test": "Los límites son 342 € y 298 €. Hasta conocer el suplemento, deja C sin clasificar.",
    "refs": [
      "coll0",
      "d2"
    ]
  },
  {
    "id": "34",
    "group": 3,
    "title": "Pide ofertas que puedas comparar fila a fila",
    "why": "Solicitar el mismo desglose a las dos sedes evita tener que reconstruirlo después.",
    "steps": [
      "Anota fecha, dos aforos y montaje.",
      "Pide solo un borrador en el chat.",
      "Comprueba que no desvela información interna."
    ],
    "prompt": "Redacta aquí un correo de menos de 100 palabras para una sesión ficticia en Madrid el 18 de febrero de 2027. Pide disponibilidad, aula para 24 y 28 personas, audiovisuales, IVA, mínimos, cancelación y vigencia. No identifiques el producto, no solicites bloqueo ni envíes nada.",
    "test": "Revisa asunto y cuerpo. No debe aparecer el límite de gasto ni una aceptación de reserva.",
    "refs": [
      "ag0",
      "cla1"
    ]
  },
  {
    "id": "35",
    "group": 3,
    "title": "Encuentra el solapamiento antes del evento",
    "why": "Revisa si la agencia puede montar y probar el sonido antes de que empiece tu evento.",
    "steps": [
      "Pega un horario de prueba.",
      "Pide inicio, fin y dependencia de cada tarea.",
      "Mueve solo la actividad que causa el choque."
    ],
    "prompt": "Simulación. La sala abre a las 08:30. Montar lleva 25 minutos y probar el sonido, otros 15 después del montaje. La sesión empieza a las 09:00. Señala el conflicto y calcula la apertura mínima necesaria. No consultes agendas ni hagas cambios externos.",
    "test": "La prueba termina a las 09:10. Para mantener las 09:00 hace falta entrar a las 08:20 o cambiar el plan.",
    "refs": [
      "d2",
      "gem1"
    ]
  },
  {
    "id": "36",
    "group": 3,
    "title": "Busca el compromiso que sigue abierto",
    "why": "Una respuesta reciente puede ocultar que todavía falta un dato.",
    "steps": [
      "Pega mensajes de ejemplo sin nombres ni direcciones.",
      "Pide un estado por petición.",
      "Elimina del seguimiento lo que ya esté resuelto."
    ],
    "prompt": "Mensajes ficticios. Lunes, «Enviaremos aforo y precio». Martes, «La sala admite 28 en escuela». Miércoles, «El precio llegará mañana». Lista solo lo pendiente, con la frase que lo demuestra y una pregunta breve. No accedas al correo.",
    "test": "El aforo debe salir de la lista. No marques el precio como recibido.",
    "refs": [
      "d2",
      "cla1"
    ]
  },
  {
    "id": "37",
    "group": 3,
    "title": "Compara dos rutas con el mismo punto de partida",
    "why": "Medir recorridos desde accesos diferentes puede alterar la elección de sede.",
    "steps": [
      "Fija una salida de la estación y una hora.",
      "Pide el mismo modo de transporte para las dos rutas.",
      "Comprueba accesos y barreras en una fuente pública."
    ],
    "prompt": "Compara a pie dos sedes públicas desde la misma salida de Atocha. Identifica salida, entrada de la sede y fuente del tiempo. Distingue estimación de recorrido accesible confirmado. Si no hay mapa, solicita los dos itinerarios. No uses mi ubicación.",
    "test": "Un tiempo estimado no acredita accesibilidad. Marca qué tendría que confirmar la sede.",
    "refs": [
      "x1",
      "muse0"
    ]
  },
  {
    "id": "38",
    "group": 3,
    "title": "Prepara un plan si falla la pantalla",
    "why": "El equipo puede decidir de antemano cuándo cambiar de dinámica.",
    "steps": [
      "Elige una tarea que dependa de un recurso.",
      "Fija una hora límite para probarlo.",
      "Pide una alternativa con los materiales disponibles."
    ],
    "prompt": "Evento ficticio. A las 08:50 la pantalla sigue sin funcionar. Empezamos a las 09:00. Tenemos fichas impresas y grupos de dos. Prepara los primeros diez minutos sin proyector y un criterio para volver a la presentación. No contactes con nadie.",
    "test": "La alternativa debe poder empezar aunque el problema siga sin resolverse.",
    "refs": [
      "ag0",
      "d2"
    ]
  },
  {
    "id": "39",
    "group": 3,
    "title": "Distingue una regla de un dato caducado",
    "why": "Guardar una tarifa antigua como preferencia puede sesgar el próximo presupuesto.",
    "steps": [
      "Pega las condiciones de un caso ficticio.",
      "Pide dos listas, criterios reutilizables y datos que caducan.",
      "Borra las cifras de la plantilla y pruébala con otro aforo."
    ],
    "prompt": "Del caso «Madrid, 28 personas, aula accesible, 2.100 € y desglose de IVA» extrae una plantilla. Pregunta en cada uso por fecha, presupuesto y asistentes. Separa el criterio de accesibilidad de la comprobación de cada sala. No guardes memoria ni programes tareas.",
    "test": "La plantilla debe seguir sirviendo para 12 personas en otra ciudad.",
    "refs": [
      "cope1",
      "forum0"
    ]
  },
  {
    "id": "40",
    "group": 3,
    "title": "Ensaya el aviso antes de programarlo",
    "why": "Definir qué merece una alerta evita recibir el mismo resumen cada día.",
    "steps": [
      "Escribe un disparador y una fecha de fin.",
      "Prueba la regla con dos mensajes ficticios.",
      "Pide una única salida en pantalla y revisa qué se omite."
    ],
    "prompt": "Solo simula, sin crear tareas ni conectar cuentas. Ayer la oferta B era 1.928 €. Hoy llegan dos mensajes, «sin cambios» y «nuevo total 2.130 €». El tope ficticio es 2.100 €. Enseña solo el aviso que necesita decisión, su diferencia y el siguiente paso.",
    "test": "El aviso debe indicar que supera el límite en 30 €. No se programa ni se envía nada.",
    "refs": [
      "forum0",
      "d2",
      "gem1"
    ]
  },
  {
    "id": "41",
    "group": 4,
    "title": "Del boceto en papel a la inscripción",
    "why": "Un dibujo rápido aclara qué debería ver primero una persona desde el móvil.",
    "steps": [
      "Dibuja título, programa y formulario sin datos reales.",
      "Adjunta el boceto si tu cuenta lo permite o describe los tres bloques.",
      "Abre la vista previa y comprueba el orden."
    ],
    "prompt": "Convierte el boceto en un único HTML local con CSS y JavaScript integrados. Sigue este orden en móvil, título, programa y formulario de prueba. Muestra «Evento ficticio». Sin red, almacenamiento ni publicación.",
    "test": "Una persona de la pareja debe encontrar la hora y el botón sin pedir ayuda.",
    "refs": [
      "official0",
      "canb3"
    ]
  },
  {
    "id": "42",
    "group": 4,
    "title": "Pide primero una sola acción que funcione",
    "why": "Antes de diseñar la invitación, comprueba el recorrido desde el botón de la campaña hasta la confirmación de prueba.",
    "steps": [
      "Define el estado inicial y el resultado visible.",
      "Pide una primera pantalla sin adornos.",
      "Pruébala completa antes de tocar el diseño."
    ],
    "prompt": "Prototipo local sin conexión. Pide un alias de prueba y un área. Al pulsar «Simular inscripción», muestra ambos valores y «No se ha reservado ninguna plaza». Añade «Volver». No envíes ni guardes datos.",
    "test": "Comprueba que el botón cambia la vista, muestra los dos valores y permite volver.",
    "refs": [
      "canb3",
      "canx4"
    ]
  },
  {
    "id": "43",
    "group": 4,
    "title": "Convierte cada límite en dos pruebas",
    "why": "Antes de distribuir el enlace al taller, prueba qué inscripciones rechaza por error la página de campaña.",
    "steps": [
      "Fija la regla de Equipo 01 a Equipo 99.",
      "Prueba los dos extremos y los dos exteriores.",
      "Anota el primer caso que falle y pide una corrección concreta."
    ],
    "prompt": "En la inscripción ficticia al taller de Marketing, el alias debe tener la palabra Equipo, un espacio y dos dígitos del 01 al 99. Prepara pruebas para Equipo 00, Equipo 01, Equipo 99, Equipo 100 y campo vacío. Explica el resultado esperado antes de tocar el formulario.",
    "test": "Solo deben pasar Equipo 01 y Equipo 99. Compruébalo tú en la vista previa.",
    "refs": [
      "ux5",
      "ux2"
    ]
  },
  {
    "id": "44",
    "group": 4,
    "title": "Comprueba qué ocurre sin ratón",
    "why": "Comprueba si una persona puede inscribirse en la sesión de Marketing sin usar el ratón.",
    "steps": [
      "Recorre la página con Tab y vuelve con Mayús y Tab.",
      "Deja los campos vacíos y activa el botón.",
      "Comprueba la posición del foco y el texto de error."
    ],
    "prompt": "En esta maqueta, conserva el diseño. Añade etiquetas visibles y un aviso junto al campo incorrecto. Al fallar, lleva el foco al primer dato pendiente y permite corregirlo sin ratón. No añadas servicios externos.",
    "test": "Al completar el alias, el siguiente error debe señalar el área. No dependas solo del color.",
    "refs": [
      "ux5"
    ]
  },
  {
    "id": "45",
    "group": 4,
    "title": "Reproduce un fallo de móvil en una línea",
    "why": "Indicar la anchura y el elemento que falla orienta mejor la corrección que pedir una mejora general.",
    "steps": [
      "Abre la página a 320 píxeles de ancho.",
      "Identifica el elemento que se sale.",
      "Pide un ajuste acotado y repite la prueba en pantalla grande."
    ],
    "prompt": "A 320 píxeles, el botón de inscripción queda cortado a la derecha. Ajusta el texto y el ancho de ese botón. Conserva su nombre, el resto del formulario y el diseño de escritorio. Evita ocultar el desbordamiento como solución.",
    "test": "Lee el botón entero y comprueba que la página no se desplaza hacia los lados.",
    "refs": [
      "ux2"
    ]
  },
  {
    "id": "46",
    "group": 4,
    "title": "Prueba dos pulsaciones seguidas",
    "why": "Una persona con prisa puede tocar dos veces el mismo botón.",
    "steps": [
      "Introduce Equipo 07 y Marketing.",
      "Pulsa dos veces seguidas y observa el resultado.",
      "Vuelve atrás y repite con otro alias."
    ],
    "prompt": "Simula localmente una doble pulsación. La pantalla debe mostrar una única confirmación y permitir volver para cambiar el alias. Sin red ni almacenamiento. Indica qué dos comprobaciones debo repetir en el navegador.",
    "test": "No deben aparecer dos resúmenes ni quedar bloqueado el botón para la siguiente prueba.",
    "refs": [
      "ux5"
    ]
  },
  {
    "id": "47",
    "group": 4,
    "title": "Mueve el programa sin dejar horas antiguas",
    "why": "Un cambio de hora en la sesión exige que coincidan la invitación de Marketing, la agenda y la confirmación.",
    "steps": [
      "Anota inicio, pausa y cierre originales.",
      "Pide desplazar todo 30 minutos en la misma operación.",
      "Revisa cabecera, agenda y confirmación por separado."
    ],
    "prompt": "En el prototipo de inscripción de Marketing retrasa todas las actividades 30 minutos. Calcula los horarios desde una única lista. Conserva fecha, aforo, zona de Madrid y aviso de simulación. Devuelve una tabla de antes y después para comprobar el cambio.",
    "test": "El inicio pasa a 09:30, el café a 11:00 y el cierre a 15:00. Comprueba también el resumen final.",
    "refs": [
      "canb3",
      "canx4"
    ]
  },
  {
    "id": "48",
    "group": 4,
    "title": "Cambia un dato sin perder el resto",
    "why": "Si alguien corrige su inscripción al taller, evita que tenga que volver a escribir los datos válidos.",
    "steps": [
      "Completa la simulación y pulsa «Modificar».",
      "Cambia solo el área y confirma.",
      "Pulsa «Empezar de nuevo» y revisa los campos."
    ],
    "prompt": "Distingue dos acciones. «Modificar» devuelve los datos al formulario para cambiar solo el área. «Empezar de nuevo» vacía los campos y devuelve el foco al alias. Usa memoria temporal de la página, sin guardar ni enviar datos.",
    "test": "Tras modificar se conserva Equipo 07. Tras reiniciar ya no debe aparecer como dato introducido.",
    "refs": [
      "ux5",
      "canb3"
    ]
  },
  {
    "id": "49",
    "group": 4,
    "title": "Haz una calculadora de aforo en una pantalla",
    "why": "Un control de asistentes permite demostrar en directo dónde cambia la decisión.",
    "steps": [
      "Define costes fijos, por persona y mínimos.",
      "Pide un selector entre 24 y 28 y las fórmulas visibles.",
      "Contrasta el resultado con la hoja de ofertas."
    ],
    "prompt": "Crea un HTML autónomo con un selector de 24 a 28 asistentes. A cuesta 720 € más 44 € por persona, mínimo 30. B cuesta 920 € más 42 € por asistente. Calcula el total y destaca la menor cifra. Usa datos ficticios, sin red ni guardado.",
    "test": "Con 26 gana B por 28 €. Con 27 gana A por 14 €. Comprueba ambos lados del cambio.",
    "refs": [
      "official3",
      "coll4"
    ]
  },
  {
    "id": "50",
    "group": 4,
    "title": "Haz que otra persona reproduzca el fallo",
    "why": "Un informe de prueba permite distinguir un cambio visible de una promesa de la IA.",
    "steps": [
      "Registra el dispositivo, la acción y el resultado.",
      "Pide corregir solo el primer fallo reproducible.",
      "Entrega los mismos pasos a la otra persona de la pareja."
    ],
    "prompt": "Fallo de aula. Tras confirmar Equipo 07 y volver, el área queda vacía aunque elegí Marketing. Indica cómo reproducirlo, corrige solo esa pérdida y enumera tres pruebas de regresión. Mantén la simulación local.",
    "test": "Repite el recorrido en la versión corregida y confirma que reiniciar sigue borrando los campos.",
    "refs": [
      "ux2",
      "ux5"
    ]
  },
  {
    "id": "51",
    "group": 5,
    "title": "Aprueba primero a la protagonista",
    "why": "Antes de pedir a la agencia cuatro escenas, acuerda una referencia para reconocer al personaje en toda la serie.",
    "steps": [
      "Elige un personaje ficticio y tres rasgos reconocibles.",
      "Genera una sola imagen y revisa el resultado.",
      "Usa esa referencia o repite la misma descripción en las demás escenas."
    ],
    "prompt": "Ilustración editorial de Elena, personaje ficticio de 58 años con media melena canosa, pañuelo rojo y blusa clara. Está en casa con una taza junto a la ventana. Fondo blanco, luz suave y mirada pensativa. Sin texto, marcas ni productos.",
    "test": "Comprueba peinado, pañuelo y blusa al cambiar de escena. No uses la foto de una paciente real.",
    "refs": [
      "img3",
      "ix0"
    ]
  },
  {
    "id": "52",
    "group": 5,
    "title": "Reserva el hueco del titular",
    "why": "Al preparar una cabecera para el boletín, reserva sitio para el texto sin tapar el rostro.",
    "steps": [
      "Elige el formato de la pieza.",
      "Indica en qué lado irá el titular.",
      "Añade el texto editable en tu presentación y míralo a tamaño real."
    ],
    "prompt": "Crea una ilustración horizontal 16:9. A la derecha, una mujer ficticia escribe preguntas en una libreta. Mantén el tercio izquierdo blanco, sin objetos, sombras ni letras. La imagen se usará en formación interna.",
    "test": "Escribe dos líneas en el espacio libre. Si invaden la figura, corrige la composición.",
    "refs": [
      "ico0"
    ]
  },
  {
    "id": "53",
    "group": 5,
    "title": "Cambia el fondo sin mover el sujeto",
    "why": "Para una prueba de creatividad en redes, varía solo el fondo del anuncio y deja fijo el objeto.",
    "steps": [
      "Parte de una imagen autorizada de una libreta.",
      "Enumera qué se conserva y qué cambia.",
      "Alterna el original y la variante al mismo tamaño."
    ],
    "prompt": "Cambia solo el fondo de esta libreta ficticia de blanco a gris claro. Conserva el tamaño, la posición, el ángulo y el color rojo de la cubierta. No añadas objetos ni texto.",
    "test": "El borde de la libreta debe quedarse en el mismo sitio al alternar las dos imágenes.",
    "refs": [
      "media5",
      "img3"
    ]
  },
  {
    "id": "54",
    "group": 5,
    "title": "Repara la tercera viñeta sin rehacer las cuatro",
    "why": "Corrige una sola escena del recorrido que presentará Marketing sin perder las otras tres que el equipo ya revisó.",
    "steps": [
      "Selecciona la zona si el editor lo permite o aporta solo la tercera viñeta.",
      "Describe la posición de las dos personas.",
      "Compara la nueva versión con la lámina original."
    ],
    "prompt": "Corrige solo la escena 3. Elena conserva la blusa clara y el pañuelo rojo. Las dos personas conversan sentadas a la misma altura en una estancia privada. Mantén las otras escenas. Sin gestos de aprobación comercial.",
    "test": "Verifica también las escenas 1, 2 y 4. Si han cambiado, incorpora solo la viñeta corregida.",
    "refs": [
      "ix0",
      "img3"
    ]
  },
  {
    "id": "55",
    "group": 5,
    "title": "Detecta la pérdida de color tras varios retoques",
    "why": "Antes de entregar una pieza a la agencia, revisa si los retoques sucesivos han cambiado el rojo de la campaña.",
    "steps": [
      "Guarda el original como referencia.",
      "Cambia un solo elemento por turno y conserva una copia.",
      "Compara la última versión con la primera y vuelve al original si cambia el color."
    ],
    "prompt": "Añade únicamente un lápiz gris junto a la libreta. Respeta su rojo, la luz y el encuadre. No sustituyas la textura de papel. Mantén el fondo blanco y no añadas texto.",
    "test": "Compara el mismo detalle al 100 %. Para un color corporativo exacto, comprueba el valor en el editor final.",
    "refs": [
      "media4",
      "ix0"
    ]
  },
  {
    "id": "56",
    "group": 5,
    "title": "Usa una referencia de estilo sin copiar la escena",
    "why": "Unifica el aspecto del boletín y la presentación de campaña sin repetir la misma ilustración.",
    "steps": [
      "Elige una ilustración propia sin información sensible.",
      "Si tu herramienta permite crear un estilo, guárdalo. También puedes describir sus rasgos.",
      "Pide otra escena y comprueba la continuidad."
    ],
    "prompt": "Conserva solo el estilo de referencia, gouache suave, fondo blanco, línea gris oscuro y pequeños acentos rojos. Ilustra una mesa de trabajo con dos cuadernos abiertos. Deja fuera las personas y el mobiliario de la escena original.",
    "test": "Las piezas deben pertenecer a la misma serie sin repetir la composición.",
    "refs": [
      "img3",
      "ico0"
    ]
  },
  {
    "id": "57",
    "group": 5,
    "title": "Separa el relato en cuatro momentos",
    "why": "Prueba si el recorrido del personaje se entiende en un carrusel de campaña antes de añadir rótulos.",
    "steps": [
      "Escribe un verbo para cada momento.",
      "Pide cuatro columnas de igual tamaño o crea las escenas por separado.",
      "Oculta los títulos y pide a tu pareja que reconstruya el orden."
    ],
    "prompt": "Para un carrusel interno de Marketing, dibuja cuatro escenas de Elena, personaje ficticio con pañuelo rojo. Primero piensa junto a la ventana, luego anota dudas, después conversa en una consulta privada y al final revisa notas por teléfono. Misma ropa y expresión natural. Sin texto ni promesas de mejoría.",
    "test": "Si las escenas centrales se confunden, cambia la acción o el encuadre de una sola viñeta.",
    "refs": [
      "ico0",
      "ix0"
    ]
  },
  {
    "id": "58",
    "group": 5,
    "title": "Saca las preguntas de la imagen",
    "why": "Separar texto y dibujo permite corregir tildes, ampliar letra y traducir sin regenerar el trabajo.",
    "steps": [
      "Pide una franja inferior libre en cada viñeta.",
      "Añade las preguntas como texto editable.",
      "Comprueba cada pregunta contra la ficha del ejercicio."
    ],
    "prompt": "Entrega cuatro ilustraciones con una banda blanca vacía en la parte inferior. Reserva una cuarta parte de la altura para colocar las preguntas en PowerPoint. No dibujes letras, números, bocadillos ni iconos en esa zona.",
    "test": "Prueba con «¿Qué me gustaría preguntar?». Debe leerse en dos líneas sin cubrir manos ni caras.",
    "refs": [
      "ico0",
      "img3"
    ]
  },
  {
    "id": "59",
    "group": 5,
    "title": "Adapta el formato sin estirar la ilustración",
    "why": "Adapta la diapositiva al formato de redes sin cortar justo la acción que explica la escena.",
    "steps": [
      "Elige el detalle imprescindible.",
      "Pide una composición vertical con margen.",
      "Compara las versiones en el móvil y en una diapositiva."
    ],
    "prompt": "Adapta esta escena horizontal a una composición vertical 4:5. Conserva las proporciones de Elena y deja visibles su mano y la libreta. Amplía el fondo si hace falta. Reserva margen arriba y no añadas una segunda persona.",
    "test": "La mano y la libreta deben verse completas y las proporciones del rostro deben mantenerse.",
    "refs": [
      "media5",
      "ico0"
    ]
  },
  {
    "id": "60",
    "group": 5,
    "title": "Ensaya una versión neutra de la secuencia",
    "why": "Antes de la revisión con Medical, comprueba si la imagen de cierre sugiere un resultado que nadie ha demostrado.",
    "steps": [
      "Revisa el primer y el último fotograma juntos.",
      "Cambia únicamente el gesto o la luz que sugiere una transformación.",
      "Pide a otra persona que cuente qué cree que ha sucedido."
    ],
    "prompt": "Mantén la misma iluminación y expresión serena en las cuatro escenas de esta historia ficticia. En la última, Elena consulta sus notas mientras habla por teléfono. Evita efectos de antes y después, envases, marcas y gestos de triunfo.",
    "test": "El cierre debe comunicar seguimiento. Si se interpreta como un resultado clínico, vuelve a revisar la imagen.",
    "refs": [
      "ix0",
      "img3"
    ]
  }
];
  window.crearTrucos = ({app, lessons, e, norm, icon, copyText, flashCopiedButton, toast}) => {
    const names = ['Brief y datos','Investigación','Gemini Notebook','Agentes','Vibe coding','Imágenes'];
    const tools = herramientas.map((rows,group)=>rows.map((tool,k)=>({
      ...tool, group, key:group+'-'+k,
      // Conservar los identificadores de los trucos aunque cambien los accesos del módulo.
      url: group===3 ? lessons[group-1].shortcuts.find(([label])=>label===tool.label)?.[1]
        : group ? lessons[group-1].shortcuts[k]?.[1] : lessons[0].shortcuts[1][1]
    })).filter(tool=>tool.url));
    const flat = tools.flat();
    const ym = iso => {
      const [,mo,day] = iso.split('-');
      return (day?Number(day)+' ':'')+({10:'oct',11:'nov',12:'dic'}[mo])+' 2026';
    };
    const aliases=['copilot briefing datos métricas clics tasa','investigación campañas fuentes vídeo carrusel','cuadernos notebooklm studio citas','agente hotel coste presupuesto evento','prototipos formulario landing página inscripción','creatividad imagen ilustración paciente'];
    const cache = fichas.map(t=>({...t, hay:norm([t.title,t.why,...t.steps,t.prompt,t.test,aliases[t.group],names[t.group],...tools[t.group].map(z=>z.label),...t.refs.map(z=>fuentes[z].name)].join(' '))}));
    const catalog = [...cache].sort((a,b)=>(Number(a.id)-1)%10-(Number(b.id)-1)%10 || a.group-b.group);
    const refLink = r => {
      const s=fuentes[r];
      return `<li><a href="${e(s.url)}" target="_blank" rel="noopener noreferrer">${e(s.name)} ${icon('external')}</a><span>${e(s.kind)} · <time datetime="${s.date}">${ym(s.date)}</time></span></li>`;
    };
    const options = rows => rows.map(t=>`<option value="${t.key}">${e(t.label)}</option>`).join('');
    const page = () => `<section class="wrap page t-page" aria-labelledby="tip-title">
      <div class="t-intro">
        <div><h1 class="page-title" id="tip-title">Trucos para marketing</h1>
        <p class="page-lead">Elige una tarea, copia el ejemplo y comprueba el resultado con tu pareja.</p></div>
        <div class="t-stamp"><strong>${fichas.length} trucos · ${Object.keys(fuentes).length} fuentes</strong><span>1 oct – 14 dic 2026</span></div>
      </div>
      <div class="t-filters">
        <div class="t-groups" role="group" aria-label="Filtrar por bloque">
          ${['Todos',...names].map((name,k)=>`<button type="button" data-group="${k-1}" aria-pressed="${k===0}">${e(name)}</button>`).join('')}
        </div>
        <div class="t-searchbar">
          <label class="t-query">${icon('search')}<input type="search" id="t-search" aria-label="Buscar un truco" autocomplete="off" placeholder="Buscar un truco…"></label>
          <select id="t-filter" aria-label="Filtrar por herramienta"><option value="">Todas las herramientas</option>
          ${tools.map((r,k)=>`<optgroup label="${e(names[k])}">${options(r)}</optgroup>`).join('')}</select>
          <button type="button" class="t-reset" data-reset>Limpiar filtros</button>
        </div>
      </div>
      <div id="t-main" class="t-main">
        <section aria-label="Índice de trucos" class="t-directory">
          <div class="t-count" id="t-count" role="status" aria-live="polite"></div>
          <div id="t-list" class="t-list"></div>
        </section>
        <article class="t-detail" id="t-detail" aria-labelledby="t-heading"></article>
      </div>
      <p class="t-disclosure">Ejemplos de aula elaborados a partir de las fuentes enlazadas. Los testimonios recogen experiencias individuales. Usa datos ficticios y cuentas autorizadas. Las funciones pueden variar según tu plan. Para consultar las fuentes y usar las herramientas necesitas conexión.</p>
    </section>`;

    function mount(request, sub){
      const root=app.querySelector('.t-page');
      const $=sel=>root.querySelector(sel);
      const results=$('#t-list'),detail=$('#t-detail'), main=$('#t-main'),query=$('#t-search'),select=$('#t-filter');
      const narrow=matchMedia('(max-width: 870px)');
      const target=cache.find(t=>t.id===request);
      let group=request==='bloque'?lessons.findIndex(l=>l.id===sub)+1:-1;
      if(!group) group=-1;
      let current=target, shown=[], choice={}, folded=false;
      const requested=flat.find(t=>t.key===sub && t.group===target?.group);
      if(requested) choice[requested.group]=requested;
      function picked(t){
        const term=norm(query.value);
        return choice[t.group] || (term.length>2 && tools[t.group].find(z=>norm(z.label).includes(term))) || tools[t.group][0];
      }
      function itemButton(id){return results.querySelector('[data-show="'+id+'"]')}
      function display(move=false){
        main.append(detail);
        if(!current){
          detail.hidden=true;
          return;
        }
        const t=current, opt=picked(t);
        const active=itemButton(t.id);
        const small=narrow.matches;
        detail.hidden=small&&folded;
        results.querySelectorAll('[data-show]').forEach(b=>{
          const yes=b===active&&!detail.hidden;
          b.setAttribute('aria-expanded',String(yes));
          if(yes)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
        });
        const visible=shown.indexOf(t);
        const refs=[...new Set([...t.refs,opt.ref])];
        const variants=tools[t.group];
        const guard=t.group===3?'Simulación de aula. Trabaja solo con el texto que te doy y, si te lo pido, con fuentes web públicas. Sin conectores, datos personales, envíos, reservas, compras ni tareas programadas. Responde solo aquí.\n\n':
         t.group===4?'Prototipo local de aula. Sin red, datos reales, publicación ni almacenamiento persistente.\n\n':
         t.group===5?'Material interno de formación con personajes ficticios. Sin marcas, consejos de salud ni promesas de mejora.\n\n':'';
        const copyValue=guard+t.prompt;
        detail.innerHTML=`<div class="t-head">
            <div class="t-kicker"><img src="assets/icono-${t.group||6}.webp" alt="" width="38" height="38">${e(names[t.group])}</div>
            <div class="t-pages"><button type="button" data-move="-1" aria-label="Truco anterior" ${visible===0?'disabled':''}>${icon('left')}</button><span>${visible+1} / ${shown.length}</span><button type="button" data-move="1" aria-label="Truco siguiente" ${visible===shown.length-1?'disabled':''}>${icon('arrow')}</button></div>
          </div>
          <h2 id="t-heading" tabindex="-1">${e(t.title)}</h2>
          <p class="t-why">${e(t.why)}</p>
          <div class="t-tool"><div class="t-tool-line">
            ${variants.length===1 ? `<strong>${e(opt.label)}</strong>`:`<select id="t-mode" aria-label="Cómo hacerlo con otra herramienta">${options(variants)}</select>`}
            <a href="${e(opt.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${e(opt.label)}">Abrir herramienta ${icon('external')}</a>
          </div><p>${e(opt.hint)}</p></div>
          <h3>Paso a paso</h3>
          <ol class="t-steps">${t.steps.map(s=>`<li>${e(s)}</li>`).join('')}</ol>
          <div class="t-example"><div class="t-copy-header"><h3>Ejemplo</h3>
            <button type="button" class="btn small" data-copy-tip>${icon('copy')}<span>Copiar ejemplo</span></button></div>
            <p class="t-prompt">${guard?`<span>${e(guard.trim())}</span>`:''}${e(t.prompt)}</p>
          </div>
          <div class="t-test">${icon('check')}<div><h3>Cómo comprobarlo</h3><p>${e(t.test)}</p></div></div>
          <details class="t-refs"><summary>Fuentes y fechas (${refs.length})</summary><ul>${refs.map(refLink).join('')}</ul></details>
          <div class="t-bottom">
            ${t.group?`<a href="#dinamica/${lessons[t.group-1].id}/guia">Ir a la dinámica ${t.group} ${icon('arrow')}</a>`:'<button type="button" data-preview-url="materiales/brief-inicial.txt" data-preview-title="Primer brief en Copilot" data-preview-kind="TXT">Ver el primer brief</button>'}
            <button type="button" data-permalink>${icon('copy')}<span>Copiar enlace al truco</span></button>
          </div>`;
        const mode=detail.querySelector('#t-mode');
        if(mode){
          mode.value=opt.key;
          mode.onchange=()=>{
            const prev=mode.getBoundingClientRect().top;
            choice[t.group]=flat.find(z=>z.key===mode.value);
            if(select.value)select.value=mode.value;
            history.replaceState(null,'','#trucos/'+t.id+'/'+mode.value);
            display();
            const sel=$('#t-mode');sel.focus({preventScroll:true});
            window.scrollBy({top:sel.getBoundingClientRect().top-prev,behavior:'instant'});
          };
        }
        detail.querySelector('[data-copy-tip]').onclick=async ev=>{
          const btn=ev.currentTarget;
          if(await copyText(copyValue)){ flashCopiedButton(btn);toast('Ejemplo copiado'); }
        };
        detail.querySelector('[data-permalink]').onclick=async ev=>{
          const btn=ev.currentTarget;
          const link='https://nestorguerra.github.io/ia-marketing-shionogi/#trucos/'+t.id+'/'+opt.key;
          if(await copyText(link)){flashCopiedButton(btn);toast('Enlace al truco copiado')}
        };
        if(small)active.after(detail);
        else {
          const y=active.offsetTop;
          if(y<results.scrollTop||y+active.offsetHeight>results.scrollTop+results.clientHeight)
            results.scrollTop=y-12;
        }
        if(move){
          const mobileFocus=small||folded;
          if(mobileFocus)active.focus({preventScroll:true});
          else $('#t-heading').focus({preventScroll:true});
          if(small)active.scrollIntoView({block:'start',behavior:'instant'});
          else if(main.getBoundingClientRect().top<document.querySelector('.topbar').offsetHeight)
            main.scrollIntoView({block:'start',behavior:'instant'});
        }
      }
      function renderList(initial){
        const words=norm(query.value).split(/\s+/).filter(Boolean);
        shown=catalog.filter(t=>(group<0||group===t.group)&&words.every(w=>t.hay.includes(w)));
        current=initial&&shown.includes(target)?target:shown[0];
        folded=!!(initial&&narrow.matches&&!target&&group===-1);
        root.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.group)===group)));
        $('#t-count').textContent=shown.length===1?'1 truco':shown.length+' trucos';
        root.querySelector('.t-reset').disabled=group===-1&&!query.value&&!select.value;
        main.append(detail);
        results.innerHTML=shown.length?shown.map(t=>`<button type="button" class="t-row" data-show="${t.id}" aria-controls="t-detail"><span><small>${e(names[t.group])}</small>${e(t.title)}</span>${icon('arrow')}</button>`).join(''):'<div class="empty-state"><strong>No hay trucos con esos filtros.</strong><p>Prueba con «fuentes», «aforo» o «vídeo».</p><button type="button" class="btn small" data-reset>Mostrar todos</button></div>';
        main.classList.toggle('t-empty',shown.length===0);
        results.scrollTop=0;
        display();
      }
      function setFilter(next,tool){
        group=next;select.value=tool?tool.key:'';
        if(tool)choice[next]=tool;
        else choice={};
        if(location.hash!=='#trucos')history.replaceState(null,'','#trucos');
        renderList(false);
      }
      function choose(next){
        if(!next)return;
        folded=narrow.matches&&current===next&&!folded;
        current=next;
        history.replaceState(null,'',folded?'#trucos':'#trucos/'+current.id+'/'+picked(current).key);
        display(true);
      }
      select.onchange=()=>{
        const opt=flat.find(z=>z.key===select.value);
        setFilter(opt?opt.group:-1,opt);
      };
      query.oninput=()=>setFilter(group,flat.find(z=>z.key===select.value));
      root.addEventListener('click',ev=>{
        const btn=ev.target.closest('button');
        if(!btn)return;
        const ds=btn.dataset;
        if(ds.group!==undefined)setFilter(Number(ds.group));
        if(ds.reset!==undefined){query.value='';setFilter(-1);query.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'instant'})}
        if(ds.show)choose(shown.find(t=>t.id===ds.show));
        if(ds.move)choose(shown[shown.indexOf(current)+Number(ds.move)]);
      });
      renderList(true);
      if(target)requestAnimationFrame(()=>{if(root.isConnected) display(true)});
      const layout=()=>{if(root.isConnected){folded=false;display()}else narrow.removeEventListener('change',layout)};
      narrow.addEventListener('change',layout);
      window.addEventListener('hashchange',()=>narrow.removeEventListener('change',layout),{once:true});
    }
    const index=()=>cache.map(t=>({group:'Trucos',title:t.title,sub:names[t.group],keywords:'truco '+t.hay,
      action:()=>{ const dest='#trucos/'+t.id;if(location.hash===dest){app.innerHTML=page();mount(t.id)}else location.hash=dest; }}));
    return {page,mount,index};
  };

})();
