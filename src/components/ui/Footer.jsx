import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/language-context';

const BRAND = '#1a6bc1';
const BRAND_DARK = '#155fa0';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const inputTypes = ['text', 'email', 'tel', 'text'];

  return (
    <footer id="contact" className="relative bg-transparent overflow-hidden">

      {/* Contact Form Section */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20 pt-20 lg:pt-32">

        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: BRAND }}>Fale Conosco</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-[56px] font-black text-gray-900 leading-[1.05] tracking-tight"
            >
              {t.footer.title_1}
              <span style={{ color: BRAND }}>{t.footer.title_bold}</span>
            </motion.h2>
          </div>
          <p className="text-gray-500 text-sm max-w-xs leading-relaxed font-light">
            Conte-nos sobre o seu projeto e entramos em contacto em até 24h.
          </p>
        </div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full bg-white/75 backdrop-blur-3xl border border-gray-200 rounded-3xl p-8 lg:p-12 shadow-xl mb-20 lg:mb-32"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.footer.placeholders.map((placeholder, idx) => (
              <div key={idx}>
                <label className="block text-[10px] font-bold tracking-[0.18em] text-gray-400 uppercase mb-2 ml-1">
                  {placeholder}
                </label>
                <input
                  type={inputTypes[idx]}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-gray-900 text-sm focus:outline-none focus:bg-white transition-all duration-200"
                  onFocus={e => { e.target.style.borderColor = BRAND; e.target.style.boxShadow = `0 0 0 4px rgba(26,107,193,0.1)`; }}
                  onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mt-8 pt-8 border-t border-gray-100">
            <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
              Ao enviar, concorda com nossa Política de Privacidade.
            </p>
            <motion.button
              whileHover={{ scale: 1.04, backgroundColor: BRAND_DARK }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-white text-sm font-bold tracking-wide transition-colors duration-300 shadow-lg shrink-0"
              style={{ backgroundColor: BRAND, boxShadow: '0 8px 24px rgba(26,107,193,0.25)' }}
            >
              {t.footer.button}
              <span className="opacity-70 group-hover:translate-x-1 transition-transform">→</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Footer brand strip */}
      <div className="relative z-10 border-t border-gray-200 bg-white/60 backdrop-blur-xl">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

          <img src="/logo.png" alt="Valenno" className="h-8 w-auto" />

          <span className="text-gray-400 text-xs tracking-wide">© {year} Valenno Studio. Todos os direitos reservados.</span>

          <div className="flex items-center gap-6">
            <a href="mailto:ola@valenno.tech" className="text-xs font-bold tracking-widest text-gray-500 uppercase transition-colors" style={{ '--hover': BRAND }} onMouseEnter={e => e.target.style.color = BRAND} onMouseLeave={e => e.target.style.color = ''}>E-mail</a>
            <a href="#" className="text-xs font-bold tracking-widest text-gray-500 uppercase transition-colors" onMouseEnter={e => e.target.style.color = BRAND} onMouseLeave={e => e.target.style.color = ''}>LinkedIn</a>
          </div>

        </div>
      </div>
    </footer>
  );
}
