import React from 'react';
import { Scale, MessageCircle } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500 rounded-lg">
              <Scale className="h-6 w-6 text-slate-900" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Azevedo & <span className="text-amber-500">Advogados</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#areas" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Áreas de Atuação</a>
            <a href="#sobre" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Por que Nós</a>
            <a href="#depoimentos" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Depoimentos</a>
            <a 
              href="#contato"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-900 px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-amber-500/20"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Fale Conosco</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
