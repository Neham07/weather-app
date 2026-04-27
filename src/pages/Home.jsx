import React, { useEffect, useState, useCallback } from 'react';
import HeroSearch from '../components/HeroSearch';
import WeatherCard from '../components/WeatherCard';
import HealthAlerts from '../components/HealthAlerts';
import StatGrid from '../components/StatGrid';
import ForecastStrip from '../components/ForecastStrip';
import SunriseSunset from '../components/SunriseSunset';
import WhatToWear from '../components/WhatToWear';
import LearnTerms from '../components/LearnTerms';
import DidYouKnow from '../components/DidYouKnow';
import useWeather from '../hooks/useWeather';

const Home = ({ initialQuery }) => {
  const { weather, loading, error, fetchWeather } = useWeather();
  const [hasSearched, setHasSearched] = useState(false);

  const requestGPS = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => handleGpsSelect({ lat: position.coords.latitude, lon: position.coords.longitude }),
        () => {}
      );
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    } else if (!hasSearched) {
      requestGPS();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery, requestGPS]);

  useEffect(() => {
    const trigger = () => requestGPS();
    window.addEventListener('request-gps', trigger);
    return () => window.removeEventListener('request-gps', trigger);
  }, [requestGPS]);

  const saveToHistory = (cityName) => {
    if (!cityName || cityName === "Your location") return;
    const key = 'skyguide_history';
    const history = JSON.parse(localStorage.getItem(key) || '[]');
    const newHistory = [cityName, ...history.filter(c => c !== cityName)].slice(0, 10);
    localStorage.setItem(key, JSON.stringify(newHistory));
  };

  const handleSearch = async (city) => {
    setHasSearched(true);
    await fetchWeather(city);
    saveToHistory(city);
  };

  const handleGpsSelect = async (coords) => {
    setHasSearched(true);
    await fetchWeather(coords);
  };



  return (
    <main>
      <HeroSearch onSearch={handleSearch} onGpsSelect={handleGpsSelect} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading && (
          <div className="flex flex-col justify-center items-center py-32 animate-fade-in">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
            <p className="text-slate-500 font-bold text-lg">Loading atmosphere...</p>
          </div>
        )}
        
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 p-6 max-w-2xl mx-auto rounded-2xl shadow-sm text-center animate-fade-in">
            <p className="text-lg text-red-700 font-bold mb-2">Oops!</p>
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}

        {!loading && !error && weather && (
          <div className="animate-fade-in">
            <div className="flex flex-col lg:flex-row items-stretch">
              <WeatherCard weather={weather} />
              <HealthAlerts weather={weather} />
            </div>
            
            <StatGrid weather={weather} />
            
            <div className="flex flex-col lg:flex-row items-stretch">
              <ForecastStrip weather={weather} />
              <SunriseSunset weather={weather} />
            </div>
            
            <div className="flex flex-col lg:flex-row items-stretch">
              <WhatToWear weather={weather} />
              <LearnTerms />
            </div>
            
            <DidYouKnow weather={weather} />
          </div>
        )}

        {!loading && !error && !weather && !hasSearched && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 animate-fade-in">
            <p className="text-xl font-bold mb-2 text-slate-500">Waiting for a location...</p>
            <p className="text-center max-w-md">Search for a city above or allow GPS permissions to see live weather data.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Home;
