import React from 'react';
import { Filter, X, ChevronRight, ShieldCheck, Home, DollarSign } from 'lucide-react';

const FilterSidebar = ({ filters, setFilters, onClose, isMobile = false }) => {
  const types = ['hotel', 'resort', 'homestay', 'villa', 'eco-lodge'];

  const handleTypeChange = (type) => {
    const newTypes = filters.type.includes(type)
      ? filters.type.filter(t => t !== type)
      : [...filters.type, type];
    setFilters({ ...filters, type: newTypes });
  };

  const clearFilters = () => {
    setFilters({
      type: [],
      minPrice: 0,
      maxPrice: 10000,
      tribalOnly: false,
      search: ''
    });
  };

  const FilterSection = ({ title, icon: Icon, children }) => (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
          <Icon size={18} />
        </div>
        <h4 className="font-black text-slate-800 dark:text-white uppercase tracking-tighter text-sm">{title}</h4>
      </div>
      {children}
    </div>
  );

  return (
    <div className={`space-y-12 ${isMobile ? 'p-6' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-primary" />
          <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Filters</h3>
        </div>
        <button onClick={clearFilters} className="text-[10px] font-bold uppercase tracking-widest text-secondary hover:underline">
          Clear All
        </button>
      </div>

      <FilterSection title="Search" icon={ChevronRight}>
        <input 
          type="text" 
          placeholder="Property name..." 
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm"
        />
      </FilterSection>

      <FilterSection title="Property Type" icon={Home}>
        <div className="flex flex-wrap gap-2">
          {types.map(type => (
            <button
              key={type}
              onClick={() => handleTypeChange(type)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                filters.type.includes(type)
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range" icon={DollarSign}>
         <div className="space-y-4">
            <input 
              type="range" 
              min="0" 
              max="10000" 
              step="500"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
              className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>₹0</span>
              <span>₹{filters.maxPrice}</span>
            </div>
         </div>
      </FilterSection>

      <FilterSection title="Kani Heritage" icon={ShieldCheck}>
        <button
          onClick={() => setFilters({ ...filters, tribalOnly: !filters.tribalOnly })}
          className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
            filters.tribalOnly 
              ? 'border-secondary bg-secondary/5 text-secondary' 
              : 'border-slate-100 dark:border-slate-800 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
          }`}
        >
          <span className="text-xs font-bold uppercase tracking-widest">Tribal Owned Stays</span>
          <div className={`w-10 h-6 rounded-full relative transition-colors ${filters.tribalOnly ? 'bg-secondary' : 'bg-slate-200'}`}>
            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${filters.tribalOnly ? 'translate-x-4' : ''}`} />
          </div>
        </button>
      </FilterSection>
    </div>
  );
};

export default FilterSidebar;
