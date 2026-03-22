import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-24 bg-amber-500 relative overflow-hidden">
      {/* Decors */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-400 rounded-full blur-[100px] opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-600 rounded-full blur-[100px] opacity-40 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-8 max-w-4xl mx-auto">
          Não espere seu problema piorar. Fale com um advogado agora.
        </h2>
        
        <p className="text-xl md:text-2xl text-slate-800 font-medium mb-12 max-w-3xl mx-auto leading-relaxed">
          Tome a atitude certa hoje para proteger o seu futuro. Nossa equipe está a postos para o primeiro atendimento.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a 
            href="#contato"
            className="inline-flex justify-center items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-10 py-5 rounded-2xl font-black transition-all text-xl shadow-2xl shadow-[#25D366]/40 hover:-translate-y-1 w-full sm:w-auto group"
          >
            <MessageCircle className="w-8 h-8" />
            <span>WhatsApp – Atendimento Imediato</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
