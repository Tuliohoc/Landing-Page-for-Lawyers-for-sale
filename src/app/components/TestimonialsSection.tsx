import React from 'react';
import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'João Silva',
      role: 'Cliente - Trabalhista',
      image: 'https://images.unsplash.com/photo-1562944567-de8d41d876fe',
      text: 'Excelente atendimento, resolveram meu processo trabalhista rapidamente. Equipe super atenciosa e competente.',
    },
    {
      name: 'Maria Oliveira',
      role: 'Cliente - Consumidor',
      image: 'https://images.unsplash.com/photo-1630698726883-f72179712985',
      text: 'Fui muito bem orientada sobre os meus direitos. A causa foi ganha e a indenização saiu no prazo previsto. Recomendo de olhos fechados!',
    },
    {
      name: 'Carlos Mendes',
      role: 'Cliente - Previdenciário',
      image: 'https://images.unsplash.com/photo-1768590284443-abf79962bac2',
      text: 'Minha aposentadoria estava travada no INSS há meses. Depois que o escritório assumiu o caso, consegui resolver em poucas semanas.',
    },
  ];

  return (
    <section id="depoimentos" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-amber-600 tracking-wider uppercase mb-3">Depoimentos</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
            O que nossos clientes dizem
          </h3>
          <p className="text-lg text-slate-600">
            A satisfação dos nossos clientes é o maior reflexo da qualidade do nosso trabalho.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              
              <p className="text-slate-600 leading-relaxed italic mb-8 flex-grow">"{item.text}"</p>
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-slate-100">
                <ImageWithFallback 
                  src={item.image} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
