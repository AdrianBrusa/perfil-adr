import React, { useState, useMemo } from 'react';
import { Sparkles, Copy, Check, Sliders, Terminal, FileCode2, Layers, RefreshCw, Wand2, BookOpen } from 'lucide-react';
import { PROMPT_FRAMEWORKS } from '../data/promptFrameworks';
import { PromptFramework } from '../types';

export const PromptStudio: React.FC = () => {
  const [selectedFramework, setSelectedFramework] = useState<PromptFramework>(PROMPT_FRAMEWORKS[0]);
  const [roleInput, setRoleInput] = useState('Ingeniero Principal de Software y Prompt Engineer');
  const [objectiveInput, setObjectiveInput] = useState('Diseñar un módulo de caché distribuida en Redis con invalidación atómica para una API REST en Node.js');
  const [contextInput, setContextInput] = useState('Stack: Node.js 20, TypeScript, IORedis, Fastify. No usar librerías externas adicionales. Alta concurrencia.');
  const [restrictionsInput, setRestrictionsInput] = useState('100% type-safe, manejo de timeouts con Promise.race, cero variables tipo any.');
  const [targetTool, setTargetTool] = useState<'claude' | 'cursor' | 'deepseek' | 'gemini' | 'chatgpt'>('claude');
  const [copied, setCopied] = useState(false);

  // Generate constructed prompt based on target and framework
  const generatedPrompt = useMemo(() => {
    if (targetTool === 'claude') {
      return `<role>
${roleInput}
</role>

<context>
${contextInput}
</context>

<objective>
${objectiveInput}
</objective>

<rules_and_restrictions>
${restrictionsInput}
</rules_and_restrictions>

<instructions>
1. Analiza los requisitos y define las interfaces TypeScript necesarias.
2. Implementa la solución completa en código limpio, modular y documentado.
3. Agrega manejo robusto de excepciones y validación de parámetros de entrada.
4. Genera casos de prueba unitarios para validar la funcionalidad.
</instructions>

<output_format>
Devuelve la respuesta en bloques de código TypeScript autocontenidos con explicaciones técnicas precisas.
</output_format>`;
    } else if (targetTool === 'deepseek') {
      return `Objetivo a resolver:
${objectiveInput}

Contexto y Restricciones Técnicas:
- Rol: ${roleInput}
- Contexto: ${contextInput}
- Restricciones: ${restrictionsInput}

Instrucciones de Razonamiento Paso a Paso:
1. Descompón formalmente las invariantes de concurrencia y los posibles puntos de fallo.
2. Compara dos enfoques de implementación considerando latencia y consumo de memoria.
3. Proporciona la solución final en TypeScript con tipado estricto y comentarios en las líneas críticas.
4. Simula mentalmente un escenario de alta concurrencia con 10,000 req/s para verificar que no existan condiciones de carrera.`;
    } else if (targetTool === 'cursor') {
      return `// .cursorrules context or Composer Task
// Role: ${roleInput}
// Context: ${contextInput}

Tarea Principal:
${objectiveInput}

Reglas Estrictas:
${restrictionsInput}

Por favor implementa o refactoriza los archivos correspondientes manteniendo la consistencia de estilos y tipado en todo el proyecto.`;
    } else if (targetTool === 'gemini') {
      return `System Instructions:
You are an expert AI with the following profile: ${roleInput}.
Strictly adhere to the provided technical constraints: ${contextInput} | ${restrictionsInput}.

Task:
${objectiveInput}

Expected Structured JSON Output Schema:
{
  "summary": "string",
  "architectureDecision": "string",
  "codeImplementation": "string",
  "testSuite": "string",
  "potentialRisks": ["string"]
}`;
    } else {
      return `### ROL
${roleInput}

### CONTEXTO & RESTRICCIONES
- ${contextInput}
- ${restrictionsInput}

### TAREA
${objectiveInput}

### CRITERIOS DE ACEPTACIÓN
1. Código 100% modular y probado.
2. Documentación técnica de cada función pública.
3. Explicación de las decisiones de diseño tomadas.`;
    }
  }, [roleInput, objectiveInput, contextInput, restrictionsInput, targetTool, selectedFramework]);

  const estimatedTokens = useMemo(() => {
    return Math.round(generatedPrompt.length / 3.8);
  }, [generatedPrompt]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLoadPreset = (framework: PromptFramework) => {
    setSelectedFramework(framework);
  };

  return (
    <section id="prompt-studio-section" className="py-12 bg-slate-950 text-slate-100 border-t border-slate-800/80">
      <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-cyan-950/60 border border-cyan-800/40 text-xs font-semibold text-cyan-300 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Taller de Ingeniería de Prompts</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Prompt Engineering Studio
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Diseña, optimiza y exporta prompts de nivel industrial adaptados a la sintaxis nativa de cada modelo y agente.
          </p>
        </div>

        {/* Framework Selector Bar */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {PROMPT_FRAMEWORKS.map((framework) => {
            const isSelected = selectedFramework.id === framework.id;
            return (
              <div
                key={framework.id}
                id={`framework-card-${framework.id}`}
                onClick={() => handleLoadPreset(framework)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-indigo-500 shadow-md shadow-indigo-950/40 ring-1 ring-indigo-500/30'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    {framework.category}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {framework.difficulty}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">{framework.name}</h4>
                <p className="text-xs text-slate-400 line-clamp-2">{framework.bestFor}</p>
              </div>
            );
          })}
        </div>

        {/* Studio Workspace: Inputs & Output Preview */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column: Form Parameters */}
          <div className="lg:col-span-5 space-y-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-indigo-400" />
                <span>Parámetros del Prompt</span>
              </h3>
              <div className="text-xs text-slate-400">Variables dinámicas</div>
            </div>

            {/* Target Tool Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Modelo / Herramienta Destino
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                {[
                  { id: 'claude', label: 'Claude Code / Sonnet' },
                  { id: 'cursor', label: 'Cursor Composer' },
                  { id: 'deepseek', label: 'DeepSeek R1' },
                  { id: 'gemini', label: 'Google Gemini' },
                  { id: 'chatgpt', label: 'ChatGPT / o-series' },
                ].map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => setTargetTool(tool.id as any)}
                    className={`px-2 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                      targetTool === tool.id
                        ? 'bg-indigo-600 text-white font-semibold shadow'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tool.label.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Role input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Rol del Experto (Persona)
              </label>
              <input
                type="text"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Objective input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Objetivo / Tarea Principal
              </label>
              <textarea
                rows={2}
                value={objectiveInput}
                onChange={(e) => setObjectiveInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Context input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Contexto Técnico & Stack
              </label>
              <textarea
                rows={2}
                value={contextInput}
                onChange={(e) => setContextInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Restrictions input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Reglas Negativas & Restricciones
              </label>
              <textarea
                rows={2}
                value={restrictionsInput}
                onChange={(e) => setRestrictionsInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Right Column: Prompt Output Preview */}
          <div className="lg:col-span-7 flex flex-col bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden">
            {/* Header bar */}
            <div className="p-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileCode2 className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Prompt Ensamblado ({targetTool.toUpperCase()})
                </span>
                <span className="text-[10px] text-slate-400 font-mono">~{estimatedTokens} tokens</span>
              </div>

              <button
                id="copy-studio-prompt-btn"
                onClick={handleCopy}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? '¡Copiado al Portapapeles!' : 'Copiar Prompt'}</span>
              </button>
            </div>

            {/* Code output area */}
            <div className="p-6 font-mono text-xs text-slate-200 bg-slate-950 flex-1 overflow-x-auto selection:bg-indigo-500 selection:text-white">
              <pre className="whitespace-pre-wrap leading-relaxed">{generatedPrompt}</pre>
            </div>

            {/* Quick tips footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/90 text-xs text-slate-400 flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <Wand2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Tip: Pega este prompt directamente en el chat o CLI de la herramienta correspondiente.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
