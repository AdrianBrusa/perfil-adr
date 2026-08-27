import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from 'docx';
import { saveAs } from 'file-saver';

export async function exportCVToWord() {
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: 'Calibri',
            size: 22, // 11pt
            color: '2D3748',
          },
          paragraph: {
            spacing: {
              after: 120,
              line: 276,
            },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1000,
              bottom: 1000,
              left: 1000,
              right: 1000,
            },
          },
        },
        children: [
          // Header Name
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: 'Adrian Marcelo Brusa',
                bold: true,
                size: 38, // 19pt
                color: '1A365D', // Navy blue
              }),
            ],
          }),

          // Subtitle
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: 'Analista de Sistemas de Computación | Especialista en IA & Prompt Engineer',
                bold: true,
                size: 24, // 12pt
                color: '2B6CB0',
              }),
            ],
          }),

          // Studio info & Contact Details
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 180 },
            children: [
              new TextRun({ text: 'Creador & Director de ' }),
              new TextRun({ text: 'Flash Prg Studio (flashprgstudio.com)', bold: true, color: '1A365D' }),
            ],
          }),

          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 240 },
            children: [
              new TextRun({ text: '📍 Rosario, Santa Fe, Argentina (Remoto / Global)   |   ' }),
              new TextRun({ text: '✉️ adrianbrusa@gmail.com\n' }),
              new TextRun({ text: '💼 linkedin.com/in/adrianbrusa   |   🐙 github.com/adrianbrusa', bold: true, color: '2B6CB0' }),
            ],
          }),

          // Divider Line
          new Paragraph({
            border: {
              bottom: {
                color: 'CBD5E0',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
            spacing: { after: 200 },
          }),

          // SECTION: Perfil Profesional
          createHeading('🚀 Perfil Profesional & Resumen Ejecutivo'),
          new Paragraph({
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: 'Analista de Sistemas de Computación, Técnico Mecánico, Ex Docente de Informática (33+ años) y Especialista en Inteligencia Artificial & Prompt Engineering con más de tres décadas de trayectoria continua en desarrollo de software, robótica, automatización y arquitecturas de sistemas (1990 – 2026). Bilingüe nativo-fluido formado escolarmente en ',
              }),
              new TextRun({ text: 'Los Ángeles, California, EE. UU. (1970–1979)', bold: true }),
              new TextRun({ text: ' (Lincoln Elementary School en Lynwood y Our Lady of the Rosary en Paramount).\n\n' }),
              new TextRun({
                text: 'Fundador de Flash Prg Studio. Experto en la orquestación de agentes autónomos de codificación (',
              }),
              new TextRun({ text: 'Claude Code, Cursor, Roo Code, Continue', bold: true }),
              new TextRun({
                text: ') y la integración de modelos de razonamiento avanzado (',
              }),
              new TextRun({ text: 'DeepSeek R1, OpenAI o1/o3/GPT-4o, Google Gemini 2.0/2.5, Grok-3', bold: true }),
              new TextRun({
                text: '). Formador de generaciones de profesionales técnicos tras más de 33 años de cátedra continua de Informática en E.E.T. Nº 468 (ex E.N.E.T. Nº 6). Perfil multidisciplinario que une análisis de sistemas, docencia técnica, desarrollo Full-Stack moderno (Next.js, TypeScript, Tailwind), bases de datos SQL y distribución móvil en Google Play Store.',
              }),
            ],
          }),

          // SECTION: Stack Tecnológico
          createHeading('🛠️ Stack Tecnológico & Ecosistema IA'),

          createSubheading('Inteligencia Artificial Generativa & Agentes de Código'),
          createBullet('Agentes Autónomos: ', 'Claude Code (Anthropic CLI), Cursor (Composer, .cursorrules), Roo Code (MCP - Model Context Protocol), Continue Dev (Ollama local y Cloud) y Microsoft Copilot.'),
          createBullet('Modelos de Razonamiento & LLMs: ', 'DeepSeek (V3 & R1 - CoT explícito), Google Gemini (2.0/2.5 Pro & Flash con contexto de 2M tokens y Multimodalidad), OpenAI (o1, o3-mini, GPT-4o, Canvas), Grok-3 (xAI) y Perplexity AI.'),
          createBullet('Prompt Engineering Avanzado: ', 'Estructuración XML de alta precisión, Chain-of-Thought (CoT), System Instructions maestras (AGENTS.md, .cursorrules), Few-Shot In-Context Learning y validación estricta de JSON Schema.'),

          createSubheading('Desarrollo Full-Stack, SaaS & Ecosistema Moderno (2020 – 2026)'),
          createBullet('Frontend & Frameworks: ', 'Next.js, React 19, TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3.'),
          createBullet('Backend, APIs & Microservicios: ', 'Node.js, Express, Python (Flask), REST APIs, Webhooks, integración de modelos de IA.'),
          createBullet('Bases de Datos & Cloud: ', 'PostgreSQL, Supabase, Firebase (Firestore, Auth), SQL Server, MySQL, Docker, GCP.'),
          createBullet('Ecosistema Móvil: ', 'Google Play Console, compilación de Android App Bundles (.aab), gestión de Keystores (.jks), ASO y pruebas cerradas.'),

          createSubheading('Trayectoria Histórica en Lenguajes & Robótica (1985 – 2019)'),
          createBullet('Lenguajes & Paradigmas: ', 'C, C#, Python, Delphi, Visual Basic (VB3 a VB6), FoxBase, Turbo Pascal, Cobol, TI BASIC (Texas Instruments TI-99/4A).'),
          createBullet('Robótica, Hardware & Domótica: ', 'Automatización e informatización de robots neumáticos controlados por PC (C / Basic), interfaces electrónicas, domótica y sensores.'),

          // SECTION: Experiencia Relevante
          createHeading('💼 Experiencia Profesional & Proyectos Clave'),
          new Paragraph({
            spacing: { before: 100, after: 40 },
            children: [
              new TextRun({ text: 'Fundador, Lead Developer & AI Specialist | Flash Prg Studio', bold: true, size: 24, color: '1A365D' }),
              new TextRun({ text: ' (flashprgstudio.com | 2020 – Presente)', italics: true, color: '718096' }),
            ],
          }),
          createBullet('', 'Desarrollo de paneles de administración, dashboards empresariales y plataformas SaaS con Next.js, TypeScript y Tailwind CSS integrando flujos acelerados con Claude Code, Cursor y DeepSeek R1 (2023 – 2026).'),
          createBullet('', 'Creación de AI Specialist & Prompt Engineering Hub: Plataforma interactiva de estimación de tokens, diseño y exportación de prompts para 10 herramientas de IA y roadmap para Google Play Store.'),
          createBullet('', 'Desarrollo de Sistemas de Gestión de Criptomonedas y Blockchain con Python y Flask (2022).'),
          createBullet('', 'Desarrollo de sistemas modulares ERP/CRM y dashboards de gestión empresarial (2021 – 2025).'),

          new Paragraph({
            spacing: { before: 140, after: 40 },
            children: [
              new TextRun({ text: 'Docente de Informática | E.E.T. Nº 468 (ex E.N.E.T. Nº 6)', bold: true, size: 24, color: '1A365D' }),
              new TextRun({ text: ' (06/11/1986 – 01/01/2020 | 33 años y 2 meses)', italics: true, color: '718096' }),
            ],
          }),
          createBullet('', 'Cátedra ininterrumpida de programación, algoritmia y sistemas formando a cientos de técnicos e informáticos.'),
          createBullet('', 'Desarrollo del sistema de orden de méritos para interinatos y suplencias institucionales en Basic Texas Instruments (1990).'),

          new Paragraph({
            spacing: { before: 140, after: 40 },
            children: [
              new TextRun({ text: 'Ingeniero de Software, Analista de Sistemas & Automatización', bold: true, size: 24, color: '1A365D' }),
              new TextRun({ text: ' (1985 – 2019)', italics: true, color: '718096' }),
            ],
          }),
          createBullet('', 'Sistemas de gestión empresarial y contable en Python (Flask), C# y bases de datos SQL relacionales (2012 – 2018).'),
          createBullet('', 'Automatización e informatización de robots neumáticos industriales controlados por PC en lenguaje C (1998, 2018) y lenguaje Basic (1993).'),
          createBullet('', 'Sistemas de gestión comercial integral para Ciber Clubs y Ciber Cafés en Visual Basic y SQL (1998 – 1999).'),
          createBullet('', 'Juego de simulación de carreras de autos desarrollado en Delphi (1998).'),
          createBullet('', 'Sistemas de gestión para Mutual La Alianza, Almacenes Alba y sistema computarizado para pistas de carreras Scalextric en Visual Basic y SQL (1994 – 1997).'),
          createBullet('', 'Sistemas de gestión en FoxBase (Verdulería El Ángel y estudios contables, 1991 – 1992).'),
          createBullet('', 'Sistema de orden de méritos de Interinatos y Suplencias en E.N.E.T. Nº 6 en lenguaje Basic Texas Instruments (1990).'),
          createBullet('', '1989: Desarrollo de tres Sistemas de Gestión implementados en Pascal, Cobol y C para optimización comercial y registro de ventas.'),
          createBullet('', '1986 – 1988: Desarrollo de programas algorítmicos en Pascal (Programación I), Cobol (Programación II) y C (Programación III) en UTN Facultad Regional Rosario.'),
          createBullet('', '1985 (Génesis Autodidacta): Representación gráfica y animación por hardware (Sprites) de motor de 2 tiempos en Texas Instruments TI-99/4A en TI Extended BASIC con grabación en casete de audio en E.N.E.T. Nº 10, realizado de forma 100% autodidacta guiado únicamente por el manual de fábrica.'),

          // SECTION: Educación & Formación
          createHeading('🎓 Educación & Formación Académica'),
          createBullet('Analista de Sistemas de Computación (1996): ', 'Instituto Belgrano (Rosario, Santa Fe, Argentina). Equivalente a B.S. in Computer Systems Analysis / Information Systems.'),
          createBullet('Ingeniería en Sistemas de Información (1986 – 1988): ', 'Universidad Tecnológica Nacional (UTN) - Facultad Regional Rosario. Trayecto formativo en algoritmia (Pascal, Cobol, C).'),
          createBullet('Técnico Mecánico en Máquinas Herramientas (1985): ', 'E.N.E.T. Nº 10 - C.O.N.E.T. (Rosario, Santa Fe, Argentina).'),
          createBullet('Educación Escolar en EE. UU. (1970 – 1979): ', 'Lincoln Elementary School (Lynwood, California, USA) y Our Lady of the Rosary Junior High School (Paramount, California, USA).'),

          // SECTION: Oficios & Competencias Técnicas
          createHeading('🔧 Competencias Técnicas Interdisciplinarias'),
          createBullet('', 'Electrónica, Domótica & Robótica (Control de hardware por software, microcontroladores y sensores).'),
          createBullet('', 'Mecánica Integral de Máquinas y Automotores.'),
          createBullet('', 'Instalaciones Técnicas (Electricidad domiciliaria e industrial, gas, plomería y carpintería).'),

          // SECTION: Idiomas
          createHeading('🌐 Idiomas'),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({ text: '• Inglés: ', bold: true }),
              new TextRun({ text: 'Bilingüe / Fluido nativo (Residencia y escolarización completa de 1970 a 1979 en Los Ángeles, California, EE. UU.).\n' }),
              new TextRun({ text: '• Español: ', bold: true }),
              new TextRun({ text: 'Nativo.' }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, 'Adrian_Marcelo_Brusa_CV_Analista_Sistemas_AI.docx');
}

function createHeading(title: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 100 },
    border: {
      bottom: {
        color: 'E2E8F0',
        space: 1,
        style: BorderStyle.SINGLE,
        size: 4,
      },
    },
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 26, // 13pt
        color: '2B6CB0', // Medium blue
      }),
    ],
  });
}

function createSubheading(title: string): Paragraph {
  return new Paragraph({
    spacing: { before: 120, after: 60 },
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 22,
        color: '2D3748',
      }),
    ],
  });
}

function createBullet(prefix: string, body: string): Paragraph {
  const runs = [];
  if (prefix) {
    runs.push(new TextRun({ text: `• ${prefix}`, bold: true, color: '1A202C' }));
  } else {
    runs.push(new TextRun({ text: '• ', bold: true, color: '4A5568' }));
  }
  runs.push(new TextRun({ text: body, color: '4A5568' }));

  return new Paragraph({
    spacing: { after: 60 },
    indent: { left: 360 },
    children: runs,
  });
}
