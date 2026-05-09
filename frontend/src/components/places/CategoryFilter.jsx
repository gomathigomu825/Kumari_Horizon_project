import React from 'react';
import { motion } from 'framer-motion';

const CategoryFilter = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2 md:gap-3 py-2 scrollbar-hide overflow-x-auto">
      {categories.map((cat) => (
        <motion.button
          key={cat.id}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(cat.id)}
          className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap shadow-sm border-2 ${
            selectedCategory === cat.id
              ? 'bg-primary border-primary text-white shadow-primary/25'
              : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-primary/30'
          }`}
        >
          {cat.label}
        </motion.button>
      ))}
    </div>
  );
};

export default CategoryFilter;
