import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Medium-sized image modal (not fullscreen).
 * Supports two calling conventions:
 *   1. Controlled:  isOpen + onIndexChange
 *   2. Conditional: parent wraps in {condition && <Lightbox>} — isOpen defaults to true
 *   3. onNext / onPrev callbacks (HotelBooking.jsx style)
 */
const Lightbox = ({
  isOpen = true,
  onClose,
  images = [],
  currentIndex = 0,
  onIndexChange,
  onNext,
  onPrev,
  alt = 'Image',
}) => {
  // Lock body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev || 'unset'; };
  }, []);

  // Don't render if explicitly closed or no images
  if (isOpen === false || !images.length) return null;

  const handleNext = (e) => {
    e?.stopPropagation();
    if (onNext) onNext();
    else if (onIndexChange)
      onIndexChange(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (onPrev) onPrev();
    else if (onIndexChange)
      onIndexChange(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const goTo = (idx, e) => {
    e?.stopPropagation();
    if (onIndexChange) onIndexChange(idx);
  };

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="lb-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        {/* ── Modal Card (medium-sized, not fullscreen) ── */}
        <motion.div
          key="lb-card"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1,   opacity: 1, y: 0  }}
          exit  ={{ scale: 0.9, opacity: 0, y: 20  }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl w-full"
          style={{ maxWidth: '820px', maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all"
          >
            <X size={18} />
          </button>

          {/* ── Image area ── */}
          <div
            className="relative bg-slate-100 dark:bg-slate-800 flex items-center justify-center"
            style={{ flex: '1 1 auto', minHeight: 0, maxHeight: '65vh' }}
          >
            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              alt={`${alt} ${currentIndex + 1}`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full object-contain"
              style={{ maxHeight: '65vh', display: 'block' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />

            {/* Prev / Next arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/40 text-white rounded-full hover:bg-black/65 transition-all shadow-lg"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/40 text-white rounded-full hover:bg-black/65 transition-all shadow-lg"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* ── Footer bar ── */}
          <div className="px-6 py-3 flex items-center justify-between bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex-shrink-0">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {alt} &nbsp;·&nbsp; {currentIndex + 1} / {images.length}
            </p>

            {/* Dot indicators */}
            <div className="flex gap-1.5 items-center">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => goTo(idx, e)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
