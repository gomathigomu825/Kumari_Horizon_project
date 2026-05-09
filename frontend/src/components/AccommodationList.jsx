import React from 'react';
import { MapPin, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const AccommodationList = ({ accommodations }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {accommodations.map((acc) => (
        <div key={acc._id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
          <div className="relative h-64 overflow-hidden">
            <img 
              src={acc.images[0]} 
              alt={acc.name}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
            {acc.isTribalOwned && (
              <div className="absolute top-4 left-4 bg-secondary text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center shadow-lg">
                <ShieldCheck size={12} className="mr-1" /> TRIBAL OWNED
              </div>
            )}
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-2xl text-slate-800 font-bold text-sm">
              ₹{acc.pricePerNight} <span className="text-[10px] font-normal text-slate-500">/ night</span>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold text-slate-800 group-hover:text-primary transition">{acc.name}</h3>
              <div className="flex items-center text-yellow-500 text-sm font-bold">
                <Star size={14} fill="currentColor" className="mr-1" /> 4.8
              </div>
            </div>
            
            <p className="text-slate-500 text-sm line-clamp-2 mb-4">
              {acc.description}
            </p>
            
            <div className="flex items-center text-slate-400 text-xs mb-6">
              <MapPin size={14} className="mr-1" /> Kanniyakumari, Tamil Nadu
            </div>
            
            <Link 
              to={`/booking/${acc._id}`}
              className="block w-full text-center py-3 bg-slate-50 group-hover:bg-primary group-hover:text-white rounded-xl font-bold text-slate-700 transition duration-300"
            >
              Check Availability
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccommodationList;
