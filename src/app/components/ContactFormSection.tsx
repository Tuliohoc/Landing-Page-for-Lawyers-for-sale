import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export function ContactFormSection() {
  return (
    <section id="contato" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-slate-50/50 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-5 gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold text-amber-600 tracking-wider uppercase mb-3">Fale Conosco</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
              Nós podemos te ajudar.
            </h3>
            <p className="text-lg text-slate-600 mb-12">
              Preencha o formulário ou entre em contato direto pelos nossos canais. Faremos uma análise do seu caso rapidamente.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Telefone / WhatsApp</h4>
                  <p className="text-slate-600 mt-1">(11) 99999-9999</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Email</h4>
                  <p className="text-slate-600 mt-1">contato@azevedoadvogados.com.br</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Escritório</h4>
                  <p className="text-slate-600 mt-1">Av. Paulista, 1000 - Conjunto 101<br/>São Paulo, SP</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-3">
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-xl shadow-slate-200/50">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Nome Completo</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">Telefone/WhatsApp</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="seu.email@exemplo.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="problemType" className="block text-sm font-semibold text-slate-700 mb-2">Tipo de Problema</label>
                  <select 
                    id="problemType" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors text-slate-700"
                  >
                    <option value="">Selecione a área do seu caso</option>
                    <option value="trabalhista">Direito Trabalhista</option>
                    <option value="previdenciario">Direito Previdenciário</option>
                    <option value="civil">Direito Civil</option>
                    <option value="consumidor">Direito do Consumidor</option>
                    <option value="outro">Outro (especifique na mensagem)</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Mensagem (Opcional)</label>
                  <textarea 
                    id="message" 
                    rows={4} 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors resize-none"
                    placeholder="Conte um pouco sobre o que está acontecendo..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full inline-flex justify-center items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all text-lg shadow-lg hover:-translate-y-1 group"
                >
                  <MessageSquare className="w-6 h-6" />
                  <span>Solicitar Análise do Caso</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
