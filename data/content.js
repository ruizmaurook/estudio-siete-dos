/**
 * ESTUDIO SIETE DOS — Archivo principal de contenido
 * -------------------------------------------------
 * Para agregar un plugin, un tip, una novedad o cambiar tu link de Patreon,
 * solo editá este archivo y subí el cambio a GitHub.
 */

window.STUDIO_DATA = {
  site: {
    name: "Estudio Siete Dos",
    heroTitle: "ESTUDIO SIETE DOS",
    tagline:
      "Plugins de audio independientes, tips de mezcla y producción, novedades del sector y misceláneas entre música e inteligencia artificial.",
    email: "contacto@estudiosietedos.com", // Reemplazar con tu correo real
    patreonUrl: "https://www.patreon.com/", // Reemplazar con tu página de Patreon
    githubUrl: "https://github.com/", // Reemplazar con tu perfil o repo de GitHub
    youtubeUrl: "", // Opcional
    instagramUrl: "", // Opcional
    discordUrl: "", // Opcional
    footerNote: "Hecho con dedicación desde Estudio Siete Dos."
  },

  /**
   * CATÁLOGO DE PLUGINS
   * Categorías sugeridas: "EQ & Tono" | "Dinámica" | "Efectos" | "Utilidades" | "Instrumentos"
   * Formatos: ["VST3", "CLAP", "AU", "LV2"]
   * OS: ["Windows", "macOS", "Linux"]
   * access: "Gratis" | "Patreon" | "Próximamente"
   *
   * NOTA: Los 3 plugins de abajo son ejemplos listos para reemplazar por tus plugins reales.
   */
  plugins: [
    {
      id: "siete-dos-tilt",
      name: "S72 Spectral Tilt",
      isExample: true,
      version: "1.0.0",
      category: "EQ & Tono",
      access: "Gratis",
      formats: ["VST3", "CLAP"],
      os: ["Linux", "Windows"],
      shortDesc:
        "Ecualizador tipo tilt musical con pendiente suave, saturación sutil opcional y ajuste de fase transparente para buses y máster.",
      fullDesc:
        "Ejemplo de ficha de plugin. Acá podés contar en detalle qué problema resuelve tu plugin, en qué pistas rinde mejor (voces, baterías, buses, master) y qué lo hace distinto.",
      features: [
        "Control único de inclinación espectral (Tilt) con punto de pivote ajustable",
        "Filtro pasa-altos musical de 12 dB/oct con suave resonancia",
        "Medidor de espectro en tiempo real y modo bypass sin clics",
        "Bajo consumo de CPU y soporte para automatización precisa"
      ],
      changelog: [
        { version: "1.0.0", date: "2026-12", note: "Lanzamiento inicial (ejemplo)." }
      ],
      downloadUrl: "", // Pegar link directo de GitHub Releases cuando lo subas
      downloadLabel: "Descargar v1.0.0",
      accent: "cyan",
      size: "Ejemplo · 8 MB",
      sampleRate: "44.1 – 192 kHz",
      guiMock: "eq"
    },
    {
      id: "pulse-glue",
      name: "PulseGlue Bus",
      isExample: true,
      version: "0.9.0 beta",
      category: "Dinámica",
      access: "Patreon",
      formats: ["VST3", "CLAP", "AU"],
      os: ["Windows", "macOS", "Linux"],
      shortDesc:
        "Compresor de bus con carácter cálido, filtro sidechain interno y control Mix para compresión paralela al instante.",
      fullDesc:
        "Ejemplo de ficha de plugin con acceso anticipado o exclusivo para miembros de Patreon. Podés cambiar access a \"Gratis\" o \"Próximamente\" según cada caso.",
      features: [
        "Mezcla paralela integrada (Dry / Wet) con compensación de ganancia",
        "Filtro sidechain HPF de 20 a 300 Hz para cuidar los graves",
        "Sobremuestreo seleccionable (1x / 2x / 4x) para evitar aliasing",
        "Indicador visual de reducción de ganancia estilo VU"
      ],
      changelog: [
        { version: "0.9.0 beta", date: "2026-12", note: "Beta abierta para Patreon (ejemplo)." }
      ],
      downloadUrl: "",
      downloadLabel: "Acceso en Patreon",
      accent: "coral",
      size: "Ejemplo · 11 MB",
      sampleRate: "44.1 – 192 kHz",
      guiMock: "comp"
    },
    {
      id: "aura-space",
      name: "AuraSpace Verb",
      isExample: true,
      version: "En desarrollo",
      category: "Efectos",
      access: "Próximamente",
      formats: ["VST3", "CLAP"],
      os: ["Linux", "Windows", "macOS"],
      shortDesc:
        "Reverb algorítmica atmosférica pensada para pads, guitarras y voces, con modulación orgánica y control de brillo.",
      fullDesc:
        "Ejemplo de plugin marcado como Próximamente: ideal para generar expectativa en la comunidad y sumar seguidores en Patreon mientras lo terminás.",
      features: [
        "Algoritmo de difusión suave con colas largas y limpias",
        "Control de Pre-delay sincronizable al tempo del DAW",
        "Damping independiente para graves y agudos",
        "Botón Freeze para texturas y paisajes sonoros"
      ],
      changelog: [
        { version: "Dev", date: "Próximamente", note: "En etapa de diseño y pruebas DSP." }
      ],
      downloadUrl: "",
      downloadLabel: "Próximamente",
      accent: "violet",
      size: "Próximamente",
      sampleRate: "44.1 – 192 kHz",
      guiMock: "verb"
    }
  ],

  /**
   * PROYECTO DESTACADO (actualizado a v4.0 sin exponer el repo privado)
   */
  featuredProject: {
    badge: "Herramienta IA & Música · v4.0",
    title: "Suno Prompt Generator",
    subtitle: "App standalone para Linux con Claude y Gemini (Suno v4 a v5.5 · KB v3.0)",
    description:
      "Aplicación local con interfaz web oscura y servidor FastAPI pensada para generar, estructurar y refinar prompts profesionales para Suno AI. Funciona directamente por CLI con Claude y Gemini (sin depender de API keys), e incluye modos Vocal, Instrumental, Cover, Extend y Remaster, límites reales por modelo, catálogo interactivo de metatags y control de sliders (Weirdness, Style/Audio Influence, Vocal Gender).",
    requirements: ["Linux Standalone", "CLI (sin API Key)", "Claude & Gemini", "KB Suno v3.0"],
    primaryLink: "", // Pegar link de descarga directa cuando publiques el release
    primaryLabel: "Próximamente",
    secondaryLink: "#novedades",
    secondaryLabel: "Ver detalles"
  },

  /**
   * DATOS DE INTERÉS (Radar IA & Audio)
   */
  radarStats: [
    {
      value: "78–87%",
      label: "Productores que usan IA",
      detail: "En alguna etapa del flujo de trabajo diario.",
      source: "LANDR / Water & Music"
    },
    {
      value: "~71%",
      label: "Separación de stems",
      detail: "Es la herramienta IA más adoptada en estudio.",
      source: "Encuestas de producción"
    },
    {
      value: "97%",
      label: "No la distingue a ciegas",
      detail: "Oyentes que no diferencian con certeza audio 100% IA.",
      source: "Deezer / Ipsos"
    },
    {
      value: "0.5–3%",
      label: "Escuchas en streaming",
      detail: "Pese a ser 18%–40%+ de las subidas diarias.",
      source: "Reportes de DSPs"
    }
  ],

  /**
   * ARTÍCULOS: NOVEDADES, TIPS Y MISCELÁNEAS
   * Categorías: "Novedades" | "Tips de Audio" | "IA & Música" | "Misceláneas"
   */
  articles: [
    {
      id: "chatbot-suno-guia",
      category: "IA & Música",
      date: "Actualizado · v4.0",
      readTime: "4 min",
      title: "Suno Prompt Generator v4.0: nueva etapa con Claude, Gemini y KB v3.0",
      excerpt:
        "La versión anterior (el chatbot básico con Gemini 2.5-Pro) quedó reemplazada por una app standalone completa para Linux con soporte para Suno v4–v5.5.",
      body: [
        "El viejo chatbot en Python que dependía de una API Key de Gemini 2.5-Pro quedó discontinuado y fue reemplazado por Suno Prompt Generator v4.0.",
        "Ahora funciona como una aplicación standalone en Linux (FastAPI + interfaz web oscura en localhost) que trabaja por CLI con Claude y Gemini, sin depender de API Keys, Ollama ni una segunda PC.",
        "Integra la base de conocimiento Suno AI v3.0 con los límites reales de cada modelo (1000 caracteres en Style y 5000 en Lyrics para v4.5–v5.5), modos Vocal, Instrumental, Cover, Extend y Remaster, además de un catálogo interactivo de metatags.",
        "Cuando esté lista la versión empaquetada para distribuir, vas a encontrar el enlace de descarga directa acá en la web."
      ],
      tags: ["Suno", "Claude", "Gemini", "Linux", "IA"]
    },
    {
      id: "ia-flujo-trabajo-estudio",
      category: "Novedades",
      date: "Dic 2026",
      readTime: "4 min",
      title: "La IA en el estudio hoy: por qué el valor real está en el flujo de trabajo",
      excerpt:
        "Lejos de la promesa de hacer un hit con un clic, los ingenieros eligen asistentes técnicos que ahorran tiempo sin quitar control creativo.",
      body: [
        "La conversación sobre inteligencia artificial en audio cambió de eje: pasó de la moda de generar canciones enteras con un prompt a herramientas concretas que eliminan fricción técnica dentro del DAW.",
        "En el día a día, los productores aprovechan la IA para detectar enmascaramiento de frecuencias, limpiar voces dañadas, separar stems y resolver tareas repetitivas como el gain staging.",
        "Al comparar etapas, el mastering asistido (como Ozone o servicios automáticos) está mucho más maduro que la mezcla completa por IA, que todavía falla cuando hay revisiones creativas e iteraciones humanas.",
        "El consenso entre ingenieros profesionales se resume bien: la IA se encarga de la ciencia (limpieza, fase, balance inicial) y el humano mantiene el arte (gusto, emoción e intención)."
      ],
      tags: ["IA", "Mezcla", "Mastering", "DAW"]
    },
    {
      id: "tip-gain-staging-lufs",
      category: "Tips de Audio",
      date: "Dic 2026",
      readTime: "3 min",
      title: "Gain staging y loudness actual: por qué -14 a -16 LUFS ganó la batalla",
      excerpt:
        "Equilibrar niveles de entrada y apuntar a un techo de -1.0 dBTP deja tus mezclas con mejor dinámica en streaming.",
      body: [
        "Antes de abrir tu primer compresor o EQ, tomarte dos minutos para equilibrar los niveles de entrada cambia por completo cómo responde cada plugin — especialmente en emulaciones analógicas y saturadores.",
        "Apuntar a un promedio cercano a -18 dBFS RMS (con picos cómodos por debajo de -6 dBFS) te da margen y evita que el aumento de volumen engañe al oído cuando hacés bypass.",
        "A la hora de exportar, las plataformas de streaming estabilizaron sus objetivos alrededor de -14 a -16 LUFS con techo True Peak en -1.0 dBTP: la guerra del volumen dio paso a mezclas más limpias y con mayor rango dinámico."
      ],
      tags: ["Mezcla", "Mastering", "LUFS", "Niveles"]
    },
    {
      id: "panorama-plugins-ia-clap",
      category: "Novedades",
      date: "Dic 2026",
      readTime: "4 min",
      title: "Panorama de plugins IA: mezcla, stems, restauración y el lugar de CLAP",
      excerpt:
        "Un repaso por las herramientas de referencia del sector y por qué el formato abierto CLAP sigue ganando terreno entre desarrolladores independientes.",
      body: [
        "En mezcla inteligente destacan suites como iZotope Neutron 5 y sonible (smart:EQ 4, smart:comp 2), orientadas a corregir resonancias y enmascaramiento de forma transparente y editable.",
        "En mastering in-the-box, iZotope Ozone 12 y propuestas directas como Music Hack Master Plan lideran las cadenas modulares. En restauración de voces y diálogos, Accentize dxRevive Pro e iZotope RX 11 marcan la vara.",
        "La separación de stems dejó de depender de la nube y ya viene integrada de forma nativa en DAWs como Logic Pro, Ableton Live 12 Suite, Cubase Pro 15 y FL Studio.",
        "Mientras las grandes suites siguen ancladas en VST3, AU y AAX, el estándar abierto CLAP crece con fuerza entre desarrolladores independientes y hosts modernos: por eso en Estudio Siete Dos priorizamos CLAP y VST3."
      ],
      tags: ["Plugins", "CLAP", "VST3", "Stems"]
    },
    {
      id: "datos-ia-musica-2026",
      category: "Misceláneas",
      date: "Dic 2026",
      readTime: "3 min",
      title: "4 datos que explican el momento actual de la IA musical",
      excerpt:
        "Mercado multimillonario, altísima adopción en el estudio, pruebas a ciegas sorprendentes y una brecha enorme entre subidas y escuchas reales.",
      body: [
        "El mercado global de IA en música y audio se estima entre $5.2B y $6.65B, con proyecciones de crecimiento anual del 23% al 28% hacia los próximos años.",
        "Según encuestas del sector, entre el 78% y el 87% de los productores usa alguna herramienta de IA: lidera la separación de stems (~71%), seguida por ideación (~44%), maquetas (~40%) y asistencia de mezcla/mastering (~32%).",
        "La paradoja del streaming: aunque las pistas generadas por IA representan entre el 18% y más del 40% de las subidas diarias en plataformas, solo capturan entre el 0.5% y el 3% de las escuchas reales.",
        "En pruebas a ciegas (Deezer/Ipsos), cerca del 97% de los oyentes no logra distinguir con certeza un tema 100% IA de uno humano, lo que impulsó acuerdos formales de licenciamiento y modelos entrenados con consentimiento en sellos como Universal, Warner, Sony y BMG."
      ],
      tags: ["Datos", "Industria", "IA", "Streaming"]
    },
    {
      id: "videos-debates-ia-audio",
      category: "Misceláneas",
      date: "Dic 2026",
      readTime: "3 min",
      title: "Qué mirar en YouTube: pruebas reales, copilotos de mezcla y debates",
      excerpt:
        "Una guía rápida de temas y formatos de video que realmente aportan valor si querés seguir de cerca la evolución del audio con IA.",
      body: [
        "Si buscás comparativas prácticas en YouTube, enfocá la búsqueda en pruebas A/B reales con plugins como Neutron 5, smart:EQ 4, Waves Curves Equator/Resolve, dxRevive Pro y VocAlign.",
        "Otro frente interesante son los copilotos conversacionales de mezcla (como MixingGPT o EchoJay), que leen métricas de sesión como LUFS, fase y choques de frecuencia para sugerir ajustes.",
        "También vale la pena buscar mesas redondas de ingenieros (como los paneles de Waves), donde se discute con criterio real dónde aporta la IA y dónde el oído sigue siendo irremplazable.",
        "Búsquedas útiles: \"The Best AI Plugins for Music Production\", \"Best AI Music Tools for Producers What Actually Works\" y \"AI Mixing Assistant plugin review\"."
      ],
      tags: ["Videos", "YouTube", "IA", "Producción"]
    }
  ],

  /**
   * VIDEOS RECOMENDADOS (YouTube)
   * Para agregar un video nuevo solo pegá su id de YouTube (lo que va después de v=)
   * lang: "ES" | "EN"
   */
  videos: [
    {
      id: "1eLD7nQSQo4",
      lang: "ES",
      title: "El MEJOR plugin de MEZCLA con IA que he PROBADO | Curso 1hs+",
      channel: "Para Artistas Club",
      tag: "Mezcla & IA",
      summary:
        "Clase práctica extensa probando a fondo plugins de mezcla asistida por inteligencia artificial."
    },
    {
      id: "CZtClKIgeuE",
      lang: "ES",
      title: "MASTERIZANDO CON INTELIGENCIA ARTIFICIAL ¿MEJOR QUE UN HUMANO?",
      channel: "REAL HITS MUSIC",
      tag: "Mastering IA",
      summary:
        "Comparativa directa entre un mastering hecho por un ingeniero y uno asistido por IA."
    },
    {
      id: "82u_itdyPo8",
      lang: "ES",
      title: "MASTERING CON INTELIGENCIA ARTIFICIAL",
      channel: "Gabriel Ranalletta",
      tag: "Mastering IA",
      summary:
        "Análisis en español de cómo rinden las herramientas actuales de masterización con IA en proyectos reales."
    },
    {
      id: "zOnk8uGaWAM",
      lang: "ES",
      title: "Cómo MASTERIZAR sin saber MASTERIZAR (usando IA)",
      channel: "Franco Cesti",
      tag: "Tips & Mastering",
      summary:
        "Flujo de trabajo simple para llegar a un máster competitivo apoyándose en asistentes inteligentes."
    },
    {
      id: "o2p1UWjDa1o",
      lang: "ES",
      title: "SUNO STUDIO: guía completa en español | Stems, instrumentos y edición",
      channel: "MAGNUS IA",
      tag: "Suno Studio",
      summary:
        "Recorrido paso a paso por Suno Studio: separación de stems, instrumentos y edición dentro de la plataforma."
    },
    {
      id: "3mT0fmB9_Rg",
      lang: "ES",
      title: "MEJORA canciones generadas con SUNO como un PRO (Remaster externo)",
      channel: "IA Sonora",
      tag: "Suno & DAW",
      summary:
        "Proceso paso a paso para mejorar y remasterizar canciones creadas en Suno fuera de la plataforma."
    },
    {
      id: "jVOUhoy78Us",
      lang: "ES",
      title: "3 plugins para tu DAW: afina, masteriza y pasa tus stems de Suno a MIDI",
      channel: "AuraSound Studio",
      tag: "Plugins & Suno",
      summary:
        "Herramientas prácticas para llevar tus stems de Suno al DAW, afinarlos, convertirlos a MIDI y masterizar."
    },
    {
      id: "SM3TFHFF4E4",
      lang: "ES",
      title: "Suno AI V4 - Tutorial Español | Función Persona",
      channel: "Rintastal GOLIART",
      tag: "Suno AI",
      summary:
        "Cómo crear música con Suno AI v4 y aprovechar la función Persona para mantener consistencia sonora."
    },
    {
      id: "M-JMwIirzLk",
      lang: "EN",
      title: "Best AI Music Tools for Producers in 2026 (The Only Ones Worth Using)",
      channel: "Low End Candy",
      tag: "IA & Producción",
      summary:
        "Repaso directo por las herramientas de IA que realmente valen la pena para productores, separando lo útil del humo."
    },
    {
      id: "XdDKpu_qj5o",
      lang: "EN",
      title: "The Best AI Plugins for Music Production (2026)",
      channel: "Plugins Masters",
      tag: "Plugins IA",
      summary:
        "Recorrido por los plugins con IA más destacados para mezcla, EQ inteligente, restauración vocal y composición."
    },
    {
      id: "M0zWHTSJahw",
      lang: "EN",
      title: "Best & Ultimate Mixing Plugin In 2026? - Sonible Smart:chain",
      channel: "Amner Hunter",
      tag: "Mezcla & Review",
      summary:
        "Prueba práctica y comparativa de Sonible smart:chain frente a otras suites de mezcla inteligente como iZotope."
    },
    {
      id: "N1w1aFBn0e0",
      lang: "EN",
      title: "MY TOP 10 PLUGINS OF 2026",
      channel: "Studio Life",
      tag: "Top Plugins",
      summary:
        "Selección de los 10 plugins favoritos del año para producción, mezcla y acabado en el DAW."
    }
  ],

  /**
   * PATREON / APOYO
   */
  patreon: {
    heading: "Apoyá Estudio Siete Dos",
    description:
      "Si los plugins, guías o herramientas te sirven en tus proyectos, podés sumarte en Patreon o hacer un aporte único. Tu apoyo financia el tiempo de desarrollo DSP, nuevas versiones y contenido abierto.",
    tiers: [
      {
        name: "Café de Estudio",
        price: "Aporte libre",
        highlight: false,
        perks: [
          "Agradecimiento en la comunidad",
          "Acceso a novedades y devlogs",
          "Ayudás a mantener los plugins gratuitos online"
        ],
        cta: "Hacer un donativo"
      },
      {
        name: "Miembro Beta",
        price: "Patreon mensual",
        highlight: true,
        perks: [
          "Acceso anticipado a versiones beta de plugins",
          "Votación en próximas funciones y plugins",
          "Presets exclusivos y plantillas",
          "Descargas y guías extra de audio e IA"
        ],
        cta: "Sumarme en Patreon"
      },
      {
        name: "Productor Partner",
        price: "Patreon Pro",
        highlight: false,
        perks: [
          "Todo lo del nivel Miembro Beta",
          "Tu nombre en los créditos de la web",
          "Prioridad para proponer mejoras o herramientas",
          "Canal directo de feedback con el estudio"
        ],
        cta: "Unirme como Partner"
      }
    ]
  }
};
