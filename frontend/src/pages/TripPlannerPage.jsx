import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, MapPin, Download, Share2, Compass, Wand2, 
  Calendar, Wallet, Users, Sun, CloudRain, Briefcase, 
  Lightbulb, Clock, Info, CheckCircle 
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import TripPlannerForm from '../components/tripPlanner/TripPlannerForm';
import TripPlaceModal from '../components/tripPlanner/TripPlaceModal';
import RestaurantModal from '../components/tripPlanner/RestaurantModal';
import { getPlaceDataByName } from '../data/masterPlacesData';
import { isMealActivity, getRestaurantByActivity } from '../data/restaurantsData';

const TripPlannerPage = () => {
  const [itinerary, setItinerary] = useState(() => {
    try {
      const saved = sessionStorage.getItem('tripPlannerItinerary');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const handleActivityClick = (act) => {
    // ── Meal activities → RestaurantModal ───────────────────────────────────
    if (isMealActivity(act.activity)) {
      const restaurant = getRestaurantByActivity(act.activity);
      if (restaurant) {
        setSelectedRestaurant(restaurant);
        return;
      }
      // Fallback: show a generic restaurant card
      setSelectedRestaurant({
        name: act.activity,
        cuisine: 'Local Cuisine',
        description: 'A recommended dining stop on your itinerary.',
        images: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80'],
        location: { address: 'Kanyakumari' },
        priceRange: act.cost > 0 ? `~₹${act.cost} per person` : 'Budget-friendly',
        openingHours: act.duration || 'As per itinerary',
        popularDishes: [],
        rating: 4.2,
        totalReviews: 0,
        bestFor: 'Itinerary Meal Stop',
      });
      return;
    }

    // ── Tourist places → TripPlaceModal ────────────────────────────────────
    const foundPlace = getPlaceDataByName(act.activity);
    if (foundPlace && foundPlace.id) {
      setSelectedPlace(foundPlace);
    } else {
      setSelectedPlace({
        name: act.activity,
        description: 'An exciting part of your planned itinerary. Refer to your trip timeline for timings and costs.',
        images: ['https://images.unsplash.com/photo-1590050752117-23a9d7fc91db'],
        openingHours: act.duration,
        entryFee: act.cost > 0 ? `₹${act.cost}` : 'Free',
      });
    }
  };

  const handleGenerate = async (formData) => {
    setLoading(true);
    setItinerary(null);
    sessionStorage.removeItem('tripPlannerItinerary');
    try {
      const { data } = await axios.post('/api/trip-planner/generate', formData);
      if (data.success && data.itinerary) {
        setItinerary(data.itinerary);
        sessionStorage.setItem('tripPlannerItinerary', JSON.stringify(data.itinerary));
        toast.success('Your personalized itinerary is ready!');
      } else {
        toast.error('Failed to generate trip plan.');
      }
    } catch (err) {
      toast.error('Trip Planner logic failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-slate-950 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-16">
        <div className="xl:w-[450px] shrink-0 space-y-10">
          <div className="space-y-6">
            <span className="text-primary font-black uppercase tracking-widest text-xs">Smart Travel</span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-800 dark:text-white uppercase tracking-tighter leading-none">
              Plan Your <br /> <span className="text-secondary">Adventure</span>
            </h1>
            <p className="text-slate-500 font-medium max-w-sm italic">
              "Tell our engine about your interests, and we'll craft a verified, safe, and authentic Kanyakumari experience."
            </p>
          </div>

          <div className="glass p-10 rounded-[3.5rem] shadow-2xl border-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl" />
             <TripPlannerForm onGenerate={handleGenerate} loading={loading} />
          </div>
        </div>

        <div className="flex-grow">
          <AnimatePresence mode="wait">
            {!itinerary && !loading && (
               <motion.div 
                 key="empty"
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.9 }}
                 className="h-full min-h-[500px] glass rounded-[4rem] border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center p-12 space-y-8"
               >
                 <div className="w-32 h-32 bg-slate-100 dark:bg-slate-800 rounded-[3rem] flex items-center justify-center text-slate-300">
                    <Compass size={64} className="animate-spin-slow" />
                 </div>
                 <div className="space-y-2">
                   <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Your Journey Starts Here</h3>
                   <p className="text-slate-400 font-medium max-w-xs">Fill out the form to generate a unique travel plan specifically for you.</p>
                 </div>
               </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[500px] glass rounded-[4rem] flex flex-col items-center justify-center p-12 space-y-12"
              >
                  <div className="relative">
                    <div className="w-24 h-24 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-secondary animate-bounce" size={32} />
                  </div>
                  <div className="space-y-4 text-center">
                    <p className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Building Your Itinerary...</p>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest animate-pulse">Calculating routes and costs</p>
                  </div>
              </motion.div>
            )}

            {itinerary && (
               <motion.div 
                 key="itinerary"
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="glass p-8 md:p-12 rounded-[4rem] shadow-2xl relative"
               >
                  {/* HEADER */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div className="flex items-center gap-4">
                      <div className="p-4 bg-accent/20 rounded-3xl text-accent">
                        <MapPin size={32} />
                      </div>
                      <div>
                        <h3 className="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Master Itinerary</h3>
                        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{itinerary.totalDays} Days in Kanyakumari</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                       <button onClick={() => window.print()} className="p-4 glass rounded-2xl hover:text-primary transition-all"><Download size={20} /></button>
                       <button className="p-4 glass rounded-2xl hover:text-secondary transition-all"><Share2 size={20} /></button>
                    </div>
                  </div>

                  {/* SUMMARY CARDS */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
                      <Wallet size={20} className="text-green-500 mb-2" />
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Total Est. Cost</p>
                      <p className="text-lg font-bold text-slate-800 dark:text-white">₹{itinerary.totalCost}</p>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
                      <Users size={20} className="text-blue-500 mb-2" />
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Travelers</p>
                      <p className="text-lg font-bold text-slate-800 dark:text-white">{itinerary.travelers}</p>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
                      <Calendar size={20} className="text-orange-500 mb-2" />
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Cost/Person</p>
                      <p className="text-lg font-bold text-slate-800 dark:text-white">₹{itinerary.costPerPerson}</p>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
                      <Compass size={20} className="text-purple-500 mb-2" />
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Pace/Style</p>
                      <p className="text-lg font-bold text-slate-800 dark:text-white capitalize">{itinerary.travelStyle}</p>
                    </div>
                  </div>

                  {/* DAY BY DAY TIMELINE */}
                  <div className="space-y-12">
                    {itinerary.days.map((day, idx) => (
                      <div key={idx} className="relative">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-14 h-14 bg-primary text-white rounded-2xl flex flex-col items-center justify-center font-black leading-none shadow-lg shadow-primary/30">
                            <span className="text-[10px] uppercase tracking-widest opacity-80">Day</span>
                            <span className="text-xl">{day.day}</span>
                          </div>
                          <div>
                            <h4 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight">{day.theme}</h4>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{day.date} • Est: ₹{day.dayCost}</p>
                          </div>
                        </div>

                        <div className="ml-7 pl-8 border-l-2 border-dashed border-slate-200 dark:border-slate-800 space-y-6 py-2">
                          {day.activities.map((act, actIdx) => (
                            <div 
                              key={actIdx} 
                              onClick={() => handleActivityClick(act)}
                              className="relative bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm group hover:shadow-md transition-all cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            >
                              <div className="absolute -left-[39px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white dark:bg-slate-900 border-2 border-primary rounded-full group-hover:scale-150 transition-all" />
                              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <Clock size={14} className="text-primary" />
                                    <span className="text-xs font-bold text-primary uppercase tracking-widest">{act.time}</span>
                                    <span className="text-xs font-bold text-slate-400 px-2">•</span>
                                    <span className="text-xs font-medium text-slate-500">{act.duration}</span>
                                  </div>
                                  <h5 className="text-lg font-bold text-slate-800 dark:text-white">{act.activity}</h5>
                                </div>
                                
                                <div className="flex flex-col md:items-end gap-2 shrink-0">
                                  {act.cost > 0 && (
                                    <span className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap">
                                      ₹{act.cost}
                                    </span>
                                  )}
                                  {act.tip && (
                                    <span className="flex items-center gap-1 text-[10px] font-bold text-orange-500 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded-md uppercase tracking-widest">
                                      <Lightbulb size={12} /> Tip: {act.tip}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* TIPS & INFO FOOTER */}
                  <div className="mt-16 pt-12 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-blue-50 dark:bg-slate-900 p-6 rounded-3xl">
                      <div className="flex items-center gap-2 mb-4 text-blue-600 dark:text-blue-400">
                        <Sun size={20} />
                        <h5 className="font-black uppercase tracking-widest text-xs">Weather Expectation</h5>
                      </div>
                      <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">{itinerary.weather?.temperature}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{itinerary.weather?.condition}</p>
                      <p className="text-xs text-slate-500 mt-2 italic">{itinerary.weather?.advice}</p>
                    </div>

                    <div className="bg-emerald-50 dark:bg-slate-900 p-6 rounded-3xl">
                      <div className="flex items-center gap-2 mb-4 text-emerald-600 dark:text-emerald-400">
                        <Briefcase size={20} />
                        <h5 className="font-black uppercase tracking-widest text-xs">Packing List</h5>
                      </div>
                      <ul className="space-y-2">
                        {itinerary.packingTips?.map((tip, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                            <CheckCircle size={12} className="text-emerald-500" /> {tip}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-orange-50 dark:bg-slate-900 p-6 rounded-3xl">
                      <div className="flex items-center gap-2 mb-4 text-orange-600 dark:text-orange-400">
                        <Info size={20} />
                        <h5 className="font-black uppercase tracking-widest text-xs">Local Tips</h5>
                      </div>
                      <ul className="space-y-2">
                        {itinerary.localTips?.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 leading-snug">
                            <span className="text-orange-500 mt-0.5">•</span> {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

               </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <TripPlaceModal 
        place={selectedPlace} 
        isOpen={!!selectedPlace} 
        onClose={() => setSelectedPlace(null)} 
      />
      <RestaurantModal
        restaurant={selectedRestaurant}
        isOpen={!!selectedRestaurant}
        onClose={() => setSelectedRestaurant(null)}
      />
    </motion.div>
  );
};

export default TripPlannerPage;
