// HourlyChart.js - Hourly forecast chart component
import React from 'react';

const HourlyChart = ({ hourlyData, tempUnit }) => {
  if (!hourlyData || hourlyData.length === 0) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 mb-8">
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
          24-Hour Forecast
        </h3>

        {/* Hourly weather cards with horizontal scroll */}
        <div className="overflow-x-auto">
          <div className="flex space-x-4 pb-4">
            {hourlyData.slice(0, 12).map((hour, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-700 dark:to-slate-800 rounded-xl p-4 text-center min-w-fit"
              >
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-2">
                  {hour.time}
                </p>
                <p className="text-3xl mb-2">
                  {hour.icon}
                </p>
                <p className="text-lg font-bold text-gray-800 dark:text-white">
                  {Math.round(hour.temp)}°
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {hour.condition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HourlyChart;
