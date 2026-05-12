
import React from 'react';
import { useLocalization } from '../context/LocalizationContext';
import { Page } from '../types';

interface HomePageProps {
  setActivePage: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setActivePage }) => {
  const { t } = useLocalization();

  return (
    <div className="hero-bg text-white">
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
            {t('hero_title')}
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl font-light mb-2" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
            {t('hero_subtitle')}
          </p>
          <div className="inline-block bg-emerald-600/80 backdrop-blur-sm px-6 py-2 rounded-full mb-8">
            <p className="text-xl md:text-2xl font-semibold">
              {t('hero_tagline')}
            </p>
          </div>
          <div>
            <button
              onClick={() => setActivePage('map')}
              className="bg-white text-emerald-700 font-bold py-3 px-8 rounded-full text-lg hover:bg-emerald-100 transform hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              {t('hero_button')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
