import React from 'react';
import { getWeatherCondition } from '../utils/weatherCodes';

const ForecastStrip = ({ weather }) => {
  if (!weather || !weather.daily) return null;

  const daily = weather.daily;
  const days = daily.time.slice(0, 5);

  return (
    <div className="w-full lg:w-[65%] mt-12 overflow-hidden animate-fade-in">
      <h3 className="text-xl font-bold text-slate-800 mb-4 px-2">5-Day Forecast</h3>
      <div className="flex overflow-x-auto gap-4 pb-4 px-2 snap-x" style={{scrollbarWidth: 'none'}}>
        {days.map((time, i) => {
          const date = new Date(time);
          const isToday = new Date().toDateString() === date.toDateString();
          const dayName = isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'long' }).substring(0, 3);
          const code = daily.weather_code[i];
          const max = Math.round(daily.temperature_2m_max[i]);
          const min = Math.round(daily.temperature_2m_min[i]);
          const { icon } = getWeatherCondition(code);

          return (
            <div key={i} className={`min-w-[120px] flex-1 flex flex-col items-center bg-white p-6 rounded-2xl border snap-start transition-all hover:-translate-y-1 ${isToday ? 'border-2 border-blue-500 shadow-md bg-blue-50/20' : 'border-slate-100 shadow-sm'}`}>
              <span className="text-lg font-bold text-slate-700 mb-2">{dayName}</span>
              <span className="text-5xl mb-4 drop-shadow-sm">{icon}</span>
              <div className="flex gap-4 text-lg">
                <span className="font-bold text-slate-800">{max}°</span>
                <span className="font-bold text-slate-400">{min}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastStrip;
