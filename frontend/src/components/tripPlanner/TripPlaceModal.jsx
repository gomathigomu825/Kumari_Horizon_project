import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MapPin, Navigation, ChevronLeft, ChevronRight, X, Verified, Loader2 } from 'lucide-react';
import { getPlaceByName } from '../../services/placeDataService';
import { toast } from 'react-hot-toast';

const TripPlaceModal = ({ place, isOpen, onClose }) => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [directionsLoading, setDirectionsLoading] = useState(false);
  
  if (!place) return null;

  const images = place.images || (place.imageUrl ? [place.imageUrl] : []);
  const totalImages = images.length;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % totalImages);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleGetDirections = () => {
    if (directionsLoading) return;
    setDirectionsLoading(true);

    // Build the destination string from coordinates or place name
    const hasCoords = place.location?.lat && place.location?.lng;
    const coordsDest = hasCoords ? `${place.location.lat},${place.location.lng}` : null;
    const nameDest   = encodeURIComponent(`${place.name || 'Kanyakumari'} Kanyakumari Tamil Nadu`);

    // ── Critical: open the tab synchronously so popup blockers allow it ──────
    // We set a blank URL first, then update it after geolocation resolves.
    const mapsTab = window.open('about:blank', '_blank');

    const openFallback = (reason) => {
      // Destination-only URL (no origin)
      const url = hasCoords
        ? `https://www.google.com/maps/dir/?api=1&destination=${coordsDest}&travelmode=driving`
        : `https://www.google.com/maps/search/?api=1&query=${nameDest}`;
      if (mapsTab) mapsTab.location.href = url;
      else window.open(url, '_blank'); // last resort
      setDirectionsLoading(false);
      if (reason === 'denied') {
        toast('Location access denied — showing place on map instead.', { icon: 'ℹ️' });
      } else if (reason === 'error') {
        toast.error('Could not get your location. Showing place on map.');
      }
    };

    if (!navigator.geolocation) {
      openFallback(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const dest = coordsDest || nameDest;
        const url  = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${dest}&travelmode=driving`;
        if (mapsTab) mapsTab.location.href = url;
        else window.open(url, '_blank');
        setDirectionsLoading(false);
      },
      (err) => {
        openFallback(err.code === err.PERMISSION_DENIED ? 'denied' : 'error');
      },
      { timeout: 8000, maximumAge: 60000 }
    );
  };

  const handleKnowMore = () => {
    onClose();
    
    // Try to find the real place data to get the correct ID
    let targetId = place.id;
    
    // If we only have name, or want to be sure it's the correct ID for Places page
    if (place.name) {
      const realPlace = getPlaceByName(place.name);
      if (realPlace && realPlace.id) {
        targetId = realPlace.id;
      }
    }
    
    if (targetId) {
      navigate(`/places/${targetId}`, { 
        state: { fromTripPlanner: true, returnTo: '/planner' }
      });
    } else {
      navigate(`/places`, { 
        state: { fromTripPlanner: true, returnTo: '/planner' }
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white dark:bg-gray-900 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/70 transition"
            >
              <X size={18} />
            </button>

            {/* Image Section */}
            <div className="relative h-64 bg-gray-200 dark:bg-gray-800">
              <img
                src={totalImages > 0 ? images[currentImageIndex] : 'https://via.placeholder.com/400x300?text=Image+Not+Found'}
                alt={place.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
                }}
              />
              
              {/* Image Counter */}
              {totalImages > 1 && (
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded-full">
                  {currentImageIndex + 1} / {totalImages}
                </div>
              )}
              
              {/* Navigation Arrows */}
              {totalImages > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black/50 backdrop-blur-md p-1.5 rounded-full text-white hover:bg-black/70 transition"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black/50 backdrop-blur-md p-1.5 rounded-full text-white hover:bg-black/70 transition"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* Content Section */}
            <div className="p-5">
              {/* Category Badge */}
              <div className="mb-3">
                <span className="inline-block px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold rounded-full uppercase tracking-wider">
                  {place.category || 'ATTRACTION'}
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-2">
                <Star size={16} className="fill-yellow-500 text-yellow-500" />
                <span className="font-bold text-gray-800 dark:text-white">{place.rating || 4.5}</span>
                <span className="text-gray-500 text-sm">
                  ({place.totalReviews?.toLocaleString() || '1.2k'} Reviews)
                </span>
              </div>

              {/* Place Name */}
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
                {place.name}
              </h2>

              {/* Location */}
              <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                <MapPin size={14} />
                <span className="uppercase text-xs font-medium">
                  {place.location?.address || place.location || 'KANYAKUMARI'}
                </span>
              </div>

              {/* Verified Badge */}
              <div className="flex items-center gap-1 mb-4">
                <Verified size={14} className="text-green-500" />
                <span className="text-green-600 dark:text-green-400 text-xs font-semibold uppercase tracking-wider">
                  VERIFIED DESTINATION
                </span>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleGetDirections}
                  disabled={directionsLoading}
                  className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {directionsLoading
                    ? <><Loader2 size={18} className="animate-spin" /> Getting Location...</>
                    : <><Navigation size={18} /> Get Directions</>
                  }
                </button>
                
                <button
                  onClick={handleKnowMore}
                  className="w-full border-2 border-orange-500 text-orange-500 py-3 rounded-xl font-bold hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-all"
                >
                  Know more details →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TripPlaceModal;
