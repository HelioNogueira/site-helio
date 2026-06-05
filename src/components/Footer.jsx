import React from 'react';
import hnLogo from '../assets/hn-logo.png.png';

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/5 py-16">
      <div className="flex flex-col md:flex-row justify-between items-start px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <img
              alt="HN Logo"
              className="w-12 h-12 object-contain"
              src={hnLogo}
            />
            <h2 className="font-headline-md text-2xl font-bold text-on-surface">HN | HÉLIO NOGUEIRA</h2>
          </div>
          <p className="text-on-surface-variant max-w-sm">
            Tecnologia, criatividade e inovação para transformar ideias em resultados.
          </p>
          <div className="space-y-1">
            <p className="text-xs text-on-surface-variant">Amazonas, Brasil | Engenharia de Software UFAM</p>
            <p className="font-label-caps text-[10px] opacity-60 mt-4 uppercase">
              © 2026 HÉLIO NOGUEIRA. PROJETADO PARA EXCELÊNCIA.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-12 md:gap-x-24 gap-y-8">
          <div className="flex flex-col gap-3">
            <span className="font-label-caps text-[10px] text-primary mb-2 uppercase tracking-widest">
              Social
            </span>
            <a
              className="text-on-surface-variant hover:text-primary transition-all font-label-caps text-xs"
              href="https://www.linkedin.com/in/h%C3%A9lio-nogueira-7492a72a5"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="text-on-surface-variant hover:text-primary transition-all font-label-caps text-xs"
              href="https://github.com/HelioNogueira"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="text-on-surface-variant hover:text-primary transition-all font-label-caps text-xs"
              href="https://instagram.com/helionogueiira_dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram Dev
            </a>
            <a
              className="text-on-surface-variant hover:text-primary transition-all font-label-caps text-xs"
              href="https://instagram.com/helio_maker"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram Maker
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-label-caps text-[10px] text-primary mb-2 uppercase tracking-widest">
              Contato
            </span>
            <a
              className="text-on-surface-variant hover:text-primary transition-all font-label-caps text-xs"
              href="https://wa.me/5592994020715"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp: (92) 99402-0715
            </a>
            <a
              className="text-on-surface-variant hover:text-primary transition-all font-label-caps text-xs"
              href="mailto:helionogueira360@gmail.com"
            >
              E-mail
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
