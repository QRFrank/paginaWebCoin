'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SplineCoin from './SplineCoin';

const steps = [
  {
    number: '01',
    title: 'Diseño personalizado',
    description: 'Trabajamos contigo para crear un diseño único que represente tu identidad militar o corporativa.',
  },
  {
    number: '02',
    title: 'Aprobación del cliente',
    description: 'Te enviamos una visualización 3D del diseño para tu aprobación antes de comenzar la producción.',
  },
  {
    number: '03',
    title: 'Acuñado artesanal',
    description: 'Nuestros maestros joyeros trabajan cada pieza con precisión milimétrica usando técnicas tradicionales.',
  },
  {
    number: '04',
    title: 'Entrega certificada',
    description: 'Recibes tu pieza con certificado de autenticidad y garantía de por vida.',
  },
];

function StepCoin({ step }: { step: number }) {
  const conditions = [
    { showOverlay: true, overlayText: 'Tu nombre' },
    { showOverlay: false, overlayText: '' },
    { showOverlay: false, overlayText: '' },
    { showOverlay: false, overlayText: '' },
  ];

  return (
    <div className="w-full h-full overflow-hidden opacity-50 flex items-center justify-center ">
      <SplineCoin
        scene="https://prod.spline.design/F7p7CB4GecNT6-pf/scene.splinecode"
        className="w-full h-full"
        showOverlay={conditions[step - 1]?.showOverlay}
        overlayText={conditions[step - 1]?.overlayText}
      />
    </div>
  );
}

export default function Proceso() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[var(--texto-muted)]">
            Nuestro proceso
          </span>
          <h2 className="font-serif text-3xl md:text-4xl mt-4">
            <span className="text-[var(--texto-principal)]">Del diseño al metal</span>
            <br />
            <span className="text-[var(--oro-andino)]">Cuatro pasos, una pieza única</span>
          </h2>
        </motion.div>

        <div className="space-y-0">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center py-8 md:py-12 relative">

                {/* texto encima z-10 */}
                <div className={`flex ${index % 2 === 1 ? 'md:order-2' : ''} items-center gap-6 relative z-10`}>
                  <span className="font-serif text-6xl md:text-8xl text-[var(--oro-andino)] opacity-15 leading-none">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-[var(--texto-principal)]">
                      {step.title}
                    </h3>
                    <p className="text-[var(--texto-muted)] text-xs md:text-sm mt-2 max-w-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* moneda detrás z-0 */}
                <div className={`${index % 2 === 1 ? 'md:order-1' : ''} relative z-0`}>
                  <StepCoin step={index + 1} />
                </div>
              </div>

              {index < steps.length - 1 && (
                <div
                  className="h-px bg-[var(--linea-separador)]"
                  style={{ opacity: 0.5 }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}