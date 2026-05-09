import React from 'react';
import { motion } from 'framer-motion';
import { cuisineItems } from '../../data/cultureData';
import { FaFire, FaMapMarkerAlt } from 'react-icons/fa';

const CuisineGrid = () => {
  const getSpiceIconColor = (level) => {
    switch(level) {
      case 'mild': return 'text-green-500';
      case 'medium': return 'text-orange-500';
      case 'hot': return 'text-red-600';
      default: return 'text-gray-400';
    }
  };

  const getSpiceIcons = (level) => {
    const count = level === 'hot' ? 3 : level === 'medium' ? 2 : 1;
    return (
      <div className={`flex space-x-1 ${getSpiceIconColor(level)}`} title={`Spice Level: ${level}`}>
        {[...Array(count)].map((_, i) => <FaFire key={i} size={14} />)}
        {[...Array(3 - count)].map((_, i) => <FaFire key={i + count} size={14} className="text-gray-300" />)}
      </div>
    );
  };

  return (
    <div className="py-20 bg-gray-50" id="cuisine">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Flavors of the South</h2>
          <div className="w-24 h-1 bg-red-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A unique culinary blend influenced by Kerala and Tamil Nadu, featuring abundant seafood, coconut, and local spices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cuisineItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm">
                  {getSpiceIcons(item.spiceLevel)}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3 h-16">{item.description}</p>
                <div className="pt-4 border-t border-gray-100 flex items-start text-xs text-gray-500">
                  <FaMapMarkerAlt className="mt-0.5 mr-1.5 text-red-500 flex-shrink-0" />
                  <span className="line-clamp-1">{item.bestPlace}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CuisineGrid;
