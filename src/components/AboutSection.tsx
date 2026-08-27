import React from 'react';
import {
  GraduationCap,
  Award,
  School,
  Globe,
  Clock,
  CheckCircle2,
  BookOpen,
  Cpu,
  Sparkles,
  MapPin,
  Calendar,
} from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA } from '../data/personalData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-section" className="py-12 bg-slate-950 text-slate-100 border-b border-slate-850">
      <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-700/50 text-indigo-300 text-xs font-semibold">
            <School className="w-3.5 h-3.5" />
            <span>Perfil, Formación & Trayectoria Académica</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Acerca de Adrian Marcelo Brusa
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Una trayectoria única que integra ingeniería de sistemas, tres décadas de docencia pedagógica, bilingüismo de cuna en Estados Unidos y especialización en IA de última generación.
          </p>
        </div>

        {/* Bio Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Story (8 cols) */}
          <div className="lg:col-span-7 space-y-5 bg-slate-900/80 rounded-2xl border border-slate-800 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-800">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden ring-2 ring-indigo-500/60 shadow-lg shadow-indigo-600/30 bg-slate-950 shrink-0">
                <img
                  src="/profile_photo.jpg"
                  alt="Adrian Marcelo Brusa"
                  className="w-full h-full object-cover object-center"
                  onError={(e) => { e.currentTarget.src = '/profile.png'; }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <span>Resumen Ejecutivo & Filosofía Profesional</span>
                </h3>
                <p className="text-xs text-indigo-400 font-semibold mt-0.5">Adrian Marcelo Brusa • Analista de Sistemas de Computación</p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed text-justify">
              <p>
                Nacido el <strong>24 de junio de 1966</strong> en Rosario, Santa Fe, Argentina. Vivió y se formó escolarmente en <strong>Los Ángeles, California, EE. UU.</strong> entre 1970 y 1979 (Lincoln Elementary School en Lynwood y Our Lady of the Rosary Junior High School en Paramount), alcanzando un <strong>dominio bilingüe nativo del idioma inglés</strong>.
              </p>
              <p>
                Graduado como <strong>Técnico Mecánico en Máquinas Herramientas</strong> en 1985 (E.N.E.T. Nº 10 - C.O.N.E.T.), cursó <strong>Ingeniería en Sistemas de Información</strong> en la <strong>UTN Facultad Regional Rosario</strong> (1986–1988: formación profunda en Pascal, Cobol y C) y se graduó como <strong>Analista de Sistemas de Computación</strong> en 1996 (Instituto Belgrano).
              </p>
              <p>
                <strong>Pionero autodidacta desde 1985:</strong> En su época de estudiante secundario, sin saber programar previamente y con el manual de fábrica de la máquina como única guía, logró dar vida y animar mediante Sprites por hardware el ciclo de un motor de dos tiempos en una <strong>Texas Instruments TI-99/4A</strong> con <strong>TI Extended BASIC</strong> y almacenamiento en cinta de casete de audio.
              </p>
              <p>
                Dedicó <strong>33 años y 2 meses continuos a la docencia técnica en Informática</strong> (desde noviembre de 1986 hasta enero de 2020) en la <strong>E.E.T. Nº 468</strong> (ex E.N.E.T. Nº 6), formando a generaciones enteras de programadores en algoritmos, estructuras de datos, lógica de control y sistemas informáticos.
              </p>
              <p>
                Actualmente es Fundador y Director de <strong>Flash Prg Studio</strong> (<a href="https://flashprgstudio.com" target="_blank" rel="noreferrer" className="text-indigo-400 underline font-semibold">flashprgstudio.com</a>), donde lidera el desarrollo de plataformas SaaS modernas (Next.js, TypeScript), dashboards interactivos, arquitecturas en la nube y la aceleración de software mediante agentes de IA de última generación (Claude Code, Cursor Composer, Roo Code, DeepSeek R1, GPT-4o, Gemini 2.5).
              </p>
            </div>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs">
              <div className="flex items-start space-x-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Analista de Sistemas</strong> con equivalencia internacional B.S.</span>
              </div>
              <div className="flex items-start space-x-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>33+ años</strong> de cátedra docente ininterrumpida</span>
              </div>
              <div className="flex items-start space-x-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Bilingüe Nativo</strong> (9 años en Los Ángeles, CA, USA)</span>
              </div>
              <div className="flex items-start space-x-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Especialista en IA</strong> & Prompt Engineering de precisión</span>
              </div>
            </div>
          </div>

          {/* Key Facts Card (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Teaching Badge Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-950 border border-indigo-800/50 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-2.5 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded-md border border-amber-800/40">
                  1986 – 2020 (33 Años)
                </span>
              </div>
              <h4 className="text-lg font-bold text-white">Trayectoria Docente Destacada</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Profesor titular de cátedras de Informática en <strong>E.E.T. Nº 468 (ex E.N.E.T. Nº 6)</strong> durante 33 años y 2 meses. En 1990 programó el sistema de orden de méritos para interinatos y suplencias institucionales en Basic Texas Instruments.
              </p>
            </div>

            {/* Bilingual Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/50 via-slate-900 to-slate-950 border border-emerald-800/40 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-2.5 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                  <Globe className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-800/40">
                  California, USA (1970–1979)
                </span>
              </div>
              <h4 className="text-lg font-bold text-white">Bilingüe Inglés Nativo-Fluido</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Infancia y educación elemental y media en <strong>Lynwood y Paramount (Los Ángeles, California)</strong>. Capacidad de comunicación técnica y negociación fluida con clientes y equipos internacionales en EE. UU. y el mundo.
              </p>
            </div>
          </div>
        </div>

        {/* Official Education Cards */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            <span>Títulos & Formación Académica</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EDUCATION_DATA.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-all shadow-lg"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-indigo-300 bg-indigo-950/80 px-2.5 py-1 rounded-md border border-indigo-800/40">
                      {item.yearOrPeriod}
                    </span>
                    {item.badge && (
                      <span className="text-[11px] font-semibold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-white leading-snug">{item.degree}</h4>
                  <p className="text-xs font-semibold text-indigo-400">{item.institution}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center space-x-1.5 text-[11px] text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
