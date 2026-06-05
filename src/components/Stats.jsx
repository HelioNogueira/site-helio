import React from 'react';

export default function Stats() {
  const stats = [
    { value: '+50', label: 'Artes Criadas' },
    { value: '+20', label: 'Vídeos Produzidos' },
    { value: '+10', label: 'Projetos Desenvolvidos' },
    { value: '1', label: 'Exp. Internacional' },
    { value: '100%', label: 'Compromisso', isFullWidthMobile: true }
  ];

  return (
    <div className="w-full py-16 bg-surface-container-lowest border-y border-white/5 relative z-10">
      <div className="max-w-container-max mx-auto px-margin-mobile grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`${stat.isFullWidthMobile ? 'col-span-2 md:col-span-1' : ''}`}
          >
            <div className="text-primary font-bold text-4xl mb-2 font-display-lg">
              {stat.value}
            </div>
            <div className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
