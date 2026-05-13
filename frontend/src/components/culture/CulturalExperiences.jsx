import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { culturalExperiences } from '../../data/cultureData';
import { FaClock, FaTicketAlt, FaTimes, FaCalendarPlus, FaInfoCircle, FaMapMarkerAlt, FaUsers, FaEnvelope, FaPhone, FaCalendarAlt, FaCreditCard } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import ExperienceBookingModal from './ExperienceBookingModal';

const CulturalExperiences = () => {
  const [selectedExp, setSelectedExp] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  // Background scroll lock
  useEffect(() => {
    if (selectedExp || showBookingForm) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedExp, showBookingForm]);

  const handleAddToItinerary = (item) => {
    const savedItems = JSON.parse(localStorage.getItem('custom_itinerary_items') || '[]');
    if (savedItems.find(i => i.id === item.id)) {
      toast.error(`${item.title} is already in your itinerary!`);
      return;
    }
    savedItems.push({
      ...item,
      name: item.title, // Align naming for itinerary
      addedAt: new Date().toISOString(),
      type: 'culture_experience'
    });
    localStorage.setItem('custom_itinerary_items', JSON.stringify(savedItems));
    toast.success(`${item.title} added to your itinerary!`);
  };

  return (
    <div className="py-24 bg-gray-900 text-white" id="experiences">
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="md:w-2/3">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-cyan-400 font-bold tracking-wider uppercase text-sm mb-2 block"
            >
              Hands-on Traditions
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Immersive Experiences</h2>
            <div className="w-24 h-1.5 bg-cyan-500 rounded-full mb-8"></div>
            <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
              Don't just observe; participate! Book these hands-on activities to dive deep into the local way of life, from cooking classes to tribal village tours.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <button className="group px-8 py-4 bg-transparent border-2 border-cyan-500 text-cyan-400 font-bold rounded-2xl hover:bg-cyan-500 hover:text-gray-900 transition-all duration-300 flex items-center gap-3">
              Explore More Activities
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {culturalExperiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="bg-gray-800/50 backdrop-blur-sm rounded-[2.5rem] overflow-hidden border border-gray-700 hover:border-cyan-500/50 transition-all duration-500 group flex flex-col h-full hover:shadow-2xl hover:shadow-cyan-500/10 cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedExp(exp)}
            >
              <div className="h-60 overflow-hidden relative">
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-cyan-400 border border-cyan-500/30">
                  {exp.availability}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>
              <div className="p-7 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-6 group-hover:text-cyan-400 transition-colors leading-tight">{exp.title}</h3>
                
                <div className="mt-auto space-y-3 mb-8">
                  <div className="flex items-center text-sm text-gray-400">
                    <FaClock className="mr-3 text-cyan-500" /> {exp.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-400">
                    <FaTicketAlt className="mr-3 text-cyan-500" /> {exp.price}
                  </div>
                </div>

                <button 
                  className="w-full py-4 bg-cyan-600/20 hover:bg-cyan-600 text-cyan-400 hover:text-white border border-cyan-600/50 rounded-2xl font-bold transition-all mt-auto group-hover:scale-[1.02] active:scale-95"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedExp(exp);
                  }}
                >
                  Book Experience
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedExp && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div 
                className="absolute inset-0 bg-black/90 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedExp(null)}
              />
              <motion.div 
                className="relative bg-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-gray-800"
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                <button 
                  className="absolute top-6 left-6 z-20 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-all hover:scale-110 active:scale-95 border border-white/20 group"
                  onClick={() => setSelectedExp(null)}
                  title="Go Back"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                    <path d="m15 18-6-6 6-6"/>
                   </svg>
                </button>
                
                <div className="h-72 relative">
                  <img src={selectedExp.image} alt={selectedExp.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <span className="bg-cyan-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                      Cultural Experience
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">{selectedExp.title}</h3>
                  </div>
                </div>
                
                <div className="p-8 sm:p-10 overflow-y-auto custom-scrollbar">
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      <div className="p-5 bg-gray-800/50 rounded-3xl border border-gray-700">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Duration</p>
                        <p className="text-sm font-semibold text-cyan-400 flex items-center gap-2">
                          <FaClock /> {selectedExp.duration}
                        </p>
                      </div>
                      <div className="p-5 bg-gray-800/50 rounded-3xl border border-gray-700">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Pricing</p>
                        <p className="text-sm font-semibold text-cyan-400 flex items-center gap-2">
                          <FaTicketAlt /> {selectedExp.price}
                        </p>
                      </div>
                      <div className="p-5 bg-gray-800/50 rounded-3xl border border-gray-700 hidden sm:block">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Group Size</p>
                        <p className="text-sm font-semibold text-cyan-400 flex items-center gap-2">
                          <FaUsers /> 2-10 People
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
                        <FaInfoCircle className="text-cyan-500" /> What to Expect
                      </h4>
                      <p className="text-gray-400 leading-relaxed text-lg">
                        This immersive activity is designed to give you a firsthand look at the cultural heartbeat of Kanniyakumari. Led by expert local guides and community members, you'll gain insights and skills that are rarely accessible to the average traveler. All materials and local transport for the activity are included.
                      </p>
                    </div>

                    <div className="p-6 bg-cyan-900/20 rounded-3xl border border-cyan-500/20">
                      <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-2">Meeting Point</h4>
                      <div className="flex items-start gap-3 text-gray-300">
                        <FaMapMarkerAlt className="text-cyan-500 mt-1" />
                        <p className="font-medium">Information provided upon booking. Usually centralized in Kanyakumari town or Nagercoil.</p>
                      </div>
                    </div>
                    
                    <div className="pt-4 flex flex-col sm:flex-row gap-4">
                      <button 
                        onClick={() => handleAddToItinerary(selectedExp)}
                        className="flex-1 flex items-center justify-center px-8 py-5 bg-transparent border-2 border-cyan-500 text-cyan-400 rounded-2xl font-bold hover:bg-cyan-500/10 transition-all hover:scale-[1.02] active:scale-95"
                      >
                        <FaCalendarPlus className="mr-3" />
                        Add to Planner
                      </button>
                      <button 
                        onClick={() => setShowBookingForm(true)}
                        className="flex-1 flex items-center justify-center px-8 py-5 bg-cyan-600 text-white rounded-2xl font-bold hover:bg-cyan-700 transition-all shadow-xl shadow-cyan-900/50 hover:scale-[1.02] active:scale-95"
                      >
                        <FaCreditCard className="mr-3" />
                        Book Now Online
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <ExperienceBookingModal 
          isOpen={showBookingForm} 
          onClose={() => setShowBookingForm(false)} 
          experience={selectedExp} 
        />
      </div>
    </div>
  );
};

export default CulturalExperiences;
