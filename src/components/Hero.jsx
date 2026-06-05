import React from 'react';
import hnLogo from '../assets/hn-logo.png.png';

export default function Hero() {
  return (
    <header className="relative min-h-screen flex flex-col justify-center items-center pt-32 px-margin-mobile md:px-margin-desktop overflow-hidden">
      {/* Background Neon Glows */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-primary rounded-full blur-[80px] md:blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-secondary rounded-full blur-[80px] md:blur-[120px]"></div>
      </div>

      <div className="z-10 text-center max-w-5xl flex flex-col items-center">
        {/* Logo HN */}
        <img
          alt="Logo HN"
          className="w-[360px] md:w-[480px] h-auto object-contain logo-glow mb-8 transition-transform duration-500 hover:scale-[1.03]"
          src={hnLogo}
        />

        <h1 className="font-display-lg text-4xl sm:text-6xl md:text-[100px] font-bold tracking-tighter text-on-surface mb-2 leading-none uppercase">
          HÉLIO <span className="text-primary">NOGUEIRA</span>
        </h1>

        <p className="font-label-caps text-on-surface-variant/80 tracking-[0.2em] mb-4 text-xs sm:text-sm md:text-base">
          Tecnologia • Desenvolvimento • Design • Audiovisual
        </p>

        <p className="font-body-lg text-base sm:text-lg md:text-xl text-on-surface-variant mb-10 max-w-2xl mx-auto leading-relaxed tracking-wide font-light">
          Transformando Ideias em Realidade
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4">
          <a
            className="w-full sm:w-auto px-10 py-4 bg-primary-container text-on-primary-container font-label-caps text-xs rounded-sm hover-neon transition-all flex items-center justify-center gap-2"
            href="#projects"
          >
            Ver Portfólio <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
          <a
            className="w-full sm:w-auto px-10 py-4 border border-white/20 bg-white/5 backdrop-blur-md text-on-surface font-label-caps text-xs rounded-sm hover:bg-white/10 transition-all text-center"
            href="https://wa.me/5592994020715"
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </header>
  );
}
