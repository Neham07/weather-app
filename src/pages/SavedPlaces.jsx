import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, MapPin, ArrowRight } from 'lucide-react';

const SavedPlaces = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('skyguide_history') || '[]');
    setHistory(list);
  }, []);

  const handleDelete = (e, idx) => {
    e.stopPropagation();
    const newHistory = [...history];
    newHistory.splice(idx, 1);
    setHistory(newHistory);
    localStorage.setItem('skyguide_history', JSON.stringify(newHistory));
  };

  const handleSelect = (city) => {
    navigate('/', { state: { city } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in min-h-[70vh]">
      <h2 className="text-3xl font-black text-slate-800 mb-8 border-b pb-4">Saved Locations</h2>
      
      {history.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100">
          <p className="text-slate-500 text-lg font-medium">You haven't searched for any locations yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((city, idx) => (
            <div 
              key={idx}
              onClick={() => handleSelect(city)}
              className="bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md p-6 rounded-2xl cursor-pointer group transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-3 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">{city}</h3>
                </div>
                <button 
                  onClick={(e) => handleDelete(e, idx)} 
                  className="text-slate-300 hover:text-red-500 p-2 transition-colors cursor-pointer"
                  title="Remove from history"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 flex justify-end">
                <span className="text-blue-600 font-bold text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  View Weather <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedPlaces;
