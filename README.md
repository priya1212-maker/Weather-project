# Weather Dashboard - Modern & Responsive Web App

A beautiful, modern, and fully responsive weather dashboard built with React and Tailwind CSS. Get accurate weather information for any city in the world with a premium user interface and smooth animations.

## 🌟 Features

### Core Features
- **Search Any City**: Easily search for weather information by city name
- **Current Weather Display**: Shows comprehensive weather data including:
  - Temperature
  - Weather condition with emoji icons
  - Feels like temperature
  - Humidity
  - Wind speed
  - Atmospheric pressure
  - Visibility
  - Sunrise and sunset times

### Advanced Features
- **5-Day Forecast**: View weather predictions for the next 5 days
- **24-Hour Hourly Forecast**: Detailed hourly weather breakdown
- **Dark Mode Toggle**: Switch between light and dark themes with smooth transitions
- **Temperature Units**: Toggle between Celsius and Fahrenheit
- **Recent Searches**: Automatically saved recent search history
- **Favorite Cities**: Save and quickly access your favorite cities
- **Loading Spinner**: Custom animated loader while fetching data
- **Error Handling**: User-friendly error messages for invalid searches
- **Dynamic Backgrounds**: Background changes based on weather conditions
- **Responsive Design**: Fully responsive for desktop, tablet, and mobile devices
- **LocalStorage Persistence**: All preferences and data saved locally

### UI/UX Features
- Premium design with rounded cards and gradients
- Smooth hover effects and transitions
- Glassmorphism effects
- Beautiful animations and fade-ins
- Accessible color schemes for dark and light modes
- Interactive cards with shadow effects

## 🛠️ Technical Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS 3
- **HTTP Client**: Axios
- **Weather API**: OpenWeather API (with fallback dummy data)
- **Icons**: React Icons
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: Browser LocalStorage

## 📁 Project Structure

```
weather-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js              # Navigation bar with dark mode toggle
│   │   ├── SearchBar.js           # City search with recent searches
│   │   ├── WeatherCard.js         # Main weather display card
│   │   ├── ForecastCard.js        # Individual forecast card
│   │   ├── HourlyChart.js         # Hourly forecast display
│   │   ├── Loader.js              # Loading spinner
│   │   ├── FavoritesSection.js    # Favorite cities management
│   │   └── Footer.js              # Application footer
│   ├── pages/
│   │   └── Home.js                # Main home page
│   ├── services/
│   │   └── weatherApi.js          # Weather API integration
│   ├── App.js                     # Main App component
│   ├── index.js                   # React entry point
│   └── index.css                  # Global Tailwind styles
├── .env.example                   # Environment variables template
├── .gitignore                     # Git ignore file
├── package.json                   # Dependencies and scripts
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
└── README.md                      # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- A modern web browser

### Installation Steps

1. **Clone or extract the project**
   ```bash
   cd "Weather app project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env.local`
   - Get a free API key from [OpenWeatherMap API](https://openweathermap.org/api)
   - Add your API key to `.env.local`:
     ```
     REACT_APP_WEATHER_API_KEY=your_actual_api_key_here
     ```

4. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

5. **Build for production**
   ```bash
   npm run build
   ```

## 🔑 Getting an API Key

1. Visit [OpenWeatherMap API](https://openweathermap.org/api)
2. Sign up for a free account
3. Subscribe to the "Current weather data" and "5-day weather forecast" APIs
4. Copy your API key from the API keys section
5. Add it to your `.env.local` file

**Note**: The app includes dummy data generation if no API key is provided, so you can test the UI without an API key!

## 💾 Data Storage

The app uses browser LocalStorage to persist:
- **Dark/Light mode preference**: Saved as `darkMode`
- **Temperature unit preference**: Saved as `tempUnit` (C or F)
- **Recent searches**: Saved as `recentSearches` (up to 10 cities)
- **Favorite cities**: Saved as `favorites`

All data is stored locally on your browser and no data is sent to external servers except weather API requests.

## 🎨 Customization

### Change Default City
Edit `src/pages/Home.js` line ~70:
```javascript
fetchWeatherData('London'); // Change 'London' to your preferred city
```

### Modify Colors
Edit `tailwind.config.js` to customize:
- Primary colors
- Gradient backgrounds
- Dark mode colors

### Adjust API Timeout
Edit `src/services/weatherApi.js` to add timeout configuration:
```javascript
const response = await axios.get(url, {
  params: {...},
  timeout: 5000 // 5 seconds
});
```

## 🐛 Troubleshooting

### Issue: "City not found" error
- Check the city spelling
- Try searching without special characters
- Use the full city name (e.g., "New York" instead of "NY")

### Issue: Weather data not loading
- Verify your API key is correct
- Check if your API key has the necessary permissions
- Check your internet connection
- Look at browser console for specific error messages

### Issue: Dark mode not persisting
- Clear browser cache and localStorage
- Check if JavaScript is enabled in your browser
- Try in an incognito/private window

### Issue: Recent searches not saving
- Check if localStorage is enabled in your browser
- Clear browser storage quota if full

## 📱 Responsive Design

The app is fully responsive and works on:
- **Desktop**: Full featured layout with optimized spacing
- **Tablet**: Adjusted grid layout with proper sizing
- **Mobile**: Vertical layout with touch-friendly buttons

## 🔒 Privacy

- No user data is collected or stored on servers
- All data is stored locally in your browser
- Weather API calls are made directly from your browser
- No tracking or analytics

## 📝 Code Comments

The code includes extensive comments explaining:
- Component purposes
- Function behavior
- API integration logic
- LocalStorage operations
- Styling decisions

## 🚀 Performance Tips

1. **Lazy Load Components**: Large forecast arrays are limited to 5 items
2. **Image Optimization**: Uses emoji instead of image files
3. **CSS Optimization**: Tailwind CSS purges unused styles in production
4. **API Caching**: Recent searches cache results

## 🤝 Contributing

Feel free to fork, modify, and improve this project. Some ideas:
- Add more weather details (UV index, air quality)
- Implement weather alerts
- Add map integration
- Support multiple languages
- Add weather history charts
- Mobile app version with React Native

## 📄 License

This project is open source and available under the MIT License.

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useEffect)
- Component composition
- State management
- API integration with Axios
- Tailwind CSS styling
- CSS animations
- LocalStorage usage
- Error handling
- Loading states

## 🐞 Known Limitations

- Free API tier has rate limits (calls per minute)
- Weather data updates every hour
- Some weather conditions may show generic icons
- Historical weather data not available on free tier

## ✨ Future Enhancements

Potential features for v2.0:
- Weather alerts and notifications
- Air quality index (AQI)
- UV index display
- Pollen information
- Weather history charts
- Multi-language support
- Geolocation/GPS support
- Weather comparison between cities
- Social sharing features

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Check the browser console for errors
4. Verify your API key and internet connection

## 🎉 Enjoy!

Thank you for using Weather Dashboard! We hope you enjoy using it as much as we enjoyed building it.

---

**Developed with ❤️ using React and Tailwind CSS**
