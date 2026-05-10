import React, { useState } from 'react';
import { ShieldCheck, Tag, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

const StickySummary = ({ stay, bookingData, finalTotal }) => {

    // Calculate live totals
    const pricePerNight = stay.discountedPrice || stay.pricePerNight || 1000;
    const nights = Math.max(1, Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24)) || 1);
    const rooms = bookingData.rooms || 1;
    const baseTotal = pricePerNight * nights * rooms;

    const tax = baseTotal * 0.18; // 18% GST
    const displayTotal = finalTotal || (baseTotal + tax);

    return (
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 p-8 sticky top-32 z-10">
            <div className="flex gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                <img src={stay.imageUrl || stay.images?.[0]} alt={stay.name} className="w-24 h-24 rounded-2xl object-cover shadow-md" />
                <div>
                    <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg">
                        {stay.type}
                    </span>
                    <h3 className="text-xl font-black text-slate-800 dark:text-white mt-1 leading-tight">{stay.name}</h3>
                    <p className="text-xs font-bold text-slate-400 mt-1">{stay.location?.address}</p>
                </div>
            </div>

            <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-500">Dates</span>
                    <span className="text-slate-800 dark:text-white">
                        {new Date(bookingData.checkIn).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} - {new Date(bookingData.checkOut).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </span>
                </div>
                <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-500">Guests & Rooms</span>
                    <span className="text-slate-800 dark:text-white">{bookingData.guests} Guests, {bookingData.rooms} Rooms</span>
                </div>
                <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-500">Parking</span>
                    <span className="text-slate-800 dark:text-white">
                        {stay.tags?.hasFreeParking ? <span className="text-green-500">Free Parking</span> : stay.tags?.hasParking ? 'Parking Available' : 'No Parking'}
                    </span>
                </div>
            </div>

            <div className="space-y-3 mb-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-500">₹{pricePerNight} x {nights} nights x {rooms} rooms</span>
                    <span className="text-slate-800 dark:text-white">₹{baseTotal}</span>
                </div>
                <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-500">Taxes & Fees (18%)</span>
                    <span className="text-slate-800 dark:text-white">₹{tax.toFixed(0)}</span>
                </div>
            </div>

            <div className="flex justify-between items-end pt-6 border-t border-slate-100 dark:border-slate-800">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Amount</p>
                    <span className="text-3xl font-black text-slate-800 dark:text-white">₹{displayTotal.toFixed(0)}</span>
                </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <ShieldCheck size={14} className="text-green-500" /> Secure checkout powered by Razorpay
            </div>
        </div>
    );
};

export default StickySummary;
