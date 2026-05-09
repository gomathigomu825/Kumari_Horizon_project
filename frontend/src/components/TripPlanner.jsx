import React, { useState } from 'react';
import axios from 'axios';
import { Compass, Calendar, Users, Wallet, Sparkles, Loader2 } from 'lucide-react';

const TripPlanner = () => {
  const [formData, setFormData] = useState({
    travelers: 1,
    dates: "",
    budget: "medium",
    interests: "culture"
  });
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/trip-planner', formData);
      setPlan(response.data.plan);
    } catch (error) {
      console.error("Planning failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        <div className="bg-primary p-10 text-white md:w-1/3">
          <Sparkles className="w-12 h-12 mb-6" />
          <h2 className="text-3xl font-bold leading-tight">AI Trip Planner</h2>
          <p className="mt-4 text-blue-100 text-sm">
            Get a personalized itinerary including local Kani tribal experiences and hidden gems.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 flex-1 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center text-sm font-semibold text-slate-700 mb-2">
                <Users size={16} className="mr-2" /> Travelers
              </label>
              <input 
                type="number" min="1" 
                value={formData.travelers}
                onChange={(e) => setFormData({...formData, travelers: e.target.value})}
                className="w-full border-slate-200 rounded-xl px-4 py-2"
              />
            </div>
            <div>
              <label className="flex items-center text-sm font-semibold text-slate-700 mb-2">
                <Calendar size={16} className="mr-2" /> Travel Dates
              </label>
              <input 
                type="text" placeholder="e.g., Oct 10-15"
                value={formData.dates}
                onChange={(e) => setFormData({...formData, dates: e.target.value})}
                className="w-full border-slate-200 rounded-xl px-4 py-2"
              />
            </div>
            <div>
              <label className="flex items-center text-sm font-semibold text-slate-700 mb-2">
                <Wallet size={16} className="mr-2" /> Budget
              </label>
              <select 
                value={formData.budget}
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
                className="w-full border-slate-200 rounded-xl px-4 py-2"
              >
                <option value="economy">Economy</option>
                <option value="medium">Medium</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
            <div>
              <label className="flex items-center text-sm font-semibold text-slate-700 mb-2">
                <Compass size={16} className="mr-2" /> Interests
              </label>
              <select 
                value={formData.interests}
                onChange={(e) => setFormData({...formData, interests: e.target.value})}
                className="w-full border-slate-200 rounded-xl px-4 py-2"
              >
                <option value="culture">Culture & History</option>
                <option value="nature">Nature & Adventure</option>
                <option value="relaxation">Relaxation</option>
              </select>
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition flex items-center justify-center"
          >
            {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
            Generate My Plan
          </button>
        </form>
      </div>

      {plan && (
        <div className="mt-10 animate-in fade-in slide-in-from-top-5 duration-700">
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 prose max-w-none whitespace-pre-line">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-4 flex items-center">
              <Compass className="text-secondary mr-2" /> Your Personalized Itinerary
            </h3>
            {plan}
          </div>
        </div>
      )}
    </div>
  );
};

export default TripPlanner;
