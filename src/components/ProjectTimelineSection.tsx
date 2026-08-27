import React, { useState } from 'react';
import {
  History,
  Search,
  Bot,
  Briefcase,
  Cpu,
  GraduationCap,
  Sparkles,
  ExternalLink,
  Code2,
  Filter,
} from 'lucide-react';
import { TIMELINE_DATA, TimelineItem } from '../data/personalData';

export const ProjectTimelineSection: React.FC = () => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredItems = TIMELINE_DATA.filter((item) => {
    const matchesCategory =
      filterCategory === 'all' ||
      (filterCategory === 'ai-saas' && item.category === 'ai-saas') ||
      (filterCategory === 'teaching' && item.category === 'teaching') ||
      (filterCategory === 'enterprise' && item.category === 'enterprise') ||
      (filterCategory === 'robotics' && item.category === 'robotics') ||
      (filterCategory === 'education' && (item.category === 'education' || item.category === 'teaching'));

    const matchesSearch =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.year.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="timeline-section" className="py-12 bg-slate-950 text-slate-100 border-b border-slate-850">
      <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-700/50 text-amber-300 text-xs font-semibold mb-2">
              <History className="w-3.5 h-3.5" />
              <span>Cronología Histórica Completa (1985 – 2026)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              41 Años de Trayectoria & Proyectos
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
              Desde el génesis autodidacta con Sprites en TI-99/4A, Pascal, Cobol y C en la UTN, sistemas comerciales y robótica, hasta dashboards SaaS y orquestación de agentes de IA en Next.js.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar proyecto o tecnología..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900/80 border border-slate-800 rounded-2xl">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterCategory === 'all'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            Todos ({TIMELINE_DATA.length})
          </button>

          <button
            onClick={() => setFilterCategory('ai-saas')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterCategory === 'ai-saas'
                ? 'bg-cyan-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Era IA & SaaS (2020 – 2026)</span>
          </button>

          <button
            onClick={() => setFilterCategory('teaching')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterCategory === 'teaching'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Docencia Técnica (33 Años)</span>
          </button>

          <button
            onClick={() => setFilterCategory('enterprise')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterCategory === 'enterprise'
                ? 'bg-amber-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Sistemas Empresariales & SQL</span>
          </button>

          <button
            onClick={() => setFilterCategory('robotics')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterCategory === 'robotics'
                ? 'bg-purple-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Robótica & Ciber Clubs</span>
          </button>
        </div>

        {/* Timeline List / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.map((item) => {
            const isAI = item.category === 'ai-saas';
            const isTeaching = item.category === 'teaching';
            const isRobotics = item.category === 'robotics';

            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-all hover:scale-[1.01] ${
                  isAI
                    ? 'bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-950 border-indigo-800/50 shadow-lg shadow-indigo-950/20'
                    : isTeaching
                    ? 'bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border-emerald-800/50 shadow-lg shadow-emerald-950/20'
                    : isRobotics
                    ? 'bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-950 border-purple-800/50'
                    : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md border ${
                        isAI
                          ? 'bg-indigo-900/80 text-cyan-300 border-indigo-700/60'
                          : isTeaching
                          ? 'bg-emerald-900/80 text-emerald-300 border-emerald-700/60'
                          : isRobotics
                          ? 'bg-purple-900/80 text-purple-300 border-purple-700/60'
                          : 'bg-slate-800 text-amber-300 border-slate-700'
                      }`}
                    >
                      {item.periodLabel ? `${item.year} (${item.periodLabel})` : item.year}
                    </span>

                    {item.clientOrOrg && (
                      <span className="text-[11px] font-semibold text-slate-400">
                        {item.clientOrOrg}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify">
                    {item.description}
                  </p>

                  {/* Highlights if any */}
                  {item.highlights && (
                    <ul className="space-y-1 text-xs text-slate-400 pl-4 list-disc border-l-2 border-slate-800">
                      {item.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Tech Pills */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                  {item.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] font-medium text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="p-8 text-center bg-slate-900 rounded-2xl border border-slate-800 text-slate-400 text-sm">
            No se encontraron proyectos con ese criterio de búsqueda.
          </div>
        )}
      </div>
    </section>
  );
};
