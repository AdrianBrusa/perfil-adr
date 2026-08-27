import React, { useState, useEffect } from 'react';
import { Header, AppTab } from './components/Header';
import { PersonalHero } from './components/PersonalHero';
import { AboutSection } from './components/AboutSection';
import { ProjectTimelineSection } from './components/ProjectTimelineSection';
import { FlashPrgStudioSection } from './components/FlashPrgStudioSection';
import { SkillsTradesSection } from './components/SkillsTradesSection';
import { ContactSection } from './components/ContactSection';
import { ToolGrid } from './components/ToolGrid';
import { PromptStudio } from './components/PromptStudio';
import { PlayStoreRoadmap } from './components/PlayStoreRoadmap';
import { WorkflowsSection } from './components/WorkflowsSection';
import { CVViewer } from './components/CVViewer';
import { CV_MARKDOWN_CONTENT } from './data/cvContent';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');

  // Scroll to top whenever tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* TAB 1: HOME (PORTADA COMPLETA DEL SITIO PERSONAL) */}
        {activeTab === 'home' && (
          <div className="space-y-0">
            <PersonalHero onNavigate={setActiveTab} />
            <AboutSection />
            <FlashPrgStudioSection
              onOpenTools={() => setActiveTab('ecosystem')}
              onOpenPromptStudio={() => setActiveTab('prompt-studio')}
              onOpenPlayStore={() => setActiveTab('play-store')}
            />
            <ProjectTimelineSection />
            <SkillsTradesSection />
            <ContactSection />
          </div>
        )}

        {/* TAB 2: ACERCA DE MÍ & EDUCACIÓN */}
        {activeTab === 'about' && (
          <div>
            <PersonalHero onNavigate={setActiveTab} />
            <AboutSection />
            <SkillsTradesSection />
            <ContactSection />
          </div>
        )}

        {/* TAB 3: TRAYECTORIA Y PROYECTOS (1986–2026) */}
        {activeTab === 'timeline' && (
          <div>
            <div className="bg-slate-900/60 py-6 border-b border-slate-800">
              <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Cronología de Proyectos & Desarrollo</h1>
                  <p className="text-xs sm:text-sm text-slate-400">Trayectoria ininterrumpida de 1986 a 2026</p>
                </div>
                <button
                  onClick={() => setActiveTab('cv')}
                  className="self-start sm:self-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Ver Formato CV Completo
                </button>
              </div>
            </div>
            <ProjectTimelineSection />
            <FlashPrgStudioSection
              onOpenTools={() => setActiveTab('ecosystem')}
              onOpenPromptStudio={() => setActiveTab('prompt-studio')}
              onOpenPlayStore={() => setActiveTab('play-store')}
            />
            <ContactSection />
          </div>
        )}

        {/* TAB 4: FLASH PRG STUDIO */}
        {activeTab === 'studio' && (
          <div>
            <FlashPrgStudioSection
              onOpenTools={() => setActiveTab('ecosystem')}
              onOpenPromptStudio={() => setActiveTab('prompt-studio')}
              onOpenPlayStore={() => setActiveTab('play-store')}
            />
            <WorkflowsSection />
            <PlayStoreRoadmap />
            <ContactSection />
          </div>
        )}

        {/* TAB 5: ECOSISTEMA DE IA (10 HERRAMIENTAS) */}
        {activeTab === 'ecosystem' && (
          <div>
            <ToolGrid />
            <WorkflowsSection />
            <PromptStudio />
            <PlayStoreRoadmap />
            <ContactSection />
          </div>
        )}

        {/* TAB 6: PROMPT STUDIO */}
        {activeTab === 'prompt-studio' && (
          <div>
            <PromptStudio />
            <ToolGrid />
            <ContactSection />
          </div>
        )}

        {/* TAB 7: HABILIDADES & OFICIOS TÉCNICOS */}
        {activeTab === 'trades' && (
          <div>
            <SkillsTradesSection />
            <ProjectTimelineSection />
            <ContactSection />
          </div>
        )}

        {/* TAB 8: GOOGLE PLAY STORE ROADMAP */}
        {activeTab === 'play-store' && (
          <div>
            <PlayStoreRoadmap />
            <FlashPrgStudioSection
              onOpenTools={() => setActiveTab('ecosystem')}
              onOpenPromptStudio={() => setActiveTab('prompt-studio')}
              onOpenPlayStore={() => setActiveTab('play-store')}
            />
            <ContactSection />
          </div>
        )}

        {/* TAB 9: CV & FORMATOS (WORD, MD, PDF, LINKEDIN) */}
        {activeTab === 'cv' && (
          <div>
            <CVViewer cvMarkdown={CV_MARKDOWN_CONTENT} />
            <ContactSection />
          </div>
        )}

        {/* TAB 10: CONTACTO */}
        {activeTab === 'contact' && (
          <div>
            <ContactSection />
            <AboutSection />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
