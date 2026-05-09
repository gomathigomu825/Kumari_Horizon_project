import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, PhoneCall, Stethoscope, Shield, Headphones } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmergencySection = () => {
  const navigate = useNavigate();

  const features = [
    { icon: PhoneCall, title: "24/7 Emergency SOS", desc: "Instant alert to local authorities and your emergency contacts." },
    { icon: Stethoscope, title: "Hospital Locator", desc: "Find and navigate to the nearest verified medical facilities." },
    { icon: Shield, title: "Tourist Police", desc: "Direct line to dedicated tourist police assistance." },
    { icon: Headphones, title: "24x7 Support", desc: "Round-the-clock customer support in multiple languages." }
  ];

  return (
    <section className="py-20 bg-rose-50 dark:bg-rose-950/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="glass p-10 md:p-16 rounded-[3rem] border border-rose-200 dark:border-rose-900/50 bg-white/60 dark:bg-slate-900/60 shadow-xl shadow-rose-500/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="inline-flex items-center justify-center p-4 bg-rose-100 dark:bg-rose-900/50 rounded-full text-rose-600 dark:text-rose-400 mb-2">
                <ShieldAlert size={40} />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white leading-tight font-playfair tracking-tighter">
                Your Safety is <br /> <span className="text-rose-600 dark:text-rose-500">Our Priority</span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
                Travel with peace of mind. Kumari Horizon is equipped with state-of-the-art safety features to ensure you are always protected during your journey.
              </p>
              <div className="pt-4">
                <button 
                  onClick={() => navigate('/dashboard')} // Or wherever SOS is
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-rose-500/30 transition-transform hover:scale-105 active:scale-95 flex items-center gap-3 text-lg uppercase tracking-wider"
                >
                  <PhoneCall className="animate-pulse" /> Activate SOS Mode
                </button>
              </div>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                  className="bg-white/80 dark:bg-slate-800/80 p-6 rounded-3xl border border-rose-100 dark:border-rose-900/30 hover:shadow-lg transition-shadow group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-900/30 flex items-center justify-center text-rose-500 mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{feature.title}</h4>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySection;
