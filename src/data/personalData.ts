export interface TimelineItem {
  id: string;
  year: string;
  periodLabel?: string;
  title: string;
  category: 'ai-saas' | 'enterprise' | 'robotics' | 'teaching' | 'education';
  tech: string[];
  clientOrOrg?: string;
  description: string;
  highlights?: string[];
  isFeatured?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  yearOrPeriod: string;
  location: string;
  description: string;
  badge?: string;
}

export interface TradeItem {
  name: string;
  category: 'hardware' | 'trades' | 'engineering';
  iconName: string;
  description: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: "Adrian Marcelo Brusa",
  shortName: "Adrian Brusa",
  birthDate: "24 de Junio de 1966",
  birthPlace: "Rosario, Santa Fe, Argentina",
  currentLocation: "Rosario, Santa Fe, Argentina",
  tagline: "Analista de Sistemas de Computación | Especialista en IA & Prompt Engineer | Fundador de Flash Prg Studio | Ex Docente de Informática (33+ años)",
  headline: "Especialista en IA & Prompt Engineer | Analista de Sistemas & Full-Stack Developer | Creador de Flash Prg Studio (flashprgstudio.com) | Ex Docente de Informática (33 años) | AI Code Agents & Reasoning LLMs",
  bioParagraphs: [
    "Analista de Sistemas de Computación, Técnico Mecánico y Especialista en Inteligencia Artificial & Prompt Engineering con más de cuatro décadas de trayectoria continua en desarrollo de software, robótica, automatización y docencia técnica (1985 – 2026).",
    "Pionero autodidacta desde 1985, comenzando con programación de gráficos y Sprites en TI Extended BASIC en una Texas Instruments TI-99/4A guiado exclusivamente por el manual de fábrica y almacenamiento en casete, seguido por formación universitaria en Ingeniería en Sistemas (UTN Rosario: Pascal, Cobol, C) y título de Analista de Sistemas (Instituto Belgrano).",
    "Bilingüe nativo-fluido formado escolarmente en Los Ángeles, California, EE. UU. (1970–1979: Lincoln Elementary School en Lynwood y Our Lady of the Rosary Junior High School en Paramount).",
    "Fundador y Director de Flash Prg Studio (flashprgstudio.com), estudio especializado en desarrollo de software AI-Native, dashboards SaaS, soluciones empresariales y orquestación de modelos de lenguaje.",
    "Formador de generaciones de técnicos e informáticos con 33 años y 2 meses de cátedra ininterrumpida como Docente de Informática en E.E.T. Nº 468 (ex E.N.E.T. Nº 6), desde 1986 hasta 2020.",
    "Perfil multidisciplinario único que combina sólidos fundamentos algorítmicos clásicos (C, Pascal, Cobol, Python, SQL, FoxBase, Delphi, Visual Basic), desarrollo Full-Stack moderno (Next.js, TypeScript, Tailwind), orquestación de agentes autónomos (Claude Code, Cursor, Roo Code, Continue) y oficios técnicos (robótica, domótica, electrónica y mecánica)."
  ],
  contact: {
    email: "adrianbrusa@gmail.com",
    website: "https://flashprgstudio.com",
    linkedin: "https://linkedin.com/in/adrianbrusa",
    github: "https://github.com/adrianbrusa",
    phoneDisplay: "Rosario, Santa Fe, Argentina (Disponible Remoto / Global)"
  },
  stats: [
    { label: "Años de Docencia Técnica", value: "33+", subtitle: "E.E.T. Nº 468 / E.N.E.T. Nº 6 (1986–2020)" },
    { label: "Trayectoria Tecnológica", value: "41+", subtitle: "Desde TI-99/4A (1985) a Next.js / IA (2026)" },
    { label: "Herramientas de IA", value: "10+", subtitle: "Claude Code, Cursor, DeepSeek, Gemini, etc." },
    { label: "Idiomas Oficiales", value: "2", subtitle: "Español (Nativo) & Inglés (Bilingüe USA)" }
  ]
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    institution: "Instituto Belgrano",
    degree: "Analista de Sistemas de Computación",
    yearOrPeriod: "1996",
    location: "Rosario, Santa Fe, Argentina",
    description: "Formación superior en análisis y diseño de sistemas, ingeniería de software, estructuras de datos y algoritmos, bases de datos relacionales y arquitectura de información. (Equivalente internacional a B.S. in Computer Systems Analysis / Information Systems).",
    badge: "Título de Grado"
  },
  {
    institution: "Universidad Tecnológica Nacional (UTN) - Facultad Regional Rosario",
    degree: "Ingeniería en Sistemas de Información (Trayecto Académico)",
    yearOrPeriod: "1986 – 1988",
    location: "Rosario, Santa Fe, Argentina",
    description: "Formación universitaria en algoritmia y estructuras de datos rigurosas: Programación I (Pascal, 1986), Programación II (Cobol, 1987) y Programación III (Lenguaje C, 1988).",
    badge: "Formación Universitaria"
  },
  {
    institution: "E.N.E.T. Nº 10 - C.O.N.E.T.",
    degree: "Técnico Mecánico en Máquinas Herramientas",
    yearOrPeriod: "1985",
    location: "Rosario, Santa Fe, Argentina",
    description: "Formación técnica industrial en mecánica de precisión, física aplicada, metrología, cálculo técnico, torneado, fresado y diseño de máquinas herramientas.",
    badge: "Título Técnico"
  },
  {
    institution: "Escuelas en Los Ángeles, California (USA)",
    degree: "Educación Primaria & Media en EE. UU.",
    yearOrPeriod: "1970 – 1979",
    location: "Lynwood & Paramount, California, EE. UU.",
    description: "9 años de residencia y escolarización continua en Estados Unidos: Lincoln Elementary School (Lynwood, CA) y Our Lady of the Rosary Junior High School (Paramount, CA). Competencia bilingüe nativa y fluida en idioma inglés.",
    badge: "Bilingüe Nativo"
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "2026-flashprg-studio",
    year: "2026",
    title: "Web FlashPrg Studio (flashprgstudio.com) & Hub de IA",
    category: "ai-saas",
    tech: ["Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Claude Code", "Cursor", "DeepSeek R1"],
    clientOrOrg: "Flash Prg Studio",
    description: "Lanzamiento y consolidación del portal oficial flashprgstudio.com y plataforma interactiva AI Specialist & Prompt Engineering Hub para estimación de tokens, prompts estructurados y roadmap para Google Play Store.",
    isFeatured: true
  },
  {
    id: "2025-flashprg-ar",
    year: "2025",
    title: "Flashprg.com.ar Dashboard / SaaS / ERP",
    category: "ai-saas",
    tech: ["Next.js", "JavaScript", "Tailwind CSS", "REST APIs", "Claude Code"],
    clientOrOrg: "Flash Prg Studio",
    description: "Desarrollo de plataforma SaaS, paneles de control y módulos ERP orientados a optimización operativa y digitalización empresarial.",
    isFeatured: true
  },
  {
    id: "2024-saas-erps",
    year: "2024",
    title: "Dashboards SaaS, ERPs y CRMs Acelerados con IA",
    category: "ai-saas",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Cursor Composer", "DeepSeek R1", "Supabase"],
    clientOrOrg: "Flash Prg Studio / Clientes",
    description: "Creación de dashboards modulares y sistemas empresariales integrando flujos de trabajo 10x mediante agentes de código autónomos (Cursor, Claude Code) y modelos de razonamiento.",
    isFeatured: true
  },
  {
    id: "2023-admin-panels",
    year: "2023",
    title: "Paneles de Administración y ERP/CRM Interno",
    category: "ai-saas",
    tech: ["Next.js", "JavaScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    clientOrOrg: "Flash Prg Studio",
    description: "Sistemas de gestión integral para administración de clientes, presupuestos y control de proyectos con arquitectura modular en Next.js."
  },
  {
    id: "2022-crypto-blockchain",
    year: "2022",
    title: "Sistema de Gestión de Criptomonedas y Blockchain",
    category: "enterprise",
    tech: ["Python", "Flask", "Blockchain APIs", "PostgreSQL", "JavaScript"],
    clientOrOrg: "Flash Prg Studio",
    description: "Plataforma para seguimiento, análisis y gestión de activos digitales, integración con contratos inteligentes e interfaces en tiempo real."
  },
  {
    id: "2021-gestion-empresarial",
    year: "2021",
    title: "Sistema de Gestión Empresarial en Python Flask",
    category: "enterprise",
    tech: ["Python", "Flask", "SQL", "HTML5", "CSS3"],
    clientOrOrg: "Consultoría Independiente",
    description: "Desarrollo de solución contable y comercial modular para pymes y comercios con base de datos SQL relacional."
  },
  {
    id: "1986-2020-docencia",
    year: "1986 – 2020",
    periodLabel: "33 Años y 2 Meses",
    title: "Cátedra Docente de Informática en E.E.T. Nº 468 (ex E.N.E.T. Nº 6)",
    category: "teaching",
    tech: ["Algoritmos", "Estructuras de Datos", "C", "Pascal", "Cobol", "Basic", "Bases de Datos", "Lógica Digital"],
    clientOrOrg: "E.E.T. Nº 468 / Ministerio de Educación",
    description: "Desde el 06/11/1986 al 01/01/2020. Más de tres décadas continuas formando a generaciones de técnicos e informáticos en lenguajes de programación, algoritmia y sistemas de computación.",
    highlights: [
      "1986 – 1992: Docente de Informática en E.N.E.T. Nº 6",
      "1993 – 2020: Docente de Informática en E.E.T. Nº 468 tras el cambio de denominación",
      "1990: Desarrollo del sistema computarizado de orden de méritos para interinatos y suplencias institucionales"
    ],
    isFeatured: true
  },
  {
    id: "2018-robot-neumatico-c",
    year: "2018",
    title: "Automatización de Robot Neumático por PC & Gestión Empresarial",
    category: "robotics",
    tech: ["Lenguaje C", "Control por Hardware", "Python", "SQL"],
    clientOrOrg: "Proyectos Industriales",
    description: "Control e informatización de un robot neumático industrial accionado mediante software en lenguaje C e interfaces con actuadores. Sistema de gestión empresarial en Python y SQL."
  },
  {
    id: "2017-python-flask",
    year: "2017",
    title: "Sistema de Gestión Empresarial en Python Flask & SQL",
    category: "enterprise",
    tech: ["Python", "Flask", "SQL", "JavaScript", "HTML5/CSS3"],
    clientOrOrg: "Consultoría",
    description: "Sistemas comerciales interactivos y desarrollo de portales web modernos para empresas."
  },
  {
    id: "2015-gestion-contable",
    year: "2015",
    title: "Sistema de Gestión Contable en Python y SQL",
    category: "enterprise",
    tech: ["Python", "SQL", "Interfaces de Usuario"],
    clientOrOrg: "Estudios Contables",
    description: "Automatización de balances, asientos contables, liquidación y reportes financieros."
  },
  {
    id: "2012-2013-csharp-python",
    year: "2012 – 2013",
    title: "Sistemas de Gestión Empresarial en C# y Python",
    category: "enterprise",
    tech: ["C#", ".NET", "Python", "SQL Server"],
    clientOrOrg: "Comercios & Pymes",
    description: "Desarrollo de software de facturación, control de inventarios y puntos de venta con arquitectura relacional."
  },
  {
    id: "1998-1999-ciber-delphi",
    year: "1998 – 1999",
    title: "Software para Ciber Clubs/Cafés, Delphi & Robot Neumático en C",
    category: "robotics",
    tech: ["Visual Basic", "SQL", "Delphi (Object Pascal)", "Lenguaje C"],
    clientOrOrg: "Ciber Clubs, Ciber Cafés & Entretenimiento",
    description: "Software integral para administración de tiempo y tarificación en Ciber Clubs y Ciber Cafés. Juego simulador de carreras desarrollado en Delphi. Informatización de robot neumático por PC en C."
  },
  {
    id: "1994-1997-alianza-alba-scalextric",
    year: "1994 – 1997",
    title: "Sistemas para Mutual La Alianza, Almacenes Alba & Scalextric",
    category: "enterprise",
    tech: ["Visual Basic", "SQL", "Interfaces Serie/Paralelo"],
    clientOrOrg: "Mutual La Alianza / Almacenes Alba / Pistas Scalextric",
    description: "Sistemas de gestión financiera para Mutual La Alianza, control de stock para Almacenes Alba y sistema computarizado para control de tiempos de carreras en pistas Scalextric."
  },
  {
    id: "1993-robot-basic",
    year: "1993",
    title: "Informatización y Control de Robot Neumático en Basic",
    category: "robotics",
    tech: ["Basic", "Interfaces PC", "Neumática"],
    clientOrOrg: "Proyectos Técnicos",
    description: "Control secuencial y automatización de brazos neumáticos mediante comandos emitidos desde la PC."
  },
  {
    id: "1991-1992-foxbase",
    year: "1991 – 1992",
    title: "Sistemas de Gestión Comercial & Contaduría en FoxBase",
    category: "enterprise",
    tech: ["FoxBase", "DBF", "MS-DOS"],
    clientOrOrg: "Verdulería El Ángel & Estudios Contables",
    description: "Desarrollo de software para cuentas corrientes, compras, ventas y balances en entornos FoxBase."
  },
  {
    id: "1990-basic-ti",
    year: "1990",
    title: "Sistema de Suplencias E.N.E.T. Nº 6 en Texas Instruments Basic",
    category: "teaching",
    tech: ["Basic TI", "Texas Instruments", "Algoritmos de Ordenamiento"],
    clientOrOrg: "E.N.E.T. Nº 6",
    description: "Desarrollo del sistema computarizado de orden de méritos para interinatos y suplencias del cuerpo docente en lenguaje Basic."
  },
  {
    id: "1989-sistemas-gestion-pascal-cobol-c",
    year: "1989",
    title: "Sistemas de Gestión Multi-Paradigma (Pascal, Cobol y C)",
    category: "enterprise",
    tech: ["Turbo Pascal", "Cobol", "Lenguaje C", "Estructuras de Archivos", "MS-DOS"],
    clientOrOrg: "Desarrollos Comerciales & Gestión",
    description: "Desarrollo integral de tres sistemas de gestión comercial y administrativa implementados en Pascal, Cobol y C para optimizar el manejo de registros, facturación y cuentas.",
    highlights: [
      "Sistema de Gestión en Pascal",
      "Sistema de Gestión en Cobol",
      "Sistema de Gestión en C"
    ]
  },
  {
    id: "1988-utn-programacion-3-c",
    year: "1988",
    title: "Programas y Sistemas en C (Programación III - UTN Rosario)",
    category: "education",
    tech: ["Lenguaje C", "Punteros", "Manejo de Memoria", "Estructuras de Datos"],
    clientOrOrg: "UTN Rosario - Ingeniería en Sistemas",
    description: "Desarrollo de programas y sistemas de cómputo algorítmico avanzado para la materia Programación III en la carrera de Ingeniería en Sistemas de Información."
  },
  {
    id: "1987-utn-programacion-2-cobol",
    year: "1987",
    title: "Programas y Sistemas en Cobol (Programación II - UTN Rosario)",
    category: "education",
    tech: ["Cobol", "Procesamiento de Archivos Secuenciales e Indexados", "Lógica Contable"],
    clientOrOrg: "UTN Rosario - Ingeniería en Sistemas",
    description: "Desarrollo de programas y sistemas administrativos y de procesamiento por lotes para la materia Programación II en la carrera de Ingeniería en Sistemas de Información."
  },
  {
    id: "1986-utn-programacion-1-pascal",
    year: "1986",
    title: "Programas y Sistemas en Pascal (Programación I - UTN Rosario)",
    category: "education",
    tech: ["Pascal", "Estructuras de Control", "Modularización", "Algoritmos"],
    clientOrOrg: "UTN Rosario - Ingeniería en Sistemas",
    description: "Desarrollo de programas estructurados para la materia Programación I en la carrera de Ingeniería en Sistemas de Información."
  },
  {
    id: "1985-ti99-genesis-sprites",
    year: "1985",
    title: "Génesis Autodidacta: Representación Gráfica y Animación de Motor de 2 Tiempos en TI-99/4A",
    category: "robotics",
    tech: ["Texas Instruments TI-99/4A", "TI Extended BASIC", "Sprites de Hardware", "Grabación en Casete de Audio"],
    clientOrOrg: "E.N.E.T. Nº 10 (hoy E.E.T. Nº 471)",
    description: "Hito fundacional épico: sin saber programar previamente y de forma 100% autodidacta guiado únicamente por el manual de uso de fábrica, desarrollo de la simulación gráfica y animación de los ciclos de un motor de dos tiempos utilizando Sprites por hardware en una Texas Instruments TI-99/4A con almacenamiento y carga en cinta de casete de audio.",
    highlights: [
      "Desarrollo 100% autodidacta con el manual de uso como única guía",
      "Programación de Sprites y patrones de píxeles en TI Extended BASIC",
      "Almacenamiento y carga de código en cinta de casete analógica"
    ],
    isFeatured: true
  }
];

