import React, { useState } from 'react';
import axios from 'axios';
import { AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const SOSButton = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSOS = () => {
    if (!user) {
      toast.info("Please login to use the SOS feature.");
      return;
    }

    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    if (window.confirm("CONFIRM EMERGENCY: This will alert local authorities with your location. Are you in danger?")) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            await axios.post('http://localhost:5000/api/emergency/sos', {
              location: { lat: latitude, lng: longitude }
            });
            toast.error("🚨 SOS SENT! Help is on the way. Please stay where you are.", {
              position: "top-center",
              duration: 10000,
            });
          } catch (error) {
            toast.error("Failed to send SOS. Please call emergency services directly.");
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          setLoading(false);
          toast.error("Error getting location. Please enable GPS and try again.");
        }
      );
    }
  };

  return (
    <button
      onClick={handleSOS}
      disabled={loading}
      className={`fixed bottom-6 left-6 sm:bottom-8 sm:right-8 z-[110] w-14 h-14 sm:w-16 sm:h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-[0_0_50px_-12px_rgba(244,63,94,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 sos-pulse ${loading ? 'opacity-80 cursor-wait' : 'cursor-pointer'}`}
      title="EMERGENCY SOS"
    >
      <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-20 pointer-events-none" />
      {loading ? <Loader2 className="animate-spin w-8 h-8" /> : <AlertCircle className="w-8 h-8 sm:w-9 sm:h-9" />}
    </button>
  );
};

export default SOSButton;
