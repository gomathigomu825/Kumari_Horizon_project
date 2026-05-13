import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, ShieldCheck, ArrowRight, CheckCircle, Wifi, Coffee, Car, Wind, Waves, Flame, AlertTriangle, Compass, Navigation, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageModal from '../common/ImageModal';

const getAmenityIcon = (amenity) => {
  if (!amenity) return null;
  const name = amenity.toLowerCase();
  if (name.includes('wifi')) return <Wifi size={14} />;
  if (name.includes('restaurant') || name.includes('food') || name.includes('kitchen') || name.includes('breakfast')) return <Coffee size={14} />;
  if (name.includes('parking')) return <Car size={14} />;
  if (name.includes('ac') || name.includes('air condition')) return <Wind size={14} />;
  if (name.includes('sea view') || name.includes('beach') || name.includes('pool')) return <Waves size={14} />;
  if (name.includes('security') || name.includes('safe')) return <ShieldCheck size={14} />;
  if (name.includes('sunrise') || name.includes('terrace')) return <Waves size={14} />;
  if (name.includes('gym') || name.includes('fitness')) return <Flame size={14} />;
  return <CheckCircle size={14} />;
};

const AccommodationCard = ({ stay }) => {
  const [imageModalOpen, setImageModalOpen]   = useState(false);
  const [imageModalIndex, setImageModalIndex] = useState(0);

  const cardImages = stay.images?.length ? stay.images : stay.imageUrl ? [stay.imageUrl] : ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb'];

  const openImage = (idx = 0) => { setImageModalIndex(idx); setImageModalOpen(true); };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full"
    >
      <div
        className="relative h-64 overflow-hidden cursor-pointer group/img"
        onClick={() => openImage(0)}
        title="Click to view photos"
      >
        <img
          src={stay.imageUrl || cardImages[0]}
          alt={stay.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover/img:scale-110"
          loading="lazy"
        />
        {/* Hover overlay with camera icon */}
        <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/30 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 bg-white/90 p-3 rounded-2xl shadow-xl">
            <Camera size={22} className="text-primary" />
          </div>
        </div>

        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {stay.tags?.isLuxury && (
            <div className="bg-yellow-500 text-white px-3 py-1.5 rounded-xl shadow-lg border border-white/20">
              <span className="text-[10px] font-black uppercase tracking-widest">5-Star Luxury</span>
            </div>
          )}
          <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black uppercase text-white tracking-widest border border-white/20 self-start">
            {stay.type}
          </div>
          {stay.distance !== undefined && (
            <div className="bg-indigo-600/90 backdrop-blur-md text-white px-3 py-1.5 rounded-xl shadow-lg border border-white/20 self-start flex items-center gap-1.5">
              <Navigation size={10} />
              <span className="text-[10px] font-black uppercase tracking-widest">{stay.distance} km away</span>
            </div>
          )}
          {stay.nearbyAttractions && stay.nearbyAttractions.length > 0 && (
            <div className="bg-primary/90 backdrop-blur-md text-white px-3 py-1.5 rounded-xl shadow-lg border border-white/20 self-start flex items-center gap-1.5">
              <Compass size={10} />
              <span className="text-[10px] font-black uppercase tracking-widest">Near {stay.nearbyAttractions[0].name}</span>
            </div>
          )}
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10 items-end">
          {stay.urgencyMetrics?.roomsLeft <= 3 && (
            <div className="bg-red-500 text-white px-3 py-1.5 rounded-xl shadow-lg border border-white/20">
              <span className="text-[10px] font-black uppercase tracking-widest flex items-center gap-1"><AlertTriangle size={10} /> Only {stay.urgencyMetrics.roomsLeft} Left</span>
            </div>
          )}
          {stay.urgencyMetrics?.bestSeller && (
            <div className="bg-orange-500 text-white px-3 py-1.5 rounded-xl shadow-lg border border-white/20">
              <span className="text-[10px] font-black uppercase tracking-widest flex items-center gap-1"><Flame size={10} /> Best Seller</span>
            </div>
          )}
          {stay.tags?.isVerified && !stay.urgencyMetrics?.roomsLeft && !stay.urgencyMetrics?.bestSeller && (
            <div className="text-primary bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-lg border border-primary/20">
              <CheckCircle size={18} fill="currentColor" className="text-white" />
            </div>
          )}
        </div>

        <div className="absolute bottom-4 right-4 bg-primary/90 dark:bg-primary/80 backdrop-blur-md py-2 px-4 rounded-2xl shadow-lg border border-white/10 z-10">
          <p className="text-white font-black text-lg">
            ₹{stay.discountedPrice || stay.pricePerNight}
            <span className="text-[10px] text-white/70 uppercase font-bold ml-1">/ night</span>
          </p>
          {stay.discountedPrice && (
            <p className="text-[10px] text-white/50 line-through font-bold text-right">₹{stay.pricePerNight}</p>
          )}
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-800 dark:text-white leading-tight group-hover:text-primary transition-colors">
                {stay.name}
              </h3>
              <div className="flex items-center gap-1.5">
                <MapPin size={12} className="text-primary" />
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest truncate max-w-[150px]">
                  {stay.location?.address || 'Kanniyakumari'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2.5 py-1.5 rounded-xl border border-yellow-100 dark:border-yellow-900/30 shrink-0">
              <Star size={12} className="text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-black text-yellow-700 dark:text-yellow-500">{stay.rating}</span>
            </div>
          </div>

          <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-4 font-medium leading-relaxed">
            {stay.description || "Experience the serene beauty of Kanniyakumari with premium amenities and authentic local hospitality."}
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 space-y-6">
          <div className="flex flex-wrap gap-2">
            {stay.amenities?.slice(0, 8).map((amenity, idx) => (
              <span key={idx} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[9px] font-black uppercase tracking-tighter rounded-xl border border-slate-100 dark:border-slate-700 transition-all hover:bg-primary/5 hover:border-primary/20">
                {getAmenityIcon(amenity)} {amenity}
              </span>
            ))}
          </div>

          <Link
            to={`/hotel-booking/${stay.id}`}
            className="w-full btn-primary py-4 rounded-2xl flex items-center justify-center font-black text-sm uppercase tracking-widest group/btn transition-all"
          >
            <span>View</span>
            <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>
      {/* Image Modal */}
      <ImageModal
        images={cardImages}
        initialIndex={imageModalIndex}
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
      />
    </motion.div>
  );
};

export default AccommodationCard;
