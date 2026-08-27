export interface LinkedInSection {
  id: string;
  title: string;
  description: string;
  fieldLabel: string;
  content: string;
  characterCount?: number;
  maxCharacters?: number;
  tips: string[];
}

export const LINKEDIN_PROFILE_DATA: LinkedInSection[] = [
  {
    id: 'custom-url',
    title: 'Enlace Personalizado de LinkedIn (URL)',
    description: 'Tu dirección limpia y profesional verificada.',
    fieldLabel: 'Tu URL Oficial',
    content: 'https://linkedin.com/in/adrianbrusa',
    tips: [
      '¡Felicitaciones! Tu URL personalizada ya está configurada con éxito: linkedin.com/in/adrianbrusa.',
      'Asegúrate de que coincida con tu CV, firma de correo y tarjetas digitales.'
    ]
  },
  {
    id: 'headline',
    title: 'Titular Profesional (Headline)',
    description: 'Lo que ven los reclutadores y clientes en el buscador de LinkedIn.',
    fieldLabel: 'Titular Optimizado (Copiar y Pegar)',
    content: 'Especialista en IA & Prompt Engineer | Analista de Sistemas & Full-Stack Developer | Creador de Flash Prg Studio (flashprgstudio.com) | Ex Docente de Informática (33 años) | AI Code Agents & Reasoning LLMs',
    maxCharacters: 220,
    tips: [
      'Contiene tu marca propia (Flash Prg Studio), tu título de Analista de Sistemas, tu sólida trayectoria docente (33 años) y tus tecnologías de vanguardia en IA.',
      'Atrae tanto a clientes que buscan desarrollo de software a medida como a empresas contratando especialistas en IA.'
    ]
  },
  {
    id: 'about',
    title: 'Acerca de / Extracto (About Summary)',
    description: 'Tu historia profesional completa: desde la formación escolar en California y la sólida base de Analista de Sistemas hasta la docencia y el liderazgo en IA.',
    fieldLabel: 'Texto para la sección "Acerca de"',
    content: `Analista de Sistemas de Computación, Técnico Mecánico y Especialista en Inteligencia Artificial & Prompt Engineering con más de tres décadas de trayectoria continua en desarrollo de software, robótica, docencia técnica y arquitecturas digitales (1990 – 2026).

Fundador y Director de Flash Prg Studio (https://flashprgstudio.com).

Bilingüe nativo-fluido (viví y me formé escolarmente de 1970 a 1979 en Los Ángeles, California: Lincoln Elementary School en Lynwood y Our Lady of the Rosary en Paramount).

🎓 TRAYECTORIA DOCENTE DESTACADA (33+ AÑOS):
Docente de Informática durante más de tres décadas (1986 – 2020) en E.N.E.T. Nº 6 y posteriormente E.E.T. Nº 468, formando a generaciones de estudiantes y técnicos en algoritmia, lenguajes de programación, lógica de control y sistemas.

🚀 DE LA INGENIERÍA CLÁSICA A LA ERA DE LA INTELIGENCIA ARTIFICIAL:
Mi recorrido abarca desde los fundamentos algorítmicos más profundos (C, Python, Delphi, Visual Basic, bases de datos SQL e informatización de robots neumáticos) hasta la arquitectura web moderna (Next.js, TypeScript, Tailwind CSS, Firebase, Supabase) y la orquestación de Agentes de IA.

🛠️ MI ENFOQUE TÉCNICO & ESPECIALIDADES:
• Orquestación de Agentes de Código: Claude Code (Anthropic CLI), Cursor (Composer & .cursorrules), Roo Code (MCP - Model Context Protocol) y Continue Dev.
• Modelos de Razonamiento & LLMs: Prompt Engineering estructurado (XML tags, Chain-of-Thought, Few-Shot) en DeepSeek R1, OpenAI o1/o3-mini/GPT-4o, Google Gemini 2.0/2.5 Pro (2M tokens) y Perplexity Deep Research.
• Desarrollo Full-Stack & SaaS: Next.js, React, Node.js, Python (Flask), APIs REST, Dashboards empresariales y sistemas ERP/CRM.
• Ecosistema Móvil & Cloud: Google Play Console (App Bundles .aab, Keystores .jks, pruebas de 20 testers, ASO) y GCP.
• Hardware, Domótica & Robótica: Control de hardware por PC, interfaces electrónicas, domótica y mecánica técnica.

💡 MI PROPÓSITO:
Crear soluciones de software robustas, ágiles y AI-Native que multipliquen la productividad y aceleren el desarrollo sin comprometer la solidez arquitectónica.

📫 Contacto: adrianbrusa@gmail.com | Web: https://flashprgstudio.com`,
    maxCharacters: 2600,
    tips: [
      'Haber sido docente de informática por 33 años es un sello de autoridad pedagógica, paciencia y dominio conceptual insuperable.',
      'El bilingüismo con infancia en California es un diferencial enorme para empresas internacionales y de EE. UU.'
    ]
  },
  {
    id: 'experience-flashprg',
    title: 'Experiencia: Creador & Lead Developer en Flash Prg Studio',
    description: 'Tu empresa y estudio de desarrollo tecnológico.',
    fieldLabel: 'Detalles del Puesto Principal',
    content: `Cargo: Fundador, Lead Developer & AI Specialist
Empresa: Flash Prg Studio
Sitio Web: https://flashprgstudio.com
Ubicación: Rosario, Santa Fe, Argentina (Remoto / Global)
Periodo: 2020 – Actualidad

Responsabilidades y Logros:
• Dirección y desarrollo de plataformas web modernas, Dashboards SaaS y paneles de administración construidos con Next.js, TypeScript, JavaScript y Tailwind CSS.
• Implementación de flujos de trabajo AI-Native 10x mediante la orquestación de Claude Code, Cursor Composer y DeepSeek R1.
• Diseño de sistemas de Prompt Engineering avanzado y configuraciones de agentes autónomos con servidores MCP para bases de datos y APIs.
• Desarrollo de sistemas de gestión financiera, cripto/blockchain (Python/Flask) y ERP/CRM para optimización empresarial.
• Publicación de aplicaciones móviles y gestión de ciclos de vida en Google Play Console.

Aptitudes: Inteligencia Artificial, Prompt Engineering, Next.js, TypeScript, Claude Code, Cursor, Python, Google Play Console.`,
    tips: [
      'Vincula la página de empresa si la tienes creada en LinkedIn o coloca el enlace directo a flashprgstudio.com.'
    ]
  },
  {
    id: 'experience-docencia',
    title: 'Experiencia: Docente de Informática (E.E.T. Nº 468 / E.N.E.T. Nº 6)',
    description: 'Más de 33 años continuos dedicados a la docencia e informática técnica.',
    fieldLabel: 'Detalles del Puesto Docente',
    content: `Cargo: Docente de Informática
Institución: E.E.T. Nº 468 (anteriormente E.N.E.T. Nº 6)
Ubicación: Rosario, Santa Fe, Argentina
Periodo: 06/11/1986 – 01/01/2020 (33 años y 2 meses)

Responsabilidades y Logros:
• Dictado de materias de informática técnica, programación, algoritmia, bases de datos y tecnologías de la información.
• Formación de cientos de técnicos en lenguajes estructurados y orientados a objetos.
• Desarrollo e implementación del sistema informático de orden de méritos para interinatos y suplencias institucionales en lenguaje Basic Texas Instruments (1990).
• Participación activa en la modernización de los laboratorios informáticos y planes curriculares de la institución.

Aptitudes: Docencia Técnica, Pedagogía, Algoritmos, Estructuras de Datos, Programación, Lógica Computacional.`,
    tips: [
      'Demuestra tu capacidad de liderazgo pedagógico, comunicación clara y mentoría de equipos técnicos.'
    ]
  },
  {
    id: 'experience-historical',
    title: 'Experiencia: Ingeniero de Software & Desarrollador de Sistemas',
    description: 'Tu trayectoria en consultoría independiente, robótica y desarrollo empresarial.',
    fieldLabel: 'Detalles de Experiencia Previa',
    content: `Cargo: Desarrollador de Software, Analista de Sistemas & Automatización
Empresa: Consultoría Independiente & Proyectos
Periodo: 1990 – 2019

Hitos destacados:
• Desarrollo de sistemas de gestión empresarial, contable y comercial utilizando Python (Flask), C#, Visual Basic, FoxBase y bases de datos SQL relacionales.
• Informatización y automatización de robots neumáticos controlados por PC programados en lenguajes C y Basic (1993, 1998, 2018).
• Desarrollo de software especializado para gestión de Ciber Clubs/Cafés, Mutual La Alianza, Almacenes Alba y sistemas para pistas de carreras Scalextric.
• Creación de portales web interactivos desde los inicios de la WWW hasta la web moderna.

Aptitudes: Análisis de Sistemas, C, Python, SQL, Arquitectura de Software, Robótica, Visual Basic.`,
    tips: [
      'Refleja la evolución natural desde el bajo nivel y la automatización hasta el software empresarial.'
    ]
  },
  {
    id: 'education-belgrano',
    title: 'Educación: Instituto Belgrano (Analista de Sistemas)',
    description: 'Tu título formal en Computación.',
    fieldLabel: 'Educación Principal',
    content: `Institución: Instituto Belgrano (Rosario, Santa Fe, Argentina)
Título: Analista de Sistemas de Computación
Año de graduación: 1996
Descripción:
Formación troncal en análisis y diseño de sistemas, ingeniería de software, estructuras de datos, bases de datos relacionales y análisis algorítmico.
(Equivalencia internacional: B.S. in Computer Systems Analysis / Information Systems).`,
    tips: [
      'Agrega la equivalencia internacional para que reclutadores de EE. UU. y Europa reconozcan de inmediato tu formación.'
    ]
  },
  {
    id: 'education-enet',
    title: 'Educación: E.N.E.T. Nº 10 (Técnico Mecánico)',
    description: 'Tu base técnica en máquinas y herramientas.',
    fieldLabel: 'Educación Técnica',
    content: `Institución: E.N.E.T. Nº 10 - C.O.N.E.T. (Rosario, Santa Fe, Argentina)
Título: Técnico Mecánico en Máquinas Herramientas
Año de graduación: 1985
Descripción:
Formación técnica industrial en mecánica de precisión, física aplicada, metrología, máquinas herramientas y diseño técnico.`,
    tips: [
      'Añade un valor enorme para proyectos que involucran robótica, domótica y hardware.'
    ]
  },
  {
    id: 'education-usa',
    title: 'Educación en Estados Unidos (Los Ángeles, California)',
    description: 'Tu escolarización en EE. UU. que avala tu bilingüismo nativo.',
    fieldLabel: 'Escolarización en USA',
    content: `Instituciones:
• Lincoln Elementary School (Lynwood, California, USA)
• Our Lady of the Rosary Junior High School (Paramount, California, USA)
Periodo: 1970 – 1979 (Residencia en Los Ángeles, CA)
Acreditación: Dominio bilingüe nativo del idioma inglés (lectura, escritura y conversación profesional).`,
    tips: [
      'En la sección de Idiomas de LinkedIn, coloca Inglés como "Competencia bilingüe o nativa".'
    ]
  }
];
