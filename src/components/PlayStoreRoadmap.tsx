import React, { useState } from 'react';
import { Rocket, CheckCircle2, Circle, Clock, ShieldAlert, Key, Smartphone, FileText, Users, ArrowRight, ExternalLink, Copy, Check } from 'lucide-react';
import { PLAY_STORE_STEPS } from '../data/playStoreGuide';

export const PlayStoreRoadmap: React.FC = () => {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({
    'console-account': false,
    'app-bundling': false,
    'store-listing': false,
    'policies-safety': false,
    'closed-testing': false,
    'production-review': false,
  });

  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const toggleStep = (id: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / PLAY_STORE_STEPS.length) * 100);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section id="play-store-section" className="py-12 bg-slate-950 text-slate-100 border-t border-slate-800/80">
      <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/40 text-xs font-semibold text-emerald-300 mb-2">
              <Rocket className="w-3.5 h-3.5" />
              <span>Ruta de Publicación Android</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Guía de Despliegue en Google Play Store
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Roadmap interactivo paso a paso para compilar, firmar, certificar y publicar tu aplicación en la Play Store.
            </p>
          </div>

          {/* Progress Tracker */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl w-full md:w-80">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-slate-300">Progreso de Publicación</span>
              <span className="font-bold text-emerald-400">{completedCount} de {PLAY_STORE_STEPS.length} ({progressPercent}%)</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Essential CLI Snippet: Keystore */}
        <div className="mb-8 p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <Key className="w-4 h-4" />
              <span>Comando Esencial: Generación de Keystore de Firma</span>
            </div>
            <button
              onClick={() =>
                handleCopy(
                  'keytool -genkey -v -keystore my-upload-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias',
                  'keystore'
                )
              }
              className="flex items-center space-x-1.5 text-xs text-indigo-400 hover:text-indigo-300 px-2.5 py-1 rounded bg-indigo-950/60 border border-indigo-800/60"
            >
              {copiedCmd === 'keystore' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCmd === 'keystore' ? '¡Copiado!' : 'Copiar Comando'}</span>
            </button>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-emerald-300 overflow-x-auto border border-slate-850">
            <code>keytool -genkey -v -keystore my-upload-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias</code>
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-6">
          {PLAY_STORE_STEPS.map((step) => {
            const isCompleted = !!completedSteps[step.id];
            return (
              <div
                key={step.id}
                id={`play-step-${step.id}`}
                className={`p-6 rounded-2xl border transition-all ${
                  isCompleted
                    ? 'bg-slate-900/40 border-emerald-500/40'
                    : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start space-x-4">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className={`mt-1 p-1 rounded-lg transition-colors cursor-pointer ${
                        isCompleted
                          ? 'text-emerald-400 bg-emerald-950/80 border border-emerald-700/60'
                          : 'text-slate-500 hover:text-slate-300 bg-slate-950 border border-slate-800'
                      }`}
                      title={isCompleted ? 'Marcar como pendiente' : 'Marcar como completado'}
                    >
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                    </button>

                    <div className="space-y-3">
                      <div>
                        <h3 className={`text-base sm:text-lg font-bold ${isCompleted ? 'text-emerald-300' : 'text-white'}`}>
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-300 mt-0.5">{step.description}</p>
                      </div>

                      {/* Detailed bullets */}
                      <div className="space-y-1.5">
                        {step.details.map((detail, idx) => (
                          <div key={idx} className="flex items-start space-x-2 text-xs text-slate-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0 mt-1.5" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>

                      {/* Requirements Tags */}
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <span className="text-[11px] font-semibold text-slate-400">Requisitos:</span>
                        {step.requirements.map((req, i) => (
                          <span
                            key={i}
                            className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300"
                          >
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <span className={`hidden sm:inline-flex text-xs px-2.5 py-1 rounded-full font-semibold ${
                    isCompleted
                      ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {isCompleted ? 'Completado' : 'Pendiente'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* External link to Google Play Console */}
        <div className="mt-8 text-center">
          <a
            href="https://play.google.com/console"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-600/20 transition-all"
          >
            <span>Ir a Google Play Console Oficial</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
