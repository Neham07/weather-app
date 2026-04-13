import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SavedPlaces from './pages/SavedPlaces';

const HomeWrapper = () => {
  const location = useLocation();
  const initialCity = location.state?.city || null;
  return <Home initialQuery={initialCity} />;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans pb-12 flex flex-col items-stretch">
        <Navbar onMyLocationClick={() => {
          if (navigator.geolocation) {
            window.dispatchEvent(new CustomEvent('request-gps'));
          } else {
            alert('Geolocation is not supported by your browser.');
          }
        }} />
        <Routes>
          <Route path="/" element={<HomeWrapper />} />
          <Route path="/saved" element={<SavedPlaces />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
