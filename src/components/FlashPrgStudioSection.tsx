import React from 'react';
import {
  Globe,
  Sparkles,
  ExternalLink,
  Bot,
  Terminal,
  Code2,
  Rocket,
  ShieldCheck,
  Zap,
  ArrowRight,
  Layers,
} from 'lucide-react';

interface FlashPrgStudioSectionProps {
  onOpenPromptStudio?: () => void;
  onOpenPlayStore?: () => void;
  onOpenTools?: () => void;
}

export const FlashPrgStudioSection: React.FC<FlashPrgStudioSectionProps> = ({
  onOpenPromptStudio,
  onOpenPlayStore,
  onOpenTools,
}) => {
  return (
    <section id="flashprg-studio-section" className="py-12 bg-slate-950 text-slate-100 border-b border-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-indigo-950/90 via-slate-900 to-cyan-950/70 rounded-3xl border border-indigo-800/50 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-3xl space-y-5">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-900/80 border border-indigo-700/60 text-indigo-300 text-xs font-semibold">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>Estudio de Desarrollo & Soluciones Digitales</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Flash Prg Studio
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed text-justify">
              Fundado y dirigido por <strong>Adrian Marcelo Brusa</strong>. Estudio especializado en la construcción de plataformas web de última generación, aplicaciones SaaS AI-Native, dashboards empresariales a medida y flujos acelerados de desarrollo de software utilizando agentes autónomos y modelos de razonamiento profundo.
            </p>

            {/* Links & CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://flashprgstudio.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
              >
                <span>Visitar flashprgstudio.com</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href="https://flashprg.com.ar"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <span>Visitar flashprg.com.ar</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Pillars / Solutions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Desarrollo AI-Native 10x</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Integración de agentes de código autónomos (Claude Code CLI, Cursor Composer, Roo Code MCP y Continue Dev) para multiplicar la velocidad de entrega y la calidad de software.
            </p>
            {onOpenTools && (
              <button
                onClick={onOpenTools}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer pt-2"
              >
                <span>Ver stack de 10 herramientas de IA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Dashboards SaaS, ERP & CRM</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Desarrollo de paneles de administración y arquitecturas escalables construidas con Next.js, React 19, TypeScript, Tailwind CSS, PostgreSQL y Supabase.
            </p>
            {onOpenPromptStudio && (
              <button
                onClick={onOpenPromptStudio}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer pt-2"
              >
                <span>Abrir Prompt Studio interactivo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Rocket className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Google Play & Mobile Store</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Ciclo de vida completo para publicación de aplicaciones móviles: Android App Bundles (.aab), Keystores criptográficos (.jks), pruebas cerradas de 20 testers y optimización ASO.
            </p>
            {onOpenPlayStore && (
              <button
                onClick={onOpenPlayStore}
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer pt-2"
              >
                <span>Ver guía de Google Play Console</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
