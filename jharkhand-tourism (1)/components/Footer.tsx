
import React from 'react';
import { useLocalization } from '../context/LocalizationContext';

const Footer: React.FC = () => {
  const { t } = useLocalization();

  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-semibold text-emerald-400">{t('footer_contact')}</h3>
            <p className="mt-4 text-gray-300">
              Jharkhand Tourism Development Corporation Ltd.<br />
              Ranchi, Jharkhand, India
            </p>
            <p className="mt-2 text-gray-300">
              Email: contact@jharkhandtourism.gov
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-red-500">{t('footer_sos')}</h3>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>{t('footer_police')}</li>
              <li>{t('footer_ambulance')}</li>
            </ul>
          </div>
          <div>
             <h3 className="text-xl font-semibold text-emerald-400">{t('footer_tourism_helpdesk')}</h3>
              <p className="mt-4 text-2xl font-bold tracking-wider text-white">
                1800-123-4567
              </p>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Jharkhand Tourism. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
