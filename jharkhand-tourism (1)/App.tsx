
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import MapPage from './components/MapPage';
import ItineraryPlannerPage from './components/ItineraryPlannerPage';
import MarketplacePage from './components/MarketplacePage';
import EventsPage from './components/EventsPage';
import { Page } from './types';
import { LocalizationProvider } from './context/LocalizationContext';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setActivePage={setCurrentPage} />;
      case 'map':
        return <MapPage />;
      case 'planner':
        return <ItineraryPlannerPage />;
      case 'marketplace':
        return <MarketplacePage />;
      case 'events':
        return <EventsPage />;
      default:
        return <HomePage setActivePage={setCurrentPage} />;
    }
  };

  return (
    <LocalizationProvider>
      <div className="bg-gray-50 min-h-screen flex flex-col antialiased">
        <Header activePage={currentPage} setActivePage={setCurrentPage} />
        <main className="flex-grow">
          {renderPage()}
        </main>
        <Footer />
      </div>
    </LocalizationProvider>
  );
};

export default App;
