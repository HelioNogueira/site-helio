import React from 'react';

export default function ContactCTA() {
  return (
    <section className="py-24 px-margin-mobile relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -z-10"></div>
      
      <div className="max-w-4xl mx-auto text-center glass-card p-10 md:p-16 rounded-3xl border-primary/20">
        <h2 className="font-headline-lg text-2xl sm:text-4xl md:text-5xl font-bold mb-6 text-on-surface leading-tight">
          Vamos transformar sua ideia em realidade?
        </h2>
        
        <p className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant mb-10 max-w-2xl mx-auto leading-relaxed">
          Seja para um software complexo, uma identidade visual impactante ou uma produção audiovisual de alto nível, estou pronto para o desafio.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            className="bg-primary-container text-on-primary-container px-10 py-4 rounded-sm font-label-caps text-xs font-bold hover-neon transition-all flex items-center justify-center gap-2"
            href="https://wa.me/5592994020715"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chamar no WhatsApp
          </a>
          <a
            className="bg-white/5 border border-white/10 px-10 py-4 rounded-sm font-label-caps text-xs font-bold hover:bg-white/10 transition-all"
            href="#projects"
          >
            Ver Portfólio
          </a>
        </div>
      </div>
    </section>
  );
}
