import React, { useState } from 'react';
import hnLogo from '../assets/hn-logo.png.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { label: 'Início', href: '#' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Experiência', href: '#experiencia' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Tecnologias', href: '#stack' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-surface/40 backdrop-blur-xl border-b border-white/10">
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto transition-all duration-500 ease-in-out">
        <div className="flex items-center gap-4">
          <img
            alt="HN Logo"
            className="h-10 w-10 object-contain"
            src={hnLogo}
          />
          <span className="font-label-caps text-label-caps font-bold text-primary tracking-tighter">HN</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-gutter">
          {navigationItems.map((item) => (
            <a
              key={item.label}
              className="font-body-md text-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-300"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-label-caps text-xs hover-neon transition-all hidden sm:inline-block"
            href="https://wa.me/5592994020715"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contato
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-on-surface hover:text-primary p-2 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {isOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-surface-container-lowest/95 backdrop-blur-2xl border-b border-white/10 px-margin-mobile py-6 flex flex-col gap-4 animate-fadeIn">
          {navigationItems.map((item) => (
            <a
              key={item.label}
              className="font-body-md text-sm uppercase tracking-widest text-on-surface-variant hover:text-primary py-2 border-b border-white/5 transition-colors duration-300"
              href={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="bg-primary-container text-on-primary-container py-3 text-center rounded font-label-caps text-sm hover-neon transition-all mt-2"
            href="https://wa.me/5592994020715"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
          >
            Contato
          </a>
        </div>
      )}
    </nav>
  );
}
