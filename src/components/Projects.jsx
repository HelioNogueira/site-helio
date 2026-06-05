import React, { useState } from 'react';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Alta Performance Suplementos',
      category: 'Marketing • Audiovisual • Design',
      shortDesc: 'Marketing digital, produção audiovisual, design e presença digital completa para marca de suplementos.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7FootvogQIyFl5ZXmsw3rrwXoNehiFK79WLMWf683IFAM8SRVCDhy5k5ntv6Dk2H3TAFjq43WmE7PM1PXUBdNVMGvcXtIlEiRjYMDyxpDvNlCghX6WJDGCWOv0d0-ji_Bijumwt5xnOjhgi4zkX0j4ezqb0gzQYK7h9pvJD6DjBXHZRPGu8sdCnO16sR1lZuQvM-Eks4jSxDKgPtsvgrdS4iQdlqTv4QAeHoxyw_fyD_rgGHelq-laU2P-JhZMfsvgsHZwMQjsrQ2',
      techs: ['Marketing Digital', 'Produção de Reels', 'Design de Postagens', 'Identidade Visual', 'Drone Footage'],
      details: 'Presença de marca ponta a ponta. Desenvolvimento de criativos publicitários de alta conversão, captação de imagens aéreas (drone) e terrestres profissionais para reels de divulgação, design de embalagens e suporte na elaboração de promoções digitais.'
    },
    {
      id: 2,
      title: 'Estacionamento Inteligente',
      category: 'IoT • Engenharia de Software',
      shortDesc: 'Projeto utilizando Arduino, RFID e sensores para controle automatizado de acesso e monitoramento de vagas.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbSgVVcs2QFvyrOVlez72r_azXa_RcAzr8PkriIZTnghkxpfCrZfCGEzf-V0YBWU6crteYLvIaTmjrJrHWSCuRy4ClNH47uJTO3Cg0V40tlNtlLzkmRgp3nS_vkL8JQMflqbEv65ZRt1nymz1GCrJbTPsXL0fYW552vTu2tO44GXWHmmK3QjUzgNAcXpg0cuwh9X6OwU3URAtPqtLyvhhuRcTwUYkX7YaSPC1kTsCYytXA1YhjDt8Yoblvods0GhArIswo49wMRl84',
      techs: ['Arduino SDK', 'C/C++', 'Sensores RFID', 'Sensores Ultrassônicos', 'Microcontroladores'],
      details: 'Sistema embarcado planejado para automatizar portarias e estacionamentos comerciais. Utiliza identificação por rádiofrequência (RFID) para controle de acesso autorizado e sensores ultrassônicos para indicar em tempo real a ocupação das vagas.'
    },
    {
      id: 3,
      title: 'Sistema de Compras',
      category: 'Desenvolvimento Web • UX/UI',
      shortDesc: 'Sistema web robusto desenvolvido com foco em gestão de estoque, vendas e experiência do usuário otimizada.',
      icon: 'shopping_cart',
      techs: ['React', 'Node.js', 'Tailwind CSS', 'MySQL', 'REST API'],
      details: 'Aplicação web completa para gerenciamento interno de aquisições corporativas. Inclui controle de estoque mínimo, fluxo de aprovação de compras, relatórios de gastos em tempo real, painel administrativo e interface limpa com foco em usabilidade.'
    }
  ];

  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="projects">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <span className="font-label-caps text-xs md:text-sm text-primary tracking-widest uppercase">
            04 // PORTFÓLIO
          </span>
          <h2 className="font-headline-lg text-3xl md:text-5xl font-bold mt-2">
            Projetos em Destaque
          </h2>
        </div>
        <a
          className="font-label-caps text-xs md:text-sm border-b border-primary text-primary pb-1 hover:opacity-80 transition-opacity"
          href="https://wa.me/5592994020715"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver todos os projetos
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group relative flex flex-col rounded-xl overflow-hidden glass-card h-full transition-all duration-300"
          >
            {project.image ? (
              <div className="aspect-video overflow-hidden relative">
                <img
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={project.image}
                />
              </div>
            ) : (
              <div className="aspect-video overflow-hidden bg-surface-container-high flex items-center justify-center">
                <span className="material-symbols-outlined text-primary/20 text-8xl">
                  {project.icon}
                </span>
              </div>
            )}

            <div className="p-8 flex flex-col flex-grow">
              <span className="font-label-caps text-[10px] text-primary mb-2 uppercase tracking-widest">
                {project.category}
              </span>
              <h3 className="font-headline-md text-xl font-bold text-on-surface mb-4">
                {project.title}
              </h3>
              <p className="text-sm text-on-surface-variant mb-6 flex-grow">
                {project.shortDesc}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveProject(project)}
                  className="px-4 py-2 bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary font-label-caps text-[10px] uppercase tracking-wider rounded-sm hover:bg-primary hover:text-on-primary transition-all"
                >
                  Ver Detalhes
                </button>
                <a
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-on-surface font-label-caps text-[10px] uppercase tracking-wider rounded-sm hover:bg-white/20 transition-all text-center"
                  href="https://wa.me/5592994020715"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Solicitar Serviço Semelhante
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal Overlay */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#0e1417] border border-white/15 p-6 md:p-8 rounded-xl shadow-2xl overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors focus:outline-none"
              aria-label="Fechar"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>

            <span className="font-label-caps text-xs text-primary uppercase tracking-widest block mb-2">
              {activeProject.category}
            </span>
            <h3 className="font-headline-md text-2xl md:text-3xl font-bold text-on-surface mb-4">
              {activeProject.title}
            </h3>

            {activeProject.image && (
              <div className="aspect-video rounded-lg overflow-hidden mb-6 border border-white/10">
                <img
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                  src={activeProject.image}
                />
              </div>
            )}

            <p className="font-body-md text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
              {activeProject.details}
            </p>

            <div className="mb-6">
              <h4 className="font-label-caps text-xs text-on-surface uppercase tracking-wider mb-3">
                Tecnologias e Competências Utilizadas:
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeProject.techs.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-on-surface-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
              <a
                className="w-full sm:w-auto text-center px-6 py-3 bg-primary-container text-on-primary-container font-label-caps text-xs rounded hover-neon transition-all"
                href="https://wa.me/5592994020715"
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar Orçamento
              </a>
              <button
                onClick={() => setActiveProject(null)}
                className="w-full sm:w-auto px-6 py-3 bg-white/5 border border-white/10 text-on-surface font-label-caps text-xs rounded hover:bg-white/10 transition-all"
              >
                Voltar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
