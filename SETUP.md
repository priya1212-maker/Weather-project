# 🚀 Weather Dashboard - Setup Guide

Complete step-by-step instructions to get the Weather Dashboard running on your system.

## Prerequisites

Before you start, ensure you have:
- **Node.js** v14 or higher ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn**
- A text editor or IDE (VS Code recommended)
- Internet connection to download packages

## Step 1: Verify Node.js Installation

Open your terminal/command prompt and check if Node.js and npm are installed:

```bash
node --version
npm --version
```

You should see version numbers for both commands. If not, install Node.js from the link above.

## Step 2: Navigate to Project Directory

```bash
cd "Weather app project"
```

## Step 3: Get an OpenWeather API Key (Optional but Recommended)

1. Visit: https://openweathermap.org/api
2. Click on "Sign Up" and create a free account
3. Go to your account dashboard
4. Click on "API keys" tab
5. Copy your default API key
6. Create a file named `.env.local` in your project root directory
7. Add the following line:
   ```
   REACT_APP_WEATHER_API_KEY=your_api_key_here
   ```
   Replace `your_api_key_here` with your actual API key

**Note**: If you don't have an API key, the app will still work with dummy data so you can test the UI!

## Step 4: Install Dependencies

Install all required packages:

```bash
npm install
```

This will download and install all dependencies listed in `package.json`. It may take 2-5 minutes depending on your internet speed.

## Step 5: Start the Development Server

Start the app in development mode:

```bash
npm start
```

The app will automatically open in your default browser at `http://localhost:3000`. If it doesn't, manually open this URL in your browser.

You should see:
- Weather Dashboard navbar at the top
- A search bar in the center
- Loading spinner or weather data for the default city (London)

## Step 6: Test the App

### Test Search Functionality
1. Click on the search bar
2. Type a city name (e.g., "New York", "Tokyo", "Paris")
3. Click the Search button or press Enter
4. You should see the weather for that city

### Test Dark Mode
1. Click the moon icon (☀️/🌙) in the navbar
2. The entire app theme should switch between light and dark modes

### Test Temperature Units
1. Search for a city
2. Click "Celsius °C" or "Fahrenheit °F" button at the bottom
3. Temperature values should update accordingly

### Test Favorites
1. Search for a city
2. Click the star (☆) on the weather card to add to favorites
3. The star should fill (⭐) indicating it's favorited
4. A "Favorite Cities" section should appear
5. Click on a favorite city to load its weather

### Test Recent Searches
1. Search for multiple cities
2. Click the search bar without typing
3. Recent searches should appear as a dropdown list
4. Click any recent search to quickly load that city

## Step 7: Build for Production

When you're ready to deploy, create an optimized production build:

```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

### Deploy to Free Hosting Services:

#### Option 1: Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### Option 2: Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

#### Option 3: Deploy to GitHub Pages
1. Create a GitHub repository
2. Push your code
3. Enable GitHub Pages in repository settings
4. Choose `main` branch and `/build` folder

## Troubleshooting

### Issue: npm command not found
**Solution**: Install Node.js from https://nodejs.org/

### Issue: Port 3000 already in use
**Solution**: 
```bash
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000

# Then kill the process or use a different port:
PORT=3001 npm start
```

### Issue: Cannot find module errors
**Solution**: Delete `node_modules` folder and `package-lock.json`, then reinstall:
```bash
rmdir /s node_modules  (Windows) or rm -rf node_modules (Mac/Linux)
del package-lock.json  (Windows) or rm package-lock.json (Mac/Linux)
npm install
```

### Issue: API key not working
1. Verify the API key is correct
2. Check if it has permissions for "Current weather data" and "5-day forecast"
3. Wait 10 minutes after creating the key (sometimes takes time to activate)
4. Check if you're within the free tier limits

### Issue: Weather data not loading but no error
**Solution**: Check browser console (F12 → Console tab) for error messages

## File Structure After Setup

```
Weather app project/
├── node_modules/          # All installed packages (created after npm install)
├── public/
│   └── index.html
├── src/
│   ├── components/        # All React components
│   ├── pages/
│   ├── services/
│   ├── App.js
│   ├── index.js
│   └── index.css
├── .env.local            # Your API key (create this file)
├── .gitignore
├── package.json
├── package-lock.json     # Created after npm install
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Development Tips

### Hot Reload
The app automatically reloads when you save changes to files. You don't need to manually restart the server.

### Debug in Browser
1. Open Developer Tools (F12)
2. Use Console tab to see logs
3. Use React Developer Tools extension for better debugging

### Environment Variables
To add more environment variables:
1. Add them to `.env.local` with `REACT_APP_` prefix
2. Access them in code with `process.env.REACT_APP_YOUR_VARIABLE`
3. Restart dev server after adding new variables

### Testing with Different Cities
Try these cities to see different weather conditions:
- **Sunny**: Dubai, Phoenix, Cairo
- **Rainy**: Mumbai, Seattle, London
- **Snowy**: New York, Berlin, Toronto
- **Clear Sky**: Sydney, Los Angeles, Barcelona

## Next Steps

1. **Customize Colors**: Edit `tailwind.config.js`
2. **Change Default City**: Edit `src/pages/Home.js` line ~70
3. **Add More Features**: Check the README.md for future enhancement ideas
4. **Deploy**: Use Vercel, Netlify, or GitHub Pages (see Step 7)

## Keyboard Shortcuts

- `Ctrl/Cmd + C`: Stop the development server
- `F12`: Open browser DevTools
- `Ctrl/Cmd + Shift + Delete`: Clear browser LocalStorage (to reset preferences)

## Performance Testing

To check app performance:
1. Open DevTools (F12)
2. Go to Network tab to see API requests
3. Go to Performance tab to check loading times
4. Go to Lighthouse tab for site audit

## Common Ports

If port 3000 is busy, React will automatically try:
- 3001
- 3002
- 3003
etc.

## Getting Help

If you encounter issues:
1. Check the Troubleshooting section above
2. Review error messages in browser console (F12)
3. Check the README.md file
4. Verify your API key (if using one)
5. Try restarting the development server

## Success Checklist

- [ ] Node.js installed
- [ ] Project directory accessible
- [ ] `npm install` completed successfully
- [ ] `.env.local` file created (optional)
- [ ] `npm start` runs without errors
- [ ] App opens in browser at localhost:3000
- [ ] Can search for a city
- [ ] Can toggle dark mode
- [ ] Can change temperature units
- [ ] Can add cities to favorites

## 🎉 You're All Set!

Congratulations! Your Weather Dashboard is now running. Start exploring and enjoy using the app!

---

**Need more help?** Check the README.md file or the code comments for more detailed information.
