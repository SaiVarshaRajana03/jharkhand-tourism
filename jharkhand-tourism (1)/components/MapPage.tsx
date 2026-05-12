
import React, { useState } from 'react';
import { useLocalization } from '../context/LocalizationContext';
import { touristSpots } from '../data/content';
import { TouristSpot } from '../types';

type CategoryFilter = 'all' | TouristSpot['category'];

const SpotCard: React.FC<{ spot: TouristSpot }> = ({ spot }) => {
  const { language } = useLocalization();
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
      <img src={spot.image} alt={spot.name[language]} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{spot.name[language]}</h3>
        <p className="text-gray-600 text-sm">{spot.description[language]}</p>
      </div>
    </div>
  );
};

const MapPage: React.FC = () => {
  const { t } = useLocalization();
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const filteredSpots = filter === 'all'
    ? touristSpots
    : touristSpots.filter(spot => spot.category === filter);

  const filters: { value: CategoryFilter; labelKey: string }[] = [
    { value: 'all', labelKey: 'map_filter_all' },
    { value: 'eco', labelKey: 'map_filter_eco' },
    { value: 'waterfall', labelKey: 'map_filter_waterfall' },
    { value: 'cultural', labelKey: 'map_filter_cultural' },
  ];

  return (
    <div className="bg-emerald-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t('map_title')}</h2>
        </div>

        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
          {filters.map(({ value, labelKey }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`px-4 py-2 md:px-6 md:py-2 text-sm md:text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105 ${
                filter === value
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-emerald-100'
              }`}
            >
              {t(labelKey)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSpots.map(spot => (
            <SpotCard key={spot.id} spot={spot} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapPage;
