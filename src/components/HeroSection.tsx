import React from 'react';
import { Sparkles, Terminal, Code2, Rocket, ArrowRight, ShieldCheck, Zap, Cpu } from 'lucide-react';
import { AI_TOOLS } from '../data/aiTools';

interface HeroSectionProps {
  onExploreTools: () => void;
  onOpenPromptStudio: () => void;
  onOpenPlayStore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreTools,
  onOpenPromptStudio,
  onOpenPlayStore,
}) => {
  return (
    <div id="hero-section" className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 border-b border-slate-800/60">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 sm:w-[600px] sm:h-[600px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs sm:text-sm font-medium text-slate-300 shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Perfil Profesional & Ecosistema de Producción</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Especialista en IA &{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">
              Prompt Engineer
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            Dominio de agentes de codificación autónomos, editores de próxima generación, modelos de razonamiento profundo y arquitectura de despliegue a tiendas de aplicaciones.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              id="cta-explore-tools"
              onClick={onExploreTools}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all duration-150 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Cpu className="w-4 h-4" />
              <span>Explorar 10 Herramientas IA</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="cta-prompt-studio"
              onClick={onOpenPromptStudio}
              className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-slate-200 font-semibold text-sm transition-all duration-150 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Prompt Studio Interactivo</span>
            </button>

            <button
              id="cta-play-store"
              onClick={onOpenPlayStore}
              className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-slate-200 font-semibold text-sm transition-all duration-150 cursor-pointer"
            >
              <Rocket className="w-4 h-4 text-emerald-400" />
              <span>Guía Google Play Store</span>
            </button>
          </div>

          {/* Pill ticker of all 10 tools */}
          <div className="pt-6">
            <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3">
              Stack de Herramientas & Modelos Dominados
            </p>
            <div className="flex flex-wrap justify-center items-center gap-2 max-w-4xl mx-auto">
              {AI_TOOLS.map((tool) => (
                <span
                  key={tool.id}
                  id={`pill-tool-${tool.id}`}
                  className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-850 bg-slate-900/80 border border-slate-750 border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{tool.name}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Metric cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 max-w-4xl mx-auto text-left">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2 text-indigo-400 mb-1">
                <Terminal className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">Agentes CLI & IDE</span>
              </div>
              <p className="text-lg font-bold text-white">4 Entornos</p>
              <p className="text-xs text-slate-400">Claude Code, Cursor, Continue, Roo</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2 text-cyan-400 mb-1">
                <Zap className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">Razonamiento & LLMs</span>
              </div>
              <p className="text-lg font-bold text-white">5 Motores</p>
              <p className="text-xs text-slate-400">DeepSeek R1, GPT-4o, Gemini, Grok, Copilot</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2 text-emerald-400 mb-1">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">Prompt Engineering</span>
              </div>
              <p className="text-lg font-bold text-white">Meta-Prompting</p>
              <p className="text-xs text-slate-400">XML Tags, CoT, ReAct, Few-Shot</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2 text-amber-400 mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">Despliegue & Stores</span>
              </div>
              <p className="text-lg font-bold text-white">Producción</p>
              <p className="text-xs text-slate-400">Google Play AAB, 20 Testers, Keystore</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
