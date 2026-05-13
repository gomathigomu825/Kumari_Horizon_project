import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { GoogleMap, useJsApiLoader, MarkerF, InfoWindowF, DirectionsRenderer } from '@react-google-maps/api';
import {
    Star, MapPin, Check, Wifi, Coffee, Car, Wind, Waves,
    Clock, Heart, Share2, Map as MapIcon, Compass, Camera, Route, Ticket,
    ChevronRight, Info, AlertTriangle, CheckCircle, Users, Calendar,
    Sparkles, ChevronLeft, Navigation, ExternalLink, ArrowRight
} from 'lucide-react';

// Swiper Imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation as SwiperNav, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

import { enrichedAccommodations } from '../data/accommodationsData';
import { religiousPlaces, culturalEvents } from '../data/religiousPlaces';
import Lightbox from '../components/common/Lightbox';
import { initializePayment } from '../components/payment/PaymentGateway';
import PlaceDetailModal from './PlaceDetailModal';

const mapContainerStyle = {
    width: '100%',
    height: '100%',
    borderRadius: '2rem',
};

const mapStyles = [
    {
        "featureType": "poi",
        "elementType": "labels",
        "stylers": [{ "visibility": "off" }]
    },
    {
        "featureType": "transit",
        "elementType": "labels.icon",
        "stylers": [{ "visibility": "off" }]
    }
];

