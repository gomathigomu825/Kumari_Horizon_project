import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarPlus, FaTimes } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const FestivalModal = ({ festival, onClose }) => {
  // Background scroll lock
  useEffect(() => {
    if (festival) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [festival]);

  if (!festival) return null;

  const handleAddToItinerary = (item) => {
    const savedItems = JSON.parse(localStorage.getItem('custom_itinerary_items') || '[]');
    if (savedItems.find(i => i.id === item.id)) {
      toast.error(`${item.name} is already in your itinerary!`);
      return;
    }
    savedItems.push({
      ...item,
      addedAt: new Date().toISOString(),
      type: 'culture_festival'
    });
    localStorage.setItem('custom_itinerary_items', JSON.stringify(savedItems));
    toast.success(`${item.name} added to your itinerary!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div 
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
      >
        {/* Modal Header with Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          {festival.imageUrl ? (
            <>
              <img 
                src={festival.imageUrl} 
                alt={festival.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent"></div>
            </>
          ) : (
            <div className="w-full h-full bg-purple-600"></div>
          )}
          
          <button 
            className="absolute top-6 left-6 p-3 bg-black/50 backdrop-blur-md hover:bg-black/70 rounded-full text-white transition-all hover:scale-110 active:scale-95 group z-10 border border-white/20"
            onClick={onClose}
            title="Go Back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>

          <div className="absolute bottom-0 left-0 p-8 text-white">
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-semibold mb-3 border border-white/10">
              {festival.month} • {festival.date}
            </span>
            <h3 className="text-3xl md:text-4xl font-bold">{festival.name}</h3>
          </div>
        </div>
        
        {/* Modal Body */}
        <div className="p-8 space-y-6 overflow-y-auto custom-scrollbar">
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">About the Festival</h4>
            <p className="text-gray-600 leading-relaxed">{festival.description}</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
            <h4 className="text-md font-bold text-purple-900 mb-1">Cultural Significance</h4>
            <p className="text-purple-800 text-sm">{festival.significance}</p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">How to Experience It</h4>
            <p className="text-gray-600 leading-relaxed">{festival.howToCelebrate}</p>
          </div>
          
          <div className="pt-4 flex justify-center">
            <button 
              onClick={() => handleAddToItinerary(festival)}
              className="flex items-center px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-gray-200 active:scale-95 transform hover:-translate-y-0.5"
            >
              <FaCalendarPlus className="mr-3" />
              Add to My Itinerary
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FestivalModal;
