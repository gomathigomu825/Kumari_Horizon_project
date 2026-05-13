import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { tribalPlaces } from '../../data/tribalData';
import { FaTimes, FaCalendarPlus, FaLeaf, FaMapMarkerAlt, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const IndigenousCommunities = () => {
  const [selectedTribe, setSelectedTribe] = useState(null);

  // Background scroll lock
  useEffect(() => {
    if (selectedTribe) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedTribe]);

  const handleAddToItinerary = (tribe) => {
    const savedItems = JSON.parse(localStorage.getItem('custom_itinerary_items') || '[]');
    if (savedItems.find(i => i.id === tribe.id)) {
      toast.error(`${tribe.name} is already in your itinerary!`);
      return;
    }
    savedItems.push({
      ...tribe,
      addedAt: new Date().toISOString(),
      type: 'tribal_visit'
    });
    localStorage.setItem('custom_itinerary_items', JSON.stringify(savedItems));
    toast.success(`${tribe.name} added to your itinerary!`);
  };

  return (
    <div className="py-20 bg-white dark:bg-gray-900" id="tribal-communities">
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2 block"
          >
            Indigenous Heritage
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            🌿 Indigenous Communities of Kanniyakumari
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-8"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed"
          >
            Explore the ancestral homes of the Kani and Malavedar tribes, keepers of ancient wisdom and the natural guardians of the Western Ghats.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tribalPlaces.map((tribe, index) => (
            <motion.div
              key={tribe.id}
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden cursor-pointer group hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-700"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedTribe(tribe)}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={tribe.imageUrl} 
                  alt={tribe.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                      {tribe.tribe}
                    </span>
                    <h3 className="text-xl font-bold text-white">{tribe.name}</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-300 text-sm flex items-center gap-2 mb-3">
                  <FaMapMarkerAlt className="text-orange-500" /> {tribe.location}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mt-2 line-clamp-3 leading-relaxed">
                  {tribe.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <button className="text-orange-500 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More <span>→</span>
                  </button>
                  <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{tribe.distanceFromKanyakumari}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Ethical Tourism Guidelines Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-green-50 dark:bg-green-900/10 rounded-3xl p-8 border border-green-100 dark:border-green-900/30 shadow-inner"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3">
              <div className="bg-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-200">
                <FaLeaf className="text-white text-3xl" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">🌱 Ethical Tourism Guidelines</h3>
              <p className="text-gray-600 dark:text-gray-400">
                To protect the privacy and culture of these indigenous communities, we ask all visitors to follow these guidelines strictly.
              </p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {tribalPlaces[0]?.ethicalGuidelines?.map((guideline, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800/50 rounded-2xl border border-green-50 dark:border-green-900/20 shadow-sm">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 leading-relaxed">{guideline}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tribe Modal */}
      <AnimatePresence>
        {selectedTribe && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTribe(null)}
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
                onClick={() => setSelectedTribe(null)}
                title="Go Back"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                  <path d="m15 18-6-6 6-6"/>
                </svg>
              </button>
              
              <div className="md:w-1/2 h-72 md:h-auto relative">
                <img src={selectedTribe.imageUrl} alt={selectedTribe.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
                <div className="absolute bottom-6 left-6 right-6 md:hidden">
                  <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                    {selectedTribe.tribe}
                  </span>
                  <h3 className="text-3xl font-bold text-white">{selectedTribe.name}</h3>
                </div>
              </div>
              
              <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                <div className="hidden md:block">
                  <span className="text-orange-500 text-sm font-bold uppercase tracking-wider mb-2 block">{selectedTribe.tribe} Tribe</span>
                  <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">{selectedTribe.name}</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2 mb-2">
                      <FaInfoCircle className="text-orange-500" /> About this Community
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {selectedTribe.longDescription || selectedTribe.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-100 dark:border-gray-800">
                    <div className="p-4 bg-orange-50 dark:bg-orange-900/10 rounded-2xl relative group/loc">
                      <p className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-1">Location</p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">{selectedTribe.location}</p>
                      <button 
                        onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${selectedTribe.coordinates.lat},${selectedTribe.coordinates.lng}`, '_blank')}
                        className="text-xs font-bold text-orange-600 dark:text-orange-400 flex items-center gap-1 hover:underline active:scale-95 transition-all"
                      >
                        <FaMapMarkerAlt size={10} /> View on Google Maps
                      </button>
                    </div>
                    <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-2xl">
                      <p className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-widest mb-1">Best Time</p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{selectedTribe.bestTimeToVisit}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-3">Community Experiences</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedTribe.activities?.map((activity, idx) => (
                        <span key={idx} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium">
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 space-y-4">
                  <button 
                    onClick={() => handleAddToItinerary(selectedTribe)}
                    className="w-full flex items-center justify-center px-8 py-5 bg-orange-600 text-white rounded-[1.5rem] font-bold hover:bg-orange-700 transition-all shadow-xl shadow-orange-200 dark:shadow-none hover:scale-[1.02] active:scale-95"
                  >
                    <FaCalendarPlus className="mr-3" />
                    Add to Tribal Experience Plan
                  </button>
                  <p className="text-center text-xs text-gray-500 italic">
                    Note: Visiting tribal areas requires special respect for local customs.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IndigenousCommunities;
