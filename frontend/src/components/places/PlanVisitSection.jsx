import React from 'react';
import { Calendar, ShoppingBag, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

const PlanVisitSection = ({ plan }) => {
  if (!plan) return null;

  return (
    <div className="space-y-10">
      <h4 className="flex items-center gap-2 text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest border-l-4 border-secondary pl-4">
        <MapPin size={16} className="text-secondary" /> Plan Your Visit
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="flex items-center gap-4 bg-secondary/5 dark:bg-secondary/10 p-6 rounded-[2rem] border border-secondary/10">
            <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-secondary/20">
              <Calendar size={24} className="text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Best Season</p>
              <p className="text-sm font-black text-slate-800 dark:text-white">{plan.bestSeason || 'October to March'}</p>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <ShoppingBag size={18} className="text-primary" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">What to Carry</p>
            </div>
            <ul className="grid grid-cols-1 gap-3">
              {(plan.whatToCarry || ["Water bottle", "Sunscreen"]).map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-400">
                  <CheckCircle2 size={14} className="text-green-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem] border border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-4">Nearby Facilities</p>
            <div className="flex flex-wrap gap-2">
              {(plan.facilities || ["Parking", "Restrooms"]).map((facility, idx) => (
                <span key={idx} className="px-4 py-2 bg-white dark:bg-slate-800 rounded-full text-[10px] font-bold text-slate-500 shadow-sm border border-slate-100 dark:border-slate-700">
                  {facility}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 bg-red-50/30 dark:bg-red-900/10 rounded-[2rem] border border-red-100/50 dark:border-red-900/20">
            <div className="flex items-start gap-4">
              <AlertCircle size={20} className="text-red-500 shrink-0" />
              <div>
                <p className="text-[10px] font-black text-red-600 dark:text-red-500 uppercase tracking-widest mb-1">Dress Code</p>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {plan.dressCode || 'Standard modest attire recommended.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanVisitSection;
