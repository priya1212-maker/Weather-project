// pages/Home.js - Main home page component
import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/ForecastCard';
import HourlyChart from '../components/HourlyChart';
import FavoritesSection from '../components/FavoritesSection';
import Loader from '../components/Loader';
import {
  getCurrentWeather,
  getForecast,
  getHourlyForecast,
} from '../services/weatherApi';

const Home = ({ darkMode, tempUnit, setTempUnit }) => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourlyData, setHourlyData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : [];
  });
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch weather data
  const fetchWeatherData = async (city) => {
    setLoading(true);
    setError('');
    try {
      const unit = tempUnit === 'C' ? 'metric' : 'imperial';
      const weatherData = await getCurrentWeather(city, unit);
      const forecastData = await getForecast(city, unit);
      const hourlyData = await getHourlyForecast(city, unit);

      setWeather(weatherData);
      setForecast(forecastData);
      setHourlyData(hourlyData);

      // Add to recent searches
      const newRecents = [`${weatherData.name}, ${weatherData.country}`, ...recentSearches.filter((s) => s !== `${weatherData.name}, ${weatherData.country}`)].slice(0, 10);
      setRecentSearches(newRecents);
      localStorage.setItem('recentSearches', JSON.stringify(newRecents));
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
      setHourlyData([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle search
  const handleSearch = (city) => {
    fetchWeatherData(city);
  };

  // Handle recent search click
  const handleRecentClick = (city) => {
    const cityName = city.split(', ')[0];
    fetchWeatherData(cityName);
  };

  // Toggle favorite
  const toggleFavorite = () => {
    if (!weather) return;

    const cityName = `${weather.name}, ${weather.country}`;
    const newFavorites = favorites.includes(cityName)
      ? favorites.filter((fav) => fav !== cityName)
      : [...favorites, cityName];

    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    setWeather({ ...weather });
  };

  // Remove from favorites
  const removeFavorite = (city) => {
    const newFavorites = favorites.filter((fav) => fav !== city);
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  // Select favorite city
  const selectFavorite = (city) => {
    const cityName = city.split(', ')[0];
    fetchWeatherData(cityName);
  };

  // Load initial city on mount
  useEffect(() => {
    // Load default city (e.g., New York)
    fetchWeatherData('London');
  }, []);

  if (loading && !weather) {
    return <Loader />;
  }

  return (
    <div className={`min-h-screen transition-smooth ${
      darkMode
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
        : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
    }`}>
      {/* Main content */}
      <div className="pb-12">
        {/* Search bar */}
        <div className="pt-8">
          <SearchBar
            onSearch={handleSearch}
            onClear={() => {
              setWeather(null);
              setForecast([]);
              setHourlyData([]);
              setError('');
            }}
            recentSearches={recentSearches}
            onRecentClick={handleRecentClick}
          />
        </div>

        {/* Error message */}
        {error && (
          <div className="max-w-2xl mx-auto px-4 mb-6 animate-fadeIn">
            <div className="bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg p-4 text-red-800 dark:text-red-200">
              <p className="font-semibold">⚠️ Error</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Weather card */}
        {weather && !loading && (
          <div className="animate-fadeIn">
            <WeatherCard
              weather={weather}
              tempUnit={tempUnit}
              isFavorite={favorites.includes(weather.name)}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        )}

        {/* Hourly forecast */}
        {hourlyData.length > 0 && !loading && (
          <div className="animate-slideInRight">
            <HourlyChart hourlyData={hourlyData} tempUnit={tempUnit} />
          </div>
        )}

        {/* 5-Day forecast */}
        {forecast.length > 0 && !loading && (
          <div className="max-w-4xl mx-auto px-4 mb-8">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              5-Day Forecast
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {forecast.map((item, idx) => (
                <div
                  key={idx}
                  className="animate-slideInRight"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <ForecastCard
                    day={item.day}
                    date={item.date}
                    maxTemp={item.maxTemp}
                    minTemp={item.minTemp}
                    condition={item.condition}
                    icon={item.icon}
                    tempUnit={tempUnit}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Favorites section */}
        {favorites.length > 0 && (
          <div className="animate-fadeIn">
            <FavoritesSection
              favorites={favorites}
              onSelectFavorite={selectFavorite}
              onRemoveFavorite={removeFavorite}
              onAddFavoriteClick={() => {}}
            />
          </div>
        )}

        {/* Temperature unit toggle */}
        {weather && (
          <div className="max-w-4xl mx-auto px-4 mb-8">
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setTempUnit('C')}
                className={`px-6 py-2 rounded-full font-semibold transition-smooth ${
                  tempUnit === 'C'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600'
                }`}
              >
                Celsius °C
              </button>
              <button
                onClick={() => setTempUnit('F')}
                className={`px-6 py-2 rounded-full font-semibold transition-smooth ${
                  tempUnit === 'F'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600'
                }`}
              >
                Fahrenheit °F
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
