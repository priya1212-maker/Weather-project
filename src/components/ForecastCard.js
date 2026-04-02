// ForecastCard.js - Individual forecast card for 5-day forecast
import React from 'react';

const ForecastCard = ({ day, date, maxTemp, minTemp, condition, icon, tempUnit }) => {
  const getWeatherIcon = () => {
    const conditionLower = condition.toLowerCase();
    
    if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
      return '☀️';
    } else if (conditionLower.includes('cloud')) {
      return '☁️';
    } else if (conditionLower.includes('rain') || conditionLower.includes('shower')) {
      return '🌧️';
    } else if (conditionLower.includes('snow')) {
      return '❄️';
    } else if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
      return '⛈️';
    } else if (conditionLower.includes('mist') || conditionLower.includes('fog')) {
      return '🌫️';
    }
    return '🌤️';
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-lg card-hover transition-smooth text-center">
      {/* Day */}
      <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
        {day}
      </h4>
      
      {/* Date */}
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {date}
      </p>

      {/* Weather icon */}
      <div className="text-5xl mb-4 flex justify-center">
        {getWeatherIcon()}
      </div>

      {/* Condition */}
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
        {condition}
      </p>

      {/* Temperature range */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">High</p>
          <p className="text-2xl font-bold text-orange-500">
            {Math.round(maxTemp)}°
          </p>
        </div>
        <div className="text-gray-300 dark:text-gray-600">|</div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Low</p>
          <p className="text-2xl font-bold text-blue-600">
            {Math.round(minTemp)}°
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForecastCard;
