import React from 'react';
import {
  Wrench,
  Cpu,
  Zap,
  Flame,
  Droplet,
  Hammer,
  Terminal,
  Code2,
  Database,
  Bot,
  Sparkles,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { TRADES_AND_SKILLS } from '../data/personalData';

export const SkillsTradesSection: React.FC = () => {
  return (
    <section id="trades-section" className="py-12 bg-slate-950 text-slate-100 border-b border-slate-850">
      <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-700/50 text-purple-300 text-xs font-semibold">
            <Wrench className="w-3.5 h-3.5" />
            <span>Perfil Técnico Multidisciplinario</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Habilidades de Software & Oficios Técnicos
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Una sinergia integral entre la ingeniería de software moderna, la algoritmia clásica, la robótica/domótica y oficios técnicos de alta precisión.
          </p>
        </div>

        {/* 2 Main Columns: Software & AI vs. Hardware & Oficios */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Software, IA & Cloud */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Stack de Software, IA & Datos</h3>
                <p className="text-xs text-slate-400">Desarrollo Full-Stack, Agentes y Arquitectura</p>
              </div>
            </div>

            {/* Sub-groups */}
            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-indigo-400" />
                  <span>Ecosistema de Inteligencia Artificial & Agentes</span>
                </span>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Claude Code (CLI), Cursor Composer, Roo Code (MCP), Continue Dev, DeepSeek R1, GPT-4o, OpenAI o1/o3-mini, Google Gemini 2.5, Grok-3, Perplexity AI, Prompt Engineering estructurado.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <span>Desarrollo Web & Frontend Moderno</span>
                </span>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Next.js (App Router), React, TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, UX/UI Responsive, REST APIs.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-emerald-400" />
                  <span>Backend, Bases de Datos & Lenguajes Clásicos</span>
                </span>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Python, Flask, C#, Lenguaje C, Delphi (Object Pascal), Visual Basic, FoxBase, SQL, PostgreSQL, Supabase, SQLite, Blockchain y Criptomonedas.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  <span>Sistemas Operativos, DevOps & Distribución</span>
                </span>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Linux (Ubuntu, Debian), Windows Server / Desktop, Git, GitHub, Docker, Google Play Console (.aab, .jks).
                </p>
              </div>
            </div>
          </div>

          {/* Right: Oficios Técnicos, Robótica & Domótica */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Oficios Técnicos & Hardware</h3>
                <p className="text-xs text-slate-400">Habilidades prácticas, robótica y manufactura</p>
              </div>
            </div>

            {/* List of Trades with badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center space-x-2 text-indigo-400 font-bold">
                  <Cpu className="w-4 h-4" />
                  <span>Robótica & Domótica</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Control de robots neumáticos por PC, interfaces de comunicación, sensores y automatización residencial inteligente.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold">
                  <Wrench className="w-4 h-4" />
                  <span>Mecánica de Autos & Máquinas</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Técnico Mecánico en máquinas herramientas (torno, fresa, metrología) y mecánica integral del automotor.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center space-x-2 text-amber-400 font-bold">
                  <Zap className="w-4 h-4" />
                  <span>Electricidad & Electrónica</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Instalaciones eléctricas de casas y automotrices, diseño de circuitos electrónicos, tableros y protecciones.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center space-x-2 text-red-400 font-bold">
                  <Flame className="w-4 h-4" />
                  <span>Gasista & Termofusión</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Instalación y mantenimiento de redes de gas domiciliario, conexiones reglamentarias y artefactos.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center space-x-2 text-cyan-400 font-bold">
                  <Droplet className="w-4 h-4" />
                  <span>Plomería Integral</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Redes de agua fría/caliente, desagües, sistemas presurizados, bombas y mantenimiento sanitario.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center space-x-2 text-yellow-400 font-bold">
                  <Hammer className="w-4 h-4" />
                  <span>Carpintería de Precisión</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Cálculo de despieces, armado de estructuras técnicas, encastres, terminaciones y mobiliario a medida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
