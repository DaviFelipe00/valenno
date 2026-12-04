import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../../context/language-context';

const BRAND = '#1a6bc1';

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

          {/* Right: paragraph */}
          <div className="w-full lg:w-7/12 xl:w-2/3 flex flex-col gap-12 lg:gap-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-gray-600 text-lg md:text-xl lg:text-2xl font-light leading-[1.7] max-w-2xl"
            >
              {t.about.paragraph1}
            </motion.p>
          </div>
        </div>

        <motion.div
          id="team"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-20 lg:mt-24 border-t border-gray-100 pt-12 lg:pt-16"
        >
          <div className="flex flex-col items-center gap-10 lg:gap-12">
            <h2 className="text-center text-4xl md:text-5xl lg:text-[56px] font-black text-gray-900 leading-[1.05] tracking-tight">
              <span style={{ color: BRAND }}>{t.team.title}</span>
            </h2>
            <div className="w-full max-w-5xl">
              <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-[#0d2d52] p-8 md:p-10 lg:p-12 shadow-[0_24px_80px_rgba(15,23,42,0.18)]">
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#1a6bc1]/20 blur-3xl" />
                <div className="absolute left-10 bottom-0 h-28 w-28 rounded-full bg-white/10 blur-3xl" />
                <div className="relative z-10 flex flex-col gap-8">
                  <p className="max-w-3xl text-xl md:text-2xl lg:text-[30px] font-light leading-[1.5] text-white">
                    {t.team.highlight}
                  </p>
                  <p className="max-w-3xl text-sm md:text-base leading-7 text-slate-300">
                    {t.team.paragraph}
                  </p>
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8 md:max-w-xl">
                    {t.about.stats.map((stat, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 * i }}
                        className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 lg:backdrop-blur-sm"
                      >
                        <span className="block text-3xl md:text-4xl lg:text-5xl font-light text-white">{stat.value}</span>
                        <span className="mt-2 block text-[11px] md:text-xs font-medium uppercase tracking-wide text-slate-300">{stat.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
