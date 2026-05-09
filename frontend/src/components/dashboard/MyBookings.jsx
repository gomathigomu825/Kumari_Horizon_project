import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, CreditCard, ChevronRight, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyBookings = ({ bookings }) => {
  if (bookings.length === 0) {
    return (
      <div className="glass p-20 rounded-[3.5rem] flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-slate-300">
          <Calendar size={40} />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">No Bookings Yet</h3>
          <p className="text-slate-500 font-medium">Your journey is waiting to begin. Start exploring verified stays.</p>
        </div>
        <Link to="/accommodations" className="btn-primary py-4 px-10 rounded-2xl">Browse Stays</Link>
      </div>
    );
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-600 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-600 border-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-600 border-red-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <CheckCircle size={14} />;
      case 'pending': return <Clock size={14} />;
      case 'cancelled': return <XCircle size={14} />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {bookings.map((booking, index) => (
        <motion.div
          key={booking._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass p-6 md:p-8 rounded-[2.5rem] flex flex-col md:row items-center gap-8 group hover:shadow-2xl transition-all"
        >
          <div className="w-full md:w-48 h-32 rounded-3xl overflow-hidden shrink-0">
            <img src={booking.accommodationId?.images[0]} alt="Stay" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          </div>

          <div className="flex-grow space-y-4 w-full">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter group-hover:text-primary transition-colors">
                  {booking.accommodationId?.name}
                </h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  <MapPin size={12} className="text-primary" /> {booking.accommodationId?.address}
                </p>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-colors ${getStatusStyle(booking.status)}`}>
                {getStatusIcon(booking.status)}
                {booking.status}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800/50">
              <div className="space-y-1">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Selected Dates</p>
                <p className="text-xs font-black text-slate-700 dark:text-slate-200">
                  {new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Total Price</p>
                <p className="text-xs font-black text-primary uppercase">₹{booking.totalPrice}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Booking ID</p>
                <p className="text-xs font-bold text-slate-500 font-mono tracking-tighter">#{booking._id.slice(-8).toUpperCase()}</p>
              </div>
            </div>
          </div>

          <Link 
            to={`/accommodations/${booking.accommodationId?._id}`}
            className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:bg-primary hover:text-white transition-all text-slate-400 flex items-center justify-center shrink-0"
          >
            <ChevronRight size={24} />
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default MyBookings;
