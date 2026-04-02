# ⚡ Quick Start Guide

Get the Weather Dashboard running in 3 simple steps!

## Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd "Weather app project"
npm install
```

### Step 2: Start the App
```bash
npm start
```

The app will automatically open at `http://localhost:3000`

### Step 3: (Optional) Add API Key

For real weather data with your own API key:

1. Get a free key from: https://openweathermap.org/api
2. Create `.env.local` file in project root
3. Add: `REACT_APP_WEATHER_API_KEY=your_key_here`
4. Restart the app

**Without API key?** The app uses dummy data - perfect for testing the UI!

---

## What You'll See

✅ Beautiful weather dashboard  
✅ City search functionality  
✅ 5-day forecast  
✅ Hourly weather breakdown  
✅ Dark/Light mode toggle  
✅ Temperature unit switcher  
✅ Favorite cities  
✅ Recent searches  

---

## Test It

Try searching these cities:
- **London** (default)
- **New York**
- **Tokyo**
- **Paris**
- **Dubai**

---

## Commands

| Command | What it does |
|---------|------------|
| `npm start` | Start development server (http://localhost:3000) |
| `npm build` | Create optimized production build |
| `npm test` | Run tests |
| `Ctrl+C` | Stop the server |

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `F12` | Open Developer Tools |
| `Ctrl+Shift+Delete` | Clear browser storage & cache |
| `Ctrl+R` | Reload page |

---

## Features Included

- ⭐ Current weather display
- 🌡️ Temperature toggle (°C / °F)
- 🌙 Dark mode
- 🔍 City search
- 📍 Favorite cities
- ⏰ Recent searches
- 📊 5-day forecast
- ⏱️ 24-hour forecast
- 📱 Mobile responsive
- 🎨 Premium UI design

---

## Project Structure

```
src/
├── components/      # React components (Navbar, SearchBar, etc)
├── pages/          # Page components (Home)
├── services/       # API calls (weatherApi.js)
├── App.js          # Main app component
└── index.js        # React entry point
```

---

## Browser Support

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- Mobile browsers ✅

---

## Stuck?

1. **Port 3000 in use?**
   ```bash
   PORT=3001 npm start
   ```

2. **Module not found?**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Changes not showing?**
   - Hard refresh: `Ctrl+Shift+R` (or `Cmd+Shift+R`)
   - Check browser console: `F12`

---

## Next Steps

- Edit colors: `tailwind.config.js`
- Change default city: `src/pages/Home.js`
- Deploy: See README.md
- Customize: Check code comments

---

## Need Help?

- **Full Setup Guide**: See `SETUP.md`
- **Full Documentation**: See `README.md`
- **Code Comments**: Check `.js` files
- **Browser Console**: Press `F12`

---

## Enjoy! 🎉

Your modern weather dashboard is ready. Happy coding! ☀️
