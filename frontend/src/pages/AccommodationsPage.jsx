import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Map as MapIcon, X, Search } from 'lucide-react';
import FilterSidebar from '../components/accommodations/FilterSidebar';
import AccommodationList from '../components/accommodations/AccommodationList';
import GoogleMap from '../components/map/GoogleMap';

const AccommodationsPage = () => {
  const [stays, setStays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [filters, setFilters] = useState({
    type: [],
    minPrice: 0,
    maxPrice: 10000,
    tribalOnly: false,
    search: ''
  });

  const fetchStays = async () => {
    setLoading(true);
    try {
      let query = `/api/accommodations?limit=20&maxPrice[lte]=${filters.maxPrice}`;
      if (filters.type.length > 0) query += `&type[in]=${filters.type.join(',')}`;
      if (filters.tribalOnly) query += `&tribalOnly=true`;
      if (filters.search) query += `&search=${filters.search}`;

      const { data } = await axios.get(query);
      setStays(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchStays();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [filters]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-28 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="space-y-4">
            <span className="text-secondary font-black uppercase tracking-widest text-xs">Explore Local Stays</span>
            <h1 className="text-5xl md:text-6xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">
              Verified Properties
            </h1>
            <p className="text-slate-500 font-medium">Find your perfect stay in the southern tip of India.</p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => setShowMap(!showMap)}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 py-4 px-8 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all ${
                showMap ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'glass text-slate-700 dark:text-slate-200'
              }`}
            >
              <MapIcon size={18} /> {showMap ? 'Show List' : 'Show Map'}
            </button>
            <button 
              onClick={() => setShowFilters(true)}
              className="lg:hidden flex items-center justify-center gap-2 py-4 px-8 rounded-2xl glass text-slate-700 dark:text-slate-200 font-bold uppercase tracking-widest text-xs transition-all"
            >
              <SlidersHorizontal size={18} /> Filters
            </button>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-80 shrink-0 sticky top-32 h-fit bg-white dark:bg-slate-900 glass p-8 rounded-[2.5rem]">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {showMap ? (
                <motion.div
                  key="map"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-[700px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900"
                >
                  <GoogleMap stays={stays} />
                </motion.div>
              ) : (
                <motion.div
                  key="list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <AccommodationList stays={stays} loading={loading} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {showFilters && (
          <div className="fixed inset-0 z-[200] flex justify-end">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
               onClick={() => setShowFilters(false)}
             />
             <motion.div
               initial={{ x: '100%' }}
               animate={{ x: 0 }}
               exit={{ x: '100%' }}
               transition={{ type: 'tween', duration: 0.3 }}
               className="relative w-full max-w-sm bg-white dark:bg-slate-900 h-full overflow-y-auto"
             >
               <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 p-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-800">
                 <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Filters</h2>
                 <button onClick={() => setShowFilters(false)} className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                   <X size={24} />
                 </button>
               </div>
               <FilterSidebar filters={filters} setFilters={setFilters} isMobile />
               <div className="p-6 sticky bottom-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                 <button 
                   onClick={() => setShowFilters(false)}
                   className="w-full btn-primary py-5 rounded-2xl uppercase tracking-widest font-black"
                 >
                   Apply Filters
                 </button>
               </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AccommodationsPage;
