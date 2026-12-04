import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/language-context';

const BRAND = '#1a6bc1';

const Card = ({ service, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    // delay só entre cards da mesma linha (2 colunas); sem acumular na lista inteira
    transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
    // CSS transition só em cor/sombra: `transition-all` brigava com o transform/opacity do framer-motion (pulo na entrada)
    className="group bg-white rounded-2xl p-8 lg:p-10 border border-gray-100 shadow-sm transition-[border-color,box-shadow] duration-500 cursor-pointer relative overflow-hidden"
    style={{ '--brand': BRAND }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = '#dbeafe'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(26,107,193,0.08)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = '#f3f4f6'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)'; }}
  >
    {/* Index number */}
    <div className="mb-8">
      <span className="text-[11px] font-bold tracking-[0.2em] text-gray-300 group-hover:text-[#5aaee8] transition-colors duration-400">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>

    {/* Title */}
    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-snug transition-colors duration-400 group-hover:text-[#1a6bc1]">
      {service.name || service.title}
    </h3>

    {/* Description */}
    <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-400">
      {service.description}
    </p>

    {/* Brand bottom bar */}
    <div
      className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 ease-out rounded-b-2xl"
      style={{ background: `linear-gradient(to right, ${BRAND}, #5aaee8)` }}
    />
  </motion.div>
);

export default function ServicesSection() {
  const ref = useRef(null);
  const { t } = useLanguage();

  return (
    <section ref={ref} id="expertises" className="relative z-20 bg-slate-50 border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 pt-20 lg:pt-32 pb-20 lg:pb-32">

        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: BRAND }}>O que fazemos</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-[56px] font-black text-gray-900 leading-[1.05] tracking-tight"
            >
              Nossas{' '}
              <span style={{ color: BRAND }}>especialidades.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-500 text-base max-w-sm lg:text-right font-light leading-relaxed"
          >
            {t.services.paragraph}
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {t.services.items.map((service, index) => (
            <Card key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
