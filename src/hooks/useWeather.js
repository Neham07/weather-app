import { useState } from 'react';
import axios from 'axios';

const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (query) => {
    setLoading(true);
    setError(null);
    try {
      let lat, lon, name, country;
      
      if (typeof query === 'object' && query.lat && query.lon) {
        lat = query.lat;
        lon = query.lon;
        name = "Your location";
        country = "";
      } else if (typeof query === 'string') {
        const geoRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`);
        if (!geoRes.data.results || geoRes.data.results.length === 0) {
          throw new Error("City not found");
        }
        lat = geoRes.data.results[0].latitude;
        lon = geoRes.data.results[0].longitude;
        name = geoRes.data.results[0].name;
        country = geoRes.data.results[0].country;
      } else {
        throw new Error("Invalid query.");
      }

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,surface_pressure,wind_speed_10m,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto`;
      const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`;

      const [weatherRes, aqiRes] = await Promise.all([
        axios.get(weatherUrl),
        axios.get(aqiUrl).catch(() => ({ data: {} })) // fallback if AQI fails
      ]);

      setWeather({
        location: { name, country },
        current: weatherRes.data.current,
        daily: weatherRes.data.daily,
        aqi: aqiRes.data?.current?.us_aqi || null
      });

    } catch (err) {
      setError(err.message || "Failed to fetch weather data.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return { weather, loading, error, fetchWeather, setWeather };
};

export default useWeather;
