'use client';

import { motion } from 'framer-motion';
import SplineCoin from './SplineCoin';

const stats = [
  { value: '50+', label: 'años' },
  { value: 'FFAA', label: 'proveedor' },
  { value: '100%', label: 'metal nacional' },
];

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--oro-andino)] to-transparent opacity-35"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block text-xs tracking-[0.3em] uppercase text-[var(--texto-muted)] mb-4"
            >
              Fabricantes oficiales · Bolivia
            </motion.span>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.1] mb-6">
              <span className="text-[var(--texto-principal)]">Medallas militares</span>
              <br />
              <span className="text-[var(--oro-andino)]">con tu nombre</span>
              <br />
              <span className="text-[var(--texto-principal)]">en metal precioso</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-[var(--texto-principal)]/70 text-sm md:text-base max-w-lg mb-8 leading-relaxed"
            >
              Cincuenta años acuñando historia. Diseños inspirados en la cultura Tiwanaku,
              grabados en bronce y oro.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button className="px-6 py-3 bg-[var(--oro-andino)] text-[var(--obsidiana)] font-semibold text-sm hover:bg-[#b8983f] transition-colors">
                Personalizar medalla
              </button>
              <button className="px-6 py-3 border border-[var(--oro-andino)] text-[var(--oro-andino)] text-sm hover:bg-[var(--oro-andino)] hover:text-[var(--obsidiana)] transition-colors">
                Ver catálogo
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-8"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-xl md:text-2xl font-serif text-[var(--oro-andino)]">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--texto-muted)]">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative flex flex-col items-center justify-center w-full"
          >
            <div className="w-full h-[500px] md:h-[600px] flex items-center justify-center">
              <SplineCoin scene="https://prod.spline.design/F7p7CB4GecNT6-pf/scene.splinecode" className="w-full h-full" />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-[var(--texto-muted)] text-xs mt-4"
            >
              ↓ scroll para interactuar
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
