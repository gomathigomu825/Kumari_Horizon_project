import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { handicrafts, handicraftShops } from '../../data/cultureData';
import { FaTimes, FaMapMarkerAlt, FaShoppingBag, FaTag, FaInfoCircle, FaClock, FaPhone } from 'react-icons/fa';

const HandicraftsSection = () => {
  const [selectedCraft, setSelectedCraft] = useState(null);
  const [selectedShop, setSelectedShop] = useState(null);

  // Background scroll lock
  useEffect(() => {
    if (selectedCraft || selectedShop) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCraft, selectedShop]);

  return (
    <div className="py-24 bg-white dark:bg-gray-900" id="handicrafts">
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-bold tracking-wider uppercase text-sm mb-2 block"
          >
            Artisan Heritage
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Local Artistry & Handicrafts</h2>
          <div className="w-24 h-1.5 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Take home a piece of Kanniyakumari. Our skilled artisans craft beautiful souvenirs using techniques honed over centuries, from sea-shell art to intricate wood carvings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {handicrafts.map((craft, index) => (
            <motion.div
              key={craft.id}
              className="group cursor-pointer flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setSelectedCraft(craft)}
            >
              <div className="relative h-56 rounded-[2rem] overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-all duration-500">
                <img 
                  src={craft.image} 
                  alt={craft.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                   <span className="text-white text-xs font-bold uppercase tracking-widest bg-amber-500/80 backdrop-blur-sm px-3 py-1 rounded-full">
                     View Details
                   </span>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-center text-lg group-hover:text-amber-600 transition-colors">
                {craft.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-1 uppercase tracking-widest font-semibold">
                {craft.material || 'Traditional Craft'}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-amber-50 dark:bg-amber-900/10 rounded-[3rem] p-10 md:p-16 text-center border border-amber-100 dark:border-amber-900/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <FaShoppingBag size={120} className="text-amber-500" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Where to Buy Authentic Pieces</h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            Support local livelihoods by purchasing directly from authorized emporiums. These centers ensure fair wages for artisans and guarantee the authenticity of the materials used.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {handicraftShops.map((shop) => (
              <button 
                key={shop.id} 
                onClick={() => setSelectedShop(shop)}
                className="px-8 py-4 bg-white dark:bg-gray-800 rounded-2xl text-amber-900 dark:text-amber-400 font-bold shadow-sm border border-amber-200 dark:border-amber-900/30 hover:shadow-lg hover:scale-105 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-all active:scale-95"
              >
                {shop.name}
              </button>
            ))}
          </div>
        </div>

        {/* Craft Modal */}
        <AnimatePresence>
          {selectedCraft && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div 
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCraft(null)}
              />
              <motion.div 
                className="relative bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-white/10"
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                <button 
                  className="absolute top-6 left-6 z-20 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-all hover:scale-110 active:scale-95 border border-white/20 group"
                  onClick={() => setSelectedCraft(null)}
                  title="Go Back"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                
                <div className="h-64 sm:h-80 relative shrink-0">
                  <img src={selectedCraft.image} alt={selectedCraft.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                      {selectedCraft.material || 'Traditional'}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">{selectedCraft.name}</h3>
                  </div>
                </div>
                
                <div className="p-8 sm:p-10 overflow-y-auto custom-scrollbar">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-3">
                        <FaInfoCircle className="text-amber-500" /> Craftsmanship Details
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                        {selectedCraft.description}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-6 bg-amber-50 dark:bg-amber-900/10 rounded-3xl border border-amber-100 dark:border-amber-900/20">
                        <h4 className="text-xs font-bold text-amber-600 dark:text-orange-400 uppercase tracking-widest mb-2">Price Range</h4>
                        <p className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                          <FaTag className="text-amber-500" /> {selectedCraft.price || '₹200 - ₹2000'}
                        </p>
                      </div>
                      <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Availability</h4>
                        <div className="flex items-start gap-3">
                          <FaMapMarkerAlt className="text-amber-500 mt-1 flex-shrink-0" />
                          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                            {selectedCraft.whereToBuy || 'Main Market & Beach Emporiums'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Shop Modal */}
        <AnimatePresence>
          {selectedShop && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div 
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedShop(null)}
              />
              <motion.div 
                className="relative bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-white/10"
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                <button 
                  className="absolute top-6 left-6 z-20 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-all hover:scale-110 active:scale-95 border border-white/20 group"
                  onClick={() => setSelectedShop(null)}
                  title="Go Back"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                
                <div className="h-64 sm:h-80 relative shrink-0">
                  <img src={selectedShop.imageUrl} alt={selectedShop.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                      {selectedShop.category}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">{selectedShop.name}</h3>
                  </div>
                </div>
                
                <div className="p-8 sm:p-10 overflow-y-auto custom-scrollbar">
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2 space-y-6">
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-3">
                            <FaInfoCircle className="text-amber-500" /> About the Shop
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {selectedShop.longDescription}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Featured Products</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedShop.products.map((product, idx) => (
                              <span key={idx} className="px-3 py-1 bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-400 rounded-lg text-sm font-medium border border-amber-100 dark:border-amber-900/20">
                                {product}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Location & Distance</p>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <FaMapMarkerAlt className="text-amber-500 mt-1 flex-shrink-0" />
                              <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{selectedShop.location}</p>
                            </div>
                            <p className="text-xs font-bold text-amber-600 ml-7">({selectedShop.distanceFromKanyakumari} from Kanyakumari)</p>
                          </div>
                        </div>
                        
                        <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Timings & Contact</p>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <FaClock className="text-amber-500 flex-shrink-0" />
                              <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{selectedShop.openingHours}</p>
                            </div>
                            {selectedShop.contact && (
                              <div className="flex items-center gap-3">
                                <FaPhone className="text-amber-500 flex-shrink-0" />
                                <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{selectedShop.contact}</p>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="p-5 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                          <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">Price Range</p>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">{selectedShop.priceRange}</p>
                        </div>
                      </div>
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

export default HandicraftsSection;
