import React from 'react';
import {
  Sparkles,
  User,
  History,
  Globe,
  Bot,
  Wrench,
  FileCode2,
  Mail,
  Menu,
  X,
  Rocket,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personalData';

export type AppTab =
  | 'home'
  | 'about'
  | 'timeline'
  | 'studio'
  | 'ecosystem'
  | 'prompt-studio'
  | 'trades'
  | 'play-store'
  | 'cv'
  | 'contact';

interface HeaderProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems: { id: AppTab; label: string; icon: any }[] = [
    { id: 'home', label: 'Inicio', icon: User },
    { id: 'about', label: 'Acerca de Mí', icon: User },
    { id: 'timeline', label: 'Trayectoria (1990-2026)', icon: History },
    { id: 'studio', label: 'Flash Prg Studio', icon: Globe },
    { id: 'ecosystem', label: 'Ecosistema IA', icon: Bot },
    { id: 'prompt-studio', label: 'Prompt Studio', icon: Sparkles },
    { id: 'trades', label: 'Oficios & Hardware', icon: Wrench },
    { id: 'cv', label: 'CV & Formatos', icon: FileCode2 },
    { id: 'contact', label: 'Contacto', icon: Mail },
  ];

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Profile Tag */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden ring-1 ring-indigo-500/50 shadow-lg shadow-indigo-500/20 bg-slate-900 flex items-center justify-center shrink-0">
              <img
                src="/profile_photo.jpg"
                alt="Adrian Marcelo Brusa"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <span className="font-black text-white text-base">AB</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base sm:text-lg text-white tracking-tight group-hover:text-indigo-300 transition-colors">
                  {PERSONAL_INFO.shortName}
                </span>
                <span className="hidden sm:inline-flex text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Analista de Sistemas
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">Flash Prg Studio • IA Specialist</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-inner'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action on Header */}
          <div className="hidden sm:flex items-center space-x-2">
            <a
              href="https://flashprgstudio.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 px-3 py-2 rounded-lg border border-slate-800 transition-colors flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>flashprgstudio.com</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5 text-indigo-400" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
