import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Filter, Table, Map, Grid, Info, LayoutGrid, SlidersHorizontal, Share2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

import { placesData } from '../data/placesData';
import { PLACE_CATEGORIES, SORT_OPTIONS } from '../data/categories';
import { placesService } from '../services/placesService';

import PlaceCard from '../components/places/PlaceCard';
import CategoryFilter from '../components/places/CategoryFilter';
import SearchBar from '../components/places/SearchBar';
import Pagination from '../components/places/Pagination';
import PlaceDetailModal from './PlaceDetailModal';

const VisitingPlaces = () => {
  const [places, setPlaces] = useState([]);
  const [filteredPlaces, setFilteredPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [selectedPlace, setSelectedPlace] = useState(null);
  
  const itemsPerPage = 12;

  useEffect(() => {
    const fetchPlaces = async () => {
      setLoading(true);
      try {
        const data = await placesService.getPlaces();
        setPlaces(data);
        setFilteredPlaces(data);
      } catch (error) {
        toast.error('Failed to load places');
      } finally {
        setLoading(false);
      }
    };
    fetchPlaces();

    const handleOpenModal = (e) => {
      setSelectedPlace(e.detail);
    };

    window.addEventListener('openPlaceModal', handleOpenModal);
    return () => window.removeEventListener('openPlaceModal', handleOpenModal);
  }, []);

  useEffect(() => {
    let result = [...places];

    // Search filter
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
      return b.totalReviews - a.totalReviews; // popularity
    });

    setFilteredPlaces(result);
    setCurrentPage(1); // Reset to first page on filter change
  }, [searchQuery, selectedCategory, sortBy, places]);

  const currentItems = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return filteredPlaces.slice(indexOfFirstItem, indexOfLastItem);
  }, [filteredPlaces, currentPage]);

  const stats = [
    { label: "Religious Sites", value: places.filter(p => p.category === 'religious').length, color: 'bg-primary' },
    { label: "Natural Wonders", value: places.filter(p => p.category === 'nature').length, color: 'bg-secondary' },
    { label: "Historical", value: places.filter(p => p.category === 'historical').length, color: 'bg-accent' },
    { label: "Nearby Excursions", value: places.filter(p => p.category === 'excursions').length, color: 'bg-slate-800' }
  ];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Explore Kanniyakumari with Kumari Horizon',
        text: 'Check out these 50+ amazing places to visit!',
        url: window.location.href,
      }).catch(console.error);
    } else {
      toast('Sharing info copied to clipboard');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pb-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1590050752117-23a9d7fc91db?auto=format&fit=crop&q=80&w=1600" 
          alt="Kanyakumari Hero" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white dark:to-slate-950" />
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-6"
          >
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-white border border-white/20">
              <Compass size={40} className="animate-ping-slow" />
            </div>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 font-display tracking-tight"
          >
            Explore <span className="text-primary italic">50+ Wonders</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-white/80 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            From sacred horizons where three seas meet to hidden forest temples and colonial heritage.
          </motion.p>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="container mx-auto px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 + 0.5 }}
              className="glass p-6 rounded-3xl shadow-xl flex flex-col items-center justify-center border border-white/20 dark:border-slate-800"
            >
              <span className="text-3xl font-black text-slate-800 dark:text-white mb-1">{stat.value}</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center leading-tight">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 mt-20">
        {/* Filters Top Bar */}
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-12">
          <div className="flex flex-col gap-4 w-full lg:w-auto">
            <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-2">
              <LayoutGrid size={24} className="text-primary" />
              Place Explorer
            </h2>
            <SearchBar 
              placeholder="Search places by name or description..." 
              value={searchQuery}
              onChange={setSearchQuery}
              onClear={() => setSearchQuery('')}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-800 shadow-md text-primary' : 'text-slate-400'}`}
              >
                <Grid size={20} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-xl transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-800 shadow-md text-primary' : 'text-slate-400'}`}
              >
                <Table size={20} />
              </button>
            </div>

            <div className="relative group">
              <SlidersHorizontal size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-11 pr-6 py-3.5 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-bold text-sm text-slate-600 outline-none focus:border-primary transition-all appearance-none cursor-pointer"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
            </div>

            <button 
              onClick={handleShare}
              className="p-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-2xl hover:opacity-90 transition-all shadow-lg"
            >
              <Share2 size={20} />
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-12 border-b border-slate-100 dark:border-slate-800 pb-8">
          <CategoryFilter 
            categories={PLACE_CATEGORIES} 
            selectedCategory={selectedCategory} 
            onSelect={setSelectedCategory} 
          />
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Showing <span className="text-primary">{filteredPlaces.length}</span> destinations
          </p>
        </div>

        {/* Grid View */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-[450px] bg-slate-100 dark:bg-slate-900 animate-pulse rounded-[2.5rem]" />
            ))}
          </div>
        ) : (
          <>
            <motion.div 
              layout
              className={viewMode === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10" 
                : "flex flex-col gap-6"
              }
            >
              <AnimatePresence>
                {currentItems.map(place => (
                  <PlaceCard 
                    key={place.id} 
                    place={place} 
                    onClick={setSelectedPlace}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredPlaces.length === 0 && (
              <div className="text-center py-40">
                <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                  <Compass size={48} />
                </div>
                <h3 className="text-2xl font-black text-slate-700 dark:text-slate-300 mb-2">No horizons found</h3>
                <p className="text-slate-400 font-medium">Try adjusting your filters or search keywords.</p>
              </div>
            )}

            <Pagination 
              currentPage={currentPage}
              totalItems={filteredPlaces.length}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      <PlaceDetailModal 
        place={selectedPlace} 
        isOpen={!!selectedPlace} 
        onClose={() => setSelectedPlace(null)} 
      />
    </div>
  );
};

export default VisitingPlaces;
