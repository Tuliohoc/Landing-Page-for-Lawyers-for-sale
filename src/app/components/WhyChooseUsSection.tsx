import React from 'react';
import { CheckCircle2, Clock, Users, Shield, TrendingUp } from 'lucide-react';

import { ImageWithFallback } from './figma/ImageWithFallback';

export function WhyChooseUsSection() {
  const benefits = [
    {
      title: "Atendimento Rápido",
      icon: <Clock className="w-6 h-6 text-amber-500" />
    },
    {
      title: "Advogados Especializados",
      icon: <Users className="w-6 h-6 text-amber-500" />
    },
    {
      title: "Atendimento Personalizado",
      icon: <Shield className="w-6 h-6 text-amber-500" />
    },
    {
      title: "Transparência no Processo",
      icon: <CheckCircle2 className="w-6 h-6 text-amber-500" />
    },
    {
      title: "Alto Índice de Sucesso",
      icon: <TrendingUp className="w-6 h-6 text-amber-500" />
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#f59e0b 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-amber-500 tracking-wider uppercase mb-3">Diferenciais</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-8">
              Por que escolher nosso escritório?
            </h3>
            <p className="text-lg text-slate-300 leading-relaxed mb-10">
              Não tratamos você como apenas mais um número de processo. Nossa equipe oferece suporte completo desde o primeiro contato até a resolução do seu caso.
            </p>
            
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-amber-500/10 group-hover:border-amber-500/30 transition-colors">
                    {benefit.icon}
                  </div>
                  <span className="text-lg font-medium text-slate-200 group-hover:text-white transition-colors">{benefit.title}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1635845080335-dcfe06a0fcf1" 
              alt="Escritório de Advocacia" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/40 mix-blend-multiply"></div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-8">
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl">
                <p className="text-4xl font-bold text-white mb-2">15+</p>
                <p className="text-amber-500 font-medium tracking-wide uppercase text-sm">Anos de Experiência</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
