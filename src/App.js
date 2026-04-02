// App.js - Main application component
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) {
      return JSON.parse(saved);
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [tempUnit, setTempUnit] = useState(() => {
    const saved = localStorage.getItem('tempUnit');
    return saved || 'C';
  });

  // Update dark mode class on document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Save temperature unit preference
  useEffect(() => {
    localStorage.setItem('tempUnit', tempUnit);
  }, [tempUnit]);

  return (
    <div className={`flex flex-col min-h-screen transition-smooth ${
      darkMode ? 'dark' : ''
    }`}>
      {/* Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main content */}
      <div className="flex-grow">
        <Home darkMode={darkMode} tempUnit={tempUnit} setTempUnit={setTempUnit} />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
