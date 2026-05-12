
export type Page = 'home' | 'map' | 'planner' | 'marketplace' | 'events';

export type Language = 'en' | 'hi';

export interface TouristSpot {
  id: string;
  name: { [key in Language]: string };
  description: { [key in Language]: string };
  category: 'eco' | 'waterfall' | 'cultural';
  image: string;
}

export interface MarketplaceItem {
  id: string;
  name: { [key in Language]: string };
  type: 'handicraft' | 'homestay';
  image: string;
  price?: { [key in Language]: string };
  description: { [key in Language]: string };
}

export interface CulturalEvent {
  id: string;
  name: { [key in Language]: string };
  date: { [key in Language]: string };
  description: { [key in Language]: string };
  image: string;
}

export interface ItineraryDay {
    day: number;
    title: string;
    activities: string;
    accommodation: string;
}

export interface ItineraryPlan {
    itinerary: ItineraryDay[];
}
