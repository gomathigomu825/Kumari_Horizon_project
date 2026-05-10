import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import TrustBadges from '../components/payment/TrustBadges';
import StickySummary from '../components/booking/StickySummary';
import Loader from '../components/common/Loader';
import { ArrowLeft, MessageCircle, Lock, ShieldCheck } from 'lucide-react';

const PaymentPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [whatsappConfirm, setWhatsappConfirm] = useState(true);

    // Extract state passed from BookingPage
    const { bookingData, stay, finalTotal } = location.state || {};

    useEffect(() => {
        if (!bookingData || !stay || !finalTotal) {
            toast.error('Booking details missing. Please restart booking.');
            navigate(`/accommodations/${id || ''}`);
        }
    }, [bookingData, stay, finalTotal, navigate, id]);

    if (!bookingData || !stay || !finalTotal) {
        return (
            <div className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center">
                <Loader />
                <p className="mt-4 text-slate-500 font-bold uppercase tracking-widest text-sm">Recovering details...</p>
            </div>
        );
    }

    const handlePayment = async () => {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/bookings', {
                accommodationId: stay._id || stay.id,
                itemName: stay.name,
                itemImage: stay.images?.[0] || stay.imageUrl,
                itemLocation: stay.location?.address || stay.address?.city,
                finalTotal: finalTotal,
                ...bookingData,
                whatsappConfirmation: whatsappConfirm
            });

            const booking = data.data.booking;

            // 2. Create Razorpay Order
            const orderRes = await axios.post('/api/payment/create-order', {
                bookingId: booking._id
            });

            const order = orderRes.data.order;

            // 3. Open Razorpay Modal
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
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
                            navigate(`/booking-confirmation/${booking._id}`);
                        }
                    } catch (err) {
                        toast.error('Payment verification failed');
                    }
                },
                modal: {
                    ondismiss: function () {
                        setLoading(false);
                    }
                },
                prefill: {
                    name: user?.name || 'Guest',
                    email: user?.email || 'guest@example.com',
                    contact: user?.phone || '9999999999',
                },
                theme: {
                    color: "#0077B6",
                },
            };

            const rzp = new window.Razorpay(options);

            rzp.on('payment.failed', function (response) {
                toast.error(`Payment Failed: ${response.error.description}`);
                setLoading(false);
            });

            rzp.open();

        } catch (err) {
            toast.error(err.response?.data?.error || 'Booking failed');
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-slate-950 px-6"
        >
            <div className="max-w-7xl mx-auto">
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 font-bold uppercase text-[10px] tracking-widest hover:text-primary transition-colors mb-8">
                    <ArrowLeft size={16} /> Edit Details
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
                    {/* LEFT SIDE (60%) */}
                    <div className="lg:col-span-3 space-y-12">

                        <div className="space-y-8">
                            <h1 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white uppercase tracking-tighter leading-none">
                                Secure <br /> <span className="text-primary">Payment</span>
                            </h1>

                            {/* Progress Indicator */}
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 text-slate-400 opacity-50">
                                    <div className="w-8 h-8 rounded-full border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center font-black">✓</div>
                                </div>
                                <div className="h-px w-8 bg-slate-200 dark:bg-slate-800"></div>
                                <div className="flex items-center gap-2 text-primary">
                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-black">2</div>
                                    <span className="text-xs font-bold uppercase tracking-widest">Payment</span>
                                </div>
                                <div className="h-px w-8 bg-slate-200 dark:bg-slate-800"></div>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <div className="w-8 h-8 rounded-full border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center font-black">3</div>
                                    <span className="text-xs font-bold uppercase tracking-widest">Confirmed</span>
                                </div>
                            </div>
                        </div>

                        <div className="glass p-8 md:p-12 rounded-[3rem] shadow-2xl border-white relative space-y-8">
                            <div className="space-y-4">
                                <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Communication Preferences</h3>
                                <label className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 cursor-pointer hover:border-green-500 transition-colors">
                                    <input
                                        type="checkbox"
                                        checked={whatsappConfirm}
                                        onChange={() => setWhatsappConfirm(!whatsappConfirm)}
                                        className="w-5 h-5 accent-green-500"
                                    />
                                    <div className="flex items-center gap-3">
                                        <MessageCircle className="text-green-500" />
                                        <div>
                                            <p className="text-sm font-bold text-slate-800 dark:text-white">Get updates on WhatsApp</p>
                                            <p className="text-xs text-slate-500">We will send your E-Ticket directly to your number.</p>
                                        </div>
                                    </div>
                                </label>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                                <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-2">
                                    <Lock size={20} className="text-primary" /> Payment Method
                                </h3>
                                <p className="text-sm font-medium text-slate-500">
                                    You will be redirected to Razorpay's secure checkout to complete your purchase. You can use UPI, Credit/Debit Cards, or NetBanking.
                                </p>

                                <button
                                    onClick={handlePayment}
                                    disabled={loading}
                                    className="w-full btn-primary py-6 text-xl tracking-tighter uppercase font-black flex justify-center items-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                                            Processing...
                                        </>
                                    ) : 'Pay Securely'}
                                </button>
                            </div>

                            <TrustBadges />
                        </div>

                    </div>

                    {/* RIGHT SIDE (40%) */}
                    <div className="lg:col-span-2">
                        <StickySummary stay={stay} bookingData={bookingData} finalTotal={finalTotal} />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default PaymentPage;
