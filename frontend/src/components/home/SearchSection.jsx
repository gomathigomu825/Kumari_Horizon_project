import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Minus, Plus } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { placesData } from '../../data/placesData';

const SearchSection = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [travelers, setTravelers] = useState(2);
  const [showDropdown, setShowDropdown] = useState(false);
  
  // Filter places based on input
  const suggestions = placesData.filter(place => 
    place.name.toLowerCase().includes(destination.toLowerCase())
  ).slice(0, 5);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.append('destination', destination);
    if (checkIn) params.append('checkin', checkIn.toISOString());
    if (checkOut) params.append('checkout', checkOut.toISOString());
    params.append('travelers', travelers);
    
    navigate(`/accommodations?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <form onSubmit={handleSearch} className="glass p-2 rounded-[2rem] md:rounded-full shadow-2xl backdrop-blur-xl border border-white/20 flex flex-col md:flex-row items-center relative z-20">
        
        {/* Destination */}
        <div className="flex-1 w-full md:w-auto p-4 flex items-center gap-3 relative">
          <MapPin className="text-primary shrink-0" size={24} />
          <div className="w-full relative">
            <label className="text-[10px] uppercase font-bold text-slate-300 tracking-wider block mb-1">Destination</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              placeholder="Where do you want to go?"
              className="bg-transparent border-none focus:ring-0 p-0 text-base font-bold text-white placeholder:text-slate-400 w-full outline-none"
            />
            
            {/* Autocomplete Dropdown */}
            {showDropdown && destination && (
              <div className="absolute top-full left-0 mt-4 w-full min-w-[250px] glass bg-slate-900/90 rounded-2xl overflow-hidden shadow-2xl border border-white/20 z-50">
                {suggestions.length > 0 ? (
                  suggestions.map((place) => (
                    <div 
                      key={place.id}
                      className="p-3 hover:bg-white/10 cursor-pointer text-white font-medium text-sm border-b border-white/5 last:border-0 transition-colors"
                      onMouseDown={() => {
                        // Use onMouseDown instead of onClick to fire before onBlur
                        setDestination(place.name);
                        setShowDropdown(false);
                      }}
                    >
                      <div className="flex items-center gap-2">
                         <MapPin size={14} className="text-slate-300" />
                         {place.name}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-slate-300 text-sm">No places found</div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="hidden md:block w-px h-12 bg-white/20 self-center mx-2" />

        {/* Dates */}
        <div className="flex-[1.5] w-full md:w-auto p-4 flex flex-col sm:flex-row items-center gap-4 sm:gap-2 border-t md:border-none border-white/10">
          <Calendar className="text-primary shrink-0 hidden sm:block" size={24} />
          
          <div className="flex-1 w-full relative">
            <label className="text-[10px] uppercase font-bold text-slate-300 tracking-wider block mb-1">Check In</label>
            <DatePicker
              selected={checkIn}
              onChange={(date) => setCheckIn(date)}
              selectsStart
              startDate={checkIn}
              endDate={checkOut}
              minDate={new Date()}
              placeholderText="Add dates"
              className="bg-transparent border-none focus:ring-0 p-0 text-base font-bold text-white placeholder:text-slate-400 w-full outline-none cursor-pointer"
            />
          </div>
          
          <div className="hidden sm:block w-px h-6 bg-white/20 self-center mx-2" />
          
          <div className="flex-1 w-full relative">
            <label className="text-[10px] uppercase font-bold text-slate-300 tracking-wider block mb-1">Check Out</label>
            <DatePicker
              selected={checkOut}
              onChange={(date) => setCheckOut(date)}
              selectsEnd
              startDate={checkIn}
              endDate={checkOut}
              minDate={checkIn || new Date()}
              placeholderText="Add dates"
              className="bg-transparent border-none focus:ring-0 p-0 text-base font-bold text-white placeholder:text-slate-400 w-full outline-none cursor-pointer"
            />
          </div>
        </div>

        <div className="hidden md:block w-px h-12 bg-white/20 self-center mx-2" />

        {/* Travelers */}
        <div className="flex-1 w-full md:w-auto p-4 flex items-center gap-3 border-t md:border-none border-white/10">
          <Users className="text-primary shrink-0" size={24} />
          <div className="w-full flex items-center justify-between">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-300 tracking-wider block mb-1">Travelers</label>
              <div className="text-base font-bold text-white">{travelers} {travelers === 1 ? 'Guest' : 'Guests'}</div>
            </div>
            
            <div className="flex items-center gap-2 bg-white/10 rounded-full p-1">
              <button 
                type="button"
                onClick={() => setTravelers(Math.max(1, travelers - 1))}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
              >
                <Minus size={14} />
              </button>
              <span className="w-4 text-center text-white font-bold text-sm">{travelers}</span>
              <button 
                type="button"
                onClick={() => setTravelers(Math.min(20, travelers + 1))}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="w-full md:w-auto p-2">
          <button
            type="submit"
            className="w-full md:w-auto h-[60px] md:h-[70px] px-8 bg-gradient-to-r from-[#FF6B35] to-[#f43f5e] hover:from-[#e85a2b] hover:to-[#e11d48] text-white font-bold rounded-xl md:rounded-full transition-transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-primary/30 flex items-center justify-center gap-2 text-lg whitespace-nowrap"
          >
            Explore Now <Search size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchSection;
