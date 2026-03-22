import React from 'react';
import { AlertCircle, FileText, Frown, Users, Gavel } from 'lucide-react';

export function ProblemsSection() {
  const problems = [
    {
      icon: <Users className="w-8 h-8 text-amber-500" />,
      title: "Problemas Trabalhistas",
      description: "Conflitos com empregadores, horas extras não pagas e assédio moral."
    },
    {
      icon: <Frown className="w-8 h-8 text-amber-500" />,
      title: "Demissão Injusta",
      description: "Recisão de contrato sem justa causa e falta de pagamento das verbas rescisórias."
    },
    {
      icon: <AlertCircle className="w-8 h-8 text-amber-500" />,
      title: "Direitos Previdenciários",
      description: "Dificuldade em conseguir aposentadoria ou benefícios negados pelo INSS."
    },
    {
      icon: <FileText className="w-8 h-8 text-amber-500" />,
      title: "Problemas com Contratos",
      description: "Cláusulas abusivas, descumprimento de acordos ou renegociação de dívidas."
    },
    {
      icon: <Gavel className="w-8 h-8 text-amber-500" />,
      title: "Defesa em Processos",
      description: "Necessidade urgente de defesa técnica especializada em ações judiciais."
    }
  ];

  return (
    <section id="problemas" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-amber-600 tracking-wider uppercase mb-3">Problemas que resolvemos</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
            Você está passando por alguma dessas situações?
          </h3>
          <p className="text-lg text-slate-600">
            Atrasos e falhas jurídicas podem causar danos irreversíveis. Nossos advogados estão prontos para agir rapidamente a seu favor.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {problem.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{problem.title}</h4>
              <p className="text-slate-600 leading-relaxed">{problem.description}</p>
            </div>
          ))}
          <div className="bg-slate-900 p-8 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg transform hover:-translate-y-1 transition-transform">
            <h4 className="text-2xl font-bold text-white mb-4">Outros Problemas?</h4>
            <p className="text-slate-400 mb-6">Nós podemos analisar o seu caso gratuitamente e indicar a melhor solução jurídica.</p>
            <a href="#contato" className="inline-flex items-center gap-2 text-amber-500 font-bold hover:text-amber-400">
              Fale com um especialista <Gavel className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
