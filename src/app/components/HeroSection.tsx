import React from 'react';
import { ShieldAlert, ArrowRight, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1635845080335-dcfe06a0fcf1"
          alt="Law Firm Background"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 mb-8">
              <ShieldAlert className="w-5 h-5" />
              <span className="text-sm font-semibold tracking-wide uppercase">Assessoria Jurídica de Excelência</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Precisa de um advogado especializado? <span className="text-amber-500 block mt-2">Proteja seus direitos agora.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-xl">
              Atendimento rápido e profissional para resolver seu problema jurídico com segurança e eficiência. Nossa equipe está pronta para te defender.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contato"
                className="inline-flex justify-center items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-xl font-bold transition-all text-lg shadow-lg shadow-[#25D366]/20 group"
              >
                <MessageCircle className="w-6 h-6" />
                <span>Falar no WhatsApp</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contato"
                className="inline-flex justify-center items-center gap-2 bg-transparent hover:bg-slate-800 text-white border-2 border-slate-700 hover:border-slate-600 px-8 py-4 rounded-xl font-bold transition-all text-lg"
              >
                Agendar Consulta
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-slate-400 text-sm font-medium">
              <div className="flex -space-x-2">
                <ImageWithFallback src="https://images.unsplash.com/photo-1562944567-de8d41d876fe" alt="Client" className="w-8 h-8 rounded-full border-2 border-slate-900" />
                <ImageWithFallback src="https://images.unsplash.com/photo-1630698726883-f72179712985" alt="Client" className="w-8 h-8 rounded-full border-2 border-slate-900" />
                <ImageWithFallback src="https://images.unsplash.com/photo-1768590284443-abf79962bac2" alt="Client" className="w-8 h-8 rounded-full border-2 border-slate-900" />
              </div>
              <p>Mais de <strong className="text-white">1.000+</strong> casos resolvidos</p>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/50 transform translate-x-4 border border-slate-800">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1742094561255-18506fba7a48"
                alt="Advogado Profissional"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-sm p-6 rounded-xl border border-slate-800 flex items-center gap-4">
                <div className="bg-amber-500 text-slate-900 p-3 rounded-lg">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Dr. Carlos Azevedo</h3>
                  <p className="text-slate-400 text-sm">Especialista em Direito do Trabalho e Civil</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl z-[-1]"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-500/20 rounded-full blur-3xl z-[-1]"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
