import React from 'react';
import { motion } from 'framer-motion';
import { Send, Bell } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Newsletter = () => {
  const handleSubscribe = (e) => {
    e.preventDefault();
    toast.success('Thank you for subscribing to our updates!');
  };

  return (
    <section className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto glass bg-primary p-12 md:p-20 rounded-[3rem] text-center text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-light/10 rounded-full -ml-20 -mb-20 blur-3xl" />

        <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
          <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-8 backdrop-blur-xl border border-white/20">
            <Bell size={40} className="text-accent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black leading-tight uppercase tracking-tighter">
            Get Exclusive Travel <br /> Guides & Local Secrets
          </h2>
          <p className="text-primary-light font-medium text-lg">
            Join our newsletter and be the first to know about new tribal homestays, seasonal festivals, and exclusive travel deals in Kanniyakumari.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col md:row gap-4 pt-6">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              required
              className="flex-grow bg-white/10 border border-white/20 rounded-2xl px-8 py-5 text-white placeholder:text-white/60 focus:ring-2 focus:ring-accent transition outline-none backdrop-blur-md"
            />
            <button type="submit" className="bg-accent hover:bg-yellow-500 text-slate-900 font-bold px-10 py-5 rounded-2xl transition flex items-center justify-center gap-2 group">
              Subscribe Now <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
          <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/50">
            No spam. Only high-quality travel inspiration. Unsubscribe anytime.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Newsletter;
