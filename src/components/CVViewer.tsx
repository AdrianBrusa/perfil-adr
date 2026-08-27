import React, { useState, useRef } from 'react';
import {
  FileText,
  Copy,
  Check,
  Download,
  Printer,
  Sparkles,
  Linkedin,
  Palette,
  ExternalLink,
  HelpCircle,
  Briefcase,
  GraduationCap,
  Award,
  Link2,
  Globe,
  Bot,
  Terminal,
  Cpu,
  History,
  FileCode,
  School,
} from 'lucide-react';
import { exportCVToWord } from '../utils/docxExport';
import { LINKEDIN_PROFILE_DATA } from '../data/linkedInContent';
import { JSON_RESUME_DATA } from '../data/jsonResumeData';

interface CVViewerProps {
  cvMarkdown: string;
}

export const CVViewer: React.FC<CVViewerProps> = ({ cvMarkdown }) => {
  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedSectionId, setCopiedSectionId] = useState<string | null>(null);
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'pdf-modern' | 'linkedin' | 'timeline' | 'json' | 'canva-guide' | 'markdown'>('pdf-modern');
  const printableAreaRef = useRef<HTMLDivElement>(null);

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(cvMarkdown);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(JSON_RESUME_DATA, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const handleCopySection = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSectionId(id);
    setTimeout(() => setCopiedSectionId(null), 2000);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  const handleDownloadWord = async () => {
    try {
      setIsExportingDocx(true);
      await exportCVToWord();
    } catch (err) {
      console.error('Error generating docx:', err);
    } finally {
      setIsExportingDocx(false);
    }
  };

  const handleDownloadMarkdown = () => {
    const element = document.createElement('a');
    const file = new Blob([cvMarkdown], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = 'Adrian_Marcelo_Brusa_CV_Analista_Sistemas_AI.md';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadJson = () => {
    const element = document.createElement('a');
    const file = new Blob([JSON.stringify(JSON_RESUME_DATA, null, 2)], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = 'Adrian_Marcelo_Brusa_Resume.json';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <section id="cv-viewer-section" className="py-10 bg-slate-950 text-slate-100 border-t border-slate-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4 mb-6 print:hidden">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-indigo-950/60 border border-indigo-800/40 text-xs font-semibold text-indigo-300 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CV Ejecutivo & Trayectoria (1990 – 2026)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Adrian Marcelo Brusa — CV & Perfil Profesional
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              <strong>Analista de Sistemas</strong> (Inst. Belgrano) • <strong>Ex Docente Informática (33 años)</strong> • <strong>Técnico Mecánico</strong> (E.N.E.T. Nº 10) • Bilingüe (USA) • <strong>Fundador Flash Prg Studio</strong>.
            </p>
          </div>

          {/* Action Quick Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Print / Save as PDF */}
            <button
              id="print-pdf-btn"
              onClick={handlePrintPDF}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Guardar como PDF (Imprimir)</span>
            </button>

            {/* Word DOCX Download */}
            <button
              id="download-word-btn"
              onClick={handleDownloadWord}
              disabled={isExportingDocx}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/20 transition-all cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-blue-200" />
              <span>{isExportingDocx ? 'Generando...' : 'Descargar Word (.docx)'}</span>
            </button>

            {/* JSON Schema */}
            <button
              id="download-json-btn"
              onClick={handleDownloadJson}
              className="flex items-center space-x-2 px-3.5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-lg shadow-amber-600/20 transition-all cursor-pointer"
            >
              <FileCode className="w-4 h-4" />
              <span>Descargar .json</span>
            </button>

            {/* Markdown */}
            <button
              id="copy-md-btn"
              onClick={handleCopyMarkdown}
              className="flex items-center space-x-2 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
            >
              {copiedMd ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
              <span>{copiedMd ? '¡Copiado!' : 'Copiar .md'}</span>
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900/90 border border-slate-800 rounded-2xl mb-6 print:hidden">
          <button
            onClick={() => setActiveSubTab('pdf-modern')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'pdf-modern'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>CV Elegante (A4 / PDF)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('timeline')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'timeline'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Línea de Tiempo (1986 – 2026)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('linkedin')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'linkedin'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Linkedin className="w-4 h-4" />
            <span>Perfil LinkedIn (adrianbrusa)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('json')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'json'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>Formato JSON (JSON Resume)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('canva-guide')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'canva-guide'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Guía Canva Pro</span>
          </button>

          <button
            onClick={() => setActiveSubTab('markdown')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'markdown'
                ? 'bg-slate-700 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Markdown (CV.md)</span>
          </button>
        </div>

        {/* TAB 1: ELEGANT PDF & PRINT VIEW */}
        {activeSubTab === 'pdf-modern' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-start space-x-3 print:hidden">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Formato listo para exportar a PDF:</strong> Haz clic en el botón verde <strong>"Guardar como PDF (Imprimir)"</strong>. Tu CV está formateado con márgenes limpios, tipografía ejecutiva y contraste optimizado.
              </div>
            </div>

            {/* The Elegant CV Paper Sheet */}
            <div
              ref={printableAreaRef}
              id="printable-cv"
              className="bg-white text-slate-900 rounded-2xl shadow-2xl p-8 sm:p-12 font-sans border border-slate-200 max-w-4xl mx-auto"
            >
              {/* Header */}
              <div className="border-b-2 border-slate-800 pb-6 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                      Adrian Marcelo Brusa
                    </h1>
                    <p className="text-indigo-700 font-bold text-sm sm:text-base mt-1">
                      Analista de Sistemas de Computación | Especialista en IA & Prompt Engineer
                    </p>
                  </div>
                  <div className="text-right sm:self-center">
                    <span className="inline-block text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-300">
                      Flash Prg Studio
                    </span>
                  </div>
                </div>

                {/* Contact Line */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-600 mt-4 pt-3 border-t border-slate-100">
                  <span className="font-medium text-slate-800">📍 Rosario, Santa Fe, Argentina (Remoto / Global)</span>
                  <span>•</span>
                  <span className="font-medium text-slate-800">✉️ adrianbrusa@gmail.com</span>
                  <span>•</span>
                  <a href="https://flashprgstudio.com" target="_blank" rel="noreferrer" className="text-indigo-700 font-semibold underline">
                    🌐 flashprgstudio.com
                  </a>
                  <span>•</span>
                  <a href="https://linkedin.com/in/adrianbrusa" target="_blank" rel="noreferrer" className="text-blue-700 font-semibold underline">
                    💼 linkedin.com/in/adrianbrusa
                  </a>
                  <span>•</span>
                  <a href="https://github.com/adrianbrusa" target="_blank" rel="noreferrer" className="text-slate-800 font-semibold underline">
                    🐙 github.com/adrianbrusa
                  </a>
                </div>
              </div>

              {/* Perfil Profesional */}
              <section className="mb-6">
                <h2 className="text-xs font-bold text-indigo-900 uppercase tracking-widest bg-slate-100 px-3 py-1.5 rounded-md mb-3 flex items-center gap-2 border-l-4 border-indigo-600">
                  <span>🚀 Perfil Profesional & Resumen Ejecutivo</span>
                </h2>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed text-justify">
                  <strong>Analista de Sistemas de Computación</strong>, <strong>Técnico Mecánico</strong>, <strong>Ex Docente de Informática (33+ años)</strong> y <strong>Especialista en IA & Prompt Engineering</strong> con más de tres décadas de trayectoria continua en desarrollo de software, robótica, automatización y arquitecturas de sistemas (1990 – 2026). Bilingüe nativo-fluido formado escolarmente en <strong>Los Ángeles, California, EE. UU. (1970–1979)</strong>. Fundador y Director de <strong>Flash Prg Studio</strong>. Experto en la orquestación de agentes autónomos de codificación (<strong>Claude Code, Cursor Composer, Roo Code, Continue</strong>) y modelos de razonamiento avanzado (<strong>DeepSeek R1, OpenAI o1/o3/GPT-4o, Google Gemini 2.0/2.5, Grok-3</strong>). Docente de Informática durante 33 años y 2 meses en <strong>E.E.T. Nº 468 (ex E.N.E.T. Nº 6)</strong> formando a generaciones de profesionales técnicos. Perfil multidisciplinario que articula análisis de sistemas, pedagogía técnica, desarrollo Full-Stack moderno (Next.js, TypeScript), bases de datos SQL y distribución en <strong>Google Play Store</strong>.
                </p>
              </section>

              {/* Stack Tecnológico */}
              <section className="mb-6">
                <h2 className="text-xs font-bold text-indigo-900 uppercase tracking-widest bg-slate-100 px-3 py-1.5 rounded-md mb-3 flex items-center gap-2 border-l-4 border-indigo-600">
                  <span>🛠️ Ecosistema Tecnológico & Especialidad en IA</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                  <div className="space-y-1.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <h3 className="font-bold text-indigo-950 uppercase tracking-wide">Agentes de Código & Modelos de IA</h3>
                    <ul className="space-y-1 text-slate-700">
                      <li><strong>• Agentes Autónomos:</strong> Claude Code (Anthropic CLI), Cursor (Composer & .cursorrules), Roo Code (MCP), Continue Dev y Copilot Workspace.</li>
                      <li><strong>• Razonamiento & LLMs:</strong> DeepSeek (V3 & R1), Gemini 2.0/2.5 Pro (2M tokens), OpenAI (o1, o3-mini, GPT-4o), Grok-3 y Perplexity Deep Research.</li>
                      <li><strong>• Prompt Engineering:</strong> Directivas XML, Chain-of-Thought (CoT), System Prompts (<code className="bg-slate-200 px-1 rounded">AGENTS.md</code>) y tipado estricto JSON Schema.</li>
                    </ul>
                  </div>

                  <div className="space-y-1.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <h3 className="font-bold text-indigo-950 uppercase tracking-wide">Desarrollo Moderno & Cloud (2020 – 2026)</h3>
                    <ul className="space-y-1 text-slate-700">
                      <li><strong>• Frontend & Frameworks:</strong> Next.js, React 19, TypeScript, Tailwind CSS, JavaScript (ES6+).</li>
                      <li><strong>• Backend & Bases de Datos:</strong> Node.js, Python (Flask), PostgreSQL, Supabase, Firebase, SQL Server, MySQL.</li>
                      <li><strong>• Móvil & Cloud:</strong> Google Play Console (App Bundles .aab, Keystores .jks, pruebas 20 testers), Docker, GCP.</li>
                    </ul>
                  </div>

                  <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200 md:col-span-2">
                    <h3 className="font-bold text-indigo-950 uppercase tracking-wide">Trayectoria Histórica en Lenguajes & Robótica (1990 – 2019)</h3>
                    <p className="text-slate-700">
                      <strong>Lenguajes:</strong> C, C#, Python, Delphi, Visual Basic (VB3 a VB6), FoxBase, Basic TI (Texas Instruments). <br />
                      <strong>Robótica & Hardware:</strong> Automatización de robots neumáticos por PC en C/Basic, interfaces electrónicas, domótica y sensores.
                    </p>
                  </div>
                </div>
              </section>

              {/* Experiencia */}
              <section className="mb-6">
                <h2 className="text-xs font-bold text-indigo-900 uppercase tracking-widest bg-slate-100 px-3 py-1.5 rounded-md mb-3 flex items-center gap-2 border-l-4 border-indigo-600">
                  <span>💼 Experiencia Profesional & Proyectos Clave</span>
                </h2>

                <div className="space-y-4">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                      <span className="font-bold text-slate-900">Fundador, Lead Developer & AI Specialist | Flash Prg Studio</span>
                      <span className="text-slate-500 font-medium">flashprgstudio.com | 2020 – Presente</span>
                    </div>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs text-slate-700">
                      <li><strong>2023 – 2026:</strong> Desarrollo de paneles de administración, dashboards SaaS y plataformas construidas con Next.js, TypeScript y Tailwind CSS aceleradas con agentes de IA (Claude Code, Cursor, DeepSeek R1).</li>
                      <li><strong>2025 – 2026:</strong> Lanzamiento de AI Specialist & Prompt Engineering Hub: Plataforma interactiva de estimación de tokens y orquestación multi-herramienta de IA.</li>
                      <li><strong>2022:</strong> Desarrollo de Sistema de Gestión de Criptomonedas y Blockchain con Python y Flask.</li>
                      <li><strong>2021 – 2025:</strong> Creación de sistemas ERP/CRM para gestión contable, inventarios y clientes.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                      <span className="font-bold text-slate-900">Docente de Informática | E.E.T. Nº 468 (ex E.N.E.T. Nº 6)</span>
                      <span className="text-slate-500 font-medium">06/11/1986 – 01/01/2020 (33 años y 2 meses)</span>
                    </div>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs text-slate-700">
                      <li>Cátedra ininterrumpida de programación, algoritmia y sistemas formando a cientos de técnicos e informáticos.</li>
                      <li><strong>1990:</strong> Desarrollo e implementación del sistema informático de orden de méritos para interinatos y suplencias en lenguaje Basic (Texas Instruments).</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                      <span className="font-bold text-slate-900">Ingeniero de Software, Analista de Sistemas & Automatización</span>
                      <span className="text-slate-500 font-medium">Consultoría & Proyectos | 1990 – 2019</span>
                    </div>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs text-slate-700">
                      <li><strong>2012 – 2018:</strong> Sistemas de gestión empresarial en Python (Flask), C# y SQL. Automatización de robot neumático industrial en lenguaje C (2018).</li>
                      <li><strong>1998 – 1999:</strong> Sistemas comerciales para Ciber Clubs y Ciber Cafés (VB y SQL); simulador de autos en Delphi; informatización de robot neumático en C.</li>
                      <li><strong>1994 – 1997:</strong> Sistemas para Mutual La Alianza, Almacenes Alba y sistema computarizado para pistas Scalextric (VB y SQL).</li>
                      <li><strong>1990 – 1993:</strong> Robot neumático controlado por PC en Basic (1993); FoxBase en gestión contable (1991-1992).</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Educación */}
              <section className="mb-4">
                <h2 className="text-xs font-bold text-indigo-900 uppercase tracking-widest bg-slate-100 px-3 py-1.5 rounded-md mb-3 flex items-center gap-2 border-l-4 border-indigo-600">
                  <span>🎓 Educación & Formación Académica</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-700">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <div className="font-bold text-slate-900">Analista de Sistemas (1996)</div>
                    <div className="text-slate-600 text-[11px] mt-0.5">Instituto Belgrano (Rosario, Santa Fe)</div>
                    <div className="text-slate-400 text-[10px]">Equiv. B.S. in Computer Systems Analysis</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <div className="font-bold text-slate-900">Técnico Mecánico (1985)</div>
                    <div className="text-slate-600 text-[11px] mt-0.5">E.N.E.T. Nº 10 - C.O.N.E.T.</div>
                    <div className="text-slate-400 text-[10px]">Máquinas Herramientas</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <div className="font-bold text-slate-900">Escolarización en EE. UU.</div>
                    <div className="text-slate-600 text-[11px] mt-0.5">Lynwood & Paramount, California</div>
                    <div className="text-slate-400 text-[10px]">1970 – 1979 (Bilingüe nativo)</div>
                  </div>
                </div>
              </section>

              {/* Oficios & Idiomas */}
              <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                <div>
                  <strong>Competencias Técnicas Interdisciplinarias:</strong> Electrónica, Robótica, Domótica, Mecánica automotriz, Electricidad, Instalaciones técnicas.
                </div>
                <div className="flex items-center justify-between">
                  <span><strong>Idiomas:</strong> Inglés (Bilingüe / Fluido nativo - 9 años en California, USA) • Español (Nativo).</span>
                  <span className="text-[11px] text-slate-400 font-mono">Actualizado: 2026</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TIMELINE 1986 - 2026 */}
        {activeSubTab === 'timeline' && (
          <div className="space-y-6">
            <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                  <History className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Cronología de Innovación, Docencia & Desarrollo (1986 – 2026)</h3>
                  <p className="text-xs text-slate-400">40 años de trayectoria técnica ininterrumpida de Adrian Marcelo Brusa.</p>
                </div>
              </div>

              {/* Chronological cards */}
              <div className="space-y-3 font-mono text-xs">
                {/* 2025-2026 */}
                <div className="p-4 bg-indigo-950/40 border border-indigo-800/40 rounded-xl">
                  <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-[11px]">2025 – 2026</span>
                  <div className="mt-2 text-slate-200 font-sans">
                    <strong>Flash Prg Studio & Ecosistema IA:</strong> Portal oficial <a href="https://flashprgstudio.com" target="_blank" rel="noreferrer" className="text-indigo-400 underline">flashprgstudio.com</a> y <a href="https://flashprg.com.ar" target="_blank" rel="noreferrer" className="text-indigo-400 underline">flashprg.com.ar</a>. Dashboards SaaS, plataformas interactivas en Next.js, TypeScript y orquestación de agentes de IA (Claude Code, Cursor, DeepSeek R1).
                  </div>
                </div>

                {/* 2023-2024 */}
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold text-[11px]">2023 – 2024</span>
                  <div className="mt-2 text-slate-300 font-sans">
                    <strong>SaaS & Dashboards Empresariales:</strong> Paneles de administración, ERP/CRM en Next.js con JavaScript y TypeScript.
                  </div>
                </div>

                {/* 2021-2022 */}
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="px-2 py-0.5 rounded bg-emerald-700 text-white font-bold text-[11px]">2021 – 2022</span>
                  <div className="mt-2 text-slate-300 font-sans">
                    <strong>Crypto & Python Flask:</strong> Sistema de Gestión de Criptomonedas y Blockchain en Python y Flask; Sistemas de gestión empresarial y webs personales modernas.
                  </div>
                </div>

                {/* 1986 - 2020: DOCENCIA */}
                <div className="p-4 bg-emerald-950/40 border border-emerald-800/40 rounded-xl">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">1986 – 2020 (33 Años y 2 Meses)</span>
                  <div className="mt-2 text-slate-200 font-sans">
                    <strong>Docente de Informática en E.E.T. Nº 468 (ex E.N.E.T. Nº 6):</strong> Desde el 06/11/1986 hasta el 01/01/2020. Cátedra continua formando a generaciones de técnicos e informáticos en lenguajes de programación, algoritmos y sistemas.
                  </div>
                </div>

                {/* 2012-2018 */}
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="px-2 py-0.5 rounded bg-slate-700 text-white font-bold text-[11px]">2012 – 2018</span>
                  <div className="mt-2 text-slate-300 font-sans">
                    <strong>Python, C# & Robótica:</strong> Sistemas de gestión empresarial en C# y Python/Flask con SQL; Automatización de Robot Neumático industrial controlado por PC en lenguaje C (2018).
                  </div>
                </div>

                {/* 1998-1999 */}
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="px-2 py-0.5 rounded bg-purple-800 text-white font-bold text-[11px]">1998 – 1999</span>
                  <div className="mt-2 text-slate-300 font-sans">
                    <strong>Ciber Clubs, Delphi & C:</strong> Sistemas de gestión comercial para Ciber Clubs y Ciber Cafés en Visual Basic y SQL; Juego simulador de carreras en Delphi; Informatización de Robot Neumático en C.
                  </div>
                </div>

                {/* 1994-1997 */}
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="px-2 py-0.5 rounded bg-amber-800 text-white font-bold text-[11px]">1994 – 1997</span>
                  <div className="mt-2 text-slate-300 font-sans">
                    <strong>Visual Basic & SQL:</strong> Sistema para Mutual La Alianza, Sistema para Almacenes Alba, Sistema para pistas de carreras Scalextric. Graduación como Analista de Sistemas en 1996.
                  </div>
                </div>

                {/* 1990-1993 */}
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="px-2 py-0.5 rounded bg-rose-900 text-white font-bold text-[11px]">1990 – 1993</span>
                  <div className="mt-2 text-slate-300 font-sans">
                    <strong>Los Inicios (Basic TI & FoxBase):</strong> Robot Neumático controlado por PC en Basic (1993); Sistemas comerciales en FoxBase (1991-1992); Sistema de suplencias en E.N.E.T. Nº 6 en Texas Instruments Basic (1990).
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LINKEDIN PROFILE OPTIMIZER */}
        {activeSubTab === 'linkedin' && (
          <div className="space-y-6">
            {/* URL Customization Banner */}
            <div className="bg-gradient-to-r from-blue-950/80 to-slate-900 p-6 rounded-2xl border border-blue-800/50 shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
                  <Link2 className="w-6 h-6" />
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">
                      Tu URL Oficial de LinkedIn
                    </h3>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-800/40">
                      ✓ Activa: linkedin.com/in/adrianbrusa
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm">
                    A continuación tienes todos los bloques optimizados (incluyendo tu puesto de <strong>Docente de Informática durante 33 años</strong>) listos para copiar y pegar en tu perfil.
                  </p>
                </div>
              </div>
            </div>

            {/* Sections to copy-paste */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">Contenido listo para copiar y pegar en LinkedIn:</h3>
                <span className="text-xs text-slate-400">Haz clic en "Copiar Texto" en cada bloque</span>
              </div>

              {LINKEDIN_PROFILE_DATA.map((section) => (
                <div
                  key={section.id}
                  className="bg-slate-900 rounded-2xl border border-slate-800 p-5 sm:p-6 transition-all hover:border-slate-700"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-2">
                        <span>{section.title}</span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">{section.description}</p>
                    </div>

                    <button
                      onClick={() => handleCopySection(section.id, section.content)}
                      className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow transition-all cursor-pointer self-start sm:self-auto shrink-0"
                    >
                      {copiedSectionId === section.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                          <span>¡Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar Texto</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                      {section.fieldLabel}
                    </div>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs sm:text-sm text-slate-200 font-sans whitespace-pre-wrap leading-relaxed">
                      {section.content}
                    </div>
                  </div>

                  {section.tips && section.tips.length > 0 && (
                    <div className="mt-3.5 flex items-start gap-2 text-[11px] text-slate-400 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/60">
                      <HelpCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <strong>Consejo estratégico:</strong> {section.tips[0]}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: JSON RESUME SCHEMA */}
        {activeSubTab === 'json' && (
          <div className="space-y-6">
            <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800 mb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <FileCode className="w-5 h-5 text-amber-400" />
                    <h3 className="text-lg font-bold text-white">Esquema Estándar JSON Resume</h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Formato estándar internacional abierto compatible con importadores automáticos de currículum y ATS.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyJson}
                    className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer"
                  >
                    {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                    <span>{copiedJson ? '¡Copiado!' : 'Copiar JSON'}</span>
                  </button>
                  <button
                    onClick={handleDownloadJson}
                    className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar .json</span>
                  </button>
                </div>
              </div>

              {/* Code display */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 overflow-x-auto max-h-[60vh] overflow-y-auto">
                <pre>{JSON.stringify(JSON_RESUME_DATA, null, 2)}</pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: CANVA PRO GUIDE */}
        {activeSubTab === 'canva-guide' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-950/80 to-slate-900 p-6 sm:p-8 rounded-2xl border border-purple-800/50 shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-600/20 text-purple-300 rounded-xl border border-purple-500/30">
                  <Palette className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">
                    Cómo crear tu CV en Canva Pro en 5 minutos
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    Con tu suscripción a <strong>Canva Pro</strong> puedes crear una versión visual impactante usando las secciones que ya estructuramos.
                  </p>
                </div>
              </div>

              {/* Step by step */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center">1</div>
                  <h4 className="font-bold text-sm text-white">Busca la plantilla ideal</h4>
                  <p className="text-xs text-slate-400">
                    En el buscador de Canva escribe: <br />
                    <code className="text-purple-300 font-semibold bg-slate-900 px-1.5 py-0.5 rounded mt-1 inline-block">"Tech Resume Minimalist"</code> o <code className="text-purple-300 font-semibold bg-slate-900 px-1.5 py-0.5 rounded mt-1 inline-block">"Software Engineer CV"</code>.
                  </p>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center">2</div>
                  <h4 className="font-bold text-sm text-white">Pega el texto estructurado</h4>
                  <p className="text-xs text-slate-400">
                    Copia las secciones del tab <strong>"CV Elegante (A4 / PDF)"</strong> o desde <strong>"Markdown"</strong> y reemplaza el texto de la plantilla.
                  </p>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center">3</div>
                  <h4 className="font-bold text-sm text-white">Descarga en PDF Estándar</h4>
                  <p className="text-xs text-slate-400">
                    Haz clic en <strong>Compartir &gt; Descargar</strong> y elige <strong className="text-white">"PDF Estándar"</strong> para que los enlaces a <em>flashprgstudio.com</em> y tu <em>LinkedIn</em> sean clickeables.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: RAW MARKDOWN */}
        {activeSubTab === 'markdown' && (
          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-slate-300 font-medium">CV.md</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleDownloadMarkdown}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] cursor-pointer"
                >
                  Descargar archivo .md
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-slate-950 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto leading-relaxed max-h-[75vh] overflow-y-auto selection:bg-indigo-600 selection:text-white">
              <pre className="whitespace-pre-wrap">{cvMarkdown}</pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
