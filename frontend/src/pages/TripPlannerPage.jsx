import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MapPin, Download, Share2, Compass, Wand2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import TripPlannerForm from '../components/tripPlanner/TripPlannerForm';

const TripPlannerPage = () => {
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setItinerary(null);
    try {
      const { data } = await axios.post('/api/trip-planner/generate', formData);
      setItinerary(data.data);
      toast.success('Your personalized itinerary is ready!');
    } catch (err) {
      toast.error('AI logic failed. Please try again.');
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
      <div className="max-w-7xl mx-auto flex flex-col lg:row gap-16">
        <div className="lg:w-[450px] shrink-0 space-y-10">
          <div className="space-y-6">
            <span className="text-primary font-black uppercase tracking-widest text-xs">AI Smart Travel</span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-800 dark:text-white uppercase tracking-tighter leading-none">
              Plan Your <br /> <span className="text-secondary">Adventure</span>
            </h1>
            <p className="text-slate-500 font-medium max-w-sm italic">
              "Tell our local-aware AI engine about your interests, and we'll craft a verified, safe, and authentic Kanyakumari experience."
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
                   <p className="text-slate-400 font-medium max-w-xs">Fill out the form to generate a unique AI-powered travel plan specifically for you.</p>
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
                    <Wand2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-secondary animate-bounce" size={32} />
                  </div>
                  <div className="space-y-4 text-center">
                    <p className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Analyzing Verified Tourism Data...</p>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest animate-pulse">Checking local tribal availability & sunset times</p>
                  </div>
              </motion.div>
            )}

            {itinerary && (
               <motion.div 
                 key="itinerary"
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="glass p-12 md:p-20 rounded-[4rem] shadow-2xl relative"
               >
                  <div className="flex justify-between items-start mb-12">
                    <div className="flex items-center gap-4">
                      <div className="p-4 bg-accent/20 rounded-3xl text-accent">
                        <Sparkles size={32} />
                      </div>
                      <h3 className="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">AI Master Itinerary</h3>
                    </div>
                    <div className="flex gap-3">
                       <button className="p-4 glass rounded-2xl hover:text-primary transition-all"><Download size={20} /></button>
                       <button className="p-4 glass rounded-2xl hover:text-secondary transition-all"><Share2 size={20} /></button>
                    </div>
                  </div>

                  <div className="prose prose-slate dark:prose-invert max-w-none">
                     <div className="whitespace-pre-line text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                        {itinerary}
                     </div>
                  </div>

                  <div className="mt-16 pt-12 border-t border-slate-100 dark:border-slate-800 flex flex-col md:row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                          <MapPin size={24} />
                       </div>
                       <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Itinerary verified for <br /> local travel safety</p>
                    </div>
                    <button onClick={() => window.print()} className="btn-primary py-4 px-10 rounded-2xl">
                       Save Offline
                    </button>
                  </div>
               </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default TripPlannerPage;
