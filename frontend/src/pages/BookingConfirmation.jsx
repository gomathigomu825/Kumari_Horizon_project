import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Share2, MapPin, Calendar, Clock, Users } from 'lucide-react';
import Loader from '../components/common/Loader';
import { toast } from 'react-hot-toast';
import { generateBookingPDF } from '../utils/pdfGenerator';

const BookingConfirmation = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const { data } = await axios.get(`/api/bookings/${id}`);
                setBooking(data.data);
            } catch (err) {
                toast.error('Booking not found');
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };
        fetchBooking();
    }, [id, navigate]);

    const handleDownloadPDF = async () => {
        if (!booking) return;
        
        const success = await generateBookingPDF(booking);
        if (success) {
            toast.success('PDF downloaded successfully!');
        } else {
            toast.error('Failed to generate PDF. Please try again.');
        }
    };

    const handleWhatsAppShare = () => {
        if (!booking) return;

        const hotelName = booking.itemName || 'Kumari Horizon Destination';
        const checkIn = new Date(booking.checkIn).toLocaleDateString();
        const checkOut = new Date(booking.checkOut).toLocaleDateString();
        const bookingId = booking.ticketNumber || booking._id;

        const message = `*My Booking Confirmation* 🏨\n\nI've booked my stay at *${hotelName}*!\n\n📅 *Check-In:* ${checkIn}\n📅 *Check-Out:* ${checkOut}\n👥 *Guests:* ${booking.guests}\n🎫 *Booking ID:* ${bookingId}\n\nBooked via Kumari Horizon! 🌅`;

        // Encode the message for a URL
        const encodedMessage = encodeURIComponent(message);
        
        // Open WhatsApp intent
        window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
    };

    if (loading) return <Loader />;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-slate-950 px-6 flex justify-center items-start"
        >
            <div className="max-w-2xl w-full">
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', damping: 15 }}
                        className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500"
                    >
                        <CheckCircle size={48} />
                    </motion.div>
                    <h1 className="text-4xl font-black text-slate-800 dark:text-white uppercase tracking-tighter mb-2">Booking Confirmed!</h1>
                    <p className="text-slate-500 font-medium">Your e-ticket has been generated. Show the QR code at the entrance.</p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden relative">

                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-slate-50 dark:bg-slate-950 rounded-full border-r border-slate-100 dark:border-slate-800"></div>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 bg-slate-50 dark:bg-slate-950 rounded-full border-l border-slate-100 dark:border-slate-800"></div>

                    <div className="p-10 border-b-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="space-y-4 text-center md:text-left">
                            <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">E-Ticket</span>
                            <h2 className="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">
                                {booking.itemName || 'Destination'}
                            </h2>
                            <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500 text-sm font-bold uppercase tracking-widest">
                                <MapPin size={16} /> {booking.itemLocation || 'Kanniyakumari'}
                            </div>
                        </div>
                        <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                            {/* Mock QR Code for display */}
                            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${booking.ticketNumber}`} alt="QR Code" className="w-32 h-32" />
                            <p className="text-center mt-2 text-[10px] font-black uppercase tracking-widest text-slate-400">{booking.ticketNumber}</p>
                        </div>
                    </div>

                    <div className="p-10 bg-slate-50/50 dark:bg-slate-900/50 grid grid-cols-2 gap-8">
                        <div className="space-y-1">
                            <span className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest"><Calendar size={14} /> Date</span>
                            <p className="font-bold text-slate-800 dark:text-white">{new Date(booking.checkIn).toLocaleDateString()}</p>
                        </div>
                        <div className="space-y-1">
                            <span className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest"><Users size={14} /> Guests</span>
                            <p className="font-bold text-slate-800 dark:text-white">{booking.guests} People</p>
                        </div>
                        <div className="space-y-1">
                            <span className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest"><Clock size={14} /> Booking ID</span>
                            <p className="font-bold text-slate-800 dark:text-white text-xs">{booking._id}</p>
                        </div>
                        <div className="space-y-1">
                            <span className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">Total Paid</span>
                            <p className="font-bold text-primary text-xl">₹{booking.totalPrice}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-4 justify-center">
                    <button onClick={handleDownloadPDF} className="btn-primary py-4 px-8 flex gap-2">
                        <Download size={20} /> Download PDF
                    </button>
                    <button onClick={handleWhatsAppShare} className="btn-secondary py-4 px-8 bg-[#25D366] text-white hover:bg-[#128C7E] shadow-none flex gap-2 items-center font-bold">
                        <Share2 size={20} /> Share via WhatsApp
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="btn-secondary py-4 px-8 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700 shadow-none">
                        Go to Dashboard
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default BookingConfirmation;
