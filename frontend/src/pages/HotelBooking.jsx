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
import { Navigation as SwiperNav, Pagination, Autoplay, Thumbs, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/thumbs';

import { accommodationsData as enrichedAccommodations } from '../data/accommodationsData';
import Lightbox from '../components/common/Lightbox';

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
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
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

    // Safe data access
    const attractions = [...(hotel.nearbyAttractions || [])].sort((a, b) =>
        parseFloat(a.distance || 0) - parseFloat(b.distance || 0)
    );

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

    const getDistanceNote = (distanceStr) => {
        const dist = parseFloat(distanceStr);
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
            const totalAmount = hotel.pricePerNight * rooms;
            const { data: { order } } = await axios.post('/api/payments/create-order', {
                amount: totalAmount,
                currency: 'INR'
            });

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: 'Kumari Horizon',
                order_id: order.id,
                handler: async (response) => {
                    await axios.post('/api/bookings', {
                        itemId: hotel.id,
                        itemType: 'Accommodation',
                        itemName: hotel.name,
                        checkIn, checkOut, guests, rooms,
                        totalAmount,
                        paymentId: response.razorpay_payment_id,
                        orderId: response.razorpay_order_id,
                        signature: response.razorpay_signature
                    });
                    toast.success('Booking Successful!');
                    navigate('/dashboard');
                },
                prefill: { name: user.name, email: user.email },
                theme: { color: '#0ea5e9' }
            };
            new window.Razorpay(options).open();
        } catch (error) {
            toast.error('Payment failed');
        } finally {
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
                        currentIndex={lbIndex}
                        onClose={closeLb}
                        onNext={nextLb}
                        onPrev={prevLb}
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

                {/* Advanced Gallery Section (Swiper Auto-Slider) */}
                <div className="relative mb-16">
                    <div className="rounded-[3rem] overflow-hidden shadow-2xl bg-white p-2">
                        <Swiper
                            style={{
                                '--swiper-navigation-color': '#fff',
                                '--swiper-pagination-color': '#fff',
                                height: '650px',
                                borderRadius: '2.5rem'
                            }}
                            spaceBetween={0}
                            effect={'fade'}
                            navigation={true}
                            speed={800}
                            autoplay={{
                                delay: 1800,
                                disableOnInteraction: false,
                            }}
                            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                            modules={[SwiperNav, Pagination, Autoplay, Thumbs, EffectFade]}
                            className="mySwiper2"
                        >
                            {(hotel.images || []).map((img, i) => (
                                <SwiperSlide key={i} onClick={() => openLb(hotel.images, i)}>
                                    <img
                                        src={img}
                                        className="w-full h-full object-cover cursor-zoom-in"
                                        alt={`Gallery ${i}`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10 pointer-events-none" />
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Thumbnail Slider */}
                        <div className="mt-4 px-2 pb-2">
                            <Swiper
                                onSwiper={setThumbsSwiper}
                                spaceBetween={12}
                                slidesPerView={6}
                                freeMode={true}
                                watchSlidesProgress={true}
                                modules={[Thumbs]}
                                className="mySwiper mt-2"
                                breakpoints={{
                                    320: { slidesPerView: 3 },
                                    640: { slidesPerView: 4 },
                                    1024: { slidesPerView: 6 },
                                }}
                            >
                                {(hotel.images || []).map((img, i) => (
                                    <SwiperSlide key={i} className="cursor-pointer rounded-2xl overflow-hidden h-20 opacity-50 transition-opacity hover:opacity-100">
                                        <img src={img} className="w-full h-full object-cover" alt={`Thumb ${i}`} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>

                    </div>

                    {/* Floating Actions */}
                    <div className="absolute top-8 right-8 z-10 flex gap-3">
                        <button className="p-4 bg-white/90 backdrop-blur rounded-2xl shadow-xl hover:bg-white transition group">
                            <Share2 className="text-slate-700 group-hover:text-primary transition-colors" size={20} />
                        </button>
                        <button className="p-4 bg-white/90 backdrop-blur rounded-2xl shadow-xl hover:bg-white transition group">
                            <Heart className="text-slate-700 group-hover:text-pink-500 transition-colors" size={20} />
                        </button>
                    </div>
                </div>

                {/* 2-Column Exploration Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">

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
                                                <a href={`https://wa.me/${(typeof hotel.contact === 'object' ? hotel.contact.whatsapp : hotel.contact)?.replace(/\D/g, '') || ''}`} target="_blank" rel="noopener noreferrer" className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors shadow-sm border border-emerald-100">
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
                                            href={`https://wa.me/${(typeof hotel.contact === 'object' ? hotel.contact.whatsapp : hotel.contact)?.replace(/\D/g, '') || ''}`}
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

                        {/* Smart Attractions */}
                        <section>
                            <div className="flex items-center justify-between mb-10 px-4">
                                <h2 className="text-4xl font-black text-slate-800 tracking-tight flex items-center gap-4">
                                    <MapIcon className="text-primary" size={40} /> Nearby Attractions
                                </h2>
                                <span className="bg-primary/5 text-primary px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border border-primary/10">
                                    Local Wonders
                                </span>
                            </div>

                            <div className="space-y-12">
                                {attractions.map((attr) => {
                                    const note = getDistanceNote(attr.distance);
                                    return (
                                        <motion.div
                                            key={attr.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-2xl transition-all duration-500"
                                        >
                                            <div className="grid grid-cols-1 md:grid-cols-5 h-auto md:h-72">
                                                <div className="md:col-span-2 h-64 md:h-full relative overflow-hidden cursor-zoom-in" onClick={() => openLb(attr.images, 0)}>
                                                    <img src={attr.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={attr.name} />
                                                    <div className={`absolute top-6 left-6 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl border flex items-center gap-2 backdrop-blur-md ${note.color}`}>
                                                        {note.icon} {note.text}
                                                    </div>
                                                </div>
                                                <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                                                    <div className="flex justify-between items-start mb-4">
                                                        <h3 className="text-2xl font-black text-slate-800 tracking-tight leading-none">{attr.name}</h3>
                                                        <span className="text-sm font-black text-primary bg-primary/5 px-3 py-1.5 rounded-xl border border-primary/10 whitespace-nowrap">{attr.distance}</span>
                                                    </div>
                                                    <p className="text-slate-500 font-medium leading-relaxed mb-8 line-clamp-2">{attr.description}</p>

                                                    <div className="flex flex-wrap items-center gap-3">
                                                        <button
                                                            onClick={() => handleMarkerClick(attr)}
                                                            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary transition shadow-xl"
                                                        >
                                                            <MapIcon size={14} /> Show on Map
                                                        </button>
                                                        <a
                                                            href={`https://www.google.com/maps/dir/?api=1&origin=${hotel.location.lat},${hotel.location.lng}&destination=${attr.lat},${attr.lng}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-100 text-slate-700 rounded-2xl text-xs font-black uppercase tracking-widest hover:border-primary/20 hover:text-primary transition shadow-sm"
                                                        >
                                                            <Navigation size={14} /> Get Route
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Cultural Highlights */}
                        <section>
                            <h2 className="text-4xl font-black text-slate-800 mb-10 flex items-center gap-4">
                                <Sparkles className="text-secondary" size={40} /> Cultural Highlights
                            </h2>
                            <div className="space-y-12">
                                {cultures.map((cult, idx) => (
                                    <div key={idx} className="flex flex-col md:flex-row bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden group">
                                        <div className="md:w-2/5 h-72 md:h-auto overflow-hidden relative cursor-zoom-in" onClick={() => openLb([cult.image], 0)}>
                                            <img src={cult.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={cult.title} />
                                            <div className="absolute top-6 left-6 bg-secondary text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl border border-white/20">
                                                Heritage
                                            </div>
                                        </div>
                                        <div className="md:w-3/5 p-10 md:p-12 flex flex-col justify-center">
                                            <h3 className="text-3xl font-black text-slate-800 mb-6 group-hover:text-secondary transition-colors">{cult.title}</h3>
                                            <p className="text-slate-500 font-medium leading-relaxed mb-8 text-lg">{cult.description}</p>
                                        </div>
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
                                <span className="bg-orange-50 text-orange-600 px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border border-orange-100">
                                    Must Try
                                </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {famousFood.map((food, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ y: -10 }}
                                        className="bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm group cursor-pointer"
                                        onClick={() => openLb([food.image], 0)}
                                    >
                                        <div className="aspect-square rounded-[2rem] overflow-hidden mb-6">
                                            <img src={food.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={food.name} />
                                        </div>
                                        <h3 className="text-xl font-black text-slate-800 text-center mb-2">{food.name}</h3>
                                        <div className="flex justify-center">
                                            <div className="h-1 w-8 bg-orange-500 rounded-full" />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Sticky Map */}
                    <div className="sticky top-28 h-[800px]">
                        <section id="hotel-map-section" className="bg-white p-3 rounded-[3rem] border border-slate-100 shadow-2xl h-full relative group overflow-hidden">
                            <div className="absolute top-8 left-8 z-10 pointer-events-none">
                                <div className="bg-white/95 backdrop-blur-xl px-5 py-4 rounded-[1.5rem] shadow-2xl border border-white/50 pointer-events-auto">
                                    <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-800 flex items-center gap-3 mb-1">
                                        <MapIcon className="text-primary" size={16} /> Exploring {hotel.name}
                                    </h3>
                                    <p className="text-[10px] font-bold text-slate-400">Marker symbols vary by location type</p>
                                </div>
                            </div>

                            {isLoaded && hotel.location?.lat ? (
                                <GoogleMap
                                    mapContainerStyle={{ width: '100%', height: '100%', borderRadius: '2.5rem' }}
                                    center={{ lat: hotel.location.lat, lng: hotel.location.lng }}
                                    zoom={15}
                                    onLoad={onMapLoad}
                                    options={{ styles: mapStyles, disableDefaultUI: true, zoomControl: true }}
                                >
                                    {/* Hotel Marker: Large & Distinct */}
                                    <MarkerF
                                        position={{ lat: hotel.location.lat, lng: hotel.location.lng }}
                                        onClick={() => handleMarkerClick(hotel)}
                                        icon={{
                                            url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='70' viewBox='0 0 60 70'><defs><filter id='s' x='-20%' y='-20%' width='140%' height='140%'><feDropShadow dx='0' dy='4' stdDeviation='6' flood-color='rgba(0,0,0,0.4)'/></filter></defs><g filter='url(#s)'><path d='M30 0C13.5 0 0 13.5 0 30c0 22 30 50 30 50s30-28 30-50c0-16.5-13.5-30-30-30z' fill='#0ea5e9'/><circle cx='30' cy='30' r='14' fill='white'/><path d='M25 25h10v10H25z' fill='#0ea5e9'/></g></svg>`)}`,
                                            scaledSize: { width: 60, height: 70 },
                                            anchor: { x: 30, y: 70 }
                                        }}
                                    />

                                    {/* Dynamic Attraction Markers */}
                                    {attractions.map((attr, idx) => (
                                        <MarkerF
                                            key={attr.id}
                                            position={{ lat: attr.lat, lng: attr.lng }}
                                            onClick={() => handleMarkerClick({ ...attr, location: { lat: attr.lat, lng: attr.lng } })}
                                            icon={{
                                                url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='44' height='54' viewBox='0 0 44 54'><path d='M22 0C10 0 0 10 0 22c0 17 22 42 22 42s22-25 22-42C44 10 34 0 22 0z' fill='${idx % 2 === 0 ? '#f43f5e' : '#8b5cf6'}'/><circle cx='22' cy='22' r='7' fill='white'/></svg>`)}`,
                                                scaledSize: { width: 44, height: 54 },
                                                anchor: { x: 22, y: 54 }
                                            }}
                                        />
                                    ))}

                                    {directionsResponse && (
                                        <DirectionsRenderer
                                            directions={directionsResponse}
                                            options={{ suppressMarkers: true, polylineOptions: { strokeColor: '#0ea5e9', strokeWeight: 8, strokeOpacity: 0.9 } }}
                                        />
                                    )}

                                    {selectedPlace && (
                                        <InfoWindowF
                                            position={selectedPlace.location || { lat: selectedPlace.lat, lng: selectedPlace.lng }}
                                            onCloseClick={() => { setSelectedPlace(null); setDirectionsResponse(null); }}
                                        >
                                            {/* Same rich InfoWindow logic as before */}
                                            <div style={{ width: 220, padding: 0, borderRadius: 20, overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
                                                <img src={selectedPlace.images?.[0] || hotel.images[0]} style={{ width: '100%', height: 110, objectFit: 'cover' }} alt="Place" />
                                                <div style={{ padding: '12px' }}>
                                                    <p style={{ fontWeight: 900, fontSize: 14, margin: '0 0 4px', color: '#1e293b' }}>{selectedPlace.name}</p>
                                                    <p style={{ fontSize: 10, color: '#64748b', fontWeight: 700, marginBottom: 8 }}>{selectedPlace.distance || 'Selected Stay'}</p>
                                                    <a
                                                        href={selectedPlace.mapLink || `https://www.google.com/maps/dir/?api=1&origin=${hotel.location.lat},${hotel.location.lng}&destination=${selectedPlace.lat},${selectedPlace.lng}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        style={{ display: 'block', padding: '10px', background: '#0ea5e9', color: 'white', borderRadius: 12, fontSize: 11, fontWeight: 900, textAlign: 'center', textDecoration: 'none' }}
                                                    >
                                                        Start Route
                                                    </a>
                                                </div>
                                            </div>
                                        </InfoWindowF>
                                    )}
                                </GoogleMap>
                            ) : (
                                <div className="w-full h-full bg-slate-100 animate-pulse rounded-[2.5rem]" />
                            )}
                        </section>
                    </div>
                </div>

                {/* Full-Width Booking Section Below Columns */}
                <section className="bg-white p-12 md:p-16 rounded-[4rem] border border-slate-100 shadow-2xl relative overflow-hidden group">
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
                            <button
                                onClick={handlePayment}
                                disabled={loading}
                                className="w-full py-6 bg-primary text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/30 hover:scale-[1.05] active:scale-[0.95] transition-all flex items-center justify-center gap-4 group/btn"
                            >
                                {loading ? (
                                    <div className="w-7 h-7 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        Book This Stay <ArrowRight className="group-hover/btn:translate-x-2 transition-transform" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default HotelBooking;