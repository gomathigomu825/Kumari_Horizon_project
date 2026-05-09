import React from 'react';
import AccommodationCard from './AccommodationCard';
import { motion } from 'framer-motion';

const AccommodationList = ({ stays, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-[500px] rounded-[2.5rem] bg-slate-100 dark:bg-slate-800 animate-pulse" />
        ))}
      </div>
    );
  }

  if (stays.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-slate-400">
          <span className="text-4xl">🏝️</span>
        </div>
        <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">No Stays Found</h3>
        <p className="text-slate-500 max-w-xs">We couldn't find any stays matching your filters. Try adjusting your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {stays.map((stay) => (
        <AccommodationCard key={stay._id} stay={stay} />
      ))}
    </div>
  );
};

export default AccommodationList;
