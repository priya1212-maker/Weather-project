// SearchBar.js - Search bar component for entering city names
import React, { useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

const SearchBar = ({ onSearch, onClear, recentSearches = [], onRecentClick }) => {
  const [input, setInput] = useState('');
  const [showRecent, setShowRecent] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setShowRecent(false);
    }
  };

  const handleRecentClick = (city) => {
    setInput(city);
    onRecentClick(city);
    setShowRecent(false);
  };

  const handleClear = () => {
    setInput('');
    onClear();
    setShowRecent(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 mb-8">
      <form onSubmit={handleSearch} className="relative">
        <div className="flex items-center">
          <div className="w-full relative">
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setShowRecent(true);
              }}
              onFocus={() => setShowRecent(true)}
              placeholder="Search for a city..."
              className="w-full px-6 py-3 pr-12 rounded-full bg-white dark:bg-dark-card border-2 border-gray-200 dark:border-slate-600 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-smooth"
            />
            
            {/* Clear button */}
            {input && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-smooth"
              >
                <FiX className="w-5 h-5" />
              </button>
            )}

            {/* Recent searches dropdown */}
            {showRecent && recentSearches.length > 0 && !input && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-card rounded-lg shadow-lg border border-gray-200 dark:border-slate-600 z-10">
                <div className="p-3">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
                    Recent Searches
                  </p>
                  <div className="space-y-2">
                    {recentSearches.slice(0, 5).map((city, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleRecentClick(city)}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300 transition-smooth"
                      >
                        • {city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Search button */}
          <button
            type="submit"
            className="ml-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full hover:from-blue-600 hover:to-purple-700 transition-smooth shadow-lg hover:shadow-xl flex items-center space-x-2 font-semibold"
          >
            <FiSearch className="w-5 h-5" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
