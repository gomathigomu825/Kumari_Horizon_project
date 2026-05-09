import React from 'react';
import { motion } from 'framer-motion';
import { culturalExperiences } from '../../data/cultureData';
import { FaClock, FaTicketAlt } from 'react-icons/fa';

const CulturalExperiences = () => {
  return (
    <div className="py-20 bg-gray-900 text-white" id="experiences">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="md:w-2/3">
            <h2 className="text-4xl font-bold mb-4">Immersive Experiences</h2>
            <div className="w-24 h-1 bg-cyan-500 rounded-full mb-6"></div>
            <p className="text-xl text-gray-400">
              Don't just observe; participate! Book these hands-on activities to dive deep into the local way of life.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <button className="px-6 py-3 bg-transparent border-2 border-cyan-500 text-cyan-400 font-bold rounded-full hover:bg-cyan-500 hover:text-gray-900 transition-colors">
              View All Activities
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {culturalExperiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-cyan-500 transition-colors group flex flex-col h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white">
                  {exp.availability}
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-4 group-hover:text-cyan-400 transition-colors">{exp.title}</h3>
                
                <div className="mt-auto space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-400">
                    <FaClock className="mr-2 text-cyan-500" /> {exp.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-400">
                    <FaTicketAlt className="mr-2 text-cyan-500" /> {exp.price}
                  </div>
                </div>

                <button className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold transition-colors mt-auto">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CulturalExperiences;
