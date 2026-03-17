'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer id="contacto" className="relative py-16 bg-[var(--obsidiana-sec)]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--oro-andino)] to-transparent opacity-35"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-xl text-[var(--texto-principal)]">
              Joyería Monolito
            </h3>
            <p className="text-[var(--texto-muted)] text-xs mt-2 max-w-sm">
              Desde 1972 · La Paz, Bolivia · Fabricantes de condecoraciones y acuñación de monedas
            </p>
            <p className="text-[var(--texto-muted)] text-xs mt-4">
              <a href="tel:+59112345678" className="hover:text-[var(--oro-andino)] transition-colors">
                +591 2 123 4567
              </a>
            </p>
            <p className="text-[var(--texto-muted)] text-xs">
              <a href="mailto:info@joyeriamonolito.com" className="hover:text-[var(--oro-andino)] transition-colors">
                info@joyeriamonolito.com
              </a>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex gap-6"
          >
            <a
              href="https://wa.me/59112345678"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--texto-principal)] hover:text-[var(--oro-andino)] transition-colors text-sm"
            >
              WhatsApp
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--texto-principal)] hover:text-[var(--oro-andino)] transition-colors text-sm"
            >
              Facebook
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 pt-8 border-t border-[var(--linea-oscura)]"
        >
          <p className="text-center text-[var(--texto-muted)] text-xs">
            © {new Date().getFullYear()} Joyería Monolito. Todos los derechos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
