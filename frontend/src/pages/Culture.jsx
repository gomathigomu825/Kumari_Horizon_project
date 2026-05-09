import React, { useEffect } from 'react';
import HeroSection from '../components/culture/HeroSection';
import CultureStats from '../components/culture/CultureStats';
import ArtFormsGrid from '../components/culture/ArtFormsGrid';
import FestivalCalendar from '../components/culture/FestivalCalendar';
import CuisineGrid from '../components/culture/CuisineGrid';
import TribalCultureSection from '../components/culture/TribalCultureSection';
import HandicraftsSection from '../components/culture/HandicraftsSection';
import CulturalExperiences from '../components/culture/CulturalExperiences';
import EtiquetteTips from '../components/culture/EtiquetteTips';
import CultureGallery from '../components/culture/CultureGallery';

const Culture = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Kanniyakumari Culture | Kumari Horizon';
  }, []);

  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      <HeroSection />
      <CultureStats />
      
      {/* Navigation shortcuts (sticky) */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md shadow-sm hidden md:block">
        <div className="container mx-auto px-4">
          <ul className="flex justify-center space-x-8 py-4 text-sm font-semibold text-gray-600">
            <li><a href="#art-forms" className="hover:text-orange-500 transition-colors">Art Forms</a></li>
            <li><a href="#festivals" className="hover:text-purple-500 transition-colors">Festivals</a></li>
            <li><a href="#cuisine" className="hover:text-red-500 transition-colors">Cuisine</a></li>
            <li><a href="#handicrafts" className="hover:text-amber-500 transition-colors">Handicrafts</a></li>
            <li><a href="#experiences" className="hover:text-cyan-500 transition-colors">Experiences</a></li>
            <li><a href="#gallery" className="hover:text-blue-500 transition-colors">Gallery</a></li>
          </ul>
        </div>
      </div>

      <ArtFormsGrid />
      <FestivalCalendar />
      <CuisineGrid />
      <TribalCultureSection />
      <HandicraftsSection />
      <CulturalExperiences />
      <EtiquetteTips />
      <CultureGallery />
    </div>
  );
};

export default Culture;
