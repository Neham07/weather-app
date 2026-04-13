import React from 'react';
import { Lightbulb } from 'lucide-react';

const DidYouKnow = ({ weather }) => {
  if (!weather || !weather.current) return null;

  const getFact = () => {
    const humidity = weather.current.relative_humidity_2m;
    const uv = weather.daily?.uv_index_max?.[0] || 0;
    const rainChance = weather.daily?.precipitation_probability_max?.[0] || 0;

    if (humidity > 70) return "High humidity makes the air feel heavier because water vapor is actually lighter than dry air!";
    if (uv > 7) return "Sand and snow can reflect UV rays, increasing your exposure even under a hat or umbrella.";
    if (rainChance > 50) return "The distinct smell of rain is called 'Petrichor', caused by oils from plants and bacteria in the soil.";
    
    const randomFacts = [
      "A cubic mile of ordinary fog contains less than a gallon of water.",
      "Lightning can heat the air it passes through to 50,000 degrees Fahrenheit, 5 times hotter than the sun.",
      "You can tell the temperature by counting a cricket's chirps! Count chirps in 14 seconds, and add 40 to get the temperature in Fahrenheit."
    ];
    return randomFacts[Math.floor(Math.random() * randomFacts.length)];
  };

  return (
    <div className="w-full mt-12 mb-12 animate-fade-in">
      <div className="bg-blue-50 border border-blue-200 shadow-sm p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-6">
        <div className="bg-blue-100 p-4 rounded-full flex-shrink-0">
          <Lightbulb className="h-10 w-10 text-blue-600" />
        </div>
        <div>
          <h3 className="text-xl font-black text-blue-900 mb-2">Did You Know?</h3>
          <p className="text-blue-800/80 font-medium text-lg">{getFact()}</p>
        </div>
      </div>
    </div>
  );
};

export default DidYouKnow;
