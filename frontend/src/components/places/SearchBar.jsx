import React from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ placeholder, value, onChange, onClear }) => {
  return (
    <div className="relative group w-full max-w-md">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
        <Search size={20} />
      </div>
      
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl py-3.5 pl-12 pr-12 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-sm"
      />

      {value && (
        <button
          onClick={onClear}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
