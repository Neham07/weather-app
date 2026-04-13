import React from 'react';
import { ShieldAlert, Umbrella, Droplet, Sun } from 'lucide-react';
import { getWeatherAlerts } from '../utils/weatherAlerts';

const HealthAlerts = ({ weather }) => {
  const alerts = getWeatherAlerts(weather);
  if (alerts.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 w-full lg:w-[40%] mt-8 lg:mt-0 xl:ml-8 animate-fade-in">
      <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-2">
        <ShieldAlert className="h-6 w-6 text-red-500" />
        Health & Travel Alerts
      </h3>
      {alerts.map((alert, idx) => (
        <div key={idx} className={`p-4 rounded-xl flex items-start gap-4 border shadow-sm transition-transform hover:-translate-y-1 bg-white ${
          alert.type === 'danger' ? 'border-l-4 border-l-red-500 border-red-100 text-red-900' :
          alert.type === 'warning' ? 'border-l-4 border-l-yellow-400 border-yellow-100 text-yellow-900' :
          'border-l-4 border-l-green-500 border-green-100 text-green-900'
        }`}>
          <div className={`mt-1 p-2 rounded-full ${alert.type === 'danger' ? 'bg-red-100' : alert.type === 'warning' ? 'bg-yellow-100' : 'bg-green-100'}`}>
            {alert.type === 'danger' ? <Droplet className={`h-5 w-5 ${alert.type === 'danger' ? 'text-red-500' : ''}`} /> : 
             (alert.type === 'warning' && alert.text.includes('rain')) ? <Umbrella className="h-5 w-5 text-yellow-500" /> :
             <Sun className="h-5 w-5 text-green-500" />}
          </div>
          <p className="font-semibold text-sm sm:text-base pt-1">{alert.text}</p>
        </div>
      ))}
    </div>
  );
};

export default HealthAlerts;
