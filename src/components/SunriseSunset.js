import React from 'react';
import { Sunrise, Sunset } from 'lucide-react';

const SunriseSunset = ({ weather }) => {
  if (!weather || !weather.daily) return null;

  const formatTime = (isoString) => {
    return new Date(isoString).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const sunrise = formatTime(weather.daily.sunrise[0]);
  const sunset = formatTime(weather.daily.sunset[0]);

  return (
    <div className="w-full lg:w-[30%] lg:ml-auto mt-6 lg:mt-12 animate-fade-in">
      <h3 className="text-xl font-bold text-slate-800 mb-4 px-2">Sun Cycle</h3>
      <div className="flex flex-col sm:flex-row gap-4 h-[calc(100%-2.5rem)]">
        <div className="flex-1 bg-gradient-to-br from-orange-100 to-orange-50 border border-orange-200 shadow-sm p-6 rounded-2xl flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
          <Sunrise className="h-10 w-10 text-orange-600 mb-4" />
          <span className="text-xs font-bold text-orange-800/60 uppercase tracking-widest mb-1">Sunrise</span>
          <span className="text-xl font-black text-orange-900">{sunrise}</span>
        </div>
        <div className="flex-1 bg-gradient-to-br from-indigo-100 to-indigo-50 border border-indigo-200 shadow-sm p-6 rounded-2xl flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
          <Sunset className="h-10 w-10 text-indigo-600 mb-4" />
          <span className="text-xs font-bold text-indigo-800/60 uppercase tracking-widest mb-1">Sunset</span>
          <span className="text-xl font-black text-indigo-900">{sunset}</span>
        </div>
      </div>
    </div>
  );
};

export default SunriseSunset;
