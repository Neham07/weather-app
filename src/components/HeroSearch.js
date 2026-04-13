import React, { useState } from 'react';
import { Search, Navigation } from 'lucide-react';

const HeroSearch = ({ onSearch, onGpsSelect }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleGpsClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          onGpsSelect({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          alert('Unable to retrieve your location: ' + error.message);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 w-full py-16 px-4">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tight">
          Where are you heading today?
        </h1>
        
        <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter a city name..."
              className="block w-full pl-12 pr-4 py-4 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-lg text-slate-800 bg-white"
            />
          </div>
          
          <div className="w-full sm:w-auto flex gap-2">
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-4 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold rounded-xl shadow-lg transition-colors whitespace-nowrap text-lg cursor-pointer"
            >
              Search
            </button>
            <button
              type="button"
              onClick={handleGpsClick}
              title="Use my location"
              className="px-4 py-4 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm font-bold rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <Navigation className="h-6 w-6" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HeroSearch;
