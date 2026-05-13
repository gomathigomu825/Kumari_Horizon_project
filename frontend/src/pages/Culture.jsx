import React, { useState, useEffect, useRef } from 'react';
import HeroSection from '../components/culture/HeroSection';
import CultureStats from '../components/culture/CultureStats';
import ArtFormsGrid from '../components/culture/ArtFormsGrid';
import FestivalCalendar from '../components/culture/FestivalCalendar';
import CuisineGrid from '../components/culture/CuisineGrid';
import TribalCultureSection from '../components/culture/TribalCultureSection';
import HandicraftsSection from '../components/culture/HandicraftsSection';
import CulturalExperiences from '../components/culture/CulturalExperiences';
import EtiquetteTips from '../components/culture/EtiquetteTips';
import CultureGallery from '../components/culture/CultureGallery';
import IndigenousCommunities from '../components/culture/IndigenousCommunities';
import { 
  Palette, Calendar, Utensils, ShoppingBag, 
  Compass, Users, Image 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Culture = () => {
  const [activeCategory, setActiveCategory] = useState('artforms');
  const [selectedCategoryInfo, setSelectedCategoryInfo] = useState(null);
  
  // Refs for each section
  const artFormsRef = useRef(null);
  const festivalsRef = useRef(null);
  const cuisineRef = useRef(null);
  const handicraftsRef = useRef(null);
  const experiencesRef = useRef(null);
  const tribalRef = useRef(null);
  const galleryRef = useRef(null);

  const categoryRefs = {
    artforms: artFormsRef,
    festivals: festivalsRef,
    cuisine: cuisineRef,
    handicrafts: handicraftsRef,
    experiences: experiencesRef,
    tribal: tribalRef,
    gallery: galleryRef
  };

  // Category data with detailed descriptions
  const categories = [
    { 
      id: 'artforms', 
      name: 'Art Forms', 
      icon: Palette, 
      color: 'bg-purple-500', 
      count: '8+',
      description: 'Experience the soul of Kanniyakumari through its vibrant performing arts. From the mystical Pulluvan Pattu to the high-energy Kolkali, these traditions have been preserved for centuries in the district\'s temples and rural hamlets.',
      longDescription: 'The cultural landscape of Kanniyakumari is a unique confluence of Tamil and Keralite artistic traditions. The district is renowned for its ritualistic art forms like Mudiyettu (UNESCO recognized) and classical festivals like Natyanjali. Every village has its own "Theru Koothu" (Street Theater) and folk dances that celebrate harvest, mythology, and maritime life. Exploring these art forms provides a deep insight into the spiritual and social fabric of the southernmost tip of India.'
    },
    { 
      id: 'festivals', 
      name: 'Festivals', 
      icon: Calendar, 
      color: 'bg-red-500', 
      count: '12+',
      description: 'A year-round celebration of faith and community. Kanniyakumari\'s festivals are a testament to its religious harmony and maritime heritage.',
      longDescription: 'From the massive temple chariots of Suchindram to the illuminated "Christmas Stars" in coastal fishing villages, the district is always in a state of celebration. Major events like the Kumari Amman Temple car festival, the St. Francis Xavier feast, and the grand Pongal celebrations bring together people of all faiths. These festivals are not just religious events but massive community gatherings featuring traditional music, fairgrounds, and unique ritualistic practices.'
    },
    { 
      id: 'cuisine', 
      name: 'Cuisine', 
      icon: Utensils, 
      color: 'bg-orange-500', 
      count: '15+',
      description: 'A culinary journey through coconut groves and coastal waters. Discover a unique blend of flavors that defines the Kerala-Tamil border.',
      longDescription: 'Kanniyakumari\'s food is a spicy, aromatic symphony dominated by three elements: fresh seafood, abundant coconut, and locally grown spices. Unlike the rest of Tamil Nadu, the influence of Kerala is heavy here, seen in the use of coconut oil and steamed dishes like Puttu. Signature items include the fiery Nethili (Anchovy) Peera, the iconic Muttom Fish Curry, and the unique sweet-and-savory Pazham Pori. The street food culture, featuring Kothu Parotta and Karupatti Coffee, offers an authentic taste of local life.'
    },
    { 
      id: 'tribal', 
      name: 'Tribal Communities', 
      icon: Users, 
      color: 'bg-amber-500', 
      count: '5+',
      description: 'Meet the original guardians of the Western Ghats. The Kani and Malavedar tribes offer a glimpse into ancient sustainable living.',
      longDescription: 'Deep within the Pechiparai and Kodayar forest ranges live the Kani and Malavedar tribes. These indigenous communities possess incredible knowledge of medicinal plants (like the famous Arogyapacha) and forest ecology. Their lifestyle is a model of sustainability, centered around honey collection, bamboo crafts, and traditional agriculture. Visiting these settlements (with proper permissions) is a profound experience that connects you with the primordial heritage of the mountains.'
    },
    { 
      id: 'handicrafts', 
      name: 'Handicrafts', 
      icon: ShoppingBag, 
      color: 'bg-green-500', 
      count: '10+',
      description: 'Preserving manual excellence. Explore the intricate world of conch shells, palm leaf weaving, and traditional wood carving.',
      longDescription: 'The artisans of Kanniyakumari transform natural resources into exquisite works of art. The district is famous for its Conch Shell crafts, reflecting its maritime location. The palmyra palm, the state tree, provides materials for intricate basketry and mats. In Nagercoil, generations of woodcarvers create temple chariots and decorative panels, while the villages of Kottar are known for their delicate lace-making, a legacy of European missionaries.'
    },
    { 
      id: 'experiences', 
      name: 'Experiences', 
      icon: Compass, 
      color: 'bg-blue-500', 
      count: '6+',
      description: 'Dive deep into local life with hands-on activities. From cooking classes to boat processions, these are memories in the making.',
      longDescription: 'Culture at Kumari Horizon is not just for observation; it\'s for participation. We offer curated experiences that let you live like a local. Learn the art of drawing a Kolam at dawn, participate in a coastal cooking workshop, or join a guided eco-tour to a tribal hamlet. These immersive activities are designed to create meaningful connections between travelers and the vibrant local community, ensuring your journey is both authentic and unforgettable.'
    },
    { 
      id: 'gallery', 
      name: 'Gallery', 
      icon: Image, 
      color: 'bg-pink-500', 
      count: '50+',
      description: 'A visual tribute to the heritage of the Cape. Browse through our curated collection of moments, rituals, and landscapes.',
      longDescription: 'Our gallery is a living archive of the cultural diversity of Kanniyakumari. From the vibrant colors of temple festivals to the serene daily lives of coastal fishermen, these images capture the essence of a land where tradition meets the sea. Each photograph tells a story of a ritual preserved, a craft perfected, or a community thriving in the southernmost tip of India.'
    }
  ];

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Kanniyakumari Culture | Kumari Horizon';
  }, []);

  // Scroll to section
  const scrollToSection = (sectionId) => {
    const ref = categoryRefs[sectionId];
    if (ref && ref.current) {
      const yOffset = -180; // Adjust for sticky header
      const y = ref.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveCategory(sectionId);
    }
  };

  // Update active category based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      let current = activeCategory;
      for (const [id, ref] of Object.entries(categoryRefs)) {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          // Detection threshold logic
          if (rect.top <= 250 && rect.bottom >= 250) {
            current = id;
            break;
          }
        }
      }
      if (current !== activeCategory) {
        setActiveCategory(current);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory]);

  return (
    <div className="font-sans bg-gray-50 dark:bg-gray-900 min-h-screen">
      <HeroSection />
      <CultureStats />
      
      {/* STICKY CATEGORY CARDS */}
      <div className="sticky top-16 md:top-20 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md py-4 shadow-md border-b border-gray-200 dark:border-gray-800 transition-all duration-300">
        <div className="container mx-auto px-4 max-w-screen-2xl">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <div key={category.id} className="relative group">
                <button
                  onClick={() => scrollToSection(category.id)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-2xl transition-all duration-500 ${
                    activeCategory === category.id
                      ? `${category.color} text-white shadow-xl scale-105`
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-lg hover:scale-105 border border-gray-100 dark:border-gray-700'
                  }`}
                >
                  <category.icon size={20} className={activeCategory === category.id ? 'animate-pulse' : ''} />
                  <span className="text-sm md:text-base font-bold tracking-wide">{category.name}</span>
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCategoryInfo(category);
                    }}
                    className={`ml-2 p-1 rounded-full hover:bg-white/20 transition-colors cursor-help ${
                      activeCategory === category.id ? 'text-white' : 'text-gray-400'
                    }`}
                    title="View Overview"
                  >
                    <Users size={14} />
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="pb-20">
        <div ref={artFormsRef} className="scroll-mt-32">
          <ArtFormsGrid />
        </div>
        
        <div ref={festivalsRef} className="scroll-mt-32">
          <FestivalCalendar />
        </div>
        
        <div ref={cuisineRef} className="scroll-mt-32">
          <CuisineGrid />
        </div>

        <div ref={tribalRef} className="scroll-mt-32">
          <IndigenousCommunities />
          <TribalCultureSection />
        </div>

        <div ref={handicraftsRef} className="scroll-mt-32">
          <HandicraftsSection />
        </div>

        <div ref={experiencesRef} className="scroll-mt-32">
          <CulturalExperiences />
          <EtiquetteTips />
        </div>

        <div ref={galleryRef} className="scroll-mt-32">
          <CultureGallery />
        </div>
      </div>

      {/* Category Overview Modal */}
      <AnimatePresence>
        {selectedCategoryInfo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCategoryInfo(null)}
            />
            <motion.div 
              className="relative bg-white dark:bg-gray-900 rounded-[3rem] overflow-hidden shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-white/10"
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
            >
              <div className={`${selectedCategoryInfo.color} p-12 text-white relative shrink-0`}>
                <button 
                  className="absolute top-8 left-8 z-20 p-3 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-full text-white transition-all hover:scale-110 active:scale-95 border border-white/20 group"
                  onClick={() => setSelectedCategoryInfo(null)}
                  title="Go Back"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                <selectedCategoryInfo.icon size={64} className="mb-6 opacity-20 absolute -bottom-4 -right-4" />
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <selectedCategoryInfo.icon size={32} />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest opacity-80">Category Overview</span>
                </div>
                <h3 className="text-5xl font-bold">{selectedCategoryInfo.name}</h3>
              </div>
              <div className="p-12 overflow-y-auto custom-scrollbar">
                <p className="text-2xl font-medium text-gray-900 dark:text-white mb-6 leading-tight">
                  {selectedCategoryInfo.description}
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg mb-10">
                  {selectedCategoryInfo.longDescription}
                </p>
                <button 
                  onClick={() => {
                    scrollToSection(selectedCategoryInfo.id);
                    setSelectedCategoryInfo(null);
                  }}
                  className={`w-full py-5 rounded-2xl font-bold text-white shadow-xl transition-all hover:scale-[1.02] active:scale-95 ${selectedCategoryInfo.color}`}
                >
                  Explore {selectedCategoryInfo.name} Section
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Culture;
