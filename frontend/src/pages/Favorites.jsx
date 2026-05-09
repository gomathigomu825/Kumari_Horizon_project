import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowLeft, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoriteContext';
import PlaceCard from '../components/places/PlaceCard';
import PlaceDetailModal from './PlaceDetailModal';
import Layout from '../components/layout/Layout';

const Favorites = () => {
  const { favorites } = useFavorites();
  const [selectedPlace, setSelectedPlace] = React.useState(null);

  return (
    <Layout>
      <div className="min-h-screen pt-24 pb-20 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="space-y-2">
            <Link to="/places" className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest hover:gap-3 transition-all mb-4">
              <ArrowLeft size={14} /> Back to Exploration
            </Link>
            <h1 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white leading-tight">
              Your <span className="text-primary italic">Wishlist</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Destinations that stole your heart. Ready to visit?
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl flex items-center gap-6">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Heart size={24} fill="currentColor" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-800 dark:text-white leading-none">{favorites.length}</div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Saved Places</p>
            </div>
          </div>
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((place) => (
              <PlaceCard 
                key={place.id} 
                place={place} 
                onClick={() => setSelectedPlace(place)} 
              />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center space-y-8 max-w-lg mx-auto">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300">
                <Heart size={48} />
              </div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white"
              >
                <Link to="/places" className="text-sm">+</Link>
              </motion.div>
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">Your Wishlist is Empty</h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium italic">
                There's a whole peninsula waiting to be explored. Start bookmarking your dream destinations!
              </p>
              <Link to="/places" className="btn-primary py-4 px-8 rounded-2xl inline-block mt-4 uppercase tracking-widest text-xs font-black shadow-xl shadow-primary/20">
                Start Discovering
              </Link>
            </div>
          </div>
        )}

        <PlaceDetailModal 
          isOpen={!!selectedPlace} 
          place={selectedPlace} 
          onClose={() => setSelectedPlace(null)} 
        />
      </div>
    </Layout>
  );
};

export default Favorites;
