
import React, { useState } from 'react';
import { useLocalization } from '../context/LocalizationContext';
import { marketplaceItems } from '../data/content';
import { MarketplaceItem } from '../types';

type ItemTypeFilter = 'all' | MarketplaceItem['type'];

const ItemCard: React.FC<{ item: MarketplaceItem }> = ({ item }) => {
  const { language } = useLocalization();
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
      <div className="relative">
        <img src={item.image} alt={item.name[language]} className="w-full h-56 object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
      </div>
      <div className="p-6">
        <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-2 ${item.type === 'handicraft' ? 'bg-amber-100 text-amber-800' : 'bg-cyan-100 text-cyan-800'}`}>
          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
        </span>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name[language]}</h3>
        <p className="text-gray-600 text-sm mb-4">{item.description[language]}</p>
        {item.price && (
          <p className="font-semibold text-emerald-600">{item.price[language]}</p>
        )}
      </div>
    </div>
  );
};

const MarketplacePage: React.FC = () => {
  const { t } = useLocalization();
  const [filter, setFilter] = useState<ItemTypeFilter>('all');
  
  const filteredItems = filter === 'all'
    ? marketplaceItems
    : marketplaceItems.filter(item => item.type === filter);

  const filters: { value: ItemTypeFilter; labelKey: string }[] = [
    { value: 'all', labelKey: 'map_filter_all' },
    { value: 'handicraft', labelKey: 'marketplace_handicrafts' },
    { value: 'homestay', labelKey: 'marketplace_homestays' },
  ];

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t('marketplace_title')}</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">{t('marketplace_desc')}</p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          {filters.map(({ value, labelKey }) => (
             <button
              key={value}
              onClick={() => setFilter(value)}
              className={`px-6 py-2 text-sm md:text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105 ${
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
          {filteredItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;
