import React from 'react';
import { Shirt } from 'lucide-react';
import { getWearSuggestions } from '../utils/wearSuggestions';

const WhatToWear = ({ weather }) => {
  const tips = getWearSuggestions(weather);
  if (!tips.length) return null;

  return (
    <div className="w-full lg:w-[45%] mt-12 animate-fade-in">
      <h3 className="text-xl font-bold text-slate-800 mb-4 px-2 flex items-center gap-2">
        <Shirt className="h-6 w-6 text-purple-500" />
        What to Wear
      </h3>
      <div className="bg-white border border-slate-100 shadow-sm p-6 rounded-2xl flex flex-wrap gap-3">
        {tips.map((tip, idx) => (
          <span key={idx} className="bg-purple-100 text-purple-700 font-bold px-4 py-2 rounded-full text-sm">
            {tip}
          </span>
        ))}
      </div>
    </div>
  );
};

export default WhatToWear;
