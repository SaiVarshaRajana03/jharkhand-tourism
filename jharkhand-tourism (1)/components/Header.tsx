
import React, { useState } from 'react';
import { useLocalization } from '../context/LocalizationContext';
import { Page } from '../types';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';

interface HeaderProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
  const { language, setLanguage, t } = useLocalization();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks: { page: Page; labelKey: string }[] = [
    { page: 'home', labelKey: 'nav_home' },
    { page: 'map', labelKey: 'nav_map' },
    { page: 'planner', labelKey: 'nav_planner' },
    { page: 'marketplace', labelKey: 'nav_marketplace' },
    { page: 'events', labelKey: 'nav_events' },
  ];

  const handleNavClick = (page: Page) => {
    setActivePage(page);
    setIsMenuOpen(false);
  };

  const NavLinkItems = () => (
    <>
      {navLinks.map(({ page, labelKey }) => (
        <a
          key={page}
          href="#"
          onClick={(e) => { e.preventDefault(); handleNavClick(page); }}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
            activePage === page
              ? 'bg-emerald-700 text-white'
              : 'text-gray-700 hover:bg-emerald-100 hover:text-emerald-800'
          }`}
        >
          {t(labelKey)}
        </a>
      ))}
    </>
  );

  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" onClick={(e) => { e.preventDefault(); setActivePage('home'); }} className="flex items-center space-x-2">
               <svg className="h-10 w-10 text-emerald-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.916 17.916 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
              <span className="text-2xl font-bold text-gray-800">Jharkhand</span>
            </a>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <NavLinkItems />
          </div>
          <div className="hidden md:block">
            {/* Language Switcher */}
            <div className="relative bg-gray-200 rounded-full p-1 flex items-center">
              <button
                onClick={() => setLanguage('en')}
                className={`w-16 py-1 text-sm rounded-full transition-colors duration-300 ${language === 'en' ? 'bg-emerald-600 text-white shadow' : 'text-gray-600'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`w-16 py-1 text-sm rounded-full transition-colors duration-300 ${language === 'hi' ? 'bg-emerald-600 text-white shadow' : 'text-gray-600'}`}
              >
                HI
              </button>
            </div>
          </div>
          <div className="md:hidden flex items-center">
             <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-emerald-600 hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500"
            >
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <NavLinkItems />
            <div className="relative bg-gray-200 rounded-full p-1 flex items-center mt-4">
              <button
                onClick={() => setLanguage('en')}
                className={`w-16 py-1 text-sm rounded-full transition-colors duration-300 ${language === 'en' ? 'bg-emerald-600 text-white shadow' : 'text-gray-600'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`w-16 py-1 text-sm rounded-full transition-colors duration-300 ${language === 'hi' ? 'bg-emerald-600 text-white shadow' : 'text-gray-600'}`}
              >
                HI
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
