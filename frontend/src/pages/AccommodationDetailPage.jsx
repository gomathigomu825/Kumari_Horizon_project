import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { placesService } from '../services/placesService';
import { motion } from 'framer-motion';
import { 
  MapPin, Star, ShieldCheck, CheckCircle2, 
  ArrowLeft, Users, Home, Info, Heart, Share2 
} from 'lucide-react';
import Loader from '../components/common/Loader';

const AccommodationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [stay, setStay] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStay = async () => {
      try {
        const data = await placesService.getAccommodationById(id);
        setStay(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStay();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <Loader />;
  if (!stay) return <div className="pt-32 text-center">Stay not found.</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20 bg-slate-50 dark:bg-slate-950"
    >
      {/* Dynamic Header */}
      <div className="relative h-[60vh] md:h-[75vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={(stay.images && stay.images[0]) || stay.imageUrl || "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        
        <div className="absolute top-10 left-6 right-6 flex justify-between items-center z-10">
          <button 
            onClick={() => navigate(-1)}
            className="p-4 glass rounded-2xl text-white hover:bg-white hover:text-slate-900 transition-all font-bold flex items-center gap-2"
          >
            <ArrowLeft size={20} /> Back
          </button>
          <div className="flex gap-4">
            <button className="p-4 glass rounded-2xl text-white hover:bg-white hover:text-secondary transition-all">
              <Heart size={20} />
            </button>
            <button className="p-4 glass rounded-2xl text-white hover:bg-white hover:text-primary transition-all">
              <Share2 size={20} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-6 right-6 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 text-white"
          >
            <div className="flex gap-2">
              <span className="glass px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">{stay.type}</span>
              {stay.isTribalOwned && (
                <span className="bg-secondary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                  <ShieldCheck size={12} /> Tribal Livelihood
                </span>
              )}
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">{stay.name}</h1>
            <div className="flex items-center gap-2 font-bold text-slate-300">
              <MapPin size={18} className="text-primary-light" /> {stay.location?.address || 'Kanniyakumari'}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-16 mt-16">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-16">
          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter underline decoration-primary decoration-4 underline-offset-8">About this stay</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {stay.description}
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
              {[
                { label: 'Rating', value: stay.rating, icon: Star, color: 'text-accent' },
                { label: 'Guests', value: 'Up to 4', icon: Users, color: 'text-primary' },
                { label: 'Rooms', value: '2 Bedroom', icon: Home, color: 'text-primary' },
                { label: 'Verified', value: 'Yes', icon: ShieldCheck, color: 'text-secondary' },
              ].map((item, i) => (
                <div key={i} className="glass p-6 rounded-3xl space-y-2">
                  <item.icon size={20} className={item.color} />
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{item.label}</p>
                  <p className="font-black text-slate-800 dark:text-white uppercase tracking-tighter">{item.value}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter underline decoration-secondary decoration-4 underline-offset-8">Key Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {(stay.amenities || ['WiFi', 'Parking', 'Room Service']).map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl">
                  <CheckCircle2 size={18} className="text-primary shrink-0" />
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="glass p-10 rounded-[3rem] bg-primary/5 border-primary/10">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                <Info size={24} />
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Travel Tip</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                  {stay.bestTimeToVisit ? `Best time to visit this property is ${stay.bestTimeToVisit}.` : 'October to March is ideal for visiting this area to enjoy the perfect sunrise views.'}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar / Booking CTA */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 glass p-10 rounded-[3rem] shadow-2xl border-white/50 space-y-8">
            <div className="space-y-2">
              <p className="text-slate-500 uppercase tracking-widest font-bold text-[10px]">Total Price</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black text-slate-800 dark:text-white tracking-tighter">₹{stay.pricePerNight}</span>
                <span className="text-slate-400 font-bold uppercase text-[10px]">/ per night</span>
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-slate-100 dark:border-slate-800">
               <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Selected Period</p>
                 <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tighter">2 Nights • Next Weekend</p>
               </div>
            </div>

            <Link 
              to={`/booking/${stay._id || stay.id}`}
              className="w-full btn-primary py-6 text-xl tracking-tighter uppercase font-black"
            >
              Reserve Now
            </Link>
            
            <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              No payment required yet
            </p>
            
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-400">
              <span>Verified Stay</span>
              <ShieldCheck size={16} className="text-secondary" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AccommodationDetailPage;
