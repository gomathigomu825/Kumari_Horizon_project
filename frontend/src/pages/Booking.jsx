import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import BookingForm from '../components/BookingForm';
import { MapPin, ShieldCheck, CheckCircle, ArrowLeft } from 'lucide-react';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [accommodation, setAccommodation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAcc = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/accommodations/${id}`);
        setAccommodation(response.data);
      } catch (error) {
        toast.error("Failed to load property details");
      } finally {
        setLoading(false);
      }
    };
    fetchAcc();
  }, [id]);

  const handleBooking = async (bookingData) => {
    try {
      // 1. Create Pending Booking
      const bookingRes = await axios.post('http://localhost:5000/api/bookings', {
        accommodationId: id,
        ...bookingData
      });
      const booking = bookingRes.data;

      // 2. Create Razorpay Order
      const orderRes = await axios.post('http://localhost:5000/api/payment/create-order', {
        bookingId: booking._id,
        amount: booking.totalPrice
      });
      const order = orderRes.data;

      // 3. Open Razorpay Modal (requires script in index.html)
      const options = {
        key: "rzp_test_xxxx", // Replace with real key in .env
        amount: order.amount,
        currency: "INR",
        name: "Kumari Tourism Hub",
        description: `Booking for ${accommodation.name}`,
        order_id: order.id,
        handler: async (response) => {
          try {
            const verifyRes = await axios.post('http://localhost:5000/api/payment/verify', {
              ...response,
              bookingId: booking._id
            });
            if (verifyRes.data.success) {
              toast.success("Payment Successful! Booking Confirmed.");
              navigate('/dashboard');
            }
          } catch (error) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: "Tourist",
          email: "test@example.com",
          contact: "9999999999"
        },
        theme: { color: "#1e40af" }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!accommodation) return <div className="text-center py-20">Property not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button 
        onClick={() => navigate(-1)}
        className="group flex items-center text-slate-500 hover:text-primary mb-6 sm:mb-8 transition font-medium"
      >
        <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Search
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-96 shadow-lg border border-slate-100">
            <img src={accommodation.images[0]} alt={accommodation.name} className="w-full h-full object-cover" />
          </div>
          
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {accommodation.isTribalOwned && (
                <span className="flex items-center bg-secondary/10 text-secondary font-bold text-[10px] sm:text-xs px-3 py-1 rounded-full border border-secondary/20">
                  <ShieldCheck size={14} className="mr-1" /> Tribal Managed Project
                </span>
              )}
              <span className="bg-primary/10 text-primary font-bold text-[10px] sm:text-xs px-3 py-1 rounded-full border border-primary/20 capitalize">
                {accommodation.type}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-800 mb-4 tracking-tight leading-tight">{accommodation.name}</h1>
            <div className="flex items-center text-slate-500 mb-6 sm:mb-8 font-medium">
              <MapPin size={20} className="mr-2 text-primary" /> Kanniyakumari, Tamil Nadu
            </div>
            
            <div className="prose prose-slate max-w-none mb-8 sm:mb-10">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-4">About this stay</h3>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                {accommodation.description}
                Experience the magic of the southern tip of India. This property offers stunning views and modern amenities 
                while maintaining a deep connection to the local heritage.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {['Complimentary Breakfast', 'High-speed Wi-Fi', '24/7 Security', 'Local Guide', 'Clean Linens', 'Emergency SOS Access'].map((feat, i) => (
                <div key={i} className="flex items-center text-slate-600 text-sm bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <CheckCircle size={16} className="text-secondary mr-2 flex-shrink-0" /> {feat}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 mt-8 lg:mt-0">
          <BookingForm accommodation={accommodation} onBook={handleBooking} />
        </div>
      </div>
    </div>
  );
};

export default Booking;
