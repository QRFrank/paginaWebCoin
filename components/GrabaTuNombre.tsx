'use client';

import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SplineCoin from './SplineCoin';

const materials = [
  { value: 'bronce', label: 'Bronce dorado' },
  { value: 'plata', label: 'Plata' },
  { value: 'oro', label: 'Oro' },
];

const sizes = [
  { value: '30', label: '30mm' },
  { value: '40', label: '40mm' },
  { value: '50', label: '50mm' },
];

export default function GrabaTuNombre() {
  const [name, setName] = useState('');
  const [material, setMaterial] = useState('bronce');
  const [size, setSize] = useState('40');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="monedas" ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[var(--texto-muted)]">
            Personalización en tiempo real
          </span>
          <h2 className="font-serif text-3xl md:text-4xl mt-4">
            <span className="text-[var(--texto-principal)]">Graba tu nombre</span>
            <br />
            <span className="text-[var(--oro-andino)]">en la moneda</span>
          </h2>
          <p className="text-[var(--texto-principal)]/60 text-sm mt-4">
            Escribe y mira cómo aparece en el metal
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass-card p-6 md:p-8 backdrop-blur-sm"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--texto-muted)] mb-2">
                  Nombre o rango militar
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Coronel R. Mamani"
                  className="w-full px-4 py-3 bg-[var(--obsidiana)]/50 border border-[var(--oro-andino)]/30 text-[var(--texto-principal)] placeholder:text-[var(--texto-muted)] focus:border-[var(--oro-andino)] transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--texto-muted)] mb-2">
                    Material
                  </label>
                  <select
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full px-4 py-3 bg-[var(--obsidiana)]/50 border border-[var(--oro-andino)]/30 text-[var(--texto-principal)] focus:border-[var(--oro-andino)] transition-colors cursor-pointer"
                  >
                    {materials.map((m) => (
                      <option key={m.value} value={m.value} className="bg-[var(--obsidiana)]">
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--texto-muted)] mb-2">
                    Tamaño
                  </label>
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full px-4 py-3 bg-[var(--obsidiana)]/50 border border-[var(--oro-andino)]/30 text-[var(--texto-principal)] focus:border-[var(--oro-andino)] transition-colors cursor-pointer"
                  >
                    {sizes.map((s) => (
                      <option key={s.value} value={s.value} className="bg-[var(--obsidiana)]">
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button className="w-full py-3 bg-[var(--oro-andino)] text-[var(--obsidiana)] font-semibold hover:bg-[#b8983f] transition-colors">
                Solicitar cotización
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="w-full h-[300px] md:h-[400px]">
              <SplineCoin scene="https://prod.spline.design/F7p7CB4GecNT6-pf/scene.splinecode" showOverlay overlayText={name || 'Tu nombre aquí'} />
            </div>
            <p className="text-[var(--texto-muted)] text-xs mt-4 text-center">
              Vista previa del grabado
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
