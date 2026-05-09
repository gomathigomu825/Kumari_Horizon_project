import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, Wallet, CalendarDays, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const INTERESTS = ['Heritage', 'Nature', 'Spiritual', 'Adventure', 'Photography', 'Food'];
const BUDGETS = [
  { label: 'Budget', value: 'Budget' },
  { label: 'Mid', value: 'Mid' },
  { label: 'Luxury', value: 'Luxury' }
];

const TripPlannerCTA = () => {
  const [duration, setDuration] = useState(3);
  const [selectedInterests, setSelectedInterests] = useState(['Heritage', 'Nature']);
  const [budget, setBudget] = useState('Mid');
  const navigate = useNavigate();

  const toggleInterest = (interest) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    // Calculate dates based on duration
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 1); // Tomorrow
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + (duration - 1));

    // Redirect to planner with state (we would normally use React Router state or Context)
    // For now, simple redirect
    navigate('/planner');
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-slate-900 to-secondary-dark animate-[gradient_10s_ease_infinite] bg-[length:200%_200%]" />
      
      {/* Particle Overlay (Simple css dots for effect) */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-10 md:p-16 rounded-[3rem] shadow-2xl backdrop-blur-2xl border border-white/20 bg-white/10"
        >
          <div className="text-center mb-12">
            <motion.div 
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
              className="inline-block p-4 bg-white/10 rounded-full mb-6 text-yellow-300"
            >
              <Sparkles size={40} />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight font-playfair">
              Plan Your Perfect Trip in <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-primary-light">60 Seconds</span>
            </h2>
            <p className="text-slate-300 mt-4 text-lg">Let our local-aware AI build your dream itinerary instantly.</p>
          </div>

          <form onSubmit={handleGenerate} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Duration Slider */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-white font-bold uppercase tracking-widest flex items-center gap-2 text-sm">
                    <CalendarDays size={18} className="text-primary-light" /> Duration
                  </label>
                  <span className="text-2xl font-black text-white">{duration} Days</span>
                </div>
                <input 
                  type="range" 
                  min="1" max="10" 
                  value={duration} 
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-primary-light"
                />
                <div className="flex justify-between text-xs text-slate-400 font-bold px-1">
                  <span>1 Day</span>
                  <span>10 Days</span>
                </div>
              </div>

              {/* Budget */}
              <div className="space-y-4">
                <label className="text-white font-bold uppercase tracking-widest flex items-center gap-2 text-sm">
                  <Wallet size={18} className="text-green-400" /> Budget Level
                </label>
                <div className="flex gap-2">
                  {BUDGETS.map(b => (
                    <button
                      key={b.value}
                      type="button"
                      onClick={() => setBudget(b.value)}
                      className={`flex-1 py-3 px-2 rounded-xl font-bold transition-all ${budget === b.value ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-4">
              <label className="text-white font-bold uppercase tracking-widest flex items-center gap-2 text-sm">
                <Compass size={18} className="text-blue-400" /> Your Interests
              </label>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {INTERESTS.map(interest => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`py-2 px-6 rounded-full font-bold transition-all border ${selectedInterests.includes(interest) ? 'bg-white text-slate-900 border-white shadow-lg' : 'bg-transparent text-white border-white/30 hover:border-white'}`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-6 rounded-full bg-white text-slate-900 font-black text-xl uppercase tracking-wider hover:bg-slate-100 transition-transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 shadow-2xl group"
            >
              Generate My Itinerary 
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default TripPlannerCTA;
