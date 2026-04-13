import React from 'react';
import { MapPin } from 'lucide-react';
import { getWeatherCondition } from '../utils/weatherCodes';

const WeatherCard = ({ weather }) => {
  if (!weather || !weather.current) return null;

  const dateStr = new Date(weather.current.time).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  const temp = Math.round(weather.current.temperature_2m);
  const feelsLike = Math.round(weather.current.apparent_temperature);
  const code = weather.current.weather_code;
  const { text: description, icon } = getWeatherCondition(code);

  return (
    <div className="w-full lg:w-[60%] bg-gradient-to-br from-blue-50 to-blue-100/50 backdrop-blur-sm border border-blue-200 rounded-3xl p-6 sm:p-8 shadow-xl transition-all hover:shadow-2xl animate-fade-in relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 relative z-10">
        <div className="flex flex-col text-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight drop-shadow-sm">
              {weather.location.name}
              {weather.location.country ? `, ${weather.location.country}` : ''}
            </h2>
          </div>
          <p className="text-slate-500 font-bold ml-1 text-sm sm:text-base uppercase tracking-wider">{dateStr}</p>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="text-7xl sm:text-8xl drop-shadow-lg">{icon}</span>
            <div className="flex flex-col items-end">
              <span className="text-6xl sm:text-7xl font-black text-slate-800 tracking-tighter drop-shadow-sm">
                {temp}°
              </span>
              <span className="text-lg sm:text-xl font-black text-slate-600 capitalize">
                {description}
              </span>
              <span className="text-xs sm:text-sm font-bold text-blue-700 bg-blue-200/60 px-4 py-2 rounded-full mt-2 shadow-sm border border-blue-300">
                Feels like {feelsLike}°
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute -bottom-12 -right-12 text-[15rem] opacity-5 pointer-events-none select-none">
        {icon}
      </div>
    </div>
  );
};

export default WeatherCard;
