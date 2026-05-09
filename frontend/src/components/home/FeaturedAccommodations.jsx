import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Star, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedAccommodations = () => {
  const [stays, setStays] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStays = async () => {
      try {
        const { data } = await axios.get('/api/accommodations?limit=3');
        setStays(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStays();
  }, []);

  return (
    <section className="py-32 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-10">
        <div className="space-y-4">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Curated Selection</span>
          <h2 className="text-5xl font-black text-slate-800 dark:text-white leading-tight">
            Verified Experiences <br /> For Every Traveler
          </h2>
        </div>
        <Link to="/accommodations" className="group flex items-center gap-2 font-bold text-primary hover:text-secondary transition-colors">
          View All Stays <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {loading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="h-96 rounded-[2.5rem] bg-slate-100 dark:bg-slate-800 animate-pulse" />
          ))
        ) : (
          stays.map((stay, index) => (
            <motion.div
              key={stay._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative h-[480px] rounded-[2.5rem] overflow-hidden shadow-xl">
                <img 
                  src={stay.images[0] || "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"} 
                  alt={stay.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/10 to-transparent" />
                
                {/* Floating Tags */}
                <div className="absolute top-6 left-6 flex flex-wrap gap-2 pr-6">
                  <span className="glass py-1.5 px-4 rounded-full text-[10px] font-bold uppercase text-white tracking-widest backdrop-blur-md">
                    {stay.type}
                  </span>
                  {stay.isTribalOwned && (
                    <span className="bg-secondary px-4 py-1.5 rounded-full text-[10px] font-bold uppercase text-white tracking-widest flex items-center gap-1">
                      <ShieldCheck size={12} /> Tribal Owned
                    </span>
                  )}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-10 text-white space-y-3">
                  <div className="flex items-center gap-2">
                    <Star size={14} className="text-accent fill-accent" />
                    <span className="text-xs font-bold uppercase tracking-wider opacity-80">{stay.rating} ({stay.numReviews} Reviews)</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter line-clamp-2 leading-none">{stay.name}</h3>
                  <div className="flex items-center gap-1 text-slate-300 text-xs font-medium">
                    <MapPin size={12} /> {stay.location.address}
                  </div>
                  <div className="pt-4 mt-2 border-t border-white/10 flex justify-between items-center">
                    <p className="text-xl sm:text-2xl font-black">₹{stay.pricePerNight} <span className="text-xs font-medium text-slate-400">/ Night</span></p>
                    <Link 
                      to={`/accommodations/${stay._id}`}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-primary hover:text-white transition-all transform group-hover:scale-110"
                    >
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
};

export default FeaturedAccommodations;
