import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

const LearnTerms = () => {
  const [activeTerm, setActiveTerm] = useState(null);

  const terms = {
    'Humidity': 'The amount of water vapor in the air. High humidity makes it feel hotter because sweat evaporates slower.',
    'UV Index': 'Measures the strength of sunburn-producing ultraviolet radiation. Above 6 means you burn quickly.',
    'Wind Chill': 'How cold the wind makes you feel. Wind strips away the thin layer of warm air above your skin.',
    'Air Pressure': 'The weight of the air above you. Falling pressure usually means a storm is coming.',
    'AQI': 'Air Quality Index. It tells you how clean or polluted the air is. Above 100 is unhealthy for sensitive groups.',
    'Feels-Like': 'An estimate of how hot or cold it actually feels to the human body, combining temperature, humidity, and wind.'
  };

  return (
    <div id="learn-weather" className="w-full lg:w-[50%] lg:ml-auto mt-6 lg:mt-12 animate-fade-in">
      <h3 className="text-xl font-bold text-slate-800 mb-4 px-2 flex items-center gap-2">
        <BookOpen className="h-6 w-6 text-blue-500" />
        Learn Weather Terms
      </h3>
      <div className="bg-white border border-slate-100 shadow-sm p-6 rounded-2xl flex flex-wrap gap-2 relative">
        {Object.keys(terms).map(term => (
          <button 
            key={term} 
            onClick={() => setActiveTerm(activeTerm === term ? null : term)}
            className={`cursor-pointer px-4 py-2 rounded-full font-bold text-sm transition-colors border ${activeTerm === term ? 'bg-blue-500 text-white border-blue-500 shadow-md' : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'}`}
          >
            {term}
          </button>
        ))}
        {activeTerm && (
          <div className="w-full mt-4 p-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 text-sm font-medium animate-fade-in">
            <strong className="text-blue-800">{activeTerm}: </strong> {terms[activeTerm]}
          </div>
        )}
      </div>
    </div>
  );
};

export default LearnTerms;
