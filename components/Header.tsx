
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';
import { Language } from '../types';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLocalization();

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'EN' },
    { code: 'mr', name: 'म' },
    { code: 'hi', name: 'हिं' },
  ];

  return (
    <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full p-1">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-300 ${
            language === lang.code ? 'bg-white text-[#1a472a]' : 'text-white hover:bg-white/30'
          }`}
        >
          {lang.name}
        </button>
      ))}
    </div>
  );
};

const Header: React.FC = () => {
  const { t } = useLocalization();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t('nav_home') },
    { to: '/about', label: t('nav_about') },
    { to: '/research', label: t('nav_research') },
    { to: '/fertilizers', label: t('nav_fertilizers') },
    { to: '/calculator', label: t('nav_calculator') },
    { to: '/sources', label: t('nav_sources') },
  ];

  const activeLinkStyle = {
    color: '#fefce8', // A light yellow for active links
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  };

  return (
    <header className="bg-green-800/90 text-white shadow-md sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-xl font-bold flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.636 5.636a9 9 0 0112.728 0M12 18.5a.5.5 0 100-1 .5.5 0 000 1zM12 14.5a.5.5 0 100-1 .5.5 0 000 1zM12 10.5a.5.5 0 100-1 .5.5 0 000 1z" />
              </svg>
              <span className="hidden sm:inline">Organic Horizon</span>
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-green-200 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/ask-rolex" className="bg-yellow-500 hover:bg-yellow-600 text-green-900 font-bold py-2 px-4 rounded-full transition-transform duration-300 hover:scale-105">
              {t('nav_ask_rolex')}
            </NavLink>
            <LanguageSwitcher />
          </div>
          <div className="md:hidden flex items-center">
             <NavLink to="/ask-rolex" className="bg-yellow-500 hover:bg-yellow-600 text-green-900 text-xs font-bold py-2 px-3 mr-2 rounded-full">
              {t('nav_ask_rolex')}
            </NavLink>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-green-200 hover:text-white hover:bg-green-700 focus:outline-none">
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path className={!isMenuOpen ? 'block' : 'hidden'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                <path className={isMenuOpen ? 'block' : 'hidden'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-green-800">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="block px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <div className="p-3">
             <LanguageSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;