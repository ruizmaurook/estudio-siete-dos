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
   * PROYECTO DESTACADO (traído de tu Google Sites actual)
   */
  featuredProject: {
    badge: "Herramienta IA & Música",
    title: "Chatbot for SUNO prompts",
    subtitle: "Generador avanzado de prompts para Suno usando Gemini 2.5-Pro",
    description:
      "Un chatbot en Python pre-entrenado que toma tu descripción en lenguaje natural y la convierte en un prompt avanzado y estructurado para obtener mejores resultados en Suno. Requiere conocimientos básicos de Python, instalar las librerías y usar tu propia API Key de Gemini.",
    requirements: ["Python 3", "Gemini API Key", "Modelo Gemini 2.5-Pro"],
    primaryLink: "", // Pegar link de tu repositorio de GitHub
    primaryLabel: "Ver en GitHub",
    secondaryLink: "https://aistudio.google.com/prompts/new_chat",
    secondaryLabel: "Obtener API Key en AI Studio"
  },

  /**
   * ARTÍCULOS: NOVEDADES, TIPS Y MISCELÁNEAS
   * Categorías: "Novedades" | "Tips de Audio" | "IA & Música" | "Misceláneas"
   */
  articles: [
    {
      id: "chatbot-suno-guia",
      category: "IA & Música",
      date: "Destacado",
      readTime: "4 min",
      title: "Chatbot for SUNO prompts: cómo sacarle el jugo a tus ideas musicales",
      excerpt:
        "Te cuento cómo funciona el asistente en Python con Gemini 2.5-Pro para transformar una idea simple en un prompt detallado de género, instrumentación y estructura.",
      body: [
        "Uno de los puntos más difíciles al experimentar con herramientas como Suno es traducir una idea musical que tenés en la cabeza en un prompt claro y efectivo.",
        "Para resolverlo armé este chatbot en Python apoyado en Gemini 2.5-Pro: le escribís una descripción libre (por ejemplo, el clima, el estilo o la instrumentación que buscás) y te devuelve un prompt estructurado listo para usar.",
        "¿Qué necesitás para correrlo? Conocimientos básicos de Python, instalar las dependencias del repositorio y generar una API Key gratuita o propia en Google AI Studio (aistudio.google.com/prompts/new_chat).",
        "Próximamente voy a ir subiendo el enlace directo al repositorio de GitHub y ejemplos reales de prompts generados."
      ],
      tags: ["Suno", "Python", "Gemini", "IA"]
    },
    {
      id: "tip-gain-staging",
      category: "Tips de Audio",
      date: "Ejemplo · Dic 2026",
      readTime: "3 min",
      title: "Gain staging simple antes de abrir tu primer compresor",
      excerpt:
        "Una rutina rápida de 2 minutos para que tus plugins de color y dinámica respondan de forma predecible en toda la mezcla.",
      body: [
        "Antes de empezar a ecualizar o comprimir, tomarse dos minutos para equilibrar los niveles de entrada cambia por completo cómo responde cada plugin.",
        "Si trabajás con emulaciones analógicas o saturadores, entrar demasiado fuerte empuja la etapa de saturación antes de tiempo. Apuntar a niveles promedio cercanos a -18 dBFS RMS (con picos cómodos por debajo de -6 dBFS) te da margen de sobra.",
        "Además, te permite comparar un plugin encendido y apagado sin que el aumento de volumen engañe al oído."
      ],
      tags: ["Mezcla", "Flujo de trabajo", "Niveles"]
    },
    {
      id: "novedad-formato-clap",
      category: "Novedades",
      date: "Ejemplo · Dic 2026",
      readTime: "4 min",
      title: "Por qué todos mis próximos plugins también salen en formato CLAP",
      excerpt:
        "Ventajas reales de CLAP frente a otros formatos: modulación por nota, mejor rendimiento en CPUs modernas y estándar abierto.",
      body: [
        "CLAP (Clever Audio Plug-in API) es un estándar abierto diseñado para ser liviano, rápido de implementar y amigable tanto con desarrolladores independientes como con usuarios de Linux, Windows y macOS.",
        "Entre sus ventajas más interesantes están la automatización y modulación no destructiva, mejor aprovechamiento de hilos de CPU y compatibilidad creciente en DAWs como REAPER, Bitwig Studio y otros.",
        "Por eso en Estudio Siete Dos vamos a priorizar builds en CLAP y VST3 siempre que sea posible."
      ],
      tags: ["CLAP", "VST3", "Open Audio"]
    },
    {
      id: "misc-ia-en-estudio",
      category: "Misceláneas",
      date: "Ejemplo · Dic 2026",
      readTime: "3 min",
      title: "IA en el estudio: ¿herramienta creativa o atajo?",
      excerpt:
        "Reflexión breve sobre dónde la inteligencia artificial aporta valor real (prompts, prototipos, limpieza de audio) y dónde sigue mandando el oído humano.",
      body: [
        "Entre el entusiasmo desmedido y el rechazo total, en la práctica la inteligencia artificial funciona mejor cuando la tratamos como un asistente de taller.",
        "Ayuda muchísimo a destrabar ideas, prototipar arreglos, automatizar tareas aburridas o construir utilidades a medida como scripts de Python y herramientas de sonido.",
        "Pero el criterio estético, la intención emocional y la decisión final de cuándo algo 'suena bien' siguen siendo completamente humanas."
      ],
      tags: ["IA", "Producción", "Opinión"]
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
