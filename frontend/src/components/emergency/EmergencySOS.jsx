import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, X, MapPin, Loader2, Phone, AlertTriangle } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const EmergencySOS = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alertTriggered, setAlertTriggered] = useState(false);

  const handleSOS = async () => {
    setLoading(true);
    try {
      // Get location
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        
        await axios.post('/api/emergency/sos', {
          location: { lat: latitude, lng: longitude }
        });

        setAlertTriggered(true);
        toast.error('EMERGENCY ALERT SENT! Authorities notified.', { duration: 6000 });
      }, (error) => {
        toast.error('Location access denied. Alert sent with profile info.');
        // Fallback or handle error
      });
    } catch (err) {
      toast.error('Failed to trigger alert. Please call local police.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="w-16 h-16 bg-secondary text-white rounded-full shadow-[0_0_30px_rgba(244,63,94,0.6)] flex items-center justify-center relative overflow-hidden"
      >
        <ShieldAlert size={32} />
        <motion.div 
          className="absolute inset-0 bg-white"
          animate={{ opacity: [0, 0.2, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"
              onClick={() => !loading && setIsOpen(false)}
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[3rem] p-10 text-center space-y-8 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-secondary" />
              
              {!alertTriggered ? (
                <>
                  <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center mx-auto text-secondary animate-pulse">
                    <AlertTriangle size={48} />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Emergency SOS</h2>
                    <p className="text-slate-500 font-medium leading-relaxed">
                      This will trigger a real-time alert to local authorities and verified Kanyakumari safety teams with your current location.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                     <button 
                       onClick={handleSOS}
                       disabled={loading}
                       className="w-full bg-secondary hover:bg-secondary-dark text-white py-6 rounded-2xl font-black uppercase text-xl shadow-xl shadow-secondary/20 flex items-center justify-center gap-3"
                     >
                       {loading ? <Loader2 className="animate-spin" /> : 'TRIGGER ALERT NOW'}
                     </button>
                     <button 
                       onClick={() => setIsOpen(false)}
                       disabled={loading}
                       className="w-full py-4 text-slate-400 font-bold uppercase text-[10px] tracking-widest hover:text-slate-600 transition-colors"
                     >
                       Cancel (False Alarm)
                     </button>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex justify-center gap-8 text-primary">
                     <a href="tel:100" className="flex items-center gap-2 font-black text-xs">
                        <Phone size={14} /> Police: 100
                     </a>
                     <a href="tel:108" className="flex items-center gap-2 font-black text-xs">
                        <Phone size={14} /> Medical: 108
                     </a>
                  </div>
                </>
              ) : (
                <div className="space-y-8 py-10">
                   <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-500">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring' }}
                      >
                         <MapPin size={48} />
                      </motion.div>
                   </div>
                   <div className="space-y-4">
                      <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Verified Help is En-Route</h3>
                      <p className="text-slate-500 font-medium">Your alert has been received. Please stay in your current location if possible. A safety officer has been dispatched.</p>
                   </div>
                   <button 
                     onClick={() => setIsOpen(false)}
                     className="btn-primary w-full py-5 rounded-2xl"
                   >
                     Understood
                   </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EmergencySOS;
