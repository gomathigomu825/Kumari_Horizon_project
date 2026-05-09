import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from './Lightbox';
import '../../styles/imageGallery.css';

const ImageGallery = ({ images = [], alt = "Place Image" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (!images || images.length === 0) return null;

  const handleNext = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const selectImage = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="space-y-6">
      {/* Main Image Area */}
      <div 
        className="gallery-main-image-container group h-[250px] md:h-[400px] cursor-pointer"
        onClick={() => setIsLightboxOpen(true)}
      >
        <AnimatePresence>
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${alt} view ${currentIndex + 1}`}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute inset-0 flex items-center justify-between px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <button 
            onClick={handlePrev}
            className="gallery-nav-button pointer-events-auto"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>
          <button 
            onClick={handleNext}
            className="gallery-nav-button pointer-events-auto"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Top Badges */}
        <div className="absolute top-6 left-6 flex gap-2">
          <div className="image-counter-badge">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        <button 
          className="absolute top-6 right-6 gallery-nav-button p-2"
          onClick={(e) => { e.stopPropagation(); setIsLightboxOpen(true); }}
        >
          <Maximize2 size={20} />
        </button>

        {/* Gradient Overlay for info */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="gallery-thumbnail-scroll px-1">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => selectImage(idx)}
              className={`relative flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden transition-all duration-300 border-2 ${
                currentIndex === idx 
                  ? 'thumbnail-active' 
                  : 'border-transparent opacity-50 hover:opacity-100 hover:scale-105'
              }`}
            >
              <img 
                src={img} 
                alt={`${alt} thumbnail ${idx + 1}`} 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {currentIndex !== idx && (
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Component */}
      <Lightbox 
        isOpen={isLightboxOpen} 
        onClose={() => setIsLightboxOpen(false)} 
        images={images} 
        currentIndex={currentIndex}
        onIndexChange={setCurrentIndex}
        alt={alt}
      />
    </div>
  );
};

export default ImageGallery;
