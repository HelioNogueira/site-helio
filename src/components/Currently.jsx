import React from 'react';

export default function Currently() {
  const cards = [
    { emoji: '📍', label: 'Amazonas - Brasil' },
    { emoji: '🎓', label: 'Engenharia de Software - UFAM' },
    { emoji: '💼', label: 'Freelancer' },
    { emoji: '🚀', label: 'Disponível para Projetos', highlighted: true },
    { emoji: '🌎', label: 'Experiência Internacional' },
    { emoji: '🎥', label: 'Produção Audiovisual' },
    { emoji: '💻', label: 'Desenvolvimento Web' },
    { emoji: '⚙️', label: 'Soluções Digitais' }
  ];

  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="sobre">
      <div className="text-center mb-16">
        <span className="font-label-caps text-xs md:text-sm text-primary tracking-widest uppercase">
          01 // FOCO ATUAL
        </span>
        <h2 className="font-headline-lg text-3xl md:text-5xl text-on-surface font-bold mt-2">
          Atualmente
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`glass-card p-8 rounded-xl hover-neon transition-all flex flex-col items-center justify-center text-center gap-4 ${
              card.highlighted
                ? 'border-primary/30 bg-primary/5'
                : ''
            }`}
          >
            <span className="text-3xl" role="img" aria-label={card.label}>
              {card.emoji}
            </span>
            <span className="font-body-md font-bold text-sm md:text-base">
              {card.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
