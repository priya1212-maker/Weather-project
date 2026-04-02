// FavoritesSection.js - Component to display and manage favorite cities
import React from 'react';
import { FiTrash2, FiPlus } from 'react-icons/fi';

const FavoritesSection = ({ favorites = [], onSelectFavorite, onRemoveFavorite, onAddFavoriteClick }) => {
  if (favorites.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 mb-8">
        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            No favorite cities yet
          </p>
          <button
            onClick={onAddFavoriteClick}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-smooth"
          >
            <FiPlus className="w-5 h-5" />
            <span>Add a Favorite</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 mb-8">
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center space-x-2">
          <span>⭐</span>
          <span>Favorite Cities</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((city, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-700 dark:to-slate-800 rounded-xl p-4 flex items-center justify-between hover:shadow-lg transition-smooth group"
            >
              <button
                onClick={() => onSelectFavorite(city)}
                className="flex-1 text-left"
              >
                <p className="text-lg font-semibold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-smooth cursor-pointer">
                  {city}
                </p>
              </button>
              <button
                onClick={() => onRemoveFavorite(city)}
                className="p-2 rounded-lg text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-smooth"
                title={`Remove ${city} from favorites`}
              >
                <FiTrash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FavoritesSection;
