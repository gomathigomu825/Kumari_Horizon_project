import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, Activity, Compass, Wallet, Sparkles, Wand2 } from 'lucide-react';

const INTEREST_OPTIONS = ['Heritage', 'Nature', 'Spiritual', 'Adventure', 'Photography', 'Food'];
const STYLE_OPTIONS = ['Relaxed', 'Moderate', 'Intensive'];
const BUDGET_OPTIONS = [
  { label: 'Budget (₹2000/day)', value: 'Budget' },
  { label: 'Mid (₹5000/day)', value: 'Mid' },
  { label: 'Luxury (₹10000/day)', value: 'Luxury' }
];

const TripPlannerForm = ({ onGenerate, loading }) => {
  // Set default dates: tomorrow and 3 days from tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultEnd = new Date(tomorrow);
  defaultEnd.setDate(defaultEnd.getDate() + 2);

  const [formData, setFormData] = useState({
    startDate: tomorrow.toISOString().split('T')[0],
    endDate: defaultEnd.toISOString().split('T')[0],
    travelers: 2,
    style: 'Moderate',
    interests: [],
    budget: 'Budget'
  });

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.interests.length === 0) {
      // provide default if none selected
      formData.interests = ['Heritage', 'Nature'];
    }
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} className="text-primary" /> Start Date
          </label>
          <input 
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all text-slate-700 dark:text-slate-200"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} className="text-primary" /> End Date
          </label>
          <input 
            type="date"
            min={formData.startDate}
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all text-slate-700 dark:text-slate-200"
            required
          />
        </div>
      </div>

      {/* Travelers & Style */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Users size={14} className="text-secondary" /> Travelers
          </label>
          <input 
            type="number"
            min="1"
            max="10"
            value={formData.travelers}
            onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value) })}
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-secondary/20 transition-all text-slate-700 dark:text-slate-200"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Activity size={14} className="text-accent" /> Travel Style
          </label>
          <select 
            value={formData.style}
            onChange={(e) => setFormData({ ...formData, style: e.target.value })}
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-accent/20 transition-all text-slate-700 dark:text-slate-200"
          >
            {STYLE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Wallet size={14} className="text-green-500" /> Budget Category
        </label>
        <select 
          value={formData.budget}
          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-green-500/20 transition-all text-slate-700 dark:text-slate-200"
        >
          {BUDGET_OPTIONS.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
        </select>
      </div>

      {/* Interests */}
      <div className="space-y-3">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Compass size={14} className="text-primary" /> Interests
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {INTEREST_OPTIONS.map(interest => (
            <button
              key={interest}
              type="button"
              onClick={() => handleInterestToggle(interest)}
              className={`py-3 px-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                formData.interests.includes(interest)
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {interest}
            </button>
          ))}
        </div>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className={`w-full mt-4 py-6 rounded-[2rem] font-black uppercase tracking-tighter text-xl transition-all flex items-center justify-center gap-2 shadow-2xl relative overflow-hidden group ${
          loading ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-primary text-white shadow-primary/20 hover:bg-primary-dark'
        }`}
      >
        <span className="relative z-10 flex items-center gap-2">
          {loading ? 'Planning...' : 'Plan My Trip'} 
          {!loading && <Wand2 size={20} className="group-hover:rotate-45 transition-transform" />}
        </span>
        <AnimatePresence>
          {loading && (
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-50"
              animate={{ x: ['100%', '-100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          )}
        </AnimatePresence>
      </button>

      <div className="flex items-center gap-2 justify-center text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-4 border-t border-slate-100 dark:border-slate-800/50">
        <Sparkles size={14} className="text-accent" />
        AI Engine: Verified Local Knowledge
      </div>
    </form>
  );
};

export default TripPlannerForm;
