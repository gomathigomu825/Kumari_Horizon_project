import React, { useState, useEffect } from 'react';
import { Calendar, Users, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const BookingForm = ({ stay, onBook }) => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
  });
  const [totalPrice, setTotalPrice] = useState(0);
  const [nights, setNights] = useState(0);

  useEffect(() => {
    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      const diffTime = Math.abs(checkOut - checkIn);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays > 0) {
        setNights(diffDays);
        setTotalPrice(diffDays * stay.pricePerNight);
      } else {
        setNights(0);
        setTotalPrice(0);
      }
    }
  }, [formData, stay]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nights <= 0) return;
    onBook(formData, totalPrice);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={12} className="text-primary" /> Check In
          </label>
          <input 
            type="date" 
            required
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all"
            value={formData.checkIn}
            onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={12} className="text-primary" /> Check Out
          </label>
          <input 
            type="date" 
            required
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all"
            value={formData.checkOut}
            onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Users size={12} className="text-primary" /> Number of Guests
        </label>
        <select 
          className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all"
          value={formData.guests}
          onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
        >
          {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} Guests</option>)}
        </select>
      </div>

      {nights > 0 && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="p-6 bg-slate-50 dark:bg-slate-800 rounded-3xl space-y-4 border border-slate-100 dark:border-slate-800"
        >
          <div className="flex justify-between items-center text-sm">
            <p className="text-slate-500 font-medium">₹{stay.pricePerNight} x {nights} nights</p>
            <p className="font-bold">₹{totalPrice}</p>
          </div>
          <div className="flex justify-between items-center text-sm">
            <p className="text-slate-500 font-medium">Platform Fee</p>
            <p className="text-green-500 font-bold tracking-tighter">FREE</p>
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <p className="font-black uppercase tracking-tighter text-slate-800 dark:text-white">Total Amount</p>
            <p className="text-2xl font-black text-primary tracking-tighter">₹{totalPrice}</p>
          </div>
        </motion.div>
      )}

      <button 
        type="submit" 
        disabled={nights <= 0}
        className={`w-full py-6 rounded-[1.5rem] font-black uppercase tracking-tighter text-xl transition-all flex items-center justify-center gap-2 shadow-xl ${
          nights > 0 
            ? 'bg-primary text-white shadow-primary/20 hover:bg-primary-dark' 
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }`}
      >
        Confirm Booking <ArrowRight size={20} />
      </button>

      <div className="flex items-center gap-2 justify-center text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 dark:bg-slate-900/50 py-4 rounded-2xl">
        <ShieldCheck size={14} className="text-secondary" />
        Verified Security Protocol Active
      </div>
    </form>
  );
};

export default BookingForm;
