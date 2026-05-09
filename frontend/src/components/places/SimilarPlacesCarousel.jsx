import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getSimilarPlaces } from '../../data/similarPlacesData';
import { placesData } from '../../data/placesData';

const SimilarPlacesCarousel = ({ currentPlace, onPlaceSelect }) => {
  const similarPlaces = getSimilarPlaces(currentPlace.id, currentPlace.category, placesData);

  if (similarPlaces.length === 0) return null;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h4 className="flex items-center gap-2 text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest border-l-4 border-primary pl-4 mb-2">
            <Sparkles size={16} className="text-primary" /> You Might Also Like
          </h4>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter pl-4">Discover similar horizons in Kanyakumari</p>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-8 pt-2 px-2 scrollbar-hide">
        {similarPlaces.map((place) => (
          <motion.div
            key={place.id}
            whileHover={{ y: -8 }}
            onClick={() => onPlaceSelect(place)}
            className="flex-shrink-0 w-64 group cursor-pointer"
          >
            <div className="relative h-48 rounded-[2rem] overflow-hidden mb-4 shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <img 
                src={place.imageUrl} 
                alt={place.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                  View Details <ArrowRight size={12} />
                </span>
              </div>
            </div>
            <h5 className="text-sm font-black text-slate-800 dark:text-white leading-tight px-2 group-hover:text-primary transition-colors">
              {place.name}
            </h5>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mt-1">
              {place.category}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SimilarPlacesCarousel;
