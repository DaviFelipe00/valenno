import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/language-context';

const BRAND = '#1a6bc1';
const BRAND_DARK = '#155fa0';
const WHATSAPP_NUMBER = '5581986625142';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const inputTypes = ['email', 'tel', 'text'];
  const inputAttrs = [
    { name: 'email', autoComplete: 'email', inputMode: 'email' },
    { name: 'phone', autoComplete: 'tel', inputMode: 'tel' },
    { name: 'company', autoComplete: 'organization', inputMode: 'text' },
  ];
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    company: '',
  });

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const w = t.footer.whatsapp;
    const message = [
      w.intro,
      '',
      `${w.email}: ${formData.email.trim()}`,
      `${w.phone}: ${formData.phone.trim()}`,
      `${w.company}: ${formData.company.trim()}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Celular: navega direto (abre o app do WhatsApp). window.open com 'noopener' abre aba em branco
    // ou é bloqueado em vários navegadores móveis.
    if (window.matchMedia('(pointer: coarse)').matches) {
      window.location.assign(whatsappUrl);
      return;
    }
    // Desktop: nova aba via <a>, que não é bloqueada como popup
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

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
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: BRAND }}>{t.footer.eyebrow}</span>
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
            {t.footer.description}
          </p>
        </div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-xl bg-white/90 lg:bg-white/75 lg:backdrop-blur-3xl border border-gray-200 rounded-3xl p-6 lg:p-8 shadow-xl mb-20 lg:mb-32"
        >
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-4">
              {t.footer.placeholders.map((placeholder, idx) => (
                <div key={idx}>
                  <label htmlFor={`contact-${inputAttrs[idx].name}`} className="block text-[10px] font-bold tracking-[0.18em] text-gray-400 uppercase mb-2 ml-1">
                    {placeholder}
                  </label>
                  <input
                    id={`contact-${inputAttrs[idx].name}`}
                    name={inputAttrs[idx].name}
                    autoComplete={inputAttrs[idx].autoComplete}
                    inputMode={inputAttrs[idx].inputMode}
                    type={inputTypes[idx]}
                    value={
                      idx === 0 ? formData.email :
                      idx === 1 ? formData.phone :
                      formData.company
                    }
                    onChange={
                      idx === 0 ? handleChange('email') :
                      idx === 1 ? handleChange('phone') :
                      handleChange('company')
                    }
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-base sm:text-sm focus:outline-none focus:bg-white transition-[border-color,box-shadow,background-color] duration-200"
                    onFocus={e => { e.target.style.borderColor = BRAND; e.target.style.boxShadow = `0 0 0 4px rgba(26,107,193,0.1)`; }}
                    onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start gap-5 mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-400 leading-relaxed">
                {t.footer.privacy}
              </p>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.04, backgroundColor: BRAND_DARK }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-3 px-7 py-3 rounded-full text-white text-sm font-bold tracking-wide transition-colors duration-300 shadow-lg shrink-0"
                style={{ backgroundColor: BRAND, boxShadow: '0 8px 24px rgba(26,107,193,0.25)' }}
              >
                {t.footer.button}
                <span className="opacity-70 group-hover:translate-x-1 transition-transform">→</span>
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Footer brand strip */}
      <div className="relative z-10 border-t border-gray-200 bg-white/85 lg:bg-white/60 lg:backdrop-blur-xl">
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
