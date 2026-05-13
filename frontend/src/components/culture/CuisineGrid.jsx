import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cuisineItems } from '../../data/cultureData';
import { FaFire, FaMapMarkerAlt, FaTimes, FaCalendarPlus, FaClock, FaTag } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const CuisineGrid = () => {
  const [selectedCuisine, setSelectedCuisine] = useState(null);

  // Background scroll lock
  useEffect(() => {
    if (selectedCuisine) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCuisine]);

  const handleAddToItinerary = (item) => {
    const savedItems = JSON.parse(localStorage.getItem('custom_itinerary_items') || '[]');
    if (savedItems.find(i => i.id === item.id)) {
      toast.error(`${item.name} is already in your itinerary!`);
      return;
    }
    savedItems.push({
      ...item,
      addedAt: new Date().toISOString(),
      type: 'culture_cuisine'
    });
    localStorage.setItem('custom_itinerary_items', JSON.stringify(savedItems));
    toast.success(`${item.name} added to your itinerary!`);
  };

  const getSpiceIconColor = (level) => {
    switch(level) {
      case 'mild': return 'text-green-500';
      case 'medium': return 'text-orange-500';
      case 'hot': return 'text-red-600';
      case 'very spicy': return 'text-red-700';
      case 'extra spicy': return 'text-red-800';
      default: return 'text-gray-400';
    }
  };

  const getSpiceIcons = (level) => {
    let count = 1;
    if (level === 'extra spicy') count = 5;
    else if (level === 'very spicy') count = 4;
    else if (level === 'hot') count = 3;
    else if (level === 'medium') count = 2;
    
    return (
      <div className={`flex space-x-1 ${getSpiceIconColor(level)}`} title={`Spice Level: ${level}`}>
        {[...Array(count)].map((_, i) => <FaFire key={i} size={14} />)}
        {[...Array(5 - count)].map((_, i) => <FaFire key={i + count} size={14} className="text-gray-300 opacity-30" />)}
      </div>
    );
  };

  return (
    <div className="py-24 bg-gray-50 dark:bg-gray-900/50" id="cuisine">
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2 block"
          >
            Culinary Heritage
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Flavors of the South</h2>
          <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
            A unique culinary blend influenced by Kerala and Tamil Nadu, featuring abundant seafood, coconut, and local spices harvested from the Western Ghats.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {cuisineItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group cursor-pointer border border-gray-100 dark:border-gray-700"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              onClick={() => setSelectedCuisine(item)}
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-lg">
                  {getSpiceIcons(item.spiceLevel)}
                </div>
                {item.category && (
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">
                      {item.category}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-500 transition-colors">{item.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2 leading-relaxed h-12">{item.description}</p>
                <div className="pt-5 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <FaMapMarkerAlt className="mr-2 text-orange-500" />
                    <span className="truncate max-w-[150px]">{item.bestPlace}</span>
                  </div>
                  <button className="text-orange-500 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Details <span>→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedCuisine && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div 
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCuisine(null)}
              />
              <motion.div 
                className="relative bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row border border-white/10"
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                <button 
                  className="absolute top-6 left-6 z-20 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-all hover:scale-110 active:scale-95 border border-white/20 group"
                  onClick={() => setSelectedCuisine(null)}
                  title="Go Back"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                
                <div className="md:w-1/2 h-72 md:h-auto relative">
                  <img src={selectedCuisine.image} alt={selectedCuisine.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {selectedCuisine.category || 'Traditional'}
                      </span>
                      <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                         {getSpiceIcons(selectedCuisine.spiceLevel)}
                      </div>
                    </div>
                    <h3 className="text-4xl font-bold text-white leading-tight">{selectedCuisine.name}</h3>
                  </div>
                </div>
                
                <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-3">
                        <FaTag className="text-orange-500" /> About this Dish
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                        {selectedCuisine.description}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Preparation</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                          <FaClock className="text-orange-500" /> {selectedCuisine.preparationTime || '30-45 mins'}
                        </p>
                      </div>
                      <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Price Range</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {selectedCuisine.price || '₹150 - ₹300'}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 bg-orange-50 dark:bg-orange-900/10 rounded-3xl border border-orange-100 dark:border-orange-900/20">
                      <h4 className="text-sm font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-2">Best Place to Try</h4>
                      <div className="flex items-start gap-3">
                        <FaMapMarkerAlt className="text-orange-500 mt-1" />
                        <p className="text-gray-800 dark:text-gray-200 font-medium">
                          {selectedCuisine.bestPlace}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <button 
                        onClick={() => handleAddToItinerary(selectedCuisine)}
                        className="w-full flex items-center justify-center px-8 py-5 bg-orange-600 text-white rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-xl shadow-orange-200 dark:shadow-none hover:scale-[1.02] active:scale-95"
                      >
                        <FaCalendarPlus className="mr-3" />
                        Add to Foodie Plan
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CuisineGrid;
