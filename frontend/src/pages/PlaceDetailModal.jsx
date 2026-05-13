import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Star, Clock, Ticket, MapPin, Share2, 
  Heart, Info, Camera, Lightbulb, Sparkles, 
  ArrowRight, ShieldCheck, Calendar, Navigation
} from 'lucide-react';
import { toast } from 'react-hot-toast';

import Modal from '../components/common/Modal';
import ImageGallery from '../components/common/ImageGallery';
import FavoriteButton from '../components/places/FavoriteButton';
import DirectionsButton from '../components/places/DirectionsButton';
import QuickInfoCard from '../components/places/QuickInfoCard';
import PhotographerTips from '../components/places/PhotographerTips';
import PlanVisitSection from '../components/places/PlanVisitSection';
import ReviewSection from '../components/places/ReviewSection';
import SimilarPlacesCarousel from '../components/places/SimilarPlacesCarousel';

const PlaceDetailModal = ({ place, isOpen, onClose }) => {
  if (!place) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Explore ${place.name} with Kumari Horizon`,
        text: place.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="" size="max-w-6xl">
      <div>
        {/* HERO SECTION */}
        <div className="relative">
          <ImageGallery images={place.images || [place.imageUrl]} alt={place.name} />
          
          <div className="px-6 md:px-12 pb-12 space-y-12">
            {/* Header Header */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-slate-100 dark:border-slate-800 pb-12 mt-10">
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3">
                  <span className="px-5 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-primary/25">
                    {place.category}
                  </span>
                  <div className="flex items-center gap-1.5 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1.5 rounded-full">
                    <Star className="text-yellow-500 fill-yellow-500" size={14} />
                    <span className="text-xs font-black text-yellow-700 dark:text-yellow-500">{place.rating || '4.8'}</span>
                    <span className="text-[10px] font-bold text-slate-400 ml-1">({place.totalReviews || '12k'} Reviews)</span>
                  </div>
                </div>
                
                <h2 className="text-5xl md:text-6xl font-black text-slate-800 dark:text-white leading-[1.1] tracking-tight">
                  {place.name}
                </h2>
                
                <div className="flex items-center gap-4 text-slate-400 font-bold text-sm uppercase tracking-tight">
                  <div className="flex items-center gap-2">
                    <Navigation size={16} className="text-secondary" />
                    <span>{typeof place.location === 'string' ? place.location : (place.location?.distanceFromCity || 'Kanyakumari')}</span>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700" />
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-green-500" />
                    <span>Verified Destination</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 w-full md:w-auto">
                <button 
                  onClick={handleShare}
                  className="h-14 w-14 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-600 dark:text-white hover:bg-primary hover:text-white transition-all shadow-sm"
                >
                  <Share2 size={24} />
                </button>
                <FavoriteButton place={place} className="h-14 w-14 p-0 flex items-center justify-center" />
                <DirectionsButton 
                  lat={place.lat || place.location?.lat} 
                  lng={place.lng || place.location?.lng} 
                  placeName={place.name}
                  className="flex-1 md:flex-none"
                />
              </div>
            </div>

            {/* QUICK INFO GRID */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <QuickInfoCard 
                icon={Calendar} 
                label="Best Season" 
                value={place.bestSeason || place.bestTimeToVisit || 'October to March'} 
                colorClass="text-orange-500"
                bgClass="bg-orange-50 dark:bg-orange-900/20"
              />
              <QuickInfoCard 
                icon={Clock} 
                label="Timings" 
                value={place.timings || place.openingHours || 'Sunrise to Sunset'} 
                colorClass="text-blue-500"
                bgClass="bg-blue-50 dark:bg-blue-900/20"
              />
              <QuickInfoCard 
                icon={Ticket} 
                label="Entry Fee" 
                value={place.entryFee || 'Contact authorities'} 
                colorClass="text-green-500"
                bgClass="bg-green-50 dark:bg-green-900/20"
              />
              <QuickInfoCard 
                icon={MapPin} 
                label="Location" 
                value={typeof place.location === 'string' ? place.location.split(',')[0] : (place.location?.address?.split(',')[0] || 'Kanyakumari')} 
                colorClass="text-red-500"
                bgClass="bg-red-50 dark:bg-red-900/20"
              />
            </div>

            {/* ABOUT SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-4">
              <div className="lg:col-span-2 space-y-10">
                <section className="space-y-6">
                  <h4 className="flex items-center gap-2 text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest border-l-4 border-primary pl-4">
                    <Info size={16} className="text-primary" /> The Story & Significance
                  </h4>
                  <div className="space-y-4">
                    <p className="text-lg font-bold text-slate-700 dark:text-slate-200 leading-relaxed">
                      {place.description}
                    </p>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-loose">
                      {place.longDescription || place.mediumDescription || "Experience the historical and cultural depth of this iconic landmark. Every stone tells a story of heritage and architectural brilliance."}
                    </p>
                  </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <section className="p-8 bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
                    <h5 className="text-[10px] font-black text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Sparkles size={14} /> Historical Roots
                    </h5>
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                      {place.historicalSignificance || "Dating back centuries, this site has been a witness to the evolving cultural tapestry of Kanyakumari."}
                    </p>
                  </section>
                  <section className="p-8 bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
                    <h5 className="text-[10px] font-black text-secondary uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Navigation size={14} /> Architectural Gems
                    </h5>
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                      {place.architecturalHighlights || "A stunning example of traditional Dravidian craftsmanship blended with unique local design elements."}
                    </p>
                  </section>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-10">
                <section className="p-8 bg-slate-900 dark:bg-white rounded-[2.5rem] text-white dark:text-slate-900">
                  <h5 className="text-[10px] font-black uppercase tracking-widest mb-6 opacity-60">Insider Tips</h5>
                  <ul className="space-y-4">
                    {(place.proTips || place.tips || place.photographerTips || ["Arrive early to avoid crowds", "Carry a good camera"]).map((tip, idx) => (
                      <li key={idx} className="flex gap-3 text-xs font-bold leading-snug">
                        <ArrowRight size={14} className="text-primary shrink-0" /> {tip}
                      </li>
                    ))}
                  </ul>
                </section>
                
                <div className="p-8 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-[2.5rem] text-center space-y-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-600">
                    <Navigation size={24} />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Travel Distance</p>
                  <p className="text-sm font-black text-slate-800 dark:text-white">
                    {place.location?.distanceFromCity || 'Nearby'}
                  </p>
                </div>
              </div>
            </div>

            {/* PHOTOGRAPHER'S TIPS */}
            <div className="pt-12 border-t border-slate-100 dark:border-slate-800">
              <PhotographerTips tips={place.photographySpots || place.photographerTips} />
            </div>

            {/* PLAN YOUR VISIT SECTION */}
            <div className="pt-12 border-t border-slate-100 dark:border-slate-800">
              <PlanVisitSection plan={place.planYourVisit} />
            </div>

            {/* REVIEWS SECTION */}
            <div className="pt-20 border-t border-slate-100 dark:border-slate-800">
              <ReviewSection 
                placeId={place.id} 
                rating={place.rating} 
                totalReviews={place.totalReviews} 
              />
            </div>

            {/* SIMILAR PLACES SECTION */}
            <div className="pt-20 border-t border-slate-100 dark:border-slate-800">
              <SimilarPlacesCarousel 
                currentPlace={place} 
                onPlaceSelect={(newPlace) => {
                  onClose();
                  // Re-opening the modal with new place is handled by parent, 
                  // but we trigger close first for smooth transition
                  setTimeout(() => window.dispatchEvent(new CustomEvent('openPlaceModal', { detail: newPlace })), 300);
                }} 
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default PlaceDetailModal;
