import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, Mail, Phone, User, CreditCard, Loader, AlertCircle, Bug } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { initializePayment } from '../payment/PaymentGateway';
import api from '../../services/api';

const ExperienceBookingModal = ({ experience, isOpen, onClose }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [debugInfo, setDebugInfo] = useState([]);
  const [error, setError] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    participants: 1,
    specialRequests: ''
  });

  const addDebug = (message, data = null) => {
    console.log(`🔍 DEBUG: ${message}`, data || '');
    setDebugInfo(prev => [...prev, { time: new Date().toLocaleTimeString(), message, data }]);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (user) {
        setBookingDetails(prev => ({ 
          ...prev, 
          name: user.name || '', 
          email: user.email || '', 
          phone: user.phone || '' 
        }));
      }
      setDebugInfo([]);
      setError(null);
      addDebug('Modal opened for experience:', experience?.title);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen, user, experience]);

  if (!isOpen || !experience) return null;

  const calculateTotalAmount = () => {
    const priceMatch = experience.price.match(/\d+/);
    const basePrice = priceMatch ? parseInt(priceMatch[0]) : 0;
    return basePrice * (bookingDetails.participants || 1);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to book an experience');
      addDebug('❌ Auth error: No user found');
      return;
    }

    setLoading(true);
    setError(null);
    setDebugInfo([]);
    addDebug('🚀 Booking process started');
    
    const API_BASE_URL = 'http://127.0.0.1:5000';
    
    try {
      // STEP 1: Test backend connection
      addDebug(`📡 STEP 1: Testing backend connection...`);
      try {
        // First try the relative path (uses Vite proxy)
        addDebug('Trying relative path /api/health...');
        const healthRes = await api.get('/health');
        addDebug('✅ Proxy connection passed:', healthRes.data);
      } catch (proxyError) {
        addDebug('⚠️ Proxy connection failed, trying direct 127.0.0.1...');
        try {
          const directHealth = await fetch(`${API_BASE_URL}/api/health`);
          addDebug(`✅ Direct connection passed: ${directHealth.status}`);
        } catch (directError) {
          addDebug('❌ All connection attempts FAILED');
          addDebug(`Error: ${directError.message}`);
          throw new Error(`Cannot reach backend. Ensure it is running on ${API_BASE_URL}.`);
        }
      }
      
      // STEP 2: Check Razorpay Script
      addDebug('📜 STEP 2: Checking Razorpay script...');
      if (window.Razorpay) {
        addDebug('✅ Razorpay SDK already loaded');
      } else {
        addDebug('Razorpay SDK not found, initializePayment will load it.');
      }
      
      // STEP 3: Get Razorpay key
      addDebug('🔑 STEP 3: Fetching Razorpay key...');
      let razorpayKey;
      try {
        // Try proxy first
        const keyRes = await api.get('/payment/get-key');
        razorpayKey = keyRes.data.key;
        addDebug('✅ Key obtained via Proxy');
      } catch (proxyKeyError) {
        addDebug('⚠️ Proxy key fetch failed, trying direct...');
        try {
          const directKeyRes = await fetch(`${API_BASE_URL}/api/payment/get-key`);
          const directKeyData = await directKeyRes.json();
          razorpayKey = directKeyData.key;
          addDebug('✅ Key obtained via Direct Connection');
        } catch (directKeyError) {
          addDebug('❌ All key fetch attempts FAILED');
          throw new Error('Payment configuration missing. Please check backend .env');
        }
      }
      
      if (!razorpayKey) throw new Error('Razorpay Key missing in backend response');
      
      // STEP 4: Create booking & order
      addDebug('💰 STEP 4: Creating booking record...');
      const totalAmount = calculateTotalAmount();
      const bookingData = {
        accommodationId: experience.id,
        itemType: 'Experience',
        itemName: experience.title,
        itemImage: experience.image,
        itemLocation: 'Kanyakumari',
        checkIn: bookingDetails.date,
        guests: bookingDetails.participants,
        finalTotal: totalAmount,
        whatsappConfirmation: true,
        specialRequests: bookingDetails.specialRequests
      };

      let booking;
      try {
        // Try proxy-based call first
        const { data } = await api.post('/bookings', bookingData);
        booking = data.data.booking;
        addDebug('✅ Booking created via Proxy');
      } catch (proxyBookingError) {
        addDebug('⚠️ Proxy booking failed, trying direct...');
        try {
          // Absolute URL bypasses baseURL in axios
          const { data } = await api.post(`${API_BASE_URL}/api/bookings`, bookingData);
          booking = data.data.booking;
          addDebug('✅ Booking created via Direct Connection');
        } catch (directBookingError) {
          addDebug('❌ All booking attempts FAILED');
          throw new Error(directBookingError.response?.data?.error || 'Failed to initialize booking');
        }
      }

      if (booking) {
        // STEP 5: Open Razorpay
        addDebug('💳 STEP 5: Opening Razorpay checkout...');
        await initializePayment({
          booking,
          user,
          onSuccess: (bookingId) => {
            addDebug('🎉 PAYMENT SUCCESS!');
            setLoading(false);
            toast.success('🎉 Booking confirmed!');
            onClose();
          },
          onDismiss: () => {
            addDebug('⚠️ Payment modal closed');
            setLoading(false);
            toast.error('Payment cancelled');
          }
        });
      }
      
    } catch (error) {
      addDebug('❌ CRITICAL ERROR:', error.message);
      setError(error.message);
      toast.error(error.message);
      setLoading(false);
    }
  };

  const totalAmount = calculateTotalAmount();
  const priceMatch = experience.price.match(/\d+/);
  const basePrice = priceMatch ? parseInt(priceMatch[0]) : 0;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-gray-900 border border-gray-800 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-800 p-4 flex justify-between items-center z-10">
          <div>
            <h2 className="text-xl font-bold text-white">Book Experience</h2>
            <p className="text-sm text-cyan-400">{experience.title}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full text-gray-400">
            <X size={20} />
          </button>
        </div>

        {/* Debug Log Panel */}
        {debugInfo.length > 0 && (
          <div className="m-4 p-3 bg-black/60 border border-gray-800 rounded-xl font-mono text-[10px] text-green-400 max-h-40 overflow-y-auto scrollbar-thin">
            <div className="flex items-center gap-2 mb-2 sticky top-0 bg-gray-900/80 backdrop-blur-sm py-1">
              <Bug size={12} className="text-cyan-400" />
              <span className="font-bold uppercase tracking-widest text-gray-400">Diagnostic Log</span>
            </div>
            {debugInfo.map((log, idx) => (
              <div key={idx} className="mb-1 border-l border-gray-800 pl-2">
                <span className="text-gray-600">[{log.time}]</span> {log.message}
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="m-4 p-4 bg-red-950/20 border border-red-500/30 rounded-xl flex items-start gap-3">
            <AlertCircle size={20} className="text-red-500 shrink-0" />
            <div>
              <p className="text-sm font-bold text-red-400">Booking Error</p>
              <p className="text-xs text-red-300/80 mt-1">{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handlePayment} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Full Name *</label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input type="text" required value={bookingDetails.name} onChange={(e) => setBookingDetails({...bookingDetails, name: e.target.value})} className="w-full pl-10 pr-3 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all" placeholder="Enter your full name" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Phone *</label>
              <input type="tel" required value={bookingDetails.phone} onChange={(e) => setBookingDetails({...bookingDetails, phone: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all" placeholder="Your phone" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Email *</label>
              <input type="email" required value={bookingDetails.email} onChange={(e) => setBookingDetails({...bookingDetails, email: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all" placeholder="your@email.com" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Date *</label>
              <input type="date" required value={bookingDetails.date} onChange={(e) => setBookingDetails({...bookingDetails, date: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all" min={new Date().toISOString().split('T')[0]} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Guests</label>
              <input type="number" min="1" max="20" value={bookingDetails.participants} onChange={(e) => setBookingDetails({...bookingDetails, participants: parseInt(e.target.value)})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all" />
            </div>
          </div>

          <div className="bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400 text-sm">Price per person:</span>
              <span className="font-semibold text-white">₹{basePrice}</span>
            </div>
            <div className="border-t border-gray-800 pt-2 mt-2 flex justify-between items-center">
              <span className="font-bold text-white">Total Amount:</span>
              <span className="text-xl font-bold text-cyan-400">₹{totalAmount}</span>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3.5 rounded-xl font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2">
            {loading ? <><Loader size={18} className="animate-spin" /> Initializing...</> : <><CreditCard size={18} /> Confirm & Pay</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExperienceBookingModal;
