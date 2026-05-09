import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Info, CloudSun, MapPin, Coffee, Sun, Sunrise, Sunset, Utensils, RefreshCw, GripVertical } from 'lucide-react';

const ItineraryCard = ({ dayIndex, dayData, onRegenerate, onDragStart, onDragOver, onDrop, draggedInfo }) => {
  const { day, date, weather, activities } = dayData;
  const parsedDate = new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  const getIcon = (type) => {
    switch(type) {
      case 'morning': return <Sunrise size={20} className="text-orange-400" />;
      case 'lunch': return <Utensils size={20} className="text-red-400" />;
      case 'afternoon': return <Sun size={20} className="text-yellow-500" />;
      case 'sunset': return <Sunset size={20} className="text-pink-500" />;
      case 'dinner': return <Coffee size={20} className="text-indigo-400" />;
      default: return <Clock size={20} className="text-slate-400" />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-800 mb-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-slate-100 dark:border-slate-800 gap-4">
        <div>
          <h4 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Day {day}</h4>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">{parsedDate}</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onRegenerate} 
            className="p-3 glass rounded-xl hover:text-accent hover:bg-white transition-all group relative print:hidden"
            title="Regenerate this day"
          >
            <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Regenerate Day</span>
          </button>
          <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-2xl">
            <CloudSun size={24} className="text-blue-500" />
            <div>
              <p className="text-sm font-black text-slate-800 dark:text-white">{weather.temp}</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{weather.condition}</p>
            </div>
          </div>
        </div>
      </div>

      <div 
        className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-800 before:to-transparent min-h-[100px]"
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, dayIndex, activities.length)}
      >
        {activities.map((activity, index) => {
          const isDragged = draggedInfo?.dayIndex === dayIndex && draggedInfo?.activityIndex === index;
          return (
          <div 
            key={activity.id || index} 
            className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active ${isDragged ? 'opacity-30 scale-95' : ''} transition-all duration-300`}
            draggable
            onDragStart={(e) => onDragStart(e, dayIndex, index)}
            onDragOver={onDragOver}
            onDrop={(e) => {
              e.stopPropagation();
              onDrop(e, dayIndex, index);
            }}
          >
            {/* Timeline dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-950 bg-slate-100 dark:bg-slate-800 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
              {getIcon(activity.type)}
            </div>

            {/* Content Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl glass hover:shadow-lg transition-all group-hover:-translate-y-1 relative cursor-grab active:cursor-grabbing">
              <div className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 transition-colors print:hidden">
                <GripVertical size={16} />
              </div>
              <div className="flex items-center gap-2 mb-2 pr-6">
                <Clock size={14} className="text-primary" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{activity.time}</span>
              </div>
              <h5 className="text-lg font-black text-slate-800 dark:text-white leading-tight mb-2 flex items-center gap-2">
                {activity.title}
              </h5>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 font-medium">
                {activity.description}
              </p>
              
              <div className="bg-primary/5 rounded-xl p-3 border border-primary/10 flex items-start gap-3">
                <Info size={16} className="text-primary mt-0.5 shrink-0" />
                <div>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-1">Pro Tip</span>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{activity.proTip}</p>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ItineraryCard;
