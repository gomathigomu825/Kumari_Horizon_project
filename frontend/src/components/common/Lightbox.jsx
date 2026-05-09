import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Lightbox = ({ isOpen, onClose, images, currentIndex, onIndexChange, alt }) => {
  // Prevent scrolling when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNext = (e) => {
    e?.stopPropagation();
    onIndexChange(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    onIndexChange(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[999] lightbox-backdrop flex items-center justify-center p-4 md:p-10"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all z-[1001] backdrop-blur-md border border-white/20"
        >
          <X size={24} />
        </button>

        <div className="relative w-full h-full flex flex-col items-center justify-center gap-8">
          {/* Main Content Area */}
          <div className="relative flex items-center justify-center w-full h-full max-w-6xl max-h-[80vh]">
            <button
              onClick={handlePrev}
              className="absolute left-0 md:-left-16 p-4 bg-white/5 text-white rounded-full hover:bg-white/15 transition-all z-[1001] backdrop-blur-sm hidden md:block"
            >
              <ChevronLeft size={32} />
            </button>

            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              alt={`${alt} zoomed ${currentIndex + 1}`}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="max-w-full max-h-full object-contain rounded-2xl lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={handleNext}
              className="absolute right-0 md:-right-16 p-4 bg-white/5 text-white rounded-full hover:bg-white/15 transition-all z-[1001] backdrop-blur-sm hidden md:block"
            >
              <ChevronRight size={32} />
            </button>
          </div>

          {/* Footer Info */}
          <div className="flex flex-col items-center gap-4 text-white">
            <p className="text-sm font-black uppercase tracking-widest opacity-80">
              {alt} • {currentIndex + 1} / {images.length}
            </p>
            
            <div className="flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); onIndexChange(idx); }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-10 bg-primary' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
