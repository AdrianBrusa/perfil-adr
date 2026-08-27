import React from 'react';
import { Sparkles, Globe, Linkedin, Mail, Github, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personalData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-xs py-8 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-600/30 flex items-center justify-center text-indigo-400 font-black text-xs">
            AB
          </div>
          <span className="font-semibold text-slate-300">
            {PERSONAL_INFO.name} • Flash Prg Studio
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-slate-400 text-xs">
          <a
            href="https://flashprgstudio.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1 text-slate-300 hover:text-indigo-400 transition-colors font-medium"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>flashprgstudio.com</span>
          </a>
          <span>•</span>
          <a
            href="https://flashprg.com.ar"
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1 text-slate-300 hover:text-cyan-400 transition-colors font-medium"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>flashprg.com.ar</span>
          </a>
          <span>•</span>
          <a
            href="https://linkedin.com/in/adrianbrusa"
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1 text-slate-300 hover:text-blue-400 transition-colors font-medium"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>linkedin.com/in/adrianbrusa</span>
          </a>
          <span>•</span>
          <a
            href="https://github.com/adrianbrusa"
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors font-medium"
          >
            <Github className="w-3.5 h-3.5" />
            <span>github.com/adrianbrusa</span>
          </a>
          <span>•</span>
          <a
            href="mailto:adrianbrusa@gmail.com"
            className="flex items-center space-x-1 text-slate-300 hover:text-slate-100 transition-colors font-medium"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>adrianbrusa@gmail.com</span>
          </a>
        </div>

        <div className="text-slate-500 font-mono text-[11px]">
          Rosario, Argentina • B.S. Systems Analyst
        </div>
      </div>
    </footer>
  );
};
