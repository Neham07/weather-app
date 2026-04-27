import React, { useState } from 'react';
import { Sun, Menu, MapPin, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ onMyLocationClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const handleLocation = () => {
    if (onMyLocationClick) onMyLocationClick();
    setMenuOpen(false);
  };

  const handleAnchorClick = (e, targetId) => {
    if (pathname === '/') {
      e.preventDefault();
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const isActive = (path) => pathname === path ? 'text-blue-600 font-bold border-b-2 border-blue-600' : 'text-slate-600 hover:text-blue-600 font-medium transition-colors';

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer transition-transform hover:scale-105">
            <Sun className="h-8 w-8 text-yellow-500" />
            <span className="font-black text-2xl text-slate-800 tracking-tight">SkyGuide</span>
          </Link>

          <div className="hidden md:flex space-x-8 items-center h-full">
            <Link to="/" className={`h-full flex items-center px-1 ${isActive('/')}`}>Home</Link>
            <Link to="/#forecast" onClick={(e) => handleAnchorClick(e, 'forecast')} className={`h-full flex items-center px-1 text-slate-600 hover:text-blue-600 font-medium transition-colors`}>Forecast</Link>
            <Link to="/saved" className={`h-full flex items-center px-1 ${isActive('/saved')}`}>Saved places</Link>
            <Link to="/#learn-weather" onClick={(e) => handleAnchorClick(e, 'learn-weather')} className={`h-full flex items-center px-1 text-slate-600 hover:text-blue-600 font-medium transition-colors`}>Learn weather</Link>
          </div>

          <div className="hidden md:flex items-center">
            {pathname === '/' && (
              <button 
                onClick={handleLocation}
                className="flex items-center gap-2 bg-blue-50 text-blue-700 px-5 py-2.5 rounded-full font-bold hover:bg-blue-100 hover:shadow-sm transition-all cursor-pointer border border-blue-200"
              >
                <MapPin className="h-4 w-4" />
                My location
              </button>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-slate-600 hover:text-blue-600 p-2">
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl absolute w-full left-0 z-50 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link to="/" onClick={() => setMenuOpen(false)} className="block px-4 py-3 text-base font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition-colors">Home</Link>
            <Link to="/#forecast" onClick={(e) => handleAnchorClick(e, 'forecast')} className="block px-4 py-3 text-base font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition-colors">Forecast</Link>
            <Link to="/saved" onClick={() => setMenuOpen(false)} className="block px-4 py-3 text-base font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition-colors">Saved places</Link>
            <Link to="/#learn-weather" onClick={(e) => handleAnchorClick(e, 'learn-weather')} className="block px-4 py-3 text-base font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition-colors">Learn weather</Link>
            {pathname === '/' && (
              <button 
                onClick={handleLocation}
                className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-4 rounded-xl font-bold hover:bg-blue-100 transition-colors shadow-sm"
              >
                <MapPin className="h-5 w-5" />
                Capture My Location
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
