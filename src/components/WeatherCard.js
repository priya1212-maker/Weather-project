// WeatherCard.js - Main weather information card
import React from 'react';
import {
  FiCloud,
  FiCloudRain,
  FiWind,
  FiDroplet,
  FiEye,
  FiMapPin,
  FiSunrise,
  FiSunset,
} from 'react-icons/fi';

const WeatherCard = ({ weather, tempUnit, isFavorite, onToggleFavorite }) => {
  if (!weather) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <p className="text-lg">Search for a city to view weather information</p>
      </div>
    );
  }

  const {
    name,
    country,
    temperature,
    feelsLike,
    condition,
    icon,
    humidity,
    windSpeed,
    pressure,
    visibility,
    sunrise,
    sunset,
  } = weather;

  // Determine weather gradient background
  const getWeatherGradient = () => {
    const conditionLower = condition.toLowerCase();
    if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
      return 'bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500';
    } else if (conditionLower.includes('cloud')) {
      return 'bg-gradient-to-br from-gray-400 to-blue-400';
    } else if (conditionLower.includes('rain')) {
      return 'bg-gradient-to-br from-blue-500 to-blue-700';
    } else if (conditionLower.includes('snow')) {
      return 'bg-gradient-to-br from-blue-200 to-blue-400';
    } else if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
      return 'bg-gradient-to-br from-gray-700 to-gray-900';
    }
    return 'bg-gradient-to-br from-blue-400 to-blue-600';
  };

  const getWeatherIcon = () => {
    const size = 80;
    const conditionLower = condition.toLowerCase();
    
    if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
      return <div className="text-6xl">☀️</div>;
    } else if (conditionLower.includes('cloud')) {
      return <div className="text-6xl">☁️</div>;
    } else if (conditionLower.includes('rain') || conditionLower.includes('shower')) {
      return <div className="text-6xl">🌧️</div>;
    } else if (conditionLower.includes('snow')) {
      return <div className="text-6xl">❄️</div>;
    } else if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
      return <div className="text-6xl">⛈️</div>;
    } else if (conditionLower.includes('mist') || conditionLower.includes('fog')) {
      return <div className="text-6xl">🌫️</div>;
    }
    return <div className="text-6xl">🌤️</div>;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 mb-8">
      <div className={`${getWeatherGradient()} rounded-3xl shadow-2xl p-8 text-white card-hover transition-smooth relative overflow-hidden`}>
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full -ml-16 -mb-16"></div>

        <div className="relative z-10">
          {/* Header with location and favorite button */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-4xl font-bold flex items-center space-x-2 mb-2">
                <FiMapPin className="w-8 h-8" />
                <span>{name}, {country}</span>
              </h2>
              <p className="text-white opacity-80">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            <button
              onClick={onToggleFavorite}
              className="text-3xl transition-smooth transform hover:scale-110"
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite ? '⭐' : '☆'}
            </button>
          </div>

          {/* Main weather display */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Temperature and condition */}
            <div className="flex flex-col justify-center items-center md:items-start">
              <div className="flex items-baseline space-x-2 mb-4">
                <span className="text-7xl font-bold">{Math.round(temperature)}</span>
                <span className="text-3xl">°{tempUnit}</span>
              </div>
              <p className="text-2xl opacity-90 mb-4">{condition}</p>
              <p className="text-lg opacity-80">
                Feels like <span className="font-semibold">{Math.round(feelsLike)}°{tempUnit}</span>
              </p>
            </div>

            {/* Weather icon */}
            <div className="flex justify-center">
              {getWeatherIcon()}
            </div>
          </div>

          {/* Weather details grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Humidity */}
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <FiDroplet className="w-5 h-5" />
                <p className="text-sm opacity-80">Humidity</p>
              </div>
              <p className="text-2xl font-bold">{humidity}%</p>
            </div>

            {/* Wind Speed */}
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <FiWind className="w-5 h-5" />
                <p className="text-sm opacity-80">Wind Speed</p>
              </div>
              <p className="text-2xl font-bold">{Math.round(windSpeed)} m/s</p>
            </div>

            {/* Pressure */}
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <FiCloud className="w-5 h-5" />
                <p className="text-sm opacity-80">Pressure</p>
              </div>
              <p className="text-2xl font-bold">{pressure} mb</p>
            </div>

            {/* Visibility */}
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <FiEye className="w-5 h-5" />
                <p className="text-sm opacity-80">Visibility</p>
              </div>
              <p className="text-2xl font-bold">{(visibility / 1000).toFixed(1)} km</p>
            </div>
          </div>

          {/* Sunrise and Sunset */}
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 flex items-center space-x-4">
              <FiSunrise className="w-8 h-8" />
              <div>
                <p className="text-sm opacity-80">Sunrise</p>
                <p className="text-xl font-bold">{sunrise}</p>
              </div>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 flex items-center space-x-4">
              <FiSunset className="w-8 h-8" />
              <div>
                <p className="text-sm opacity-80">Sunset</p>
                <p className="text-xl font-bold">{sunset}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
