import React from 'react';

const QuickInfoCard = ({ icon: Icon, label, value, colorClass = "text-primary", bgClass = "bg-primary/5" }) => {
  return (
    <div className={`p-5 rounded-[2rem] border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group bg-white dark:bg-slate-900`}>
      <div className={`w-12 h-12 ${bgClass} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className={colorClass} size={24} />
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
          {label}
        </p>
        <p className="text-sm font-black text-slate-800 dark:text-white leading-tight">
          {value || 'Not available'}
        </p>
      </div>
    </div>
  );
};

export default QuickInfoCard;
