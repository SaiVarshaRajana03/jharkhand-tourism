
import React from 'react';
import { useLocalization } from '../context/LocalizationContext';
import { culturalEvents } from '../data/content';
import { CulturalEvent } from '../types';

const EventCard: React.FC<{ event: CulturalEvent }> = ({ event }) => {
  const { language } = useLocalization();
  return (
    <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <img src={event.image} alt={event.name[language]} className="md:w-1/3 h-56 md:h-auto object-cover" />
      <div className="p-6 flex flex-col justify-center">
        <p className="text-sm font-semibold text-emerald-600 mb-1">{event.date[language]}</p>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{event.name[language]}</h3>
        <p className="text-gray-600">{event.description[language]}</p>
      </div>
    </div>
  );
};

const EventsPage: React.FC = () => {
  const { t } = useLocalization();

  return (
    <div className="bg-emerald-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t('events_title')}</h2>
          <p className="mt-4 text-lg text-gray-600">{t('events_desc')}</p>
        </div>

        <div className="space-y-8">
          {culturalEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventsPage;
