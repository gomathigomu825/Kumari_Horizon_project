import React, { useState } from 'react';
import { Calendar, Info } from 'lucide-react';

const BookingForm = ({ accommodation, onBook }) => {
  const [dates, setDates] = useState({
    checkIn: "",
    checkOut: ""
  });

  const calculateTotal = () => {
    if (!dates.checkIn || !dates.checkOut) return 0;
    const start = new Date(dates.checkIn);
    const end = new Date(dates.checkOut);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights * accommodation.pricePerNight : 0;
  };

  const total = calculateTotal();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (total <= 0) return alert("Please select valid dates");
    onBook({ ...dates, totalPrice: total });
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm sticky top-24">
      <h3 className="text-2xl font-bold text-slate-800 mb-6">Reserve Now</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="flex items-center text-sm font-semibold text-slate-600 mb-2">
            <Calendar size={16} className="mr-2" /> Check-In
          </label>
          <input 
            type="date" 
            required
            className="w-full border-slate-200 rounded-xl px-4 py-3"
            onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
          />
        </div>

        <div>
          <label className="flex items-center text-sm font-semibold text-slate-600 mb-2">
            <Calendar size={16} className="mr-2" /> Check-Out
          </label>
          <input 
            type="date" 
            required
            className="w-full border-slate-200 rounded-xl px-4 py-3"
            onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
          />
        </div>

        {total > 0 && (
          <div className="p-4 bg-slate-50 rounded-2xl flex justify-between items-center">
            <span className="text-sm text-slate-500 font-medium">Total for your stay</span>
            <span className="text-xl font-bold text-primary">₹{total}</span>
          </div>
        )}

        <button 
          type="submit"
          className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition shadow-lg shadow-blue-100"
        >
          Proceed to Payment
        </button>
      </form>

      <div className="mt-6 flex items-start space-x-2 text-[11px] text-slate-400">
        <Info size={14} className="mt-0.5 shrink-0" />
        <p>You won't be charged yet. Booking remains pending for 15 minutes until payment is confirmed.</p>
      </div>
    </div>
  );
};

export default BookingForm;
