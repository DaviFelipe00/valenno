import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/language-context';
import { NavLink, useLocation } from 'react-router-dom';

const BRAND = '#1a6bc1';
const BRAND_DARK = '#155fa0';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const location = useLocation();
  const isPortfolio = location.pathname === '/portfolio';
  const isNoticias   = location.pathname === '/noticias';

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
  const isAltPage = isPortfolio || isNoticias;
  const anchorPrefix = isAltPage ? '/' : '';

  const navLinks = [
    { name: t.nav.home,        href: isAltPage ? '/'              : '#home',       isRoute: isAltPage },
    { name: t.nav.expertises,  href: isAltPage ? '/#expertises'   : '#expertises', isRoute: isAltPage },
    { name: t.nav.about,       href: isAltPage ? '/#about'        : '#about',      isRoute: isAltPage },
    { name: t.nav.team,        href: isAltPage ? '/#team'         : '#team',       isRoute: isAltPage },
    { name: 'PORTFÓLIO',       href: '/portfolio',                                isRoute: true        },
    { name: 'NOTÍCIAS',        href: '/noticias',                                 isRoute: true        },
    { name: t.nav.contactLink, href: isAltPage ? '/#contact'      : '#contact',    isRoute: isAltPage },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-2xl border-b border-gray-200 shadow-sm py-4'
            : 'bg-transparent py-6 lg:py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">

          {/* Logo */}
          <NavLink to="/" className="flex items-center">
            <img src="/logo.png" alt="Valenno" className="h-9 w-auto" />
          </NavLink>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              const isActive = (link.href === '/portfolio' && isPortfolio) || (link.href === '/noticias' && isNoticias);
              return link.isRoute && !link.href.startsWith('/#') ? (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className="relative group"
                >
                  <span
                    className="text-[11px] font-bold tracking-[0.16em] uppercase transition-colors"
                    style={{ color: isActive ? BRAND : '' }}
                  >
                    {link.name}
                    <span
                      className="absolute -bottom-0.5 left-0 h-[2px] rounded-full transition-all duration-300"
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
                  className="text-[11px] font-bold tracking-[0.16em] text-gray-500 hover:text-gray-900 transition-colors uppercase relative group"
                >
                  {link.name}
                  <span
                    className="absolute -bottom-0.5 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-300 rounded-full"
                    style={{ backgroundColor: BRAND }}
                  />
                </a>
              );
            })}
          </div>

          {/* CTA — desktop */}
          <div className="hidden lg:block">
            <motion.a
              href={isAltPage ? '/#contact' : '#contact'}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 text-[11px] font-bold tracking-widest uppercase transition-all duration-300"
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
            className="lg:hidden p-2 text-gray-800 transition-colors focus:outline-none"
          >
            {isOpen ? <X className="w-7 h-7 text-white" /> : <Menu className="w-7 h-7" />}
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
              href={isAltPage ? '/#contact' : '#contact'}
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
