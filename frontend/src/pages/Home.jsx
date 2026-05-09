import React, { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedAccommodations from '../components/home/FeaturedAccommodations';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
import { motion } from 'framer-motion';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-x-hidden"
    >
      <HeroSection />
      
      {/* Featured Stays */}
      <FeaturedAccommodations />

      {/* About Section / Values */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-3xl group-hover:bg-secondary/10 transition-colors duration-500" />
            <img 
              src="https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=800" 
              alt="Coastal Kanniyakumari" 
              className="relative z-10 w-full h-[600px] object-cover rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800"
            />
          </div>
          
          <div className="space-y-8">
            <span className="text-secondary font-black uppercase tracking-widest text-xs">Our Commitment</span>
            <h2 className="text-5xl font-black text-slate-800 dark:text-white leading-tight uppercase tracking-tighter">
              A Portal Built on <br /> <span className="text-primary">Trust & Heritage</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Kumari Horizon is more than just a booking site. We are a verified bridge between tourists and the local Kani tribal community. Every stay you book supports local livelihoods and preservation of Kanyakumari's heritage.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              {[
                { title: 'Verified Stays', desc: 'Every property is physically inspected.' },
                { title: 'Local Impact', desc: 'Direct support to tribal communities.' },
                { title: 'Safety First', desc: 'Real-time safety alerts and guidance.' },
                { title: 'AI Optimized', desc: 'Smart itineraries tailored to you.' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <h4 className="font-black text-slate-800 dark:text-white uppercase text-sm tracking-tight">{item.title}</h4>
                  <p className="text-xs text-slate-500 font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      
      <Newsletter />
    </motion.div>
  );
};

export default Home;
