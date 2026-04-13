export const getWearSuggestions = (weather) => {
  if (!weather || !weather.current) return [];
  
  const temp = weather.current.temperature_2m;
  const uv = weather.daily?.uv_index_max?.[0] || 0;
  const rainChance = weather.daily?.precipitation_probability_max?.[0] || 0;

  const suggestions = [];

  if (temp < 10) suggestions.push('Heavy Coat', 'Scarf', 'Gloves');
  else if (temp < 20) suggestions.push('Light Jacket', 'Long Pants', 'Sweater');
  else suggestions.push('T-Shirt', 'Shorts', 'Breathable Fabrics', 'Light Clothes');

  if (uv > 6) suggestions.push('Sunglasses', 'Hat');
  if (rainChance > 50) suggestions.push('Raincoat', 'Waterproof Shoes', 'Umbrella');

  return suggestions.slice(0, 5);
};
