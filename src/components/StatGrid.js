import React from 'react';
import { Droplets, Wind, Sun, Activity } from 'lucide-react';

const StatGrid = ({ weather }) => {
  if (!weather || !weather.current) return null;

  const humidity = weather.current.relative_humidity_2m;
  const windStr = weather.current.wind_speed_10m;
  const uv = weather.daily?.uv_index_max?.[0] || 0;
  const aqi = weather.aqi || 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 animate-fade-in w-full">
      <StatBox 
        icon={<Droplets className="h-6 w-6 text-blue-500" />} 
        label="Humidity" 
        value={`${humidity}%`} 
        desc={humidity > 60 ? "Feels muggy" : humidity < 30 ? "Dry air" : "Comfortable"} 
      />
      <StatBox 
        icon={<Wind className="h-6 w-6 text-teal-500" />} 
        label="Wind Speed" 
        value={`${windStr} km/h`} 
        desc={windStr > 20 ? "Strong winds" : windStr > 5 ? "Light breeze" : "Calm"} 
      />
      <StatBox 
        icon={<Sun className={`h-6 w-6 ${uv > 9 ? 'text-red-500' : uv > 6 ? 'text-orange-500' : 'text-yellow-500'}`} />} 
        label="UV Index" 
        value={uv} 
        desc={uv > 9 ? "Extreme caution!" : uv > 6 ? "High UV" : "Low UV"} 
        valueColor={uv > 9 ? 'text-red-600' : uv > 6 ? 'text-orange-500' : 'text-slate-800'}
      />
      <StatBox 
        icon={<Activity className={`h-6 w-6 ${aqi > 100 ? 'text-red-500' : aqi > 50 ? 'text-orange-500' : 'text-green-500'}`} />} 
        label="AQI" 
        value={aqi} 
        desc={aqi > 100 ? "Poor quality" : aqi > 50 ? "Moderate" : "Good"} 
        valueColor={aqi > 100 ? 'text-red-600' : aqi > 50 ? 'text-orange-500' : 'text-green-600'}
      />
    </div>
  );
};

const StatBox = ({ icon, label, value, desc, valueColor = "text-slate-800" }) => (
  <div className="bg-white border border-slate-100 shadow-sm p-6 rounded-2xl flex flex-col items-center text-center transition-all hover:shadow-md hover:-translate-y-1">
    <div className="bg-slate-50 p-3 rounded-full mb-3">{icon}</div>
    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</span>
    <span className={`text-3xl sm:text-4xl font-black ${valueColor} mb-2`}>{value}</span>
    <span className="text-xs sm:text-sm font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">{desc}</span>
  </div>
);

export default StatGrid;
