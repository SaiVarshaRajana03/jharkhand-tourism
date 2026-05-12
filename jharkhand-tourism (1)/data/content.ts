
import { Language, TouristSpot, MarketplaceItem, CulturalEvent } from '../types';

export const translations: { [key in Language]: { [key: string]: string } } = {
  en: {
    // Nav
    nav_home: 'Home',
    nav_map: 'Interactive Map',
    nav_planner: 'Itinerary Planner',
    nav_marketplace: 'Local Marketplace',
    nav_events: 'Events',
    // Hero
    hero_title: 'Discover Jharkhand',
    hero_subtitle: 'The Land of Forests and Waterfalls',
    hero_tagline: 'Eco & Cultural Tourism',
    hero_button: 'Explore Now',
    // Map
    map_title: 'Explore Our Destinations',
    map_filter_all: 'All',
    map_filter_eco: 'Eco-Tourism',
    map_filter_waterfall: 'Waterfalls',
    map_filter_cultural: 'Cultural Sites',
    // Planner
    planner_title: 'AI-Powered Itinerary Planner',
    planner_desc: 'Enter the duration of your trip, and our AI will craft a personalized itinerary for you.',
    planner_label: 'How many days is your trip?',
    planner_button: 'Generate Plan',
    planner_generating: 'Generating your personalized itinerary... This may take a moment.',
    planner_error: 'Sorry, we couldn\'t generate an itinerary. Please try again.',
    planner_day: 'Day',
    planner_activities: 'Activities',
    planner_accommodation: 'Accommodation Suggestion',
    // Marketplace
    marketplace_title: 'Local Marketplace',
    marketplace_desc: 'Support local artisans and experience authentic Jharkhand hospitality.',
    marketplace_handicrafts: 'Handicrafts',
    marketplace_homestays: 'Homestays',
    // Events
    events_title: 'Upcoming Festivals & Events',
    events_desc: 'Immerse yourself in the vibrant culture of Jharkhand.',
    // Footer
    footer_contact: 'Contact Us',
    footer_sos: 'Emergency SOS',
    footer_police: 'Police: 100',
    footer_ambulance: 'Ambulance: 108',
    footer_tourism_helpdesk: 'Tourism Help Desk: 1800-123-4567',
  },
  hi: {
    // Nav
    nav_home: 'होम',
    nav_map: 'इंटरैक्टिव मानचित्र',
    nav_planner: 'यात्रा योजनाकार',
    nav_marketplace: 'स्थानीय बाज़ार',
    nav_events: 'आयोजन',
    // Hero
    hero_title: 'झारखंड की खोज करें',
    hero_subtitle: 'जंगलों और झरनों की भूमि',
    hero_tagline: 'पर्यावरण और सांस्कृतिक पर्यटन',
    hero_button: 'अभी अन्वेषण करें',
    // Map
    map_title: 'हमारे गंतव्यों का अन्वेषण करें',
    map_filter_all: 'सभी',
    map_filter_eco: 'पर्यावरण-पर्यटन',
    map_filter_waterfall: 'झरने',
    map_filter_cultural: 'सांस्कृतिक स्थल',
    // Planner
    planner_title: 'एआई-संचालित यात्रा योजनाकार',
    planner_desc: 'अपनी यात्रा की अवधि दर्ज करें, और हमारा एआई आपके लिए एक व्यक्तिगत यात्रा कार्यक्रम तैयार करेगा।',
    planner_label: 'आपकी यात्रा कितने दिनों की है?',
    planner_button: 'योजना बनाएं',
    planner_generating: 'आपकी व्यक्तिगत यात्रा कार्यक्रम बनाया जा रहा है... इसमें कुछ समय लग सकता है।',
    planner_error: 'क्षमा करें, हम यात्रा कार्यक्रम नहीं बना सके। कृपया पुन: प्रयास करें।',
    planner_day: 'दिन',
    planner_activities: 'गतिविधियाँ',
    planner_accommodation: 'आवास सुझाव',
    // Marketplace
    marketplace_title: 'स्थानीय बाज़ार',
    marketplace_desc: 'स्थानीय कारीगरों का समर्थन करें और प्रामाणिक झारखंड आतिथ्य का अनुभव करें।',
    marketplace_handicrafts: 'हस्तशिल्प',
    marketplace_homestays: 'होमस्टे',
    // Events
    events_title: 'आगामी त्यौहार और आयोजन',
    events_desc: 'झारखंड की जीवंत संस्कृति में डूब जाएं।',
    // Footer
    footer_contact: 'संपर्क करें',
    footer_sos: 'आपातकालीन एसओएस',
    footer_police: 'पुलिस: १००',
    footer_ambulance: 'एम्बुलेंस: १०८',
    footer_tourism_helpdesk: 'पर्यटन हेल्प डेस्क: १८००-१२३-४५६७',
  },
};

