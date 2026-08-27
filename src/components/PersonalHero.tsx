import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Bot,
  Terminal,
  Cpu,
  GraduationCap,
  Briefcase,
  Globe,
  Linkedin,
  Github,
  Mail,
  ArrowRight,
  Download,
  FileCode,
  ShieldCheck,
  Languages,
  Camera,
  Check,
  Maximize2,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personalData';
import { exportCVToWord } from '../utils/docxExport';

interface PersonalHeroProps {
  onNavigate: (tab: 'home' | 'timeline' | 'studio' | 'ecosystem' | 'trades' | 'cv' | 'contact') => void;
}

export const PersonalHero: React.FC<PersonalHeroProps> = ({ onNavigate }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [photoSrc, setPhotoSrc] = useState<string>('/profile_photo.jpg');
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedPhoto = localStorage.getItem('adrian_custom_profile_photo');
    if (savedPhoto) {
      setPhotoSrc(savedPhoto);
    }
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setPhotoSrc(result);
          try {
            localStorage.setItem('adrian_custom_profile_photo', result);
          } catch (err) {
            console.warn('Could not save to localStorage due to size limit', err);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownloadDocx = async () => {
    try {
      setIsExporting(true);
      await exportCVToWord();
    } catch (e) {
      console.error(e);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section id="personal-hero" className="relative overflow-hidden pt-8 pb-14 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800/80 text-slate-100">
      {/* Photo Modal */}
      {showPhotoModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl text-center">
            <button
              onClick={() => setShowPhotoModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-white">Foto de Perfil Oficial</h3>
            <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-2 border-indigo-500/50 shadow-xl">
              <img
                src={photoSrc}
                alt="Adrian Marcelo Brusa"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-xs text-slate-400">
              Adrian Marcelo Brusa • Analista de Sistemas & Especialista en IA
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
              >
                <Camera className="w-4 h-4" />
                <span>Cargar otra foto desde PC</span>
              </button>
              <button
                onClick={() => setShowPhotoModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input for uploading custom Adr.jpg */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
      />

      {/* Glow overlays */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-[300px] h-[300px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
          
          {/* Main Info Left Column */}
          <div className="flex-1 text-center lg:text-left space-y-5">
            {/* Badges bar */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-700/50 text-indigo-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Sitio Web Oficial & Portafolio</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 text-xs font-semibold">
                <Languages className="w-3.5 h-3.5 text-emerald-400" />
                <span>Bilingüe Nativo (USA 1970–1979)</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-700/50 text-amber-300 text-xs font-semibold">
                <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                <span>33 Años Docente de Informática</span>
              </span>
            </div>

            {/* Title & Name */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none">
                {PERSONAL_INFO.name}
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">
                Analista de Sistemas de Computación | Especialista en IA & Prompt Engineer
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-400">
                Fundador & Lead Developer en <a href="https://flashprgstudio.com" target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 underline font-bold">Flash Prg Studio</a>
              </p>
            </div>

            {/* Short Bio */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl text-justify lg:text-left">
              Más de <strong>36 años de trayectoria ininterrumpida (1990 – 2026)</strong> en arquitectura de software, bases de datos, robótica y docencia técnica. Especializado en el desarrollo de plataformas SaaS modernas (Next.js, TypeScript) y la orquestación de agentes autónomos de código y modelos de razonamiento profundo (Claude Code, Cursor, DeepSeek R1, GPT-4o, Gemini 2.5).
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                id="hero-explore-timeline-btn"
                onClick={() => onNavigate('timeline')}
                className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <Briefcase className="w-4 h-4" />
                <span>Ver Trayectoria (1990–2026)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-explore-studio-btn"
                onClick={() => onNavigate('studio')}
                className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-bold text-sm transition-all cursor-pointer"
              >
                <Globe className="w-4 h-4 text-cyan-400" />
                <span>Flash Prg Studio</span>
              </button>

              <button
                id="hero-download-docx-btn"
                onClick={handleDownloadDocx}
                disabled={isExporting}
                className="flex items-center space-x-2 px-4 py-3 rounded-xl bg-blue-600/80 hover:bg-blue-600 text-white text-sm font-semibold border border-blue-500/40 transition-all cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4 h-4 text-blue-200" />
                <span>{isExporting ? 'Generando...' : 'Descargar CV Word (.docx)'}</span>
              </button>

              <button
                id="hero-view-cv-btn"
                onClick={() => onNavigate('cv')}
                className="flex items-center space-x-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-sm font-semibold transition-all cursor-pointer"
              >
                <FileCode className="w-4 h-4 text-amber-400" />
                <span>Ver CV / Formatos</span>
              </button>
            </div>

            {/* Social & Contact Bar */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3 text-xs text-slate-400 border-t border-slate-800/80">
              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1.5 text-slate-300 hover:text-blue-400 transition-colors font-medium"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>linkedin.com/in/adrianbrusa</span>
              </a>

              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1.5 text-slate-300 hover:text-white transition-colors font-medium"
              >
                <Github className="w-4 h-4 text-slate-300" />
                <span>github.com/adrianbrusa</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="flex items-center space-x-1.5 text-slate-300 hover:text-indigo-400 transition-colors font-medium"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>{PERSONAL_INFO.contact.email}</span>
              </a>

              <span className="text-slate-500">📍 Rosario, Santa Fe, Argentina</span>
            </div>
          </div>

          {/* Right Profile Card with Photo */}
          <div className="w-full lg:w-96 shrink-0">
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-2xl space-y-5 relative overflow-hidden backdrop-blur-sm">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Avatar & Header with Photo */}
              <div className="flex items-center space-x-4">
                <div className="relative group">
                  <div
                    onClick={() => setShowPhotoModal(true)}
                    className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-indigo-500/60 shadow-lg shadow-indigo-600/30 cursor-pointer relative bg-slate-950"
                  >
                    <img
                      src={photoSrc}
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        // Fallback if image fails
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                  {/* Upload photo button */}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    title="Cambiar foto de perfil"
                    className="absolute -bottom-1.5 -right-1.5 p-1.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-md ring-2 ring-slate-900 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white leading-tight">{PERSONAL_INFO.name}</h3>
                  <p className="text-xs text-indigo-400 font-semibold mt-0.5">Analista de Sistemas & IA Lead</p>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">Flash Prg Studio</p>
                  <div className="mt-1 flex items-center space-x-1.5 text-[11px] text-emerald-400 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Disponible para proyectos</span>
                  </div>
                </div>
              </div>

              {/* Verified Credentials Pills */}
              <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                <div className="flex items-start space-x-2.5 p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                  <GraduationCap className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-200">Analista de Sistemas de Computación</strong>
                    <div className="text-[11px] text-slate-400">Instituto Belgrano (1996)</div>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5 p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                  <Briefcase className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-200">33 Años Docente de Informática</strong>
                    <div className="text-[11px] text-slate-400">E.E.T. Nº 468 / E.N.E.T. Nº 6 (1986–2020)</div>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5 p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                  <Cpu className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-200">Técnico Mecánico en Máquinas Herramientas</strong>
                    <div className="text-[11px] text-slate-400">E.N.E.T. Nº 10 - C.O.N.E.T. (1985)</div>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5 p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                  <Globe className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-200">Bilingüe Inglés Nativo</strong>
                    <div className="text-[11px] text-slate-400">California, EE. UU. (1970–1979)</div>
                  </div>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-center">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-lg font-black text-indigo-400">36+ Años</span>
                  <p className="text-[10px] text-slate-400">Software & Sistemas</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-lg font-black text-emerald-400">33+ Años</span>
                  <p className="text-[10px] text-slate-400">Docente Técnico</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
