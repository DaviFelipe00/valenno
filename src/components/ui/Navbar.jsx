import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/language-context';
import { NavLink, useLocation } from 'react-router-dom';

const BRAND = '#1a6bc1';
const BRAND_DARK = '#155fa0';
const WHATSAPP_URL = 'https://wa.me/5581986625142?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Valenno%20e%20quero%20evoluir%20minha%20empresa.';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const location = useLocation();
  const isPortfolio = location.pathname === '/portfolio';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset scroll when route changes
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  /* Anchor links only apply when on the home page */
  const isAltPage = isPortfolio;
  // Portfólio tem hero escuro: a barra fica sempre clara para o menu preto continuar legível
  const solidBar = isScrolled || isPortfolio;
  const linkText = 'whitespace-nowrap shrink-0 text-[12px] xl:text-[13px] 2xl:text-[14px] font-bold tracking-[0.12em] 2xl:tracking-[0.14em] uppercase text-black hover:text-[#1a6bc1] transition-colors';

  const navLinks = [
    { name: t.nav.home,        href: isAltPage ? '/'              : '#home',       isRoute: isAltPage },
    { name: t.nav.expertises,  href: isAltPage ? '/#expertises'   : '#expertises', isRoute: isAltPage },
    { name: t.nav.about,       href: isAltPage ? '/#about'        : '#about',      isRoute: isAltPage },
    { name: t.nav.team,        href: isAltPage ? '/#team'         : '#team',       isRoute: isAltPage },
    { name: 'PORTFÓLIO',       href: '/portfolio',                                isRoute: true        },
    { name: t.nav.contactLink, href: isAltPage ? '/#contact'      : '#contact',    isRoute: isAltPage },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          solidBar
            ? 'bg-white/90 backdrop-blur-2xl border-b border-gray-200 shadow-sm py-3'
            : 'bg-transparent py-5 lg:py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-10 lg:px-8 xl:px-16 2xl:px-20 flex items-center gap-4 xl:gap-8 2xl:gap-10">

          {/* Logo */}
          <NavLink to="/" className="flex items-center shrink-0">
            <img src="/logo.png" alt="Valenno" className="h-8 xl:h-9 w-auto" />
          </NavLink>

          {/* Desktop nav links */}
          <div className="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-6 2xl:gap-8 min-w-0">
            {navLinks.map((link) => {
              const isActive = link.href === '/portfolio' && isPortfolio;
              return link.isRoute && !link.href.startsWith('/#') ? (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className="relative group"
                >
                  <span className={linkText}>
                    {link.name}
                    <span
                      className="absolute -bottom-1 left-0 h-[2px] rounded-full transition-all duration-300"
                      style={{
                        width: isActive ? '100%' : '0%',
                        backgroundColor: BRAND,
                      }}
                    />
                  </span>
                </NavLink>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className={`${linkText} relative group`}
                >
                  {link.name}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-300 rounded-full"
                    style={{ backgroundColor: BRAND }}
                  />
                </a>
              );
            })}
          </div>

          {/* CTA — desktop */}
          <div className="hidden lg:block shrink-0">
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-3 lg:px-3.5 xl:px-5 py-2.5 rounded-full border text-[10px] xl:text-[11px] 2xl:text-[12px] font-bold tracking-[0.12em] 2xl:tracking-[0.16em] uppercase transition-all duration-300 whitespace-nowrap"
              style={{ borderColor: BRAND, color: BRAND }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = BRAND; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = BRAND; }}
            >
              {t.nav.contact}
            </motion.a>
          </div>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-black transition-colors focus:outline-none"
          >
            {isOpen ? <X className={`w-7 h-7 ${solidBar ? 'text-black' : 'text-white'}`} /> : <Menu className="w-7 h-7" />}
          </button>

        </div>
      </motion.nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 lg:hidden"
            style={{ backgroundColor: BRAND_DARK }}
          >
            {navLinks.map((link, i) =>
              link.isRoute && !link.href.startsWith('/#') ? (
                <NavLink
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="text-2xl font-bold tracking-widest text-white/70 hover:text-white transition-colors uppercase"
                  >
                    {link.name}
                  </motion.span>
                </NavLink>
              ) : (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-2xl font-bold tracking-widest text-white/70 hover:text-white transition-colors uppercase"
                >
                  {link.name}
                </motion.a>
              )
            )}
            <div className="h-px w-32 bg-white/20" />
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="px-8 py-4 rounded-full bg-white font-bold text-sm tracking-wide hover:bg-white/90 transition-colors"
              style={{ color: BRAND_DARK }}
            >
              {t.nav.contact}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
