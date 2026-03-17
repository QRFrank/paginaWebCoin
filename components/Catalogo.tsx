'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SplineCoin from './SplineCoin';

const products = [
  {
    id: 'moneda',
    title: 'Moneda militar personalizada',
    description: 'Acuñación congrabado de nombres, rangos y emblemas corporativos.',
    large: true,
  },
  {
    id: 'medallas',
    title: 'Medallas de honor',
    description: 'Condecoraciones personalizadas para fuerzas armadas y policiales.',
    icon: 'hexagon',
  },
  {
    id: 'insignias',
    title: 'Insignias y pins',
    description: 'Diseños exclusivos en bronce, plata y oro.',
    icon: 'diamond',
  },
  {
    id: 'joyeria',
    title: 'Joyería exclusiva',
    description: 'Piezas artesanales inspiradas en Tiwanaku.',
    icon: 'circle',
  },
  {
    id: 'placas',
    title: 'Placas y trofeos',
    description: 'Grabado de precisión para reconocimientos.',
    icon: 'square',
  },
];

import { ReactNode } from 'react';

function ProductIcon({ type }: { type: string }) {
  const icons: Record<string, ReactNode> = {
    hexagon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" />
      </svg>
    ),
    diamond: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 9L12 22L22 9L12 2Z" />
      </svg>
    ),
    circle: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
    square: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="4" width="16" height="16" rx="1" />
      </svg>
    ),
  };
  return icons[type] || null;
}

export default function Catalogo() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="medallas" ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[var(--texto-muted)]">
            Catálogo de productos
          </span>
          <h2 className="font-serif text-3xl md:text-4xl mt-4">
            <span className="text-[var(--texto-principal)]">Identidad boliviana</span>
            <br />
            <span className="text-[var(--oro-andino)]">en cada pieza</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="glass-card p-6 md:row-span-2 min-h-[400px] flex flex-col"
          >
            <div className="w-full h-[240px] overflow-hidden">
              <SplineCoin scene="https://prod.spline.design/F7p7CB4GecNT6-pf/scene.splinecode" className="w-full h-full" />
            </div>
            <h3 className="font-serif text-xl text-[var(--texto-principal)] mt-4">
              Moneda militar personalizada
            </h3>
            <p className="text-[var(--texto-principal)]/60 text-sm mt-2">
              Acuñación con grabado de nombres, rangos y emblemas corporativos.
            </p>
            <button className="mt-4 text-xs uppercase tracking-wider text-[var(--oro-andino)] hover:underline self-start">
              Ver detalle →
            </button>
          </motion.div>

          {products.slice(1).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              className="glass-card p-6 flex flex-col justify-between min-h-[180px]"
            >
              <div className="text-[var(--oro-andino)]">
                <ProductIcon type={product.icon || 'square'} />
              </div>
              <div>
                <h3 className="font-serif text-lg text-[var(--texto-principal)]">
                  {product.title}
                </h3>
                <p className="text-[var(--texto-principal)]/60 text-xs mt-1">
                  {product.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
