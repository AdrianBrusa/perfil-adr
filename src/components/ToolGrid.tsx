import React, { useState, useMemo } from 'react';
import { Search, Sparkles, Terminal, Code2, Cpu, Bot, ChevronRight, Copy, Check, ExternalLink, Layers, ArrowUpRight } from 'lucide-react';
import { AI_TOOLS } from '../data/aiTools';
import { AITool, ToolCategory } from '../types';
import { ToolModal } from './ToolModal';

export const ToolGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalTool, setActiveModalTool] = useState<AITool | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories: { id: ToolCategory; label: string }[] = [
    { id: 'all', label: 'Todas (10 Herramientas)' },
    { id: 'ide', label: 'IDEs AI (Cursor, Continue)' },
    { id: 'cli', label: 'Agentes CLI (Claude Code)' },
    { id: 'coding-agent', label: 'Agentes (Roo, Copilot)' },
    { id: 'reasoning-llm', label: 'Razonamiento & LLMs (DeepSeek, GPT, Gemini, Grok)' },
    { id: 'research', label: 'Research (Perplexity)' },
  ];

  const filteredTools = useMemo(() => {
    return AI_TOOLS.filter((tool) => {
      const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.strengths.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyPrompt = (id: string, promptText: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(promptText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="ai-ecosystem-section" className="py-12 bg-slate-950 text-slate-100">
      <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-indigo-950/60 border border-indigo-800/40 text-xs font-semibold text-indigo-300 mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>Matriz de Especialización Técnica</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Ecosistema Integral de IA & Herramientas
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Análisis arquitectónico, mejores casos de uso y prompts optimizados para cada plataforma.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              id="search-tools-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar herramienta, modelo, uso..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Filter categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-850'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => {
            const isCopied = copiedId === tool.id;
            return (
              <div
                key={tool.id}
                id={`card-tool-${tool.id}`}
                onClick={() => setActiveModalTool(tool)}
                className="group relative flex flex-col justify-between p-6 rounded-2xl bg-slate-900/90 border border-slate-800/80 hover:border-indigo-500/50 hover:bg-slate-900 transition-all duration-200 shadow-sm hover:shadow-xl hover:shadow-indigo-950/30 cursor-pointer"
              >
                {/* Card Top */}
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-950/60 border border-indigo-800/60 flex items-center justify-center text-indigo-400 font-bold text-sm group-hover:scale-105 transition-transform">
                        {tool.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                          <span>{tool.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400" />
                        </h3>
                        <p className="text-xs text-slate-400 font-mono">{tool.creator}</p>
                      </div>
                    </div>

                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                      {tool.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">
                    {tool.tagline}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-4">
                    {tool.strengths.slice(0, 2).map((strength, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                        <span className="line-clamp-1">{strength}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prompt Preview Snippet */}
                <div className="mt-2 pt-3 border-t border-slate-800/80">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                      Prompt de Especialista
                    </span>
                    <button
                      id={`copy-btn-${tool.id}`}
                      onClick={(e) => handleCopyPrompt(tool.id, tool.samplePrompt, e)}
                      className="flex items-center space-x-1 text-[11px] text-indigo-400 hover:text-indigo-300 px-1.5 py-0.5 rounded bg-indigo-950/40 border border-indigo-900/60"
                      title="Copiar prompt"
                    >
                      {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{isCopied ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 font-mono text-[11px] text-slate-300 line-clamp-2 border border-slate-850">
                    {tool.samplePrompt}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredTools.length === 0 && (
          <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800">
            <p className="text-slate-400 text-sm">No se encontraron herramientas con los filtros actuales.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-indigo-400 hover:underline font-medium"
            >
              Restablecer filtros
            </button>
          </div>
        )}
      </div>

      {/* Tool Modal View */}
      <ToolModal tool={activeModalTool} onClose={() => setActiveModalTool(null)} />
    </section>
  );
};
