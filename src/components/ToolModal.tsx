import React, { useState } from 'react';
import { X, ExternalLink, Copy, Check, Terminal, Sparkles, CheckCircle2, ChevronRight, Zap, BookOpen } from 'lucide-react';
import { AITool } from '../types';

interface ToolModalProps {
  tool: AITool | null;
  onClose: () => void;
}

export const ToolModal: React.FC<ToolModalProps> = ({ tool, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!tool) return null;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(tool.samplePrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-100 my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-start justify-between bg-slate-900/90">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-lg">
              {tool.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                  {tool.badge}
                </span>
                <span className="text-xs text-slate-400 font-mono">by {tool.creator}</span>
              </div>
              <p className="text-sm text-slate-300 mt-0.5">{tool.tagline}</p>
            </div>
          </div>
          <button
            id="close-tool-modal"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold uppercase text-slate-400 mb-2 tracking-wider">
              Visión General
            </h4>
            <p className="text-slate-300 leading-relaxed">{tool.description}</p>
          </div>

          {/* Strengths & Features */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-850 bg-slate-950/50 border border-slate-800/80">
              <h4 className="text-xs font-semibold uppercase text-indigo-400 mb-3 flex items-center space-x-1.5">
                <Zap className="w-3.5 h-3.5" />
                <span>Fortalezas Clave</span>
              </h4>
              <ul className="space-y-2">
                {tool.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-850 bg-slate-950/50 border border-slate-800/80">
              <h4 className="text-xs font-semibold uppercase text-cyan-400 mb-3 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mejores Casos de Uso</span>
              </h4>
              <ul className="space-y-2">
                {tool.bestUseCases.map((useCase, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                    <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Prompt Engineering Tip & Sample Prompt */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Consejo de Prompt Engineering</span>
              </div>
              <button
                id="copy-sample-prompt-btn"
                onClick={handleCopyPrompt}
                className="flex items-center space-x-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium px-2 py-1 rounded bg-indigo-950/60 border border-indigo-800/60 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? '¡Copiado!' : 'Copiar Prompt'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-300 mb-3 italic">"{tool.promptTip}"</p>

            <div className="bg-slate-900 rounded-lg p-3 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto">
              <pre className="whitespace-pre-wrap">{tool.samplePrompt}</pre>
            </div>
          </div>

          {/* Specs & Integration */}
          <div className="flex flex-wrap gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800">
            <div>
              <span className="text-slate-500">Tipo de Integración:</span>{' '}
              <span className="text-slate-200 font-medium">{tool.integrationType}</span>
            </div>
            <div>
              <span className="text-slate-500">Categoría:</span>{' '}
              <span className="text-slate-200 font-medium uppercase">{tool.category}</span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between">
          <a
            href={tool.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline"
          >
            <span>Documentación Oficial</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