export const touristSpots: TouristSpot[] = [
  { id: '1', name: { en: 'Dassam Falls', hi: 'दसम फॉल्स' }, description: { en: 'A spectacular waterfall where the Kanchi River falls from a height of 44 meters.', hi: 'एक शानदार झरना जहाँ कांची नदी 44 मीटर की ऊँचाई से गिरती है।' }, category: 'waterfall', image: 'https://picsum.photos/seed/dassam/600/400' },
  { id: '2', name: { en: 'Betla National Park', hi: 'बेतला राष्ट्रीय उद्यान' }, description: { en: 'Home to a diverse range of wildlife, including tigers, elephants, and deer.', hi: 'बाघ, हाथी और हिरण सहित विविध प्रकार के वन्यजीवों का घर।' }, category: 'eco', image: 'https://picsum.photos/seed/betla/600/400' },
  { id: '3', name: { en: 'Baidyanath Temple', hi: 'बैद्यनाथ मंदिर' }, description: { en: 'One of the twelve Jyotirlingas, the most sacred abodes of Shiva.', hi: 'बारह ज्योतिर्लिंगों में से एक, शिव के सबसे पवित्र निवासों में से एक।' }, category: 'cultural', image: 'https://picsum.photos/seed/baidyanath/600/400' },
  { id: '4', name: { en: 'Netarhat', hi: 'नेतरहाट' }, description: { en: 'Known as the "Queen of Chotanagpur," famous for its beautiful sunrise and sunset views.', hi: '"छोटानागपुर की रानी" के रूप में जाना जाता है, जो अपने खूबसूरत सूर्योदय और सूर्यास्त के दृश्यों के लिए प्रसिद्ध है।' }, category: 'eco', image: 'https://picsum.photos/seed/netarhat/600/400' },
  { id: '5', name: { en: 'Hundru Falls', hi: 'हुंडरू फॉल्स' }, description: { en: 'The Subarnarekha River falls from a height of 98 meters, creating a breathtaking sight.', hi: 'सुवर्णरेखा नदी 98 मीटर की ऊँचाई से गिरकर एक लुभावना दृश्य बनाती है।' }, category: 'waterfall', image: 'https://picsum.photos/seed/hundru/600/400' },
  { id: '6', name: { en: 'Maluti Temples', hi: 'मलुटी मंदिर' }, description: { en: 'A unique group of 72 ancient terracotta temples in Maluti village.', hi: 'मालुटी गांव में 72 प्राचीन टेराकोटा मंदिरों का एक अनूठा समूह।' }, category: 'cultural', image: 'https://picsum.photos/seed/maluti/600/400' },
];

