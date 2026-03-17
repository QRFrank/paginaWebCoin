'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Monedas', href: '#monedas' },
  { name: 'Medallas', href: '#medallas' },
  { name: 'Contacto', href: '#contacto' },
];

function TiwanakuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="36" height="36" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="8" y="8" width="24" height="24" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M20 6 L32 14 L32 26 L20 34 L8 26 L8 14 Z" stroke="currentColor" strokeWidth="1" fill="none" />
      <circle cx="20" cy="20" r="5" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[var(--obsidiana)]/95 backdrop-blur-md' : 'bg-transparent'
      }`}
      style={{ borderBottom: '0.5px solid var(--linea-oscura)' }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="text-[var(--oro-andino)] group-hover:scale-105 transition-transform">
              <TiwanakuIcon className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl text-[var(--texto-principal)]">
                Joyería Monolito
              </span>
              <span className="text-[10px] md:text-xs text-[var(--texto-muted)] tracking-wider">
                Desde 1972 · La Paz
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-[var(--texto-principal)]/80 hover:text-[var(--oro-andino)] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            href="#contacto"
            className="px-4 py-2 text-sm border border-[var(--oro-andino)] text-[var(--oro-andino)] hover:bg-[var(--oro-andino)] hover:text-[var(--obsidiana)] transition-all duration-300"
          >
            Cotizar
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
