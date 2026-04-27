export const getWearSuggestions = (weather) => {
  if (!weather || !weather.current) return [];
  
  const temp = weather.current.apparent_temperature ?? weather.current.temperature_2m;
  const uv = weather.daily?.uv_index_max?.[0] || 0;
  const rainChance = weather.daily?.precipitation_probability_max?.[0] || 0;
  const windSpeed = weather.current.wind_speed_10m || 0;
  const weatherCode = weather.current.weather_code || 0;

  const suggestions = [];

  const isRaining = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(weatherCode);
  const isSnowing = [71, 73, 75, 85, 86].includes(weatherCode);

  if (isRaining || rainChance > 50) {
    suggestions.push('Umbrella', 'Waterproof Shoes');
    if (temp < 20) suggestions.push('Raincoat');
  }

  if (isSnowing) {
    suggestions.push('Snow Boots', 'Thick Socks');
  }

  if (temp < 0) {
    suggestions.push('Thermal Wear', 'Heavy Winter Coat', 'Gloves', 'Beanie');
  } else if (temp < 10) {
    suggestions.push('Heavy Coat', 'Scarf', 'Gloves');
  } else if (temp < 15) {
    suggestions.push('Warm Jacket', 'Long Pants', 'Sweater');
  } else if (temp < 20) {
    suggestions.push('Light Jacket', 'Jeans', 'Long-sleeve');
  } else if (temp < 25) {
    suggestions.push('T-Shirt', 'Shorts or Jeans', 'Breathable Fabrics');
  } else if (temp < 30) {
    suggestions.push('Light T-Shirt', 'Shorts', 'Light Clothes');
  } else {
    suggestions.push('Sleeveless', 'Very Light Clothing', 'Stay Hydrated!');
  }

  if (windSpeed > 20 && temp < 25 && !isRaining && !isSnowing) {
    suggestions.push('Windbreaker');
  }

  if (uv > 6) {
    if (!suggestions.includes('Beanie')) suggestions.push('Sun Hat');
    suggestions.push('Sunglasses');
  }

  return [...new Set(suggestions)].slice(0, 5);
};