const HotelBooking = () => {
    const { hotelId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const mapRef = useRef(null);

    // Load hotel data dynamically using enriched dataset
    const hotel = (enrichedAccommodations || []).find(h => String(h?.id) === String(hotelId)) || enrichedAccommodations[0];

    if (!hotel) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-10 text-center">
                <h2 className="text-3xl font-black mb-4">Stay Not Found</h2>
                <p className="text-slate-400 mb-8">We couldn't find the details for this property. It might have been moved or removed.</p>
                <button onClick={() => navigate('/accommodations')} className="btn-primary px-8 py-3 rounded-2xl">Back to Stays</button>
            </div>
        );
    }

    // Safe data access & Distance Sanitization
    const attractions = (hotel.nearbyAttractions || []).map(attr => {
        let dist = parseFloat(attr.distance);
        const pLat = attr.location?.lat || attr.lat;
        const pLng = attr.location?.lng || attr.lng;

        // If distance is missing or NaN, calculate it using the new helper
        if (isNaN(dist) && hotel.location?.lat && pLat && pLng) {
            dist = calculateDistance(hotel.location.lat, hotel.location.lng, pLat, pLng);
        }
        return { ...attr, distanceValue: dist, lat: pLat, lng: pLng };
    }).sort((a, b) => (a.distanceValue || 0) - (b.distanceValue || 0));

    const cultures = hotel.culture || [];
    const famousFood = hotel.famousFood || [];
    const reviews = {
        overall: hotel.rating,
        count: hotel.reviews,
        label: hotel.rating >= 4.5 ? 'Exceptional' : 'Good'
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        // Reset state when hotel changes
        setSelectedPlace(null);
        setDirectionsResponse(null);
        setRouteInfo(null);
        setLbImages([]);
        setLbIndex(0);
        setCheckIn('');
        setCheckOut('');
        setSelectedAddons([]);
    }, [hotelId]);

    // Booking state
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(2);
    const [rooms, setRooms] = useState(1);
    const [selectedAddons, setSelectedAddons] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedAttractionModal, setSelectedAttractionModal] = useState(null);

    // Map state
    const [selectedPlace, setSelectedPlace] = useState(null);
    const [directionsResponse, setDirectionsResponse] = useState(null);
    const [routeInfo, setRouteInfo] = useState(null);

    // Universal lightbox state
    const [lbImages, setLbImages] = useState([]);
    const [lbIndex, setLbIndex] = useState(0);
    const lbOpen = lbImages.length > 0;

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
    });

    // --- Helpers ---
    const openLb = (images, index = 0) => {
        setLbImages(images);
        setLbIndex(index);
    };
    const closeLb = () => setLbImages([]);
    const nextLb = () => setLbIndex(p => (p === lbImages.length - 1 ? 0 : p + 1));
    const prevLb = () => setLbIndex(p => (p === 0 ? lbImages.length - 1 : p - 1));

    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        if (!lat1 || !lon1 || !lat2 || !lon2) return 0;
        const R = 6371; // km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    const getDistanceNote = (distance) => {
        const dist = typeof distance === 'number' ? distance : parseFloat(distance);
        if (isNaN(dist)) return { text: 'Unknown', icon: <Route size={14} />, color: 'text-slate-400 bg-slate-50 border-slate-100' };
        if (dist < 1) return { text: 'Walkable', icon: <Route size={14} />, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' };
        if (dist < 5) return { text: '5 min drive', icon: <Car size={14} />, color: 'text-blue-600 bg-blue-50 border-blue-100' };
        if (dist < 10) return { text: '15 min drive', icon: <Car size={14} />, color: 'text-amber-600 bg-amber-50 border-amber-100' };
        return { text: '25+ min drive', icon: <Car size={14} />, color: 'text-slate-600 bg-slate-50 border-slate-100' };
    };

    const calculateRoute = async (destination) => {
        if (!window.google) return;
        const directionsService = new window.google.maps.DirectionsService();
        try {
            const results = await directionsService.route({
                origin: hotel.location,
                destination: destination.location || { lat: destination.lat, lng: destination.lng },
                travelMode: window.google.maps.TravelMode.WALKING,
            });
            setDirectionsResponse(results);
            setRouteInfo({
                distance: results.routes[0].legs[0].distance.text,
                duration: results.routes[0].legs[0].duration.text
            });
        } catch (error) {
            setDirectionsResponse(null);
            setRouteInfo(null);
        }
    };

    const onMapLoad = useCallback((map) => {
        mapRef.current = map;
        if (hotel.location?.lat) {
            const bounds = new window.google.maps.LatLngBounds();
            bounds.extend({ lat: hotel.location.lat, lng: hotel.location.lng });
            attractions.forEach(attr => {
                if (attr.lat && attr.lng) {
                    bounds.extend({ lat: attr.lat, lng: attr.lng });
                }
            });
            map.fitBounds(bounds);
        }
    }, [hotel, attractions]);

    const handleMarkerClick = (place) => {
        setSelectedPlace(place);
        if (place.id !== hotel.id) {
            calculateRoute(place);
        } else {
            setDirectionsResponse(null);
            setRouteInfo(null);
        }
        // Smooth scroll to map
        const mapElement = document.getElementById('hotel-map-section');
        if (mapElement) {
            mapElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const handlePayment = async () => {
        if (!user) {
            toast.error('Please login to book');
            navigate('/login');
            return;
        }
        if (!checkIn || !checkOut) {
            toast.error('Select dates');
            return;
        }

        setLoading(true);
        try {
            const finalTotal = hotel.pricePerNight * rooms;
            
            // 1. Create Pending Booking first
            const { data } = await axios.post('/api/bookings', {
                accommodationId: hotel.id,
                itemName: hotel.name,
                itemImage: hotel.images?.[0] || hotel.imageUrl,
                itemLocation: hotel.location?.address || hotel.address?.city || 'Kanyakumari',
                finalTotal: finalTotal,
                checkIn,
                checkOut,
                guests,
                rooms,
                whatsappConfirmation: true
            });

            const booking = data.data.booking;

            // 2. Initialize Payment Gateway
            await initializePayment({
                booking,
                user,
                onSuccess: (bookingId) => {
                    navigate(`/booking-confirmation/${bookingId}`);
                },
                onDismiss: () => {
                    setLoading(false);
                }
            });

        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.error || 'Booking failed');
            setLoading(false);
        }
    };

    const getIcon = (name) => {
        switch (name) {
            case 'WiFi':
            case 'Wifi': return <Wifi size={20} />;
            case 'Coffee':
            case 'Breakfast': return <Coffee size={20} />;
            case 'Car':
            case 'Parking': return <Car size={20} />;
            case 'Wind':
            case 'AC': return <Wind size={20} />;
            case 'Waves':
            case 'Sea View': return <Waves size={20} />;
            case 'Clock':
            case 'Room Service': return <Clock size={20} />;
            case 'Pool': return <Waves size={20} />;
            case 'Gym': return <Sparkles size={20} />;
            case 'Spa': return <Heart size={20} />;
            case 'Elevator': return <ChevronRight size={20} />;
            case 'Security': return <CheckCircle size={20} />;
            default: return <Check size={20} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-20">
            <AnimatePresence>
                {lbOpen && (
            <Lightbox
                    images={lbImages}
                    isOpen={lbOpen}
                    currentIndex={lbIndex}
                    onClose={closeLb}
                    onNext={nextLb}
                    onPrev={prevLb}
                    alt={hotel?.name || 'Hotel'}
                />
                )}
            </AnimatePresence>

            <div className="max-w-7xl mx-auto px-6">
                {/* Navigation Breadcrumbs */}
                <div className="flex items-center gap-2 text-sm font-bold text-slate-400 mb-8">
                    <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => navigate('/accommodations')}>Stays</span>
                    <ChevronRight size={14} />
                    <span className="text-slate-800 font-black">{hotel.name}</span>
                </div>

                {/* ── Hero: Gallery (Left) + Location Card (Right) ── */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-12">

                    {/* Left: Swiper Gallery — takes 3 columns */}
                    <div className="lg:col-span-3 relative">
                        <div className="rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-2">
                            <Swiper
                                style={{
                                    '--swiper-navigation-color': '#fff',
                                    '--swiper-pagination-color': '#fff',
                                    height: '420px',
                                    borderRadius: '2rem'
                                }}
                                spaceBetween={0}
                                effect={'fade'}
                                navigation={true}
                                speed={800}
                                autoplay={{ delay: 2000, disableOnInteraction: false }}
                                modules={[SwiperNav, Pagination, Autoplay, EffectFade]}
                                className="mySwiper2"
                            >
                                {(hotel.images || []).map((img, i) => (
                                    <SwiperSlide key={i} onClick={() => openLb(hotel.images, i)}>
                                        <img src={img} className="w-full h-full object-cover cursor-zoom-in" alt={`Gallery ${i}`} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/5 pointer-events-none" />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                        {/* Share / Favourite */}
                        <div className="absolute top-6 right-6 z-10 flex gap-3">
                            <button className="p-3 bg-white/90 backdrop-blur rounded-2xl shadow-xl hover:bg-white transition group">
                                <Share2 className="text-slate-700 group-hover:text-primary transition-colors" size={18} />
                            </button>
                            <button className="p-3 bg-white/90 backdrop-blur rounded-2xl shadow-xl hover:bg-white transition group">
                                <Heart className="text-slate-700 group-hover:text-pink-500 transition-colors" size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Right: Location Info Card — takes 2 columns */}
                    <div className="lg:col-span-2 flex flex-col gap-4">

                        {/* Hotel Name + Rating */}
                        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-lg p-6">
                            <h1 className="text-2xl font-black text-slate-800 tracking-tight mb-3 leading-tight">{hotel.name}</h1>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1.5 rounded-full border border-yellow-100">
                                    <Star className="text-yellow-500 fill-yellow-500" size={16} />
                                    <span className="font-black text-yellow-700">{hotel.rating}</span>
                                </div>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{hotel.category || 'Hotel'}</span>
                            </div>
                            <div className="flex items-start gap-2 text-slate-600">
                                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm font-bold leading-snug">{hotel.location?.address}</span>
                            </div>
                        </div>

                        {/* Price + Book quick */}
                        <div className="bg-primary rounded-[2rem] p-6 text-white">
                            <p className="text-xs font-black uppercase tracking-widest opacity-70 mb-1">Price per Night</p>
                            <div className="text-4xl font-black tracking-tight mb-4">₹{hotel.pricePerNight?.toLocaleString()}</div>
                            <button
                                onClick={() => document.getElementById('reservation-form')?.scrollIntoView({ behavior: 'smooth' })}
                                className="w-full py-3 bg-white text-primary rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/90 transition flex items-center justify-center gap-2"
                            >
                                <Ticket size={16} className="rotate-45" /> Book This Stay
                            </button>
                        </div>

                        {/* Map link + Contact */}
                        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-lg p-6 flex flex-col gap-4 flex-1">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Location & Contact</p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${hotel.location?.lat},${hotel.location?.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl hover:bg-primary/5 transition group border border-slate-100"
                            >
                                <div className="p-2.5 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition">
                                    <MapIcon size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-slate-700">View on Google Maps</p>
                                    <p className="text-[10px] font-bold text-slate-400">Get directions to this hotel</p>
                                </div>
                            </a>
                            {hotel.contact && (
                                <div className="flex gap-3">
                                    <a href={`tel:${typeof hotel.contact === 'object' ? hotel.contact.phone : hotel.contact}`}
                                        className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-700 rounded-2xl font-black text-xs border border-blue-100 hover:bg-blue-100 transition">
                                        <CheckCircle size={14} /> Call
                                    </a>
                                    <a href={`https://wa.me/${String(typeof hotel.contact === 'object' ? (hotel.contact.whatsapp || '') : (hotel.contact || '')).replace(/\D/g, '')}`}
                                        target="_blank" rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-50 text-emerald-700 rounded-2xl font-black text-xs border border-emerald-100 hover:bg-emerald-100 transition">
                                        <Compass size={14} /> WhatsApp
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {/* Exploration Section — full width */}
                <div className="flex flex-col gap-16 mb-12">

                    {/* Left Column: Descriptive Content */}
                    <div className="space-y-20">

                        {/* Hotel Bio */}
                        <section className="bg-white p-10 md:p-12 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Sparkles size={120} />
                            </div>
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h1 className="text-5xl font-black text-slate-800 tracking-tight mb-4">{hotel.name}</h1>
                                    <div className="flex flex-wrap items-center gap-4">
                                        <div className="flex items-center gap-1.5 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-100 shadow-sm">
                                            <Star className="text-yellow-500 fill-yellow-500" size={18} />
                                            <span className="font-black text-yellow-700 text-lg">{hotel.rating}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-400 font-bold">
                                            <MapPin size={20} className="text-primary" />
                                            <span className="text-base">{hotel.location?.address}</span>
                                        </div>
                                        {hotel.contact && (
                                            <div className="flex items-center gap-3 ml-2">
                                                <a href={`tel:${typeof hotel.contact === 'object' ? hotel.contact.phone : hotel.contact}`} className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors shadow-sm border border-blue-100">
                                                    <CheckCircle size={18} />
                                                </a>
                                                <a href={`https://wa.me/${String(typeof hotel.contact === 'object' ? (hotel.contact.whatsapp || '') : (hotel.contact || '')).replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors shadow-sm border border-emerald-100">
                                                    <Compass size={18} />
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <p className="text-slate-600 text-xl leading-relaxed font-medium mb-12">{hotel.description}</p>

                            {/* Contact Host Card */}
                            {hotel.contact && (
                                <div className="bg-slate-50 rounded-[2rem] p-8 mb-12 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                            <Users size={28} />
                                        </div>
                                        <div>
                                            <h4 className="font-black text-slate-800 tracking-tight">Direct Reservation</h4>
                                            <p className="text-sm text-slate-500 font-bold">Speak with our booking desk</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 w-full md:w-auto">
                                        <a
                                            href={`tel:${typeof hotel.contact === 'object' ? hotel.contact.phone : hotel.contact}`}
                                            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-6 py-4 bg-white text-primary border-2 border-primary/20 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm"
                                        >
                                            <Clock size={16} /> Call Now
                                        </a>
                                        <a
                                            href={`https://wa.me/${String(typeof hotel.contact === 'object' ? (hotel.contact.whatsapp || '') : (hotel.contact || '')).replace(/\D/g, '')}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-6 py-4 bg-emerald-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-200"
                                        >
                                            <Compass size={16} /> WhatsApp
                                        </a>
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-12 border-t border-slate-100">
                                {hotel.amenities.map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 group">
                                        <div className="text-primary bg-primary/10 p-4 rounded-3xl group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">{getIcon(item)}</div>
                                        <span className="font-black text-slate-700 text-sm tracking-tight uppercase">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                {/* Instant Reservation — below gallery */}
                <section id="reservation-form" className="bg-white p-12 md:p-16 rounded-[4rem] border border-slate-100 shadow-2xl relative overflow-hidden mb-16">

                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-primary" />
                    <div className="flex flex-col lg:flex-row justify-between items-end gap-12">
                        <div className="flex-1 w-full space-y-10">
                            <h3 className="text-4xl font-black text-slate-800 tracking-tight flex items-center gap-4">
                                <Ticket className="text-primary rotate-45" size={36} /> Instant Reservation
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Arrival Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                        <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-3xl font-black text-slate-700 outline-none focus:ring-2 ring-primary/20 transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Departure Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                        <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-3xl font-black text-slate-700 outline-none focus:ring-2 ring-primary/20 transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Total Guests</label>
                                    <div className="relative">
                                        <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full pl-14 pr-10 py-5 bg-slate-50 border-none rounded-3xl font-black text-slate-700 appearance-none outline-none focus:ring-2 ring-primary/20 transition-all">
                                            {[1, 2, 3, 4, 5, 6, 8].map(n => <option key={n} value={n}>{n} Guests</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Room Count</label>
                                    <div className="relative">
                                        <Coffee className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                        <select value={rooms} onChange={(e) => setRooms(Number(e.target.value))} className="w-full pl-14 pr-10 py-5 bg-slate-50 border-none rounded-3xl font-black text-slate-700 appearance-none outline-none focus:ring-2 ring-primary/20 transition-all">
                                            {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} Rooms</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-96 w-full bg-slate-50 p-10 rounded-[3rem] border border-slate-100 text-center flex flex-col justify-center">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Stay Price</span>
                            <div className="text-5xl font-black text-slate-900 mb-8 tracking-tighter">
                                ₹{hotel.pricePerNight * rooms}
                                <span className="text-xs text-slate-400 font-bold block mt-1 tracking-normal">All Taxes Included</span>
                            </div>
                            <button onClick={handlePayment} disabled={loading} className="w-full py-6 bg-primary text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/30 hover:scale-[1.05] active:scale-[0.95] transition-all flex items-center justify-center gap-4 group/btn">
                                {loading ? <div className="w-7 h-7 border-4 border-white/30 border-t-white rounded-full animate-spin"></div> : <><ArrowRight className="group-hover/btn:translate-x-2 transition-transform" /> Book This Stay</>}
                            </button>
                        </div>
                    </div>
                </section>

                        {/* Smart Attractions — 2-column grid */}
                        <section>
                            <div className="flex items-center justify-between mb-8 px-1">
                                <h2 className="text-4xl font-black text-slate-800 tracking-tight flex items-center gap-4">
                                    <MapIcon className="text-primary" size={40} /> Nearby Attractions
                                </h2>
                                <span className="bg-primary/5 text-primary px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border border-primary/10">Local Wonders</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {attractions.map((attr) => {
                                    const note = getDistanceNote(attr.distanceValue);
                                    const distLabel = !isNaN(attr.distanceValue) ? `${attr.distanceValue.toFixed(1)} km` : (attr.distance || '');
                                    return (
                                        <motion.div
                                            key={attr.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            onClick={() => setSelectedAttractionModal(attr)}
                                            className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all duration-500 cursor-pointer"
                                        >
                                            <div className="h-48 relative overflow-hidden" onClick={(e) => { e.stopPropagation(); openLb(attr.images, 0); }}>
                                                <img src={attr.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={attr.name} />
                                                <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg border flex items-center gap-1.5 backdrop-blur-md ${note.color}`}>
                                                    {note.icon} {note.text}
                                                </div>
                                            </div>
                                            <div className="p-6">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="text-xl font-black text-slate-800 tracking-tight">{attr.name}</h3>
                                                    {distLabel && <span className="text-xs font-black text-primary bg-primary/5 px-3 py-1 rounded-xl border border-primary/10 whitespace-nowrap ml-2">{distLabel}</span>}
                                                </div>
                                                <p className="text-slate-500 font-medium text-sm leading-relaxed mb-4 line-clamp-2">{attr.description}</p>
                                                <div className="flex gap-2">
                                                    <button onClick={(e) => { e.stopPropagation(); handleMarkerClick(attr); }} className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary transition">
                                                        <MapIcon size={12} /> Map
                                                    </button>
                                                    <a href={`https://www.google.com/maps/dir/?api=1&origin=${hotel.location.lat},${hotel.location.lng}&destination=${attr.lat},${attr.lng}`} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-black uppercase tracking-widest hover:border-primary/30 hover:text-primary transition">
                                                        <Navigation size={12} /> Route
                                                    </a>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Multi-Faith Religious Places */}
                        <section>
                            <h2 className="text-4xl font-black text-slate-800 mb-10 flex items-center gap-4">
                                <Sparkles className="text-secondary" size={40} /> Cultural Highlights
                            </h2>
                            <div className="space-y-12">
                                <Swiper
                                    modules={[SwiperNav, Autoplay]}
                                    navigation
                                    spaceBetween={30}
                                    slidesPerView={1}
                                    breakpoints={{
                                        768: { slidesPerView: 2 },
                                    }}
                                    className="pb-12 px-2"
                                >
                                    {[...religiousPlaces.hindu, ...religiousPlaces.christian, ...religiousPlaces.muslim].map((place) => (
                                        <SwiperSlide key={place.id}>
                                            <div 
                                                onClick={() => setSelectedAttractionModal(place)}
                                                className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-500 h-full flex flex-col"
                                            >
                                                <div className="h-64 relative overflow-hidden shrink-0">
                                                    <img 
                                                        src={place.imageUrl || "https://images.unsplash.com/photo-1603532648955-039310d9ed75"} 
                                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                                                        alt={place.name} 
                                                    />
                                                    <div className="absolute top-6 left-6 bg-secondary text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl border border-white/20">
                                                        {place.faith} Heritage
                                                    </div>
                                                </div>
                                                <div className="p-8 flex flex-col flex-grow">
                                                    <h3 className="text-2xl font-black text-slate-800 mb-4 group-hover:text-secondary transition-colors line-clamp-1">{place.name}</h3>
                                                    <p className="text-slate-500 font-medium leading-relaxed mb-6 text-sm line-clamp-2">{place.description}</p>
                                                    <div className="mt-auto flex gap-3 text-xs font-bold text-slate-400">
                                                        <span className="bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-1"><Clock size={12}/> {place.timings?.split(',')[0]}</span>
                                                        <span className="bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-1"><Ticket size={12}/> {place.entryFee}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </section>

                        {/* Cultural Events */}
                        <section>
                            <h2 className="text-3xl font-black text-slate-800 mb-8 flex items-center gap-3">
                                <Calendar className="text-primary" size={32} /> Festivals & Events
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {culturalEvents.map((event) => (
                                    <div 
                                        key={event.id} 
                                        onClick={() => setSelectedAttractionModal({ ...event, category: 'Festival' })}
                                        className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-xl font-black text-slate-800 group-hover:text-primary transition-colors">{event.name}</h3>
                                            {event.date && <span className="text-xs font-black text-primary bg-primary/5 px-3 py-1 rounded-xl border border-primary/10 whitespace-nowrap ml-2">{event.date}</span>}
                                        </div>
                                        {event.description && <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-3">{event.description}</p>}
                                        {event.tags && (
                                            <div className="flex flex-wrap gap-2 mt-auto">
                                                {event.tags.slice(0, 3).map((tag, i) => (
                                                    <span key={i} className="text-[10px] font-black bg-slate-50 text-slate-500 px-3 py-1 rounded-xl border border-slate-100">{tag}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Local Flavors */}
                        <section>
                            <div className="flex items-center justify-between mb-10 px-4">
                                <h2 className="text-4xl font-black text-slate-800 tracking-tight flex items-center gap-4">
                                    <Coffee className="text-orange-500" size={40} /> Local Flavors
                                </h2>
                                <span className="bg-orange-50 text-orange-600 px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border border-orange-100">Must Try</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {famousFood.map((food, idx) => (
                                    <motion.div key={idx} whileHover={{ y: -10 }} className="bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm group cursor-pointer" onClick={() => openLb([food.image], 0)}>
                                        <div className="aspect-square rounded-[2rem] overflow-hidden mb-6">
                                            <img src={food.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={food.name} />
                                        </div>
                                        <h3 className="text-xl font-black text-slate-800 text-center mb-2">{food.name}</h3>
                                        <div className="flex justify-center"><div className="h-1 w-8 bg-orange-500 rounded-full" /></div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                    </div>{/* end flex flex-col content */}
                </div>{/* end flex flex-col gap-16 */}

            </div>

            <PlaceDetailModal 
                place={selectedAttractionModal} 
                isOpen={!!selectedAttractionModal} 
                onClose={() => setSelectedAttractionModal(null)} 
            />
        </div>
    );
};

export default HotelBooking;
