// weatherApi.js - Service for fetching weather data from OpenWeather API
import axios from 'axios';

// Generate dummy data when API is not available
const generateDummyWeather = (cityName) => {
  const conditions = [
    'Partly Cloudy',
    'Clear Sky',
    'Light Rain',
    'Heavy Rain',
    'Sunny',
    'Overcast Clouds',
    'Thunderstorm',
    'Light Snow',
  ];
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
  const randomTemp = Math.floor(Math.random() * 30) + 5;
  const randomFeelsLike = randomTemp - 2;
  const randomHumidity = Math.floor(Math.random() * 40) + 40;
  const randomWind = Math.floor(Math.random() * 15) + 2;
  const randomPressure = Math.floor(Math.random() * 50) + 1000;
  const randomVisibility = Math.floor(Math.random() * 4000) + 6000;

  return {
    name: cityName,
    country: 'Country',
    temperature: randomTemp,
    feelsLike: randomFeelsLike,
    condition: randomCondition,
    icon: '🌤️',
    humidity: randomHumidity,
    windSpeed: randomWind,
    pressure: randomPressure,
    visibility: randomVisibility,
    sunrise: '06:30 AM',
    sunset: '06:45 PM',
  };
};

const generateDummyForecast = () => {
  const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  
  return days.map((day, idx) => ({
    day,
    date: new Date(Date.now() + idx * 86400000).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    maxTemp: Math.floor(Math.random() * 20) + 15,
    minTemp: Math.floor(Math.random() * 10) + 5,
    condition: conditions[idx % conditions.length],
    icon: '🌤️',
  }));
};

const generateDummyHourly = () => {
  const hours = [];
  const conditions = ['Sunny', 'Cloudy', 'Rainy'];
  const icons = ['☀️', '☁️', '🌧️'];
  
  for (let i = 0; i < 24; i++) {
    const hour = new Date(Date.now() + i * 3600000);
    const randomIdx = Math.floor(Math.random() * 3);
    hours.push({
      time: hour.toLocaleTimeString('en-US', { hour: '2-digit', hour12: true }),
      temp: Math.floor(Math.random() * 15) + 10,
      condition: conditions[randomIdx],
      icon: icons[randomIdx],
    });
  }
  return hours;
};

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Fetch current weather data for a city
 * @param {string} city - City name
 * @param {string} unit - Temperature unit (metric for Celsius, imperial for Fahrenheit)
 * @returns {Promise} Weather data object
 */
export const getCurrentWeather = async (city, unit = 'metric') => {
  try {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      console.warn('API key not configured, using dummy data');
      const dummyData = generateDummyWeather(city);
      return {
        ...dummyData,
        isDummy: true,
      };
    }

    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        units: unit,
        appid: API_KEY,
      },
    });

    const data = response.data;
    const tempUnit = unit === 'metric' ? 'C' : 'F';

    // Format sunrise and sunset times
    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    return {
      name: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      condition: data.weather[0].main,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility,
      sunrise,
      sunset,
      isDummy: false,
    };
  } catch (error) {
    console.error('Error fetching current weather:', error);
    if (error.response?.status === 404) {
      throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
    }
    throw new Error('Failed to fetch weather data. Please try again later.');
  }
};

/**
 * Fetch 5-day weather forecast
 * @param {string} city - City name
 * @param {string} unit - Temperature unit
 * @returns {Promise} Array of forecast data
 */
export const getForecast = async (city, unit = 'metric') => {
  try {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      console.warn('API key not configured, using dummy forecast');
      return generateDummyForecast();
    }

    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        units: unit,
        appid: API_KEY,
      },
    });

    const data = response.data;
    const forecastByDay = {};

    // Group forecast data by day
    data.list.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const day = date.toLocaleDateString('en-US', { weekday: 'short' });
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const key = dateStr;

      if (!forecastByDay[key]) {
        forecastByDay[key] = {
          temps: [],
          condition: item.weather[0].main,
          day,
          date: dateStr,
        };
      }

      forecastByDay[key].temps.push(item.main.temp);
    });

    // Convert to array and sort by date
    const forecast = Object.values(forecastByDay)
      .slice(0, 5)
      .map((item) => ({
        day: item.day,
        date: item.date,
        maxTemp: Math.max(...item.temps),
        minTemp: Math.min(...item.temps),
        condition: item.condition,
        icon: '🌤️',
      }));

    return forecast;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    return generateDummyForecast();
  }
};

/**
 * Fetch hourly weather forecast
 * @param {string} city - City name
 * @param {string} unit - Temperature unit
 * @returns {Promise} Array of hourly forecast data
 */
export const getHourlyForecast = async (city, unit = 'metric') => {
  try {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      console.warn('API key not configured, using dummy hourly data');
      return generateDummyHourly();
    }

    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        units: unit,
        appid: API_KEY,
      },
    });

    const data = response.data;
    const hourly = data.list.slice(0, 24).map((item) => ({
      time: new Date(item.dt * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        hour12: true,
      }),
      temp: item.main.temp,
      condition: item.weather[0].main,
      icon: getWeatherEmoji(item.weather[0].main),
    }));

    return hourly;
  } catch (error) {
    console.error('Error fetching hourly forecast:', error);
    return generateDummyHourly();
  }
};

/**
 * Get weather emoji based on condition
 * @param {string} condition - Weather condition
 * @returns {string} Emoji representation
 */
const getWeatherEmoji = (condition) => {
  const conditionLower = condition.toLowerCase();
  
  if (conditionLower.includes('clear') || conditionLower.includes('sunny')) return '☀️';
  if (conditionLower.includes('cloud')) return '☁️';
  if (conditionLower.includes('rain')) return '🌧️';
  if (conditionLower.includes('snow')) return '❄️';
  if (conditionLower.includes('thunder')) return '⛈️';
  if (conditionLower.includes('mist') || conditionLower.includes('fog')) return '🌫️';
  return '🌤️';
};

/**
 * Search for a city by name
 * @param {string} city - City name to search
 * @returns {Promise} Array of matching cities
 */
export const searchCity = async (city) => {
  try {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      console.warn('API key not configured, returning dummy search results');
      return [{ name: city, country: 'Country' }];
    }

    const response = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
      params: {
        q: city,
        limit: 5,
        appid: API_KEY,
      },
    });

    return response.data.map((item) => ({
      name: item.name,
      country: item.country,
      lat: item.lat,
      lon: item.lon,
      state: item.state,
    }));
  } catch (error) {
    console.error('Error searching city:', error);
    throw new Error('Failed to search for cities. Please try again.');
  }
};

/**
 * Fetch weather by coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} unit - Temperature unit
 * @returns {Promise} Weather data
 */
export const getWeatherByCoordinates = async (lat, lon, unit = 'metric') => {
  try {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      return generateDummyWeather('Current Location');
    }

    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        units: unit,
        appid: API_KEY,
      },
    });

    const data = response.data;

    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    return {
      name: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      condition: data.weather[0].main,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility,
      sunrise,
      sunset,
      isDummy: false,
    };
  } catch (error) {
    console.error('Error fetching weather by coordinates:', error);
    return generateDummyWeather('Current Location');
  }
};

export default {
  getCurrentWeather,
  getForecast,
  getHourlyForecast,
  searchCity,
  getWeatherByCoordinates,
};
