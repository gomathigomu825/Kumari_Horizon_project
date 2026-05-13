import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const ImageModal = ({ images, initialIndex = 0, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[currentIndex];

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={onClose}>
      {/* Modal Container - FIXED WIDTH 500px */}
      <div
        className="relative bg-black rounded-xl overflow-hidden"
        style={{ width: '500px', maxWidth: '80%' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-10 bg-black/60 rounded-full p-1.5 text-white hover:bg-black/80"
        >
          <X size={18} />
        </button>

        {/* Image Counter */}
        <div className="absolute top-2 left-2 z-10 bg-black/60 px-2 py-0.5 rounded-full text-white text-xs">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Image - FIXED SIZE 500x350 */}
        <div className="flex items-center justify-center bg-black">
          <img
            src={currentImage}
            alt="Hotel"
            style={{
              width: '500px',
              height: '350px',
              objectFit: 'cover',
              display: 'block'
            }}
          />
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/60 rounded-full p-2 text-white hover:bg-black/80"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/60 rounded-full p-2 text-white hover:bg-black/80"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ImageModal;
