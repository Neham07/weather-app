export const getWeatherAlerts = (weather) => {
  if (!weather || !weather.current) return [];
  
  const alerts = [];
  const temp = weather.current.temperature_2m;
  const uv = weather.daily?.uv_index_max?.[0] || 0;
  const rainChance = weather.daily?.precipitation_probability_max?.[0] || 0;
  const visibility = weather.current.visibility || 0; // OpenMeteo returns meters

  if (uv > 6) {
    alerts.push({ type: 'warning', text: 'High UV Index (>6). Remember to apply sunscreen before stepping out!' });
  }
  if (rainChance > 60) {
    alerts.push({ type: 'warning', text: 'High chance of rain (>60%). Don\'t forget to carry an umbrella.' });
  }
  if (temp > 35) {
    alerts.push({ type: 'danger', text: 'Extreme heat (>35°C). Please stay hydrated and drink plenty of water.' });
  }
  if (visibility > 7000 && alerts.length < 3) {
    alerts.push({ type: 'success', text: 'Clear visibility! It is a great day for sightseeing and taking photos.' });
  }

  return alerts.slice(0, 3);
};
