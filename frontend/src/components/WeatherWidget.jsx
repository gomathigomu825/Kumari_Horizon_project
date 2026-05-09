import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Cloud, Sun, CloudRain, Thermometer } from 'lucide-react';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/weather');
        setWeather(response.data);
      } catch (error) {
        console.error("Weather load failed");
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, []);

  if (loading) return <div className="h-24 bg-white/50 animate-pulse rounded-xl" />;
  if (!weather) return null;

  const current = weather.list[0];

  return (
    <div className="glass p-6 rounded-2xl flex items-center justify-between">
      <div>
        <p className="text-slate-500 text-sm font-medium">Kanniyakumari Weather</p>
        <div className="flex items-center mt-1">
          <Thermometer className="text-accent w-5 h-5 mr-1" />
          <span className="text-3xl font-bold text-slate-800">{Math.round(current.main.temp)}°C</span>
        </div>
        <p className="text-xs text-slate-500 mt-1 capitalize">{current.weather[0].description}</p>
      </div>
      
      <div className="flex flex-col items-end">
        {current.weather[0].main === 'Clear' ? <Sun className="text-yellow-500 w-12 h-12" /> : 
         current.weather[0].main === 'Rain' ? <CloudRain className="text-blue-500 w-12 h-12" /> : 
         <Cloud className="text-slate-400 w-12 h-12" />}
        <div className="flex space-x-2 mt-2">
          {weather.list.slice(8, 11).map((day, idx) => (
            <div key={idx} className="text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">
                {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
              </p>
              <p className="text-xs font-semibold text-slate-700">{Math.round(day.main.temp)}°</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
