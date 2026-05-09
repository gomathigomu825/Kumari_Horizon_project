import React from 'react';
import { Camera, Sparkles, Sun, Maximize } from 'lucide-react';

const PhotographerTips = ({ tips }) => {
  if (!tips) return null;

  return (
    <div className="space-y-6">
      <h4 className="flex items-center gap-2 text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest border-l-4 border-yellow-500 pl-4">
        <Camera size={16} className="text-yellow-500" /> Photographer's Tip
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-yellow-50/50 dark:bg-yellow-900/10 rounded-[2rem] border border-yellow-100 dark:border-yellow-900/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Sparkles size={60} className="text-yellow-500" />
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center shrink-0">
              <Sun size={20} className="text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-yellow-600 dark:text-yellow-500 uppercase tracking-widest mb-1">Best Light</p>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300 italic">
                "{tips.bestTime || 'Early morning golden hour is recommended.'}"
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 space-y-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">Recommended Angles</p>
          <ul className="space-y-3">
            {(tips.angles || ["Main gate view", "Sunset silhouette"]).map((angle, idx) => (
              <li key={idx} className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-400">
                <Maximize size={12} className="text-primary" /> {angle}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 pt-2">
        <div className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">
          Gear: {tips.gear || 'Any Camera'}
        </div>
        <div className="px-4 py-2 bg-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest text-primary">
          #InstagramSpot: {tips.instagramSpot || 'Main View'}
        </div>
      </div>
    </div>
  );
};

export default PhotographerTips;
