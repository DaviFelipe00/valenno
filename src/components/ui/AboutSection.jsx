import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const BRAND = '#1a6bc1';

const stats = [
  { value: '15+', label: 'Anos de Experiência' },
  { value: '200+', label: 'Projetos Entregues' },
  { value: '100%', label: 'Taxa de Entrega' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={ref} id="about" className="relative z-20 bg-white border-t border-gray-100">

      <div className="container mx-auto px-6 md:px-12 lg:px-20 pt-20 lg:pt-32">

        {/* Section eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12 lg:mb-20"
        >
          <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: BRAND }}>Sobre a Valenno</span>
        </motion.div>

      </div>

      {/* 2-column layout */}
      <div className="container mx-auto px-6 md:px-12 lg:px-20 pb-20 lg:pb-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 xl:gap-40">

          {/* Left: Big title */}
          <motion.div style={{ y: yTitle }} className="w-full lg:w-5/12 xl:w-1/3">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-5xl lg:text-[56px] font-black text-gray-900 leading-[1.05] tracking-tight"
            >
              O que nos{' '}
              <span style={{ color: BRAND }}>move.</span>
            </motion.h2>
          </motion.div>

          {/* Right: paragraph + stats */}
          <div className="w-full lg:w-7/12 xl:w-2/3 flex flex-col gap-12 lg:gap-16">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-gray-600 text-lg md:text-xl lg:text-2xl font-light leading-[1.7] max-w-2xl"
            >
              Nossa equipe de engenheiros e estrategistas trabalha para traduzir o caos operacional do seu negócio em{' '}
              <span className="text-gray-900 font-medium">ecossistemas digitais limpos, escaláveis e absolutos.</span>
            </motion.p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 lg:gap-8 pt-10 border-t border-gray-100">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 * i }}
                  className="flex flex-col gap-2"
                >
                  <span className="text-3xl md:text-4xl lg:text-5xl font-light" style={{ color: BRAND }}>{stat.value}</span>
                  <span className="text-[11px] md:text-xs text-gray-500 font-medium tracking-wide uppercase">{stat.label}</span>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
