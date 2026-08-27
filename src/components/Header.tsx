import React, { useState } from 'react';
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
  ExternalLink,
  ChevronRight,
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Inicio', icon: User },
    { id: 'about', label: 'Acerca', icon: User },
    { id: 'timeline', label: 'Trayectoria', icon: History },
    { id: 'studio', label: 'Studio', icon: Globe },
    { id: 'ecosystem', label: 'Ecosistema IA', icon: Bot },
    { id: 'prompt-studio', label: 'Prompt Studio', icon: Sparkles },
    { id: 'trades', label: 'Hardware', icon: Wrench },
    { id: 'cv', label: 'CV', icon: FileCode2 },
    { id: 'contact', label: 'Contacto', icon: Mail },
  ];

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-md">
      <div className="w-[90%] max-w-[94vw] mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-between h-16 sm:h-18 flex-nowrap gap-2">
          
          {/* Brand & Profile Section */}
          <div
            id="header-brand"
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
            onClick={() => {
              setActiveTab('home');
              setMobileMenuOpen(false);
            }}
          >
            <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-indigo-500/70 shadow-sm bg-slate-900 shrink-0">
              <img
                src="/profile_photo.jpg"
                alt="Adrian Marcelo Brusa"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-200"
                onError={(e) => { e.currentTarget.src = '/profile.png'; }}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm sm:text-base text-white tracking-tight group-hover:text-indigo-300 transition-colors whitespace-nowrap">
                  Adrian Marcelo Brusa
                </span>
                <span className="hidden 2xl:inline-flex text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 whitespace-nowrap">
                  Analista de Sistemas
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono whitespace-nowrap leading-none mt-0.5">
                Flash Prg Studio • IA Specialist
              </p>
            </div>
          </div>

          {/* Desktop Navigation (XL & 2XL screens: 1280px+) */}
          <nav className="hidden xl:flex items-center space-x-1 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/50 shadow-inner'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action on Header */}
          <div className="flex items-center space-x-2 shrink-0">
            <a
              id="header-external-link"
              href="https://flashprgstudio.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 px-3 py-2 rounded-xl border border-slate-800 transition-all flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="hidden sm:inline">flashprgstudio.com</span>
              <ExternalLink className="w-3 h-3 text-slate-400 hidden sm:inline" />
            </a>

            {/* Mobile / Tablet menu toggle button (Visible below xl: <1280px) */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-800 cursor-pointer transition-colors"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-950/98 border-b border-slate-800 px-4 pt-3 pb-6 space-y-1 shadow-2xl backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
            Secciones del Sitio
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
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
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/50'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/80'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              );
            })}
          </div>

          <div className="pt-3 mt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 px-2">
            <span>Adrian Marcelo Brusa • 1990–2026</span>
            <a
              href="https://flashprgstudio.com"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-400 hover:underline font-semibold"
            >
              flashprgstudio.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
