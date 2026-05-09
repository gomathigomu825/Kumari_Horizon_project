import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarPlus, FaTimes } from 'react-icons/fa';

const FestivalModal = ({ festival, onClose }) => {
  if (!festival) return null;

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
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
      >
        {/* Modal Header */}
        <div className="bg-purple-600 p-8 text-white relative">
          <button 
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors"
            onClick={onClose}
          >
            <FaTimes size={20} />
          </button>
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-semibold mb-3">
            {festival.month} • {festival.date}
          </span>
          <h3 className="text-3xl font-bold">{festival.name}</h3>
        </div>
        
        {/* Modal Body */}
        <div className="p-8 space-y-6">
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
            <button className="flex items-center px-6 py-3 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              <FaCalendarPlus className="mr-2" />
              Add to My Itinerary
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FestivalModal;
