import { AITool } from '../types';

export const AI_TOOLS: AITool[] = [
  {
    id: 'continue',
    name: 'Continue',
    category: 'ide',
    creator: 'Continue Dev, Inc.',
    tagline: 'El asistente de código AI open-source líder para VS Code y JetBrains',
    description: 'Extensión de código abierto modular y personalizable que conecta cualquier modelo local (Ollama, LM Studio) o en la nube (Claude, GPT, DeepSeek, Gemini) directamente a tu entorno de desarrollo favorito sin bloqueos propietarios.',
    iconName: 'PlayCircle',
    accentColor: 'indigo',
    badge: 'Open Source',
    strengths: [
      'Soporte multi-modelo local y cloud (Ollama, Gemini, Anthropic, OpenAI)',
      'Indexación de repositorios con búsqueda semántica local',
      'Configuración declarativa en config.json y slash commands personalizados',
      'Privacidad total de datos con modelos ejecutados on-premise'
    ],
    bestUseCases: [
      'Proyectos empresariales con estrictas políticas de privacidad',
      'Desarrollo offline usando modelos cuantizados locales',
      'Equipos que alternan entre múltiples proveedores de LLMs sin cambiar de UI'
    ],
    promptTip: 'Usa @Docs y @Codebase para referenciar documentación oficial o archivos clave antes de pedir refactorizaciones.',
    samplePrompt: '@Codebase Encuentra todos los endpoints REST en /src/api y genera un cliente TypeScript tipado con Axios y Zod validation.',
    features: [
      'Autocompletado Tab asistido por IA',
      'Chat contextual con @mention a archivos, carpetas y docs',
      'Acciones rápidas inline con Cmd+I / Ctrl+I',
      'Soporte nativo para Model Context Protocol (MCP)'
    ],
    integrationType: 'VS Code / JetBrains Plugin',
    websiteUrl: 'https://continue.dev'
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    category: 'cli',
    creator: 'Anthropic',
    tagline: 'Agente autónomo de programación impulsado por Claude 3.7 Sonnet desde la terminal',
    description: 'Herramienta CLI agentic de próxima generación que opera directamente en tu terminal. Lee tu árbol de código, ejecuta comandos git/bash, repara pruebas fallidas, escribe código modular y razona a nivel de arquitectura.',
    iconName: 'Terminal',
    accentColor: 'amber',
    badge: 'Agentic CLI',
    strengths: [
      'Razonamiento híbrido rápido y extendido (Hybrid Thinking)',
      'Ejecución autónoma de comandos shell, compilaciones y suites de tests',
      'Edición multi-archivo coordinada y resolución de bugs complejos',
      'Seguridad con confirmación granular de permisos de ejecución'
    ],
    bestUseCases: [
      'Refactorización masiva de arquitecturas y migraciones de frameworks',
      'Automatización de pipelines CI/CD y resolución de fallos en tests',
      'Investigación profunda de bases de código legadas sin documentación'
    ],
    promptTip: 'Proporciona criterios de aceptación claros y pide que ejecute los tests unitarios tras cada cambio para verificar el resultado.',
    samplePrompt: 'claude "Analiza el módulo de autenticación, migra los tokens JWT a cookies HttpOnly y ejecuta los tests de integración en ./tests hasta que pasen todos al 100%."',
    features: [
      'Comprensión profunda de repositorios enteros',
      'Capacidad para crear commits git bien estructurados',
      'Integración nativa con herramientas bash y editores externos',
      'Modo de pensamiento profundo (Extended Thinking)'
    ],
    integrationType: 'Terminal CLI / Node.js Global',
    websiteUrl: 'https://anthropic.com/claude-code'
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'ide',
    creator: 'Anysphere',
    tagline: 'El editor de código impulsado por IA líder de la industria',
    description: 'Un fork optimizado de VS Code diseñado desde cero para la programación con IA. Su motor Composer permite generar y modificar decenas de archivos en simultáneo con indexación semántica en tiempo real y predictivo Tab ultra-rápido.',
    iconName: 'Sparkles',
    accentColor: 'cyan',
    badge: 'AI-Native IDE',
    strengths: [
      'Composer multi-archivo con visualización de diffs instantánea',
      'Cursor Tab: Predicciones multi-línea con comprensión del cursor',
      'Indexación vectorial del codebase completa y sincronizada',
      '.cursorrules para definir estándares de codificación por proyecto'
    ],
    bestUseCases: [
      'Creación rápida de prototipos y aplicaciones full-stack de cero a producción',
      'Navegación e iteración fluida en proyectos frontend y móviles grandes',
      'Mantenimiento continuo con reglas de estilo de código personalizadas'
    ],
    promptTip: 'Configura un archivo .cursorrules en la raíz del proyecto para fijar patrones de diseño, evitar librerías no deseadas y forzar estándares limpios.',
    samplePrompt: 'Composer (Ctrl+I): "Crea un sistema completo de pasarela de pagos con Stripe en /src/billing, incluyendo webhooks en Express, componentes React de checkout y tipos TypeScript."',
    features: [
      'Modo Composer (edición transversal de archivos)',
      'Chat contextual con @Files, @Folders, @Web y @Git',
      'Terminal AI integrada con corrección automática de errores',
      'Soporte para Claude 3.7 Sonnet, GPT-4o y DeepSeek R1'
    ],
    integrationType: 'Standalone IDE (Desktop App)',
    websiteUrl: 'https://cursor.com'
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'reasoning-llm',
    creator: 'OpenAI',
    tagline: 'El ecosistema pionero de LLMs, análisis de datos y razonamiento o-series',
    description: 'La plataforma de IA conversacional y razonamiento más extendida del mundo. Equipada con GPT-4o, la serie o1/o3 de razonamiento matemático y lógico, modo Canvas para edición de código en paralelo, y análisis avanzado de datos.',
    iconName: 'Bot',
    accentColor: 'emerald',
    badge: 'Multimodal & Reasoning',
    strengths: [
      'Razonamiento lógico de alta fidelidad con modelos o1 y o3-mini',
      'Entorno interactivo Canvas para escribir, depurar y refactorizar código',
      'Análisis avanzado de datos con ejecución de Python en sandbox',
      'Ecosistema masivo de Custom GPTs y navegación web en tiempo real'
    ],
    bestUseCases: [
      'Diseño de arquitectura de software, diagramación conceptual y esquemas de base de datos',
      'Optimización matemática de algoritmos complejos',
      'Auditoría y redacción de prompts de alta complejidad (Meta-prompting)'
    ],
    promptTip: 'Para tareas de lógica densa, instruye al modelo a descomponer el problema en subproblemas antes de emitir la primera línea de código.',
    samplePrompt: 'Actúa como Arquitecto Cloud Principal. Diseña una arquitectura de microservicios tolerante a fallos para una app móvil de 1M usuarios activos, detallando la estrategia de base de datos, caching Redis y colas RabbitMQ con diagrama Mermaid.',
    features: [
      'Modo Canvas para colaboración de código en tiempo real',
      'Intérprete de código Python para análisis y gráficos',
      'Voz y visión multimodal en tiempo real',
      'Memoria de usuario y personalización continua'
    ],
    integrationType: 'Web, Mobile App & API',
    websiteUrl: 'https://chatgpt.com'
  },
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    category: 'coding-agent',
    creator: 'Microsoft / GitHub',
    tagline: 'El compañero de código por excelencia integrado en el ecosistema GitHub',
    description: 'La solución empresarial integrada en VS Code, Visual Studio y GitHub.com. Ofrece autocompletado en tiempo real, chat asistido, revisión automática de Pull Requests y el nuevo GitHub Copilot Workspace para tareas autónomas.',
    iconName: 'Layers',
    accentColor: 'blue',
    badge: 'Enterprise Standard',
    strengths: [
      'Integración profunda con GitHub Issues, PRs y Repositorios',
      'Copilot Workspace para planificar e implementar issues de inicio a fin',
      'Filtro de seguridad contra vulnerabilidades de código (SAST) y licencias',
      'Soporte multi-lenguaje masivo con mínima latencia'
    ],
    bestUseCases: [
      'Grandes organizaciones con repositorios alojados en GitHub Enterprise',
      'Generación de tests unitarios y documentación inline en tiempo real',
      'Aceleración de revisiones de código y resúmenes automáticos de Pull Requests'
    ],
    promptTip: 'Escribe comentarios descriptivos con cabeceras de funciones antes de escribir el cuerpo; Copilot inferirá la lógica exacta con precisión.',
    samplePrompt: '// Genera una función asíncrona que descargue un archivo en chunks, maneje reintentos exponenciales con jitter y reporte el progreso mediante un EventEmitter.',
    features: [
      'Sugerencias de código ghost text en tiempo real',
      'Copilot Chat con agentes especializados (@workspace, @terminal, @github)',
      'Generación de mensajes de commit semánticos',
      'Detección de vulnerabilidades y sugerencias de remediación'
    ],
    integrationType: 'VS Code, Visual Studio, JetBrains, GitHub Web',
    websiteUrl: 'https://github.com/features/copilot'
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    category: 'research',
    creator: 'Perplexity AI',
    tagline: 'Motor de búsqueda conversacional con Deep Research y citación rigurosa',
    description: 'La herramienta definitiva para investigación técnica, estado del arte y documentación en tiempo real. Combina múltiples LLMs con un motor de búsqueda web en vivo, proveyendo citas directas a repositorios, papers y documentación oficial.',
    iconName: 'Search',
    accentColor: 'teal',
    badge: 'Deep Research',
    strengths: [
      'Búsqueda web con citas numéricas verificables a fuentes originales',
      'Modo Deep Research para síntesis exhaustivas de temas complejos',
      'Filtros de búsqueda especializados (Academic, Writing, GitHub/Code)',
      'Spaces colaborativos para guardar colecciones de investigación técnica'
    ],
    bestUseCases: [
      'Investigación de librerías recién lanzadas o APIs con cambios recientes de sintaxis',
      'Comparativa de arquitecturas técnicas con benchmarks actualizados',
      'Resolución de errores oscuros de compilación o compatibilidad de dependencias'
    ],
    promptTip: 'Activa el modo "Focus: Academic" o "Focus: GitHub" para filtrar ruido comercial y obtener únicamente documentación técnica y repositorios.',
    samplePrompt: '¿Cuáles son las diferencias de rendimiento y migración entre Tailwind CSS v3 y v4 en un proyecto Vite + React 19? Incluye sintaxis exacta de configuración.',
    features: [
      'Respuestas con hipervínculos a fuentes primarias',
      'Generación de páginas web interactivas (Perplexity Pages)',
      'Modos Pro Search con múltiples iteraciones de búsqueda',
      'Subida y análisis de PDFs, repositorios y datasets'
    ],
    integrationType: 'Web, iOS, Android, API',
    websiteUrl: 'https://perplexity.ai'
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    category: 'reasoning-llm',
    creator: 'DeepSeek AI',
    tagline: 'Modelos de razonamiento y codificación open-weights de clase mundial',
    description: 'Familia de modelos que ha revolucionado la industria con DeepSeek-V3 y DeepSeek-R1. Destacan por su capacidad de razonamiento matemático, generación de algoritmos complejos y eficiencia de costos insuperable con arquitectura Mixture of Experts (MoE).',
    iconName: 'Cpu',
    accentColor: 'sky',
    badge: 'Open Weights & R1',
    strengths: [
      'Capacidad de razonamiento paso a paso (CoT explícito) en DeepSeek-R1',
      'Desempeño sobresaliente en pruebas de programación (HumanEval, LiveCodeBench)',
      'Disponibilidad open-weight para self-hosting seguro en servidores privados',
      'Costo por token sumamente accesible para integraciones a gran escala'
    ],
    bestUseCases: [
      'Resolución de problemas de lógica algorítmica compleja y programación competitiva',
      'Implementación de backends y lógica de negocio sensible auto-alojada',
      'Generación y verificación matemática de fórmulas y optimizaciones'
    ],
    promptTip: 'Para DeepSeek-R1 no es necesario forzar "piensa paso a paso", ya que el modelo ejecuta internamente una fase de razonamiento profunda en sus tags <think>.',
    samplePrompt: 'Escribe un algoritmo en TypeScript para resolver el problema de la mochila multidimensional con programación dinámica, optimizando el uso de memoria a O(W). Explica la demostración de optimalidad.',
    features: [
      'Arquitectura MoE de ultra-alta eficiencia',
      'Soporte completo para herramientas e invocación de funciones (Function Calling)',
      'Ventana de contexto extendida de 64k/128k tokens',
      'Modelos destilados livianos (1.5B a 70B) ejecutables en GPUs locales'
    ],
    integrationType: 'Web, API, Ollama / HuggingFace',
    websiteUrl: 'https://deepseek.com'
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    category: 'reasoning-llm',
    creator: 'Google DeepMind',
    tagline: 'IA multimodal nativa con ventana de contexto de 2 millones de tokens y Google AI Studio',
    description: 'La tecnología de IA más avanzada de Google, con Gemini 2.0 y 2.5 Pro/Flash. Integra multimodalidad de nacimiento (texto, audio, video, código), ventana de contexto masiva para ingerir codebases completos, y Grounding con Google Search.',
    iconName: 'Zap',
    accentColor: 'violet',
    badge: 'Multimodal 2M Context',
    strengths: [
      'Ventana de contexto de hasta 2M de tokens (puedes subir librerías y repositorios enteros)',
      'Velocidad ultra-rápida y baja latencia con Gemini 2.0 Flash',
      'Grounding nativo con Google Search y Google Maps Platform',
      'Google AI Studio para experimentación, tuning y prototipado instantáneo'
    ],
    bestUseCases: [
      'Análisis de repositorios de código masivos en un solo prompt',
      'Procesamiento de video, audio y documentos técnicos extensos',
      'Creación de aplicaciones web full-stack directamente en AI Studio'
    ],
    promptTip: 'Aprovecha la ventana de contexto inyectando archivos de especificación completos y usa System Instructions claras con tipado de salidas JSON Schema.',
    samplePrompt: 'Analiza el video de la sesión de usuario adjunto y genera un reporte estructurado en JSON con los errores de UX, marcas de tiempo de frustración y sugerencias de código para corregirlos.',
    features: [
      'Context Caching para reducir costos en codebases recurrentes',
      'Structured Outputs con validación estricta de esquemas JSON',
      'Live API para audio y video bidireccional en tiempo real',
      'Integración con Firebase, Cloud Run y Google Cloud Platform'
    ],
    integrationType: 'Google AI Studio, Vertex AI, Gemini CLI, Web',
    websiteUrl: 'https://aistudio.google.com'
  },
  {
    id: 'roo',
    name: 'Roo Code',
    category: 'coding-agent',
    creator: 'Roo Community (Fork de Cline)',
    tagline: 'Agente autónomo de codificación con modos especializados y soporte MCP',
    description: 'Extensión de VS Code para programación agentic autónoma. Incluye modos especializados (Code, Architect, Ask, Debug, Custom Modes) y se conecta a servidores de Model Context Protocol (MCP) para interactuar con bases de datos, APIs de terceros y herramientas de sistema.',
    iconName: 'Wrench',
    accentColor: 'rose',
    badge: 'Autonomous Agent & MCP',
    strengths: [
      'Modos especializados: Architect (planificación), Code (ejecución), Ask (consultas)',
      'Integración profunda con Model Context Protocol (MCP)',
      'Ejecución interactiva con control de permisos y puntos de control (checkpoints)',
      'Compatible con cualquier proveedor de API (OpenRouter, Anthropic, Gemini, Ollama)'
    ],
    bestUseCases: [
      'Construcción de features completas donde se requiere primero un plan de arquitectura',
      'Integración con bases de datos vivas y herramientas locales mediante servidores MCP',
      'Flujos de trabajo personalizados con prompts de sistema según el rol del agente'
    ],
    promptTip: 'Usa el modo "Architect" para definir la estructura de archivos y dependencias antes de cambiar al modo "Code" para la implementación.',
    samplePrompt: '[Modo Architect] Planifica la migración de un backend Express a Fastify. Lista los pasos ordenados, riesgos de compatibilidad y contratos de endpoints antes de escribir código.',
    features: [
      'Capacidad de crear y cambiar modos de agente sobre la marcha',
      'Lectura, creación, edición de archivos y ejecución de terminal',
      'Gestión visual de tokens consumidos y costos por tarea',
      'Reversión de cambios con historial de checkpoints'
    ],
    integrationType: 'VS Code Extension',
    websiteUrl: 'https://github.com/RooVetGit/Roo-Cline'
  },
  {
    id: 'grok',
    name: 'Grok',
    category: 'reasoning-llm',
    creator: 'xAI',
    tagline: 'IA con razonamiento profundo, acceso a datos en tiempo real de X y visión multimodal',
    description: 'Desarrollado por xAI con Grok-2 y Grok-3. Cuenta con acceso en tiempo real a tendencias globales, capacidad de razonamiento agudo para resolver problemas lógicos y generación multimodal de alta fidelidad.',
    iconName: 'Flame',
    accentColor: 'orange',
    badge: 'Real-Time & Grok-3',
    strengths: [
      'Acceso inmediato a noticias, releases tecnológicos y discusiones en tiempo real',
      'Modo "Think" de razonamiento extendido para resolución de problemas complejos',
      'Capacidad multimodal de análisis y generación de imágenes fotorrealistas',
      'Estilo directo, conciso y con mínimos filtros de redundancia'
    ],
    bestUseCases: [
      'Monitoreo de tendencias y sentiment analysis de lanzamientos de software',
      'Resolución de enigmas matemáticos y optimización de código en tiempo real',
      'Generación creativa de contenido y conceptos visuales rápidos'
    ],
    promptTip: 'Pídele a Grok que evalúe la percepción comunitaria y los bugs reportados en las últimas 24 horas sobre cualquier librería open-source.',
    samplePrompt: 'Grok: Analiza las discusiones más recientes sobre el último release de React y resume cuáles son los principales problemas de rendimiento reportados por la comunidad de desarrolladores.',
    features: [
      'Conexión continua al flujo de datos en vivo de X',
      'Grok-3 con benchmarks de razonamiento de vanguardia',
      'API disponible para desarrolladores en console.x.ai',
      'Modo divertido y modo de razonamiento formal'
    ],
    integrationType: 'Web, X Platform, Mobile App, xAI API',
    websiteUrl: 'https://x.ai'
  }
];
