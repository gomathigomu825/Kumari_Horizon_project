import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Star, MapPin, Clock, ChevronLeft, ChevronRight,
  UtensilsCrossed, Navigation, Phone, DollarSign, Loader2,
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const RestaurantModal = ({ restaurant, isOpen, onClose }) => {
  const [imgIdx, setImgIdx]                     = useState(0);
  const [directionsLoading, setDirectionsLoading] = useState(false);

  if (!restaurant) return null;

  const images     = restaurant.images || (restaurant.imageUrl ? [restaurant.imageUrl] : []);
  const totalImages = images.length;

  const nextImg = () => setImgIdx((p) => (p + 1) % totalImages);
  const prevImg = () => setImgIdx((p) => (p - 1 + totalImages) % totalImages);

  // ── Get Directions (popup-blocker-safe) ────────────────────────────────────
  const handleGetDirections = () => {
    if (directionsLoading) return;
    setDirectionsLoading(true);

    const hasCoords  = restaurant.location?.lat && restaurant.location?.lng;
    const coordsDest = hasCoords ? `${restaurant.location.lat},${restaurant.location.lng}` : null;
    const nameDest   = encodeURIComponent(`${restaurant.name} Kanyakumari Tamil Nadu`);

    // Open tab synchronously to avoid popup blockers
    const tab = window.open('about:blank', '_blank');

    const fallback = (reason) => {
      const url = hasCoords
        ? `https://www.google.com/maps/dir/?api=1&destination=${coordsDest}&travelmode=driving`
        : `https://www.google.com/maps/search/?api=1&query=${nameDest}`;
      if (tab) tab.location.href = url; else window.open(url, '_blank');
      setDirectionsLoading(false);
      if (reason === 'denied')
        toast('Location access denied — showing restaurant on map.', { icon: 'ℹ️' });
      else if (reason === 'error')
        toast.error('Could not get your location. Showing restaurant on map.');
    };

    if (!navigator.geolocation) { fallback(null); return; }

    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        const dest = coordsDest || nameDest;
        const url  = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${dest}&travelmode=driving`;
        if (tab) tab.location.href = url; else window.open(url, '_blank');
        setDirectionsLoading(false);
      },
      (err) => fallback(err.code === err.PERMISSION_DENIED ? 'denied' : 'error'),
      { timeout: 8000, maximumAge: 60000 }
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal card */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 24 }}
            animate={{ scale: 1,    opacity: 1, y: 0  }}
            exit  ={{ scale: 0.92, opacity: 0, y: 24  }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 bg-black/40 text-white rounded-full p-1.5 hover:bg-black/60 transition"
            >
              <X size={16} />
            </button>

            {/* ── Image Carousel ─────────────────────────────────────────── */}
            <div className="relative h-52 flex-shrink-0 bg-gray-200 dark:bg-gray-800">
              {images.length > 0 ? (
                <img
                  src={images[imgIdx]}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <UtensilsCrossed size={48} className="text-gray-400" />
                </div>
              )}

              {/* Carousel controls */}
              {totalImages > 1 && (
                <>
                  <button
                    onClick={prevImg}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-1 hover:bg-black/60 transition"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={nextImg}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-1 hover:bg-black/60 transition"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setImgIdx(i)}
                        className={`w-1.5 h-1.5 rounded-full transition ${i === imgIdx ? 'bg-white' : 'bg-white/40'}`}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Cuisine badge */}
              <div className="absolute top-4 left-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                <UtensilsCrossed size={10} className="inline mr-1" />
                {restaurant.cuisine?.split(',')[0] || 'Restaurant'}
              </div>
            </div>

            {/* ── Scrollable body ────────────────────────────────────────── */}
            <div className="overflow-y-auto flex-1 p-5 space-y-4">
              {/* Name + Rating */}
              <div className="flex justify-between items-start gap-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
                    {restaurant.name}
                  </h2>
                  <p className="text-sm text-amber-600 dark:text-amber-400 font-medium mt-0.5">
                    {restaurant.cuisine}
                  </p>
                </div>
                <div className="flex-shrink-0 flex items-center gap-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1.5 rounded-xl">
                  <Star size={14} fill="currentColor" />
                  <span className="font-bold text-sm">{restaurant.rating}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    ({(restaurant.totalReviews / 1000).toFixed(1)}k)
                  </span>
                </div>
              </div>

              {/* Quick info chips */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl p-2.5">
                  <Clock size={14} className="text-orange-500 flex-shrink-0" />
                  <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{restaurant.openingHours}</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl p-2.5">
                  <DollarSign size={14} className="text-green-500 flex-shrink-0" />
                  <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{restaurant.priceRange}</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl p-2.5">
                  <MapPin size={14} className="text-purple-500 flex-shrink-0" />
                  <span className="text-xs text-gray-700 dark:text-gray-300 font-medium truncate">
                    {restaurant.location?.address || 'Kanyakumari'}
                  </span>
                </div>
                {restaurant.contact && (
                  <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl p-2.5">
                    <Phone size={14} className="text-blue-500 flex-shrink-0" />
                    <a
                      href={`tel:${restaurant.contact}`}
                      className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline"
                    >
                      {restaurant.contact}
                    </a>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {restaurant.description}
              </p>

              {/* Popular Dishes */}
              {restaurant.popularDishes?.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-800 dark:text-white mb-2">
                    🍽️ Popular Dishes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.popularDishes.map((dish, i) => (
                      <span
                        key={i}
                        className="text-xs bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 px-2.5 py-1 rounded-lg font-medium border border-orange-100 dark:border-orange-800"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Best for */}
              {restaurant.bestFor && (
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800 rounded-xl p-3">
                  <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
                    ✨ Best for: {restaurant.bestFor}
                  </span>
                </div>
              )}

              {/* Get Directions */}
              <button
                onClick={handleGetDirections}
                disabled={directionsLoading}
                className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {directionsLoading
                  ? <><Loader2 size={16} className="animate-spin" /> Getting Location...</>
                  : <><Navigation size={16} /> Get Directions</>
                }
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RestaurantModal;
