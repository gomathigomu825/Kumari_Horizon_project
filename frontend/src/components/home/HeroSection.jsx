import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Users, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import TypewriterText from '../common/TypewriterText';

const IMAGES = [
  "https://www.karthitravels.com/images/destinations/kanyakumari.jpg", // Sunrise/Ocean
  "https://hikerwolf.com/wp-content/uploads/2020/09/vivekananda-rock-memorial.jpg", // Vivekananda Rock vibe
  "https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/20190517132450/Kanyakumari-India.jpg", // Beach
  "https://afreentravelbug.wordpress.com/wp-content/uploads/2014/12/mathur-aqueduct-kanyakumari.jpg", // Nature
  "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=2070&auto=format&fit=crop"  // Culture/Temple
];

const HeroSection = () => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % IMAGES.length);
    }, 6000); // Change image every 6 seconds
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/places');
  };

  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Automated Background Slider */}
      <AnimatePresence mode="popLayout">
        <motion.img
          key={currentImgIndex}
          src={IMAGES[currentImgIndex]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover z-0"
          alt="Kanniyakumari landscape"
        />
      </AnimatePresence>

      {/* Overlay gradient (black to transparent) */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full mt-20">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tighter drop-shadow-2xl font-playfair"
          >
            <TypewriterText text="Explore Kanniyakumari" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-xl md:text-2xl text-slate-200 font-medium tracking-wide drop-shadow-lg"
          >
            Where the Bay of Bengal, Arabian Sea & Indian Ocean Confluence
          </motion.p>
        </div>

        {/* Glassmorphism Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-16 w-full max-w-5xl mx-auto"
        >
          <form onSubmit={handleSearch} className="glass p-4 rounded-[2rem] md:rounded-full shadow-2xl backdrop-blur-xl border border-white/20 grid grid-cols-1 md:grid-cols-12 gap-4 items-center relative overflow-hidden">
            {/* Shimmer Effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_3s_infinite]" />

            <div className="md:col-span-4 flex items-center px-4 gap-3 relative z-10">
              <MapPin className="text-primary shrink-0" size={24} />
              <div className="w-full">
                <label className="text-[10px] uppercase font-bold text-slate-300 tracking-wider">Destination</label>
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  className="bg-transparent border-none focus:ring-0 p-0 text-base font-bold text-white placeholder:text-slate-400 w-full"
                  list="places"
                />
                <datalist id="places">
                  <option value="Vivekananda Rock" />
                  <option value="Thiruvalluvar Statue" />
                  <option value="Padmanabhapuram Palace" />
                  <option value="Thirparappu Falls" />
                </datalist>
              </div>
            </div>

            <div className="hidden md:block col-span-1 w-px h-12 bg-white/20 self-center mx-auto" />

            <div className="md:col-span-3 flex items-center px-4 gap-3 border-t md:border-none border-white/10 pt-4 md:pt-0 relative z-10">
              <Calendar className="text-primary shrink-0" size={24} />
              <div className="w-full flex gap-2">
                <div className="w-1/2">
                  <label className="text-[10px] uppercase font-bold text-slate-300 tracking-wider">Check In</label>
                  <input type="date" className="bg-transparent border-none focus:ring-0 p-0 text-sm font-bold text-white w-full [color-scheme:dark]" />
                </div>
                <div className="w-1/2">
                  <label className="text-[10px] uppercase font-bold text-slate-300 tracking-wider">Check Out</label>
                  <input type="date" className="bg-transparent border-none focus:ring-0 p-0 text-sm font-bold text-white w-full [color-scheme:dark]" />
                </div>
              </div>
            </div>

            <div className="hidden md:block col-span-1 w-px h-12 bg-white/20 self-center mx-auto" />

            <div className="md:col-span-1 flex items-center px-4 gap-3 border-t md:border-none border-white/10 pt-4 md:pt-0 relative z-10">
              <Users className="text-primary shrink-0" size={24} />
              <div className="w-full">
                <label className="text-[10px] uppercase font-bold text-slate-300 tracking-wider">Travelers</label>
                <input type="number" min="1" defaultValue="2" className="bg-transparent border-none focus:ring-0 p-0 text-base font-bold text-white w-full" />
              </div>
            </div>

            <div className="md:col-span-3 h-full relative z-10 pt-4 md:pt-0">
              <button
                type="submit"
                className="w-full h-full min-h-[60px] bg-gradient-to-r from-[#FF6B35] to-[#f43f5e] hover:from-[#e85a2b] hover:to-[#e11d48] text-white font-bold py-4 rounded-xl md:rounded-full transition-transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-primary/30 flex items-center justify-center gap-2 text-lg"
              >
                Explore Now <Search size={20} />
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Bouncing Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 hover:text-white transition-colors cursor-pointer"
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest">Scroll</span>
          <ChevronDown size={32} />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
