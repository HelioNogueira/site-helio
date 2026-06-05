import React from 'react';

export default function Testimonials() {
  const reviews = [
    {
      initials: 'CP',
      text: '"O vídeo ficou muito legal, gostamos bastante do resultado. Seu trabalho é muito bom."',
      name: 'Cliente Particular',
      role: 'Produção Audiovisual'
    },
    {
      initials: 'MF',
      text: '"A multidisciplinaridade do Hélio trouxe uma perspectiva única para nosso projeto. Desde a infraestrutura até o design final, a entrega foi impecável."',
      name: 'Diretoria MF Tech',
      role: 'Soluções em Portugal'
    },
    {
      initials: 'AP',
      text: '"Excelente visão de UI/UX aplicada a performance. O resultado final do nosso e-commerce superou as expectativas de conversão e estética."',
      name: 'Alta Performance',
      role: 'Setor Suplementos'
    }
  ];

  const brands = [
    'Alta Performance Suplementos',
    'MF Tech Solutions 🇵🇹',
    'Projetos Acadêmicos',
    'Projetos Freelance'
  ];

  return (
    <>
      <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <span className="font-label-caps text-xs md:text-sm text-primary tracking-widest uppercase">
            06 // RECONHECIMENTO
          </span>
          <h2 className="font-headline-lg text-3xl md:text-5xl font-bold mt-2">
            Depoimentos
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-gutter">
          {reviews.map((rev, idx) => (
            <div key={idx} className="glass-card p-10 rounded-xl flex flex-col gap-6 relative">
              <p className="font-body-md text-on-surface-variant italic leading-relaxed">
                {rev.text}
              </p>
              <div className="mt-auto pt-6 border-t border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                  {rev.initials}
                </div>
                <div>
                  <p className="font-bold text-sm text-on-surface">{rev.name}</p>
                  <p className="text-xs text-on-surface-variant font-label-caps">
                    {rev.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clients Logo Cloud */}
      <section className="py-16 border-y border-white/5 bg-white/5">
        <div className="max-w-container-max mx-auto px-margin-mobile">
          <p className="text-center font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.3em] mb-12">
            Marcas e Projetos que Confiam
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 opacity-40">
            {brands.map((brand, idx) => (
              <span key={idx} className="font-headline-md text-sm md:text-lg font-bold tracking-tight text-on-surface">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
