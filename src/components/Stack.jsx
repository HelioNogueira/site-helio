import React from 'react';

export default function Stack() {
  const tools = [
    'React',
    'Node.js',
    'JavaScript',
    'Python',
    'Java',
    'MySQL',
    'Git / GitHub',
    'Canva',
    'CapCut',
    'Figma',
    'Arduino',
    'Redes de Computadores'
  ];

  return (
    <section className="py-24 max-w-container-max mx-auto px-margin-mobile" id="stack">
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="font-label-caps text-xs md:text-sm text-primary tracking-widest uppercase">
          07 // TECNOLOGIAS
        </span>
        <h2 className="font-headline-lg text-3xl md:text-5xl font-bold mt-2">
          Tecnologias e Especialidades
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto">
        {tools.map((tool, idx) => (
          <div
            key={idx}
            className="glass-card p-6 flex flex-col items-center justify-center gap-3 w-[140px] sm:w-[160px] hover-neon transition-all group"
          >
            <span className="font-label-caps text-xs sm:text-sm font-bold text-on-surface text-center select-none">
              {tool}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
