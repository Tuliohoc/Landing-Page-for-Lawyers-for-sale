import React from 'react';
import { Briefcase, ShieldCheck, Scale, ScrollText } from 'lucide-react';

export function AreasOfPracticeSection() {
  const areas = [
    {
      title: 'Direito Trabalhista',
      description: 'Resolução de conflitos trabalhistas e defesa incansável dos direitos do trabalhador nas instâncias cabíveis.',
      icon: <Briefcase className="w-8 h-8 text-white" />
    },
    {
      title: 'Direito Previdenciário',
      description: 'Aposentadoria, revisões e benefícios do INSS. Garantimos que você receba o que é seu por direito.',
      icon: <ShieldCheck className="w-8 h-8 text-white" />
    },
    {
      title: 'Direito Civil',
      description: 'Contratos, indenizações e defesa de direitos patrimoniais e familiares com total dedicação e ética.',
      icon: <Scale className="w-8 h-8 text-white" />
    },
    {
      title: 'Direito do Consumidor',
      description: 'Problemas com empresas, cobranças indevidas e danos morais resolvidos com agilidade processual.',
      icon: <ScrollText className="w-8 h-8 text-white" />
    }
  ];

  return (
    <section id="areas" className="py-24 bg-white relative">
      <div className="absolute inset-x-0 top-0 h-40 bg-slate-50 rounded-b-[4rem] z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-amber-600 tracking-wider uppercase mb-3">Nossa Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
            Áreas de Atuação
          </h3>
          <p className="text-lg text-slate-600">
            Especialistas dedicados a encontrar as melhores soluções jurídicas para o seu caso.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area, index) => (
            <div 
              key={index} 
              className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-amber-500 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                {area.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">{area.title}</h4>
              <p className="text-slate-600 leading-relaxed text-sm">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
