import React from 'react';
import { motion } from 'framer-motion';
import { handicrafts } from '../../data/cultureData';

const HandicraftsSection = () => {
  return (
    <div className="py-20 bg-white" id="handicrafts">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Local Artistry & Handicrafts</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take home a piece of Kanniyakumari. Our skilled artisans craft beautiful souvenirs using techniques honed over centuries.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {handicrafts.map((craft, index) => (
            <motion.div
              key={craft.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="relative h-40 md:h-48 rounded-2xl overflow-hidden mb-3 shadow-md">
                <img 
                  src={craft.image} 
                  alt={craft.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
              </div>
              <h3 className="font-bold text-gray-900 text-center text-sm md:text-base group-hover:text-amber-600 transition-colors">
                {craft.name}
              </h3>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-amber-50 rounded-3xl p-8 md:p-12 text-center shadow-inner border border-amber-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Where to Buy</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Support local artisans by purchasing directly from government emporiums or local markets. Avoid mass-produced imitations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-6 py-3 bg-white rounded-full text-amber-800 font-semibold shadow-sm border border-amber-200">Poompuhar Handicrafts Emporium</span>
            <span className="px-6 py-3 bg-white rounded-full text-amber-800 font-semibold shadow-sm border border-amber-200">Vadasery Handloom Market</span>
            <span className="px-6 py-3 bg-white rounded-full text-amber-800 font-semibold shadow-sm border border-amber-200">Beachside Shell Craft Stalls</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HandicraftsSection;
