import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

// Word-by-word stagger reveal — clean, cinematic, premium
const AnimatedHeadline = ({ text, highlightLast = false }) => {
  const words = text.split(' ');
  return (
    <span className="inline">
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            className={`inline-block mr-[0.25em] ${isLast && highlightLast ? 'text-[#1a6bc1]' : ''}`}
            initial={{ opacity: 0, y: 28, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: 0.55,
              delay: 0.3 + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {isLast && highlightLast ? (
              <span className="relative">
                {word}
                {/* Accent underline draws in */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + words.length * 0.08 + 0.1, ease: 'easeOut' }}
                  className="absolute -bottom-2 left-0 w-full h-[3px] bg-[#1a6bc1] rounded-full origin-left"
                />
              </span>
            ) : word}
          </motion.span>
        );
      })}
    </span>
  );
};

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[100svh] w-full flex flex-col bg-transparent">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex-1 flex flex-col justify-center relative z-10 pt-32 pb-24">

        {/* Central vertically-centered Hero block */}
        <div className="flex flex-col items-start gap-8 max-w-4xl">

          {/* Main headline with word-by-word reveal */}
          <h1 className="text-[42px] md:text-[60px] lg:text-[76px] xl:text-[88px] font-bold text-gray-900 tracking-tight leading-[1.05]">
            <AnimatedHeadline
              text="Transformando ideias em soluções inovadoras."
              highlightLast={true}
            />
          </h1>

          {/* Sub-descriptor — fades in after headline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="text-gray-500 text-base md:text-lg lg:text-xl font-light leading-relaxed max-w-xl"
          >
            Engenharia, estratégia e tecnologia de ponta — do conceito à escala global.
          </motion.p>

          {/* CTA cluster */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, backgroundColor: '#155fa0' }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1a6bc1] text-white text-sm font-bold tracking-wide shadow-xl transition-all duration-300"
              style={{ boxShadow: '0 8px 30px rgba(26,107,193,0.25)' }}
            >
              {t.hero.cta}
              <span className="group-hover:translate-x-1 transition-transform duration-300 opacity-70">→</span>
            </motion.a>

            <a
              href="#about"
              className="text-sm text-gray-500 hover:text-[#1a6bc1] font-medium transition-colors flex items-center gap-1.5 group"
            >
              <span>Saiba mais</span>
              <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">↓</span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
