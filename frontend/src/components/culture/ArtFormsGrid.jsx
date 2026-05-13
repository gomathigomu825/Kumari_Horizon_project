import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { artForms } from '../../data/cultureData';
import { FaTimes, FaCalendarPlus, FaInfoCircle } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const ArtFormsGrid = () => {
  const [selectedArt, setSelectedArt] = useState(null);

  // Background scroll lock
  useEffect(() => {
    if (selectedArt) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedArt]);

  const handleAddToItinerary = (item) => {
    const savedItems = JSON.parse(localStorage.getItem('custom_itinerary_items') || '[]');
    if (savedItems.find(i => i.id === item.id)) {
      toast.error(`${item.name} is already in your itinerary!`);
      return;
    }
    savedItems.push({
      ...item,
      addedAt: new Date().toISOString(),
      type: 'culture_art'
    });
    localStorage.setItem('custom_itinerary_items', JSON.stringify(savedItems));
    toast.success(`${item.name} added to your itinerary!`);
  };

  return (
    <div className="py-20 bg-gray-50" id="art-forms">
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Traditional Art Forms</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Discover the rich tapestry of performing arts that have been preserved and passed down through generations in Kanniyakumari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artForms.map((art, index) => (
            <motion.div
              key={art.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedArt(art)}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={art.image} 
                  alt={art.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {art.origin}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{art.name}</h3>
                <p className="text-gray-600 line-clamp-2 mb-4">{art.description}</p>
                <button 
                  className="text-orange-500 font-semibold flex items-center hover:text-orange-600 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedArt(art);
                  }}
                >
                  Learn More 
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedArt && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
              <motion.div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedArt(null)}
              />
              <motion.div 
                className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
              >
                <button 
                  className="absolute top-6 left-6 z-20 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-all hover:scale-110 active:scale-95 border border-white/20 group"
                  onClick={() => setSelectedArt(null)}
                  title="Go Back"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                
                <div className="md:w-1/2 h-64 md:h-auto relative">
                  <img src={selectedArt.image} alt={selectedArt.name} className="w-full h-full object-cover" />
                </div>
                <div className="md:w-1/2 p-8 overflow-y-auto">
                  <span className="text-orange-500 text-sm font-bold uppercase tracking-wider">{selectedArt.origin}</span>
                  <h3 className="text-3xl font-bold text-gray-900 mt-2 mb-4">{selectedArt.name}</h3>
                  <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                    <p className="font-medium text-gray-800">{selectedArt.description}</p>
                    <p>{selectedArt.fullDetails}</p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 mt-8">
                    <button 
                      onClick={() => handleAddToItinerary(selectedArt)}
                      className="flex-1 flex items-center justify-center px-8 py-4 bg-orange-600 text-white rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-lg hover:shadow-orange-200 active:scale-95"
                    >
                      <FaCalendarPlus className="mr-3" />
                      Add to My Itinerary
                    </button>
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

export default ArtFormsGrid;
