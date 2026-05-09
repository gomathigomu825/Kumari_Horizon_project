import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, India",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    text: "The tribal homestay experience was life-changing! The host family was incredibly warm, and the food was out of this world. Highly recommend booking through Kumari Horizon.",
    rating: 5
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Bangalore, India",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    text: "Best trip planner ever. Saved us so much time organizing our 3-day trip. The AI perfectly balanced our interest in heritage with enough relaxation time at the beaches.",
    rating: 5
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    text: "Felt incredibly safe throughout the journey. The verified properties and the 24/7 SOS feature gave me the confidence to travel solo. Beautiful place, amazing platform.",
    rating: 5
  },
  {
    id: 4,
    name: "Anand Verma",
    location: "Delhi, India",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    text: "The sunrise at Vivekananda Rock, curated exactly to avoid the main crowds by the smart itinerary, was breathtaking. Everything was perfectly organized.",
    rating: 4
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-secondary font-black uppercase tracking-widest text-xs">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white mt-4 mb-6 font-playfair tracking-tighter">
              What Travelers Say About <span className="text-primary">Kumari Horizon</span>
            </h2>
          </motion.div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 z-10 hidden sm:block">
            <button onClick={prev} className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-xl text-slate-400 hover:text-primary transition-colors">
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 z-10 hidden sm:block">
            <button onClick={next} className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-xl text-slate-400 hover:text-primary transition-colors">
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="relative h-[300px] md:h-[250px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <div className="bg-slate-50 dark:bg-slate-900/50 p-8 md:p-12 rounded-[2rem] border border-slate-100 dark:border-slate-800 h-full flex flex-col justify-between">
                  <div>
                    <Quote className="text-slate-200 dark:text-slate-800 w-12 h-12 absolute top-6 right-8 rotate-180" />
                    <div className="flex gap-1 text-yellow-400 mb-6">
                      {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                        <Star key={i} size={18} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 font-medium italic leading-relaxed relative z-10">
                      "{TESTIMONIALS[currentIndex].text}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-8">
                    <img 
                      src={TESTIMONIALS[currentIndex].image} 
                      alt={TESTIMONIALS[currentIndex].name} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white">{TESTIMONIALS[currentIndex].name}</h4>
                      <p className="text-xs text-slate-500">{TESTIMONIALS[currentIndex].location}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      <CheckCircle size={12} /> Verified
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${currentIndex === index ? 'w-8 bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
