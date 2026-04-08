import React, { useState } from 'react';
import LanguageContext from './language-context';
import { translations } from './translations';

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('pt'); // Default language is Portuguese

  const toggleLanguage = () => {
    setLanguage((prevLang) => (prevLang === 'pt' ? 'en' : 'pt'));
  };

  const setLanguageSpecific = (code) => {
    setLanguage(code);
  };

  // The 't' object resolves the current dictionary immediately
  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguageSpecific, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
