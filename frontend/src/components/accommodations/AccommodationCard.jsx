import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, ShieldCheck, ArrowRight, Home, Users, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const AccommodationCard = ({ stay }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group bg-white dark:bg-slate-910 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={stay.imageUrl || (stay.images && stay.images[0]) || "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"} 
          alt={stay.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          loading="lazy"
        />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {stay.isTribalOwned && (
            <div className="bg-secondary/90 backdrop-blur-md text-white px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 border border-white/20">
              <ShieldCheck size={14} className="animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest">Tribal Owned</span>
            </div>
          )}
          <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black uppercase text-white tracking-widest border border-white/20 self-start">
            {stay.type}
          </div>
        </div>

        {stay.isVerified && (
          <div className="absolute top-4 right-4 text-primary bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-lg border border-primary/20">
            <CheckCircle size={18} fill="currentColor" className="text-white" />
          </div>
        )}

        <div className="absolute bottom-4 right-4 bg-primary/90 dark:bg-primary/80 backdrop-blur-md py-2 px-4 rounded-2xl shadow-lg border border-white/10">
          <p className="text-white font-black text-lg">
            ₹{stay.discountedPrice || stay.pricePerNight} 
            <span className="text-[10px] text-white/70 uppercase font-bold ml-1">/ night</span>
          </p>
          {stay.discountedPrice && (
            <p className="text-[10px] text-white/50 line-through font-bold text-right">₹{stay.pricePerNight}</p>
          )}
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-800 dark:text-white leading-tight group-hover:text-primary transition-colors">
                {stay.name}
              </h3>
              <div className="flex items-center gap-1.5">
                <MapPin size={12} className="text-primary" />
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest truncate max-w-[150px]">
                  {stay.location?.address || 'Kanniyakumari'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2.5 py-1.5 rounded-xl border border-yellow-100 dark:border-yellow-900/30">
              <Star size={12} className="text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-black text-yellow-700 dark:text-yellow-500">{stay.rating}</span>
            </div>
          </div>

          <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 font-medium leading-relaxed">
            {stay.description || "Experience the serene beauty of Kanniyakumari with premium amenities and authentic local hospitality."}
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 space-y-6">
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-slate-400">
              <Home size={14} className="text-slate-300" />
              <span className="text-[10px] font-black uppercase tracking-widest">{stay.availableRooms || 5} Rooms</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Users size={14} className="text-slate-300" />
              <span className="text-[10px] font-black uppercase tracking-widest">Verified</span>
            </div>
          </div>

          <Link 
            to={`/accommodations/${stay.id}`}
            className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-2xl flex items-center justify-center font-black text-sm uppercase tracking-widest group/btn transition-all hover:bg-primary dark:hover:bg-primary dark:hover:text-white"
          >
            <span>Check Availability</span>
            <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default AccommodationCard;
