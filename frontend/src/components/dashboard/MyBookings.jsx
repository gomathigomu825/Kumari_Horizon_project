import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, CreditCard, ChevronRight, CheckCircle, Clock, XCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const MyBookings = ({ bookings }) => {
  const [filter, setFilter] = useState('upcoming');
  const [cancelModal, setCancelModal] = useState(null);

  const filteredBookings = bookings.filter(b => {
    const isPast = new Date(b.checkOut) < new Date();
    if (filter === 'upcoming') return !isPast && b.status !== 'cancelled';
    if (filter === 'past') return isPast && b.status !== 'cancelled';
    if (filter === 'cancelled') return b.status === 'cancelled';
    return true;
  });

  const handleCancelBooking = async (id) => {
    // Mock API call
    toast.success('Booking cancelled successfully');
    setCancelModal(null);
    // In real app, call API and refetch bookings
  };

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
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex gap-4 p-2 bg-white dark:bg-slate-900 rounded-2xl w-fit shadow-sm border border-slate-100 dark:border-slate-800">
        {['upcoming', 'past', 'cancelled'].map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${filter === tab ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredBookings.length === 0 ? (
        <div className="glass p-20 rounded-[3.5rem] flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-slate-300">
            <Calendar size={40} />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">No {filter} Bookings</h3>
            <p className="text-slate-500 font-medium">Your journey is waiting to begin. Start exploring verified stays.</p>
          </div>
          <Link to="/accommodations" className="btn-primary py-4 px-10 rounded-2xl">Browse Stays</Link>
        </div>
      ) : (
        <div className="space-y-6">
          <AnimatePresence>
            {filteredBookings.map((booking, index) => (
              <motion.div
                key={booking._id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 md:p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 group hover:shadow-2xl transition-all"
              >
                <div className="w-full md:w-48 h-32 rounded-3xl overflow-hidden shrink-0">
                  <img src={booking.itemImage || '/default-hotel.jpg'} alt="Stay" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="flex-grow space-y-4 w-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter group-hover:text-primary transition-colors">
                        {booking.itemName || 'Booking Item'}
                      </h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <MapPin size={12} className="text-primary" /> {booking.itemLocation || 'Kanniyakumari'}
                      </p>
                    </div>
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-colors ${getStatusStyle(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      {booking.status}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800/50">
                    <div className="space-y-1">
                      <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Selected Dates</p>
                      <p className="text-xs font-black text-slate-700 dark:text-slate-200">
                        {new Date(booking.checkIn).toLocaleDateString()}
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
                    <div className="space-y-1">
                      <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Payment</p>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border ${booking.paymentStatus === 'paid'
                          ? 'bg-green-100 text-green-600 border-green-200'
                          : 'bg-orange-100 text-orange-600 border-orange-200'
                        }`}>
                        {booking.paymentStatus || 'Unpaid'}
                      </span>
                    </div>
                    {filter === 'upcoming' && (
                      <div className="flex items-center justify-end">
                        <button
                          onClick={() => setCancelModal(booking._id)}
                          className="text-xs font-bold text-red-500 uppercase tracking-widest hover:underline"
                        >
                          Cancel Booking
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <Link
                  to={`/booking-confirmation/${booking._id}`}
                  className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:bg-primary hover:text-white transition-all text-slate-400 flex items-center justify-center shrink-0"
                >
                  <ChevronRight size={24} />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Cancellation Modal */}
      <AnimatePresence>
        {cancelModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 max-w-md w-full shadow-2xl relative"
            >
              <button
                onClick={() => setCancelModal(null)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>

              <div className="text-center space-y-4 mb-8">
                <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto">
                  <XCircle size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Cancel Booking?</h3>
                <p className="text-slate-500 text-sm">
                  Are you sure you want to cancel this booking? This action cannot be undone. Refund will be processed as per policy.
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setCancelModal(null)}
                  className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Keep It
                </button>
                <button
                  onClick={() => handleCancelBooking(cancelModal)}
                  className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-red-600 transition-colors"
                >
                  Yes, Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyBookings;