export const marketplaceItems: MarketplaceItem[] = [
  { id: 'm1', name: { en: 'Dokra Art', hi: 'डोकरा कला' }, type: 'handicraft', image: 'https://picsum.photos/seed/dokra/600/400', description: { en: 'Exquisite metal crafts made using the lost-wax casting technique.', hi: 'लॉस्ट-वैक्स कास्टिंग तकनीक से बनी उत्कृष्ट धातु शिल्प।' }, price: { en: 'Starting from ₹500', hi: '₹500 से शुरू' } },
  { id: 'm2', name: { en: 'Paitkar Paintings', hi: 'पैतकर पेंटिंग्स' }, type: 'handicraft', image: 'https://picsum.photos/seed/paitkar/600/400', description: { en: 'A traditional folk painting style depicting stories of life after death.', hi: 'एक पारंपरिक लोक चित्रकला शैली जो मृत्यु के बाद के जीवन की कहानियों को दर्शाती है।' }, price: { en: 'Starting from ₹800', hi: '₹800 से शुरू' } },
  { id: 'm3', name: { en: 'Netarhat Jungle Stay', hi: 'नेतरहाट जंगल स्टे' }, type: 'homestay', image: 'https://picsum.photos/seed/homestay1/600/400', description: { en: 'Experience nature up close in a comfortable and rustic homestay.', hi: 'एक आरामदायक और देहाती होमस्टे में प्रकृति का करीब से अनुभव करें।' }, price: { en: '₹2500 / night', hi: '₹2500 / रात' } },
  { id: 'm4', name: { en: 'Bamboo Crafts', hi: 'बांस शिल्प' }, type: 'handicraft', image: 'https://picsum.photos/seed/bamboo/600/400', description: { en: 'Beautiful and functional items made from locally sourced bamboo.', hi: 'स्थानीय रूप से प्राप्त बांस से बनी सुंदर और कार्यात्मक वस्तुएं।' }, price: { en: 'Starting from ₹200', hi: '₹200 से शुरू' } },
  { id: 'm5', name: { en: 'Ranchi Riverside Homestay', hi: 'रांची रिवरसाइड होमस्टे' }, type: 'homestay', image: 'https://picsum.photos/seed/homestay2/600/400', description: { en: 'A peaceful retreat by the river, offering modern amenities.', hi: 'नदी के किनारे एक शांतिपूर्ण विश्राम, जो आधुनिक सुविधाएं प्रदान करता है।' }, price: { en: '₹3000 / night', hi: '₹3000 / रात' } },
  { id: 'm6', name: { en: 'Sohrai Art', hi: 'सोहराई कला' }, type: 'handicraft', image: 'https://picsum.photos/seed/sohrai/600/400', description: { en: 'Vibrant mural art traditionally painted on mud walls by tribal women.', hi: 'आदिवासी महिलाओं द्वारा पारंपरिक रूप से मिट्टी की दीवारों पर बनाई गई जीवंत भित्ति कला।' }, price: { en: 'Starting from ₹1200', hi: '₹1200 से शुरू' } },
];

export const culturalEvents: CulturalEvent[] = [
  { id: 'e1', name: { en: 'Sarhul Festival', hi: 'सरहुल महोत्सव' }, date: { en: 'March-April', hi: 'मार्च-अप्रैल' }, image: 'https://picsum.photos/seed/sarhul/600/400', description: { en: 'A major tribal festival celebrating the new year and the worship of the Sal tree.', hi: 'एक प्रमुख आदिवासी त्योहार जो नए साल और साल के पेड़ की पूजा का जश्न मनाता है।' } },
  { id: 'e2', name: { en: 'Karma Puja', hi: 'करमा पूजा' }, date: { en: 'August-September', hi: 'अगस्त-सितंबर' }, image: 'https://picsum.photos/seed/karma/600/400', description: { en: 'A festival dedicated to the worship of the Karam tree, seeking blessings for wealth and children.', hi: 'करम वृक्ष की पूजा को समर्पित एक त्योहार, जो धन और बच्चों के लिए आशीर्वाद मांगता है।' } },
  { id: 'e3', name: { en: 'Sohrai Festival', hi: 'सोहराई महोत्सव' }, date: { en: 'October-November', hi: 'अक्टूबर-नवंबर' }, image: 'https://picsum.photos/seed/sohraifest/600/400', description: { en: 'A harvest festival celebrated after Diwali, where cattle are adorned and worshipped.', hi: 'दिवाली के बाद मनाया जाने वाला एक फसल उत्सव, जहाँ मवेशियों को सजाया और पूजा जाता है।' } },
  { id: 'e4', name: { en: 'Tusu Parab', hi: 'टुसू परब' }, date: { en: 'January', hi: 'जनवरी' }, image: 'https://picsum.photos/seed/tusu/600/400', description: { en: 'A colorful harvest festival celebrated during the winter solstice, especially by the Kurmi community.', hi: 'शीतकालीन संक्रांति के दौरान मनाया जाने वाला एक रंगीन फसल उत्सव, विशेष रूप से कुर्मी समुदाय द्वारा।' } },
];
