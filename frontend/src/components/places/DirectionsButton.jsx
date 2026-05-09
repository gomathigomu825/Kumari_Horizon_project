import React, { useState } from 'react';
import { MapPin, Loader2 } from 'lucide-react';

const DirectionsButton = ({ lat, lng, placeName, className = "" }) => {
  const [loading, setLoading] = useState(false);

  const openDirections = () => {
    setLoading(true);
    
    // Fallback if coordinates are missing (unlikely given our data but safe)
    if (!lat || !lng) {
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeName)}`;
      window.open(url, '_blank');
      setLoading(false);
      return;
    }

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const url = `https://www.google.com/maps/dir/${latitude},${longitude}/${lat},${lng}`;
          window.open(url, '_blank');
          setLoading(false);
        },
        (error) => {
          console.warn("Geolocation error:", error);
          // Fallback to simple search if location denied
          const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
          window.open(url, '_blank');
          setLoading(false);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    } else {
      // Fallback for browsers without geolocation
      const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
      window.open(url, '_blank');
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={openDirections}
      disabled={loading}
      className={`flex-1 btn-primary py-3 rounded-2xl text-sm gap-2 relative overflow-hidden transition-all active:scale-95 disabled:opacity-70 ${className}`}
    >
      {loading ? (
        <Loader2 className="animate-spin" size={18} />
      ) : (
        <MapPin size={18} />
      )}
      <span>{loading ? "Locating..." : "Get Directions"}</span>
    </button>
  );
};

export default DirectionsButton;
