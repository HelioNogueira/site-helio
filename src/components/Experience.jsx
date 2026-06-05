import React from 'react';

export default function Experience() {
  const experiences = [
    {
      role: 'Assistente Técnico de Redes',
      company: 'Universidade Federal do Amazonas (UFAM)',
      duration: '2024 • 2 meses',
      highlighted: false,
      activities: [
        'Cabeamento estruturado',
        'Infraestrutura de redes',
        'Organização de equipamentos',
        'Suporte técnico'
      ]
    },
    {
      role: 'MF Tech Solutions 🇵🇹',
      company: 'Portugal (Remoto/Híbrido)',
      duration: '2024 • 2 meses',
      highlighted: false,
      activities: [
        'Desenvolvimento Web',
        'Automação',
        'Ajustes Visuais',
        'Melhorias de Interface',
        'Soluções Digitais'
      ]
    },
    {
      role: 'Freelancer',
      company: 'Soluções Full-Stack & Produção',
      duration: '2024 - Atual',
      highlighted: true,
      activities: [
        'Desenvolvimento Web',
        'Design',
        'Social Media',
        'Produção Audiovisual',
        'Drone',
        'Soluções Digitais'
      ]
    }
  ];

  return (
    <section className="py-24 bg-surface-container-low/20" id="experiencia">
      <div className="max-w-4xl mx-auto px-margin-mobile">
        <div className="mb-16">
          <span className="font-label-caps text-xs md:text-sm text-primary tracking-widest uppercase">
            02 // TRAJETÓRIA
          </span>
          <h2 className="font-headline-lg text-3xl md:text-5xl text-on-surface font-bold mt-2">
            Experiência Profissional
          </h2>
        </div>

        <div className="space-y-12 relative before:absolute before:left-8 before:top-0 before:bottom-0 before:w-px before:bg-white/10">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-12 md:pl-24 group">
              {/* Timeline marker */}
              <div className="absolute left-6 top-1 w-4 h-4 rounded-full bg-primary ring-8 ring-primary/10 group-hover:scale-125 transition-transform"></div>
              
              <div className={`glass-card p-8 rounded-xl ${exp.highlighted ? 'border-primary/20' : ''}`}>
                <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-2">
                  <div>
                    <h3 className="font-headline-md text-xl md:text-2xl font-bold text-on-surface">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-label-caps text-xs mt-1">
                      {exp.company}
                    </p>
                  </div>
                  <span className={`text-xs font-label-caps px-3 py-1 rounded-full ${
                    exp.highlighted ? 'bg-primary/20 text-primary' : 'bg-white/5 text-on-surface-variant'
                  }`}>
                    {exp.duration}
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-on-surface-variant text-sm">
                  {exp.activities.map((act, actIdx) => (
                    <li key={actIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
