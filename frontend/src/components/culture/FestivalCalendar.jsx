import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { festivals } from '../../data/cultureData';
import { FaInfoCircle } from 'react-icons/fa';
import FestivalModal from './FestivalModal';

const months = ['All', 'January', 'February', 'March', 'April', 'August', 'September', 'October', 'November', 'December'];

const FestivalCalendar = () => {
  const [filter, setFilter] = useState('All');
  const [selectedFestival, setSelectedFestival] = useState(null);

  const filteredFestivals = filter === 'All' 
    ? festivals 
    : festivals.filter(f => f.month.includes(filter));

  return (
    <div className="py-20 bg-white" id="festivals">
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Festival Calendar</h2>
          <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Plan your visit around these vibrant celebrations to experience the true essence of Kanniyakumari.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {months.map(month => (
            <button
              key={month}
              onClick={() => setFilter(month)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === month 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-purple-100 hover:text-purple-600'
              }`}
            >
              {month}
            </button>
          ))}
        </div>

        {/* Timeline Layout for Desktop / Stacked for Mobile */}
        <div className="relative border-l-4 border-purple-200 ml-4 md:ml-1/2 md:border-l-0 md:border-r-0 md:before:content-[''] md:before:absolute md:before:top-0 md:before:bottom-0 md:before:w-1 md:before:bg-purple-200 md:before:left-1/2 md:before:-ml-0.5 space-y-12">
          {filteredFestivals.map((fest, index) => (
            <motion.div 
              key={fest.id}
              className={`relative flex flex-col md:flex-row items-center justify-between w-full md:w-[calc(100%+2rem)] md:-ml-4 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-[-26px] md:left-1/2 md:-ml-4 w-8 h-8 rounded-full bg-purple-500 border-4 border-white shadow flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>

              {/* Content Box */}
              <div className={`w-full md:w-5/12 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'}`}>
                  <div 
                    className="bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow cursor-pointer relative group overflow-hidden"
                    onClick={() => setSelectedFestival(fest)}
                  >
                    {fest.imageUrl && (
                      <div className="h-48 overflow-hidden relative">
                        <img 
                          src={fest.imageUrl} 
                          alt={fest.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      </div>
                    )}
                    
                    <div className="p-6">
                      <div className={`absolute top-0 w-1/2 h-1 bg-purple-500 rounded-t-2xl ${index % 2 === 0 ? 'right-0' : 'left-0'}`}></div>
                      
                      <span className="text-sm font-bold text-purple-600 uppercase tracking-wider block mb-2">
                        {fest.month} • {fest.date}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{fest.name}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{fest.description}</p>
                      
                      <div className={`flex items-center text-sm font-medium text-purple-600 group-hover:text-purple-800 transition-colors ${index % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                        <FaInfoCircle className="mr-2" />
                        View Details
                      </div>
                    </div>
                  </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredFestivals.length === 0 && (
          <div className="text-center py-12 text-gray-500 text-lg">
            No major festivals listed for {filter}. Try selecting another month!
          </div>
        )}

        {/* Modal */}
        <AnimatePresence>
          {selectedFestival && (
            <FestivalModal 
              festival={selectedFestival} 
              onClose={() => setSelectedFestival(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FestivalCalendar;
