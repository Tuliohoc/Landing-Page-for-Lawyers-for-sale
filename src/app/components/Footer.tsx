import React from 'react';
import { Scale, Heart, Phone, Mail, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-500 rounded-lg">
                <Scale className="h-6 w-6 text-slate-900" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Azevedo & <span className="text-amber-500">Advogados</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Escritório de advocacia especializado na defesa intransigente dos direitos dos nossos clientes, com ética, transparência e agilidade.
            </p>
            <div className="flex items-center gap-4 text-sm font-semibold text-amber-500">
              <p>OAB/SP 123.456</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#problemas" className="hover:text-amber-500 transition-colors">Problemas que resolvemos</a></li>
              <li><a href="#areas" className="hover:text-amber-500 transition-colors">Áreas de Atuação</a></li>
              <li><a href="#sobre" className="hover:text-amber-500 transition-colors">Por que escolher</a></li>
              <li><a href="#depoimentos" className="hover:text-amber-500 transition-colors">Depoimentos</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Áreas</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Direito Trabalhista</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Direito Previdenciário</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Direito Civil</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Direito do Consumidor</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-amber-500" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-500" />
                <span>contato@azevedoadvogados.com.br</span>
              </li>
              <li className="flex items-start gap-3 mt-4 text-sm">
                <span>Av. Paulista, 1000<br/>São Paulo - SP</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Azevedo & Advogados. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1 text-slate-500">
            Feito com <Heart className="w-4 h-4 text-amber-500" /> para você.
          </div>
        </div>
      </div>
    </footer>
  );
}
