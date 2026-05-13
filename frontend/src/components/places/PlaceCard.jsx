import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, ArrowRight } from 'lucide-react';
import FavoriteButton from './FavoriteButton';

const PlaceCard = ({ place }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/places/${place.id}`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-800 cursor-pointer"
      onClick={handleNavigate}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={place.imageUrl}
          alt={place.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <FavoriteButton place={place} className="backdrop-blur-md" />
        </div>

        <div className="absolute top-4 left-4">
          <span className="px-4 py-1.5 bg-primary/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
            {place.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-black text-slate-800 dark:text-white leading-tight flex-1 mr-2">
            {place.name}
          </h3>
          <div className="flex items-center gap-1.5 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-lg">
            <Star className="text-yellow-500 fill-yellow-500" size={14} />
            <span className="text-sm font-bold text-yellow-700 dark:text-yellow-500">{place.rating || '4.5'}</span>
          </div>
        </div>

        <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 mb-4 leading-relaxed font-medium">
          {place.shortDescription || place.description}
        </p>

        <div className="flex flex-wrap gap-4 mb-6 text-xs font-bold text-slate-400 uppercase tracking-tighter">
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-secondary" />
            <span>{place.distance || 'Central'}</span>
          </div>
          {place.openingHours && (
            <div className="flex items-center gap-1.5">
              <Clock size={14} className="text-accent" />
              <span>Open today</span>
            </div>
          )}
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            handleNavigate();
          }}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm group-hover:bg-primary group-hover:text-white transition-all"
        >
          Explore Details <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

export default PlaceCard;