export const TRADES_AND_SKILLS: TradeItem[] = [
  {
    name: "Robótica, Domótica & Electrónica",
    category: "engineering",
    iconName: "Cpu",
    description: "Automatización de actuadores neumáticos por PC, diseño de interfaces electrónicas, microcontroladores, sensores y domótica inteligente.",
    skills: ["Robótica Neumática", "Domótica Residencial", "Circuitos Electrónicos", "Interfaces PC-Hardware", "IoT"]
  },
  {
    name: "Mecánica Integral & Máquinas Herramientas",
    category: "trades",
    iconName: "Wrench",
    description: "Formación de Técnico Mecánico en máquinas herramientas (torno, fresa, metrología) y mecánica automotriz integral.",
    skills: ["Mecánica de Autos", "Tornería & Fresado", "Metrología Industrial", "Mantenimiento Preventivo"]
  },
  {
    name: "Instalaciones Técnicas & Mantenimiento",
    category: "trades",
    iconName: "Zap",
    description: "Instalaciones eléctricas residenciales e industriales, instalaciones de gas, plomería y carpintería técnica de precisión.",
    skills: ["Electricidad Domiciliaria e Industrial", "Gasista", "Plomería", "Carpintería Técnica"]
  },
  {
    name: "Sistemas Operativos, Terminal & DevOps",
    category: "hardware",
    iconName: "Terminal",
    description: "Administración y configuración de sistemas Linux, entornos Windows, terminal Bash/Zsh, Git/GitHub y Docker.",
    skills: ["Linux Server / Desktop", "Windows", "Git / GitHub", "Docker", "Google Play Console"]
  }
];
