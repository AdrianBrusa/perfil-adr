import React, { useState } from 'react';
import { Terminal, Workflow, ArrowRight, Zap, Code2, ShieldCheck, CheckCircle2, Sparkles, Layers, Cpu } from 'lucide-react';

interface WorkflowItem {
  id: string;
  title: string;
  badge: string;
  timeSaving: string;
  description: string;
  steps: {
    tool: string;
    action: string;
    promptSnippet: string;
  }[];
  keyOutcome: string;
}

export const WorkflowsSection: React.FC = () => {
  const workflows: WorkflowItem[] = [
    {
      id: 'fullstack-mvp',
      title: 'Workflow 1: Prototipado y MVP Full-Stack de Alta Velocidad',
      badge: 'Velocidad 10x',
      timeSaving: 'De 2 semanas a 2 días',
      description: 'Combinación óptima de búsqueda de estado del arte, arquitectura con modelos de razonamiento y generación multi-archivo.',
      steps: [
        {
          tool: 'Perplexity AI',
          action: 'Investigar las librerías más actualizadas y resolver compatibilidades de versiones (ej: React 19 + Tailwind v4 + Vite).',
          promptSnippet: 'Analiza la compatibilidad de paquetes y mejores prácticas para React 19 y Tailwind CSS v4 en 2025.'
        },
        {
          tool: 'ChatGPT / Gemini',
          action: 'Diseñar el esquema de base de datos relacional/NoSQL, interfaces TypeScript y contratos de endpoints OpenAPI.',
          promptSnippet: 'Genera el esquema Drizzle ORM y las interfaces TypeScript para un sistema de reservas multi-inquilino.'
        },
        {
          tool: 'Cursor Composer',
          action: 'Generar la estructura completa de frontend y backend en paralelo aplicando .cursorrules.',
          promptSnippet: 'Composer: Implementa los componentes de la vista principal con Tailwind, conectando con los endpoints creados.'
        },
        {
          tool: 'Continue Dev',
          action: 'Refactorizar inline y generar pruebas unitarias locales en VS Code con modelo local/privado.',
          promptSnippet: '@Codebase Escribe tests unitarios para los reducers y controladores de autenticación.'
        }
      ],
      keyOutcome: 'Aplicación funcional completa con tipado estricto y sin dependencias obsoletas.'
    },
    {
      id: 'autonomous-refactor',
      title: 'Workflow 2: Refactorización y Auditoría Autónoma en Terminal',
      badge: 'Deep Architecture',
      timeSaving: '85% menos tiempo en debugging',
      description: 'Flujo agentic autónomo para resolver deuda técnica pesada, migrar frameworks y validar suites de pruebas.',
      steps: [
        {
          tool: 'DeepSeek R1',
          action: 'Desglosar la lógica de negocio y optimizar algoritmos densos con razonamiento paso a paso.',
          promptSnippet: 'Analiza este algoritmo O(n^2) y propón una versión en O(n log n) con memoria constante.'
        },
        {
          tool: 'Claude Code (CLI)',
          action: 'Ejecutar cambios multi-archivo directamente en la terminal, correr la suite de tests y arreglar fallos.',
          promptSnippet: 'claude "Refactoriza el módulo /src/services/billing.ts para usar TypeScript strict y corre npm test hasta que pase."'
        },
        {
          tool: 'Roo Code (Modo Architect)',
          action: 'Supervisar la integridad de los contratos de base de datos mediante servidores Model Context Protocol (MCP).',
          promptSnippet: '[Architect] Verifica que los cambios no rompan las migraciones pendientes en PostgreSQL.'
        }
      ],
      keyOutcome: 'Código limpio, pruebas en verde y commits semánticos generados de forma automática.'
    },
    {
      id: 'playstore-pipeline',
      title: 'Workflow 3: Preparación, ASO y Publicación en Google Play Store',
      badge: 'Release Automation',
      timeSaving: 'Despliegue sin rechazos',
      description: 'Flujo estructurado para empaquetar el .AAB, generar los assets de tienda y responder cuestionarios de seguridad de Google.',
      steps: [
        {
          tool: 'Claude Code / Cursor',
          action: 'Configurar scripts de compilación gradle, target SDK 34+, firma con keystore y optimización ProGuard/R8.',
          promptSnippet: 'Revisa android/app/build.gradle y configura la firma de release apuntando a variables de entorno seguras.'
        },
        {
          tool: 'Grok / Perplexity AI',
          action: 'Auditar los últimos cambios en las políticas de privacidad y Data Safety exigidas por Google Play.',
          promptSnippet: 'Resume los requisitos obligatorios de Data Safety de Google Play para apps que usan permisos de cámara y ubicación.'
        },
        {
          tool: 'ChatGPT / Gemini',
          action: 'Redactar la ficha de Play Store con optimización ASO (App Store Optimization), títulos persuasivos y descripción de 4000 caracteres.',
          promptSnippet: 'Genera 5 variantes de título ASO (máx 30 chars), descripción corta (80 chars) y descripción completa con palabras clave para mi app.'
        }
      ],
      keyOutcome: 'Publicación exitosa en el primer intento sin infracciones de políticas.'
    }
  ];

  const [activeWorkflow, setActiveWorkflow] = useState<string>(workflows[0].id);
  const current = workflows.find((w) => w.id === activeWorkflow) || workflows[0];

  return (
    <section id="workflows-section" className="py-12 bg-slate-950 text-slate-100 border-t border-slate-800/80">
      <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-indigo-950/60 border border-indigo-800/40 text-xs font-semibold text-indigo-300 mb-2">
            <Workflow className="w-3.5 h-3.5" />
            <span>Sinergia de Herramientas</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Flujos de Trabajo de Alta Productividad (10x)
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Cómo conectar y orquestar las 10 herramientas de IA para maximizar calidad, velocidad y robustez técnica.
          </p>
        </div>

        {/* Workflow Tabs */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-4 mb-8">
          {workflows.map((wf) => {
            const isActive = wf.id === activeWorkflow;
            return (
              <button
                key={wf.id}
                onClick={() => setActiveWorkflow(wf.id)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-white/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                }`}
              >
                {wf.title.split(':')[0]}
              </button>
            );
          })}
        </div>

        {/* Selected Workflow Detail Card */}
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-3">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold">
                  {current.badge}
                </span>
                <span className="text-xs text-emerald-400 font-mono font-semibold">
                  Ahorro: {current.timeSaving}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">{current.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{current.description}</p>
            </div>
          </div>

          {/* Sequential Steps */}
          <div className="py-6 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Secuencia de Ejecución Paso a Paso
            </h4>
            <div className="grid gap-4">
              {current.steps.map((step, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 flex flex-col sm:flex-row sm:items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-950/80 border border-indigo-800/60 flex items-center justify-center font-bold text-xs text-indigo-400 shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                        {step.tool}
                      </span>
                      <span className="text-xs text-slate-300">{step.action}</span>
                    </div>
                    <div className="p-2.5 bg-slate-900 rounded-lg font-mono text-[11px] text-slate-400 border border-slate-850">
                      <span className="text-indigo-400 font-semibold">$ </span>
                      {step.promptSnippet}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Outcome Banner */}
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/40 flex items-center space-x-3 text-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <span className="font-bold text-emerald-300">Resultado Clave: </span>
              <span className="text-slate-300">{current.keyOutcome}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
