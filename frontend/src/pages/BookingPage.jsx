import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import BookingForm from '../components/booking/BookingForm';
import Loader from '../components/common/Loader';
import { ShieldCheck, ArrowLeft, MapPin, Star } from 'lucide-react';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stay, setStay] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStay = async () => {
      try {
        const { data } = await axios.get(`/api/accommodations/${id}`);
        setStay(data.data);
      } catch (err) {
        toast.error('Stay not found');
        navigate('/accommodations');
      } finally {
        setLoading(false);
      }
    };
    fetchStay();
  }, [id, navigate]);

  const handleBooking = async (formData, totalPrice) => {
    try {
      // 1. Create Booking & Razorpay Order
      const { data } = await axios.post('/api/bookings', {
        accommodationId: id,
        ...formData,
      });

      const { booking, order } = data.data;

      // 2. Open Razorpay Modal
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_xxxx", 
        amount: order.amount,
        currency: order.currency,
        name: "Kumari Horizon",
        description: `Booking for ${stay.name}`,
        order_id: order.id,
        handler: async (response) => {
          try {
            const verifyRes = await axios.post('/api/payment/verify', {
              ...response,
              bookingId: booking._id,
            });
            if (verifyRes.data.success) {
              toast.success('Payment Successful! Booking Confirmed.');
              navigate('/dashboard');
            }
          } catch (err) {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone || '9999999999',
        },
        theme: {
          color: "#1e40af",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      toast.error(err.response?.data?.error || 'Booking failed');
    }
  };

  if (loading) return <Loader />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-slate-950 px-6"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-10">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 font-bold uppercase text-[10px] tracking-widest hover:text-primary transition-colors">
            <ArrowLeft size={16} /> Edit Selected Stay
          </button>
          
          <div className="space-y-6">
            <h1 className="text-5xl font-black text-slate-800 dark:text-white uppercase tracking-tighter leading-none">
              Confirm Your <br /> <span className="text-primary">Reservation</span>
            </h1>
            <p className="text-slate-500 font-medium max-w-md italic">
              "Every booking made on Kumari Horizon supports the local Kani tribal community Directly."
            </p>
          </div>

          <div className="glass p-10 rounded-[3rem] border-white/50 space-y-8">
            <div className="flex gap-6">
              <img src={stay.images[0]} alt={stay.name} className="w-24 h-24 rounded-3xl object-cover shadow-lg" />
              <div className="space-y-2">
                <div className="flex gap-2">
                  <span className="bg-primary/10 text-primary text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-full">{stay.type}</span>
                  {stay.isTribalOwned && <span className="bg-secondary/10 text-secondary text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-full">Tribal Owned</span>}
                </div>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">{stay.name}</h3>
                <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><MapPin size={12} /> {stay.location.address}</span>
                  <span className="flex items-center gap-1"><Star size={12} className="text-accent fill-accent" /> {stay.rating}</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100 dark:border-slate-800 space-y-4">
               <div className="flex items-start gap-4">
                 <div className="p-2 bg-green-500/10 rounded-xl text-green-500">
                    <ShieldCheck size={20} />
                 </div>
                 <div>
                   <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tighter">Verified Property</p>
                   <p className="text-xs text-slate-500 font-medium">This stay has been physically verified by our safety team.</p>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:mt-24">
          <div className="glass p-12 rounded-[4rem] shadow-2xl border-white relative">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-3xl" />
            <BookingForm stay={stay} onBook={handleBooking} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookingPage;
