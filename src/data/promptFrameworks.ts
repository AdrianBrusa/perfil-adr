import { PromptFramework } from '../types';

export const PROMPT_FRAMEWORKS: PromptFramework[] = [
  {
    id: 'xml-claude',
    name: 'Estructuración XML (Claude & Anthropic)',
    category: 'Arquitectura de Prompts',
    difficulty: 'Avanzado',
    description: 'El estándar de oro para modelos Claude (Sonnet, Opus, Haiku) y agentes CLI como Claude Code. Delimita claramente roles, contexto, restricciones y formato de salida usando etiquetas XML.',
    structure: '<role>\n[Definición del rol de experto]\n</role>\n\n<context>\n[Contexto del proyecto, reglas técnicas y restricciones]\n</context>\n\n<instructions>\n1. [Paso 1]\n2. [Paso 2]\n</instructions>\n\n<input_data>\n{{DATOS_O_CODIGO}}\n</input_data>\n\n<output_format>\n[Estructura exacta esperada de la respuesta]\n</output_format>',
    exampleTemplate: `<role>
Eres un Ingeniero Principal de Software especializado en TypeScript y React 19.
</role>

<context>
Estamos refactorizando un módulo de gestión de estado crítico. Debe ser 100% type-safe, sin 'any', y con cobertura de errores controlados.
</context>

<instructions>
1. Audita el código proporcionado buscando fugas de memoria o re-renders innecesarios.
2. Propón la versión optimizada usando hooks modernos y Zustand o Context memoizado.
3. Proporciona tests unitarios con Vitest para validar los casos borde.
</instructions>

<input_data>
{{CODIGO_A_AUDITAR}}
</input_data>

<output_format>
Devuelve la respuesta en 3 secciones claras:
### 1. Diagnóstico de Rendimiento
### 2. Código Optimizado
### 3. Suite de Pruebas Unitarias
</output_format>`,
    recommendedTools: ['Claude Code', 'Cursor', 'Continue', 'Roo Code'],
    bestFor: 'Proyectos complejos de software, refactorizaciones y directivas para agentes autónomos.'
  },
  {
    id: 'cot-reasoning',
    name: 'Chain-of-Thought & Extended Thinking (DeepSeek R1 / OpenAI o-series)',
    category: 'Razonamiento Lógico',
    difficulty: 'Intermedio',
    description: 'Guía al modelo para desglosar problemas matemáticos o algorítmicos en pasos deductivos antes de emitir la solución final, minimizando alucinaciones en un 80%.',
    structure: '1. Desglose del problema en axiomas y restricciones.\n2. Análisis de casos límite (Edge cases).\n3. Formulación de hipótesis paso a paso.\n4. Validación de la solución antes de escribir el código final.',
    exampleTemplate: `Problema a resolver:
{{PROBLEMA_ALGORITMICO}}

Instrucciones de razonamiento:
1. Identifica formalmente las entradas, salidas esperadas y restricciones de tiempo O(n) y espacio O(1).
2. Explora 2 enfoques alternativos y compara su complejidad computacional.
3. Elige el enfoque más óptimo y justifica tu elección.
4. Escribe la implementación en TypeScript con comentarios explicativos en las líneas críticas.
5. Traza mentalmente la ejecución con un caso de prueba extremo para verificar la solución.`,
    recommendedTools: ['DeepSeek (R1)', 'ChatGPT (o1/o3)', 'Google Gemini', 'Grok'],
    bestFor: 'Diseño de algoritmos, optimización de consultas SQL pesadas y resolución de enigmas de lógica.'
  },
  {
    id: 'few-shot-in-context',
    name: 'Few-Shot Learning con Ejemplos Canónicos',
    category: 'Precisión y Formato',
    difficulty: 'Principiante',
    description: 'Provee 2 a 3 pares de Ejemplo de Entrada -> Ejemplo de Salida para fijar la sintaxis, el tono y la estructura sin ambigüedades.',
    structure: 'Contexto general:\n[Reglas base]\n\nEjemplo 1 (Input -> Output):\nInput: ...\nOutput: ...\n\nEjemplo 2 (Input -> Output):\nInput: ...\nOutput: ...\n\nNuevo caso a procesar:\nInput: {{TU_INPUT}}\nOutput:',
    exampleTemplate: `Transforma requerimientos de negocio en especificaciones OpenAPI / Swagger limpias.

Ejemplo 1:
Input: "Necesitamos un endpoint para registrar usuarios con email, contraseña y nombre. Debe retornar 201 con el ID creado o 400 si el email ya existe."
Output:
POST /api/v1/auth/register
Body: { "email": "string (email)", "password": "string (min: 8)", "name": "string" }
Responses:
  201: { "id": "uuid", "message": "User created" }
  400: { "error": "EMAIL_ALREADY_EXISTS" }

Ejemplo 2:
Input: "Un endpoint para consultar el saldo de una billetera por su ID de usuario con autenticación Bearer."
Output:
GET /api/v1/wallets/{userId}/balance
Headers: { "Authorization": "Bearer <token>" }
Responses:
  200: { "currency": "USD", "available": 1250.50, "frozen": 0.00 }
  401: { "error": "UNAUTHORIZED" }

Nuevo caso a procesar:
Input: "{{TU_REQUERIMIENTO}}"
Output:`,
    recommendedTools: ['ChatGPT', 'Google Gemini', 'Microsoft Copilot', 'Cursor'],
    bestFor: 'Generación de APIs estandarizadas, transformación de datos y pipelines de extracción.'
  },
  {
    id: 'system-prompt-agent',
    name: 'Meta-Prompting & System Instructions para Agentes',
    category: 'Control de Agentes',
    difficulty: 'Avanzado',
    description: 'Diseño de instrucciones de sistema de nivel industrial para gobernar el comportamiento de agentes como Roo Code, Cursor Composer o Claude Code.',
    structure: '### AGENT IDENTITY & PRINCIPLES\n- Rol principal\n- Reglas negativas (lo que NUNCA debe hacer)\n- Protocolo de edición de archivos\n- Protocolo de verificación y ejecución de tests',
    exampleTemplate: `### IDENTITY & PRIME DIRECTIVE
You are an autonomous Senior Staff Engineer AI Agent. Your primary directive is to deliver production-grade, self-contained solutions with zero regression.

### OPERATIONAL RULES
1. ALWAYS inspect existing file contents before proposing modifications. Never assume file structures.
2. Do not introduce new third-party dependencies unless strictly justified in your response.
3. Every public function must include strict TypeScript types (never 'any').
4. Follow the principle of least astonishment: keep implementations concise, clean, and directly aligned with the user's intent.

### VERIFICATION PROTOCOL
Before completing your task:
- Verify that there are no syntax or typing errors.
- Confirm that existing test suites pass.
- Provide a clear, bulleted summary of changes made.`,
    recommendedTools: ['Roo Code', 'Cursor (.cursorrules)', 'Claude Code', 'Continue'],
    bestFor: 'Archivos .cursorrules, AGENTS.md, configuraciones de extensiones de IDE y flujos CI/CD.'
  }
];
