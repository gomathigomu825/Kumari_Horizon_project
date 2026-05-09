import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { artForms } from '../../data/cultureData';
import { FaTimes } from 'react-icons/fa';

const ArtFormsGrid = () => {
  const [selectedArt, setSelectedArt] = useState(null);

  return (
    <div className="py-20 bg-gray-50" id="art-forms">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Traditional Art Forms</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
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
                className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col md:flex-row"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
              >
                <button 
                  className="absolute top-4 right-4 z-10 p-2 bg-white/50 hover:bg-white rounded-full text-gray-800 transition-colors"
                  onClick={() => setSelectedArt(null)}
                >
                  <FaTimes size={20} />
                </button>
                
                <div className="md:w-1/2 h-64 md:h-auto relative">
                  <img src={selectedArt.image} alt={selectedArt.name} className="w-full h-full object-cover" />
                </div>
                <div className="md:w-1/2 p-8 overflow-y-auto">
                  <span className="text-orange-500 text-sm font-bold uppercase tracking-wider">{selectedArt.origin}</span>
                  <h3 className="text-3xl font-bold text-gray-900 mt-2 mb-4">{selectedArt.name}</h3>
                  <div className="space-y-4 text-gray-600 leading-relaxed">
                    <p className="font-medium text-gray-800">{selectedArt.description}</p>
                    <p>{selectedArt.fullDetails}</p>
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
