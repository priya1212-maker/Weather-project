// Loader.js - Loading spinner component
import React from 'react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 dark:from-slate-900 dark:to-slate-800">
      <div className="flex flex-col items-center">
        {/* Spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-white border-t-transparent animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-blue-200 border-r-transparent" style={{animation: 'spin 1.5s linear infinite reverse'}}></div>
        </div>
        
        {/* Text */}
        <p className="mt-8 text-white text-lg font-semibold">Loading weather data...</p>
        <p className="mt-2 text-white text-sm opacity-75">Please wait a moment</p>
      </div>
    </div>
  );
};

export default Loader;
