import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Map as MapIcon, Grid as GridIcon, X, Filter, LayoutGrid, Heart, Sparkles } from 'lucide-react';
import { toast } from 'react-hot-toast';

import { accommodationsData } from '../data/accommodationsData';
import { ACCOMMODATION_TYPES } from '../data/categories';
import { placesService } from '../services/placesService';
import AccommodationCard from '../components/accommodations/AccommodationCard';
import FilterSidebar from '../components/accommodations/FilterSidebar';
import SearchBar from '../components/places/SearchBar';

const Accommodations = () => {
  const [accommodations, setAccommodations] = useState([]);
  const [filteredAcc, setFilteredAcc] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    type: [],
    minPrice: 0,
    maxPrice: 10000,
    tribalOnly: false,
    search: ''
  });

  useEffect(() => {
    const fetchAcc = async () => {
      setLoading(true);
      try {
        const data = await placesService.getAccommodations();
        setAccommodations(data);
        setFilteredAcc(data);
      } catch (error) {
        toast.error('Failed to load accommodations');
      } finally {
        setLoading(false);
      }
    };
    fetchAcc();
  }, []);

  useEffect(() => {
    let result = [...accommodations];

    if (filters.search) {
      result = result.filter(a => 
        a.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        a.location?.address?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.type.length > 0) {
      result = result.filter(a => filters.type.includes(a.type));
    }

    result = result.filter(a => a.pricePerNight <= filters.maxPrice);

    if (filters.tribalOnly) {
      result = result.filter(a => a.isTribalOwned);
    }

    setFilteredAcc(result);
  }, [filters, accommodations]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Search Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-[100] py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 w-full md:w-auto">
            <h1 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter flex items-center gap-2">
              <Sparkles className="text-primary animate-pulse" size={24} />
              Find Your Stay
            </h1>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
              Handpicked hotels, resorts and heritage lodges
            </p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <SearchBar 
              placeholder="Search by hotel name or location..." 
              value={filters.search}
              onChange={(val) => setFilters(f => ({ ...f, search: val }))}
              onClear={() => setFilters(f => ({ ...f, search: '' }))}
            />
            <button 
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden p-4 bg-primary text-white rounded-2xl shadow-lg shadow-primary/25"
            >
              <Filter size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:grid lg:grid-cols-12 gap-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-32 h-fit">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>
        </aside>

        {/* Results Grid */}
        <main className="lg:col-span-9 space-y-8">
          <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800">
             <p className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-4">
               Showing <span className="text-primary">{filteredAcc.length}</span> verified stays
             </p>
             <div className="flex items-center gap-2">
                <button className="p-2 text-primary bg-primary/10 rounded-xl"><GridIcon size={20}/></button>
                <button className="p-2 text-slate-400 hover:text-slate-600"><MapIcon size={20}/></button>
             </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-[500px] bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 animate-pulse" />
              ))}
            </div>
          ) : (
            <>
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <AnimatePresence>
                  {filteredAcc.map(stay => (
                    <AccommodationCard key={stay.id} stay={stay} />
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredAcc.length === 0 && (
                <div className="text-center py-40 bg-white dark:bg-slate-900 rounded-[2.5rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
                   <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                     <Search size={40} />
                   </div>
                   <h3 className="text-2xl font-black text-slate-700 dark:text-slate-200 mb-2">No Properties Found</h3>
                   <p className="text-slate-400 font-medium mb-8">Try adjusting your price range or stay type filters.</p>
                   <button 
                    onClick={() => setFilters({ type: [], minPrice: 0, maxPrice: 10000, tribalOnly: false, search: '' })}
                    className="text-primary font-black uppercase tracking-widest text-xs hover:underline"
                   >
                     Reset All Filters
                   </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Filters Bottom Sheet */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[150]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 150 }}
              className="fixed bottom-0 left-0 right-0 h-[80vh] bg-white dark:bg-slate-900 z-[200] rounded-t-[3rem] shadow-2xl overflow-y-auto"
            >
              <div className="sticky top-0 bg-white/10 dark:bg-slate-900/10 backdrop-blur-md p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                 <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Stay Filters</h3>
                 <button 
                  onClick={() => setShowMobileFilters(false)}
                  className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full"
                 >
                   <X size={20} />
                 </button>
              </div>
              <div className="p-8">
                <FilterSidebar filters={filters} setFilters={setFilters} isMobile />
              </div>
              <div className="sticky bottom-0 p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                <button 
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full btn-primary py-5 rounded-2xl"
                >
                  Show Results ({filteredAcc.length})
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Accommodations;
