# 🔧 Advanced Troubleshooting Guide

Solutions for common issues and advanced problems.

## 🚨 Common Issues & Solutions

### Issue: "npm: command not found"

**Problem**: npm is not installed or not in system PATH

**Solutions**:
1. Install Node.js from https://nodejs.org/
2. Restart your terminal after installation
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```
4. If still not working, add Node to PATH:
   - **Windows**: Node installer should add it automatically, try restarting computer
   - **Mac**: Use Homebrew: `brew install node`
   - **Linux**: Use package manager: `sudo apt-get install nodejs npm`

---

### Issue: "Port 3000 is already in use"

**Problem**: Another application is using port 3000

**Solution 1 - Use Different Port**:
```bash
PORT=3001 npm start    # Use port 3001
PORT=3002 npm start    # Use port 3002
```

**Solution 2 - Kill Process Using Port 3000**:

**Windows**:
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual ID)
taskkill /PID <PID> /F

# Then start app
npm start
```

**Mac/Linux**:
```bash
# Find and kill process
lsof -i :3000
kill -9 <PID>

# Then start app
npm start
```

---

### Issue: "Cannot find module" errors

**Problem**: Node modules not installed or corrupted

**Solutions**:

**Option 1 - Clean reinstall**:
```bash
# Remove node_modules and lock file
rm -rf node_modules package-lock.json
# or on Windows:
rmdir /s node_modules & del package-lock.json

# Reinstall
npm install

# Start
npm start
```

**Option 2 - Install specific module**:
```bash
# If specific module is missing
npm install axios
npm install react-icons
npm install recharts
```

**Option 3 - Clear npm cache**:
```bash
npm cache clean --force
npm install
```

---

### Issue: "API Key not working"

**Problem**: Weather API requests fail even with key

**Causes & Solutions**:

1. **Wrong API Key Format**
   - Verify key in `.env.local`:
     ```
     REACT_APP_WEATHER_API_KEY=abc123def456...
     ```
   - No quotes needed
   - No spaces around =

2. **API Key Not Activated**
   - Just created key? Wait 10-15 minutes
   - Go back to OpenWeatherMap dashboard
   - Verify key shows as "Active"

3. **API Key Permissions Missing**
   - Log into OpenWeatherMap
   - Check if "Current weather data" is enabled
   - Check if "5-day forecast" is enabled
   - Subscribe to APIs if needed

4. **Free Tier Limits Exceeded**
   - Free tier: 60 calls/minute
   - Wait a few minutes and try again
   - Check API calls stats in dashboard

5. **Restart Required**
   - Changes to `.env.local` require restart:
     ```bash
     # Stop server (Ctrl+C)
     # Then restart
     npm start
     ```

**Verify API Key is Loaded**:
1. Open DevTools (F12)
2. Console tab
3. Type: `process.env.REACT_APP_WEATHER_API_KEY`
4. Should show your key, not "your_api_key_here"

---

### Issue: "Dark mode not working after refresh"

**Problem**: Dark mode preference not persisting

**Solutions**:

1. **Clear Browser Storage**:
   - Press `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
   - Clear cookies and cached files
   - Refresh page

2. **Check LocalStorage**:
   ```javascript
   // In Console (F12):
   localStorage.getItem('darkMode')
   // Should return: true or false
   ```

3. **Check JavaScript Enabled**:
   - Make sure JavaScript is enabled in browser
   - Settings → Privacy & Security → JavaScript

4. **Try Incognito Window**:
   - Open app in incognito/private mode
   - Test dark mode
   - If works, issue is with browser cache

5. **Disable Browser Extensions**:
   - Temporarily disable extensions
   - Some extensions interfere with localStorage

---

### Issue: "Recent searches not saving"

**Problem**: Recent search list disappears after refresh

**Check LocalStorage**:
```javascript
// In Console (F12):
alert(localStorage.getItem('recentSearches'))
// Should show: ["London","New York",...]
```

**Solutions**:

1. **Check Storage Space**:
   ```javascript
   // Check how much storage used
   console.log(new Blob(Object.values(localStorage)).size)
   ```

2. **Clear Storage**:
   ```javascript
   localStorage.clear()
   // Then refresh page
   ```

3. **Check Quota Exceeded**:
   - Each browser has ~5-10MB quota
   - If exceeded, clear old data
   - Or use different browser

---

### Issue: "Styles not loading (blank page / broken CSS)"

**Problem**: App loads but CSS is missing

**Solutions**:

1. **Rebuild Tailwind CSS**:
   ```bash
   npm install
   npm start
   ```

2. **Clear CSS Cache**:
   ```bash
   # Delete cache and rebuild
   rm -rf build node_modules/.cache
   npm start
   ```

3. **Check Tailwind Config**:
   - Verify `tailwind.config.js` exists
   - Check `src/index.css` has Tailwind imports:
     ```css
     @tailwind base;
     @tailwind components;
     @tailwind utilities;
     ```

4. **Hard Refresh**:
   - `Ctrl+Shift+R` (Windows)
   - `Cmd+Shift+R` (Mac)

---

### Issue: "Search returns empty results"

**Problem**: Searching for valid city returns no data

**Solutions**:

1. **Check API Key** (if using real API):
   - Verify key is present and valid
   - Wait if just added (takes 10-15 minutes)

2. **Check City Name Spelling**:
   - Try exact spelling
   - Try without special characters: "New York" not "New-York"
   - Try English spelling for non-English cities

3. **Check Internet Connection**:
   - Test: https://api.openweathermap.org
   - Should show API response

4. **Check Browser Console**:
   - F12 → Console tab
   - Look for error messages
   - Check Network tab for failed requests

5. **Test Different Cities**:
   ```
   London
   Paris
   Tokyo
   New York
   ```

---

### Issue: "App crashes when searching"

**Problem**: App freezes or crashes during search

**Solutions**:

1. **Check Console for Errors**:
   - F12 → Console
   - Look for red error messages
   - Copy exact error message

2. **Check JavaScript Issues**:
   - May be a syntax error
   - Try restarting dev server:
     ```bash
     Ctrl+C  # Stop server
     npm start
     ```

3. **Check Component Props**:
   - Some props might be undefined
   - Check this in Console:
     ```javascript
     console.log(weather)  // Should have data
     console.log(forecast)  // Should be array
     ```

4. **Memory Issues**:
   - Too many searches cached?
   - Clear localStorage:
     ```javascript
     localStorage.clear()
     ```

---

### Issue: "Weather data seems fake/dummy"

**Problem**: Data doesn't match real weather

**Solution**: Verify you're using real API:

1. **Check if API Key is Set**:
   ```javascript
   // In Console:
   process.env.REACT_APP_WEATHER_API_KEY
   // Should NOT be "your_api_key_here"
   ```

2. **If No API Key**:
   - App uses dummy data
   - Get API key: https://openweathermap.org/api
   - Add to `.env.local`
   - Restart: `Ctrl+C` then `npm start`

3. **Check API Response**:
   - Open Network tab (F12)
   - Search for a city
   - Look for API request
   - Check response is real data

---

### Issue: "Mobile layout looks wrong"

**Problem**: App doesn't display properly on mobile

**Solutions**:

1. **Check Viewport Meta Tag**:
   - In `public/index.html`:
     ```html
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     ```

2. **Check Responsive Classes**:
   - Components use `md:`, `lg:` Tailwind classes
   - These should adjust for mobile

3. **Hard Refresh on Mobile**:
   - iOS Safari: Settings → Safari → Clear History and Website Data
   - Android Chrome: Settings → Apps → Chrome → Cache

4. **Test in DevTools**:
   - F12 → Toggle device toolbar (Ctrl+Shift+M)
   - Test different device sizes

---

### Issue: "High CPU usage / Fan running"

**Problem**: App is slow or consuming too much resources

**Solutions**:

1. **Close Unneeded Tabs/Apps**:
   - Each open app consumes resources
   - Focus on weather app tab

2. **Check for Infinite Loops**:
   - F12 → Console
   - Look for repeated logs
   - Indicates infinite loop

3. **Disable CSS Animations**:
   - Edit `src/index.css`
   - Comment out animation rules if needed

4. **Reduce Chart Updates**:
   - In `HourlyChart.js`
   - Reduce from 24 hours to 12 hours

5. **Check Browser Version**:
   - Update browser to latest
   - Clear cache
   - Disable extensions

---

## 🐛 Advanced Debugging

### Debug in VS Code

1. Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/src",
      "sourceMapPathOverride": {
        "webpack:///src/*": "${webspaceFolder}/src/*"
      }
    }
  ]
}
```

2. Set breakpoints (click line number)
3. Press F5 to start debugging
4. App opens with debugger attached

### Console Logging

Add to any component:
```javascript
console.log('Component loaded', props)
console.error('Error occurred', error)
console.warn('This might be wrong', value)
console.table(arrayOfObjects)
```

### React DevTools

1. Install: "React Developer Tools" extension
2. F12 → Components tab
3. Inspect component props and state

### Network Debugging

1. F12 → Network tab
2. Perform action (search city)
3. Look for XHR (API) requests
4. Click request to see:
   - Headers
   - Response (actual data)
   - Timing

### Performance Profiling

1. F12 → Performance tab
2. Click Record
3. Perform action
4. Stop recording
5. Analyze:
   - Long tasks
   - Rendering time
   - Component updates

---

## 🆘 When All Else Fails

1. **Complete Clean Install**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

2. **Try Different Browser**:
   - Chrome
   - Firefox
   - Safari
   - Edge

3. **Try Incognito Window**:
   - Extensions might interfere
   - Storage isolated

4. **Restart Everything**:
   - Close browser
   - Stop terminal
   - Restart terminal
   - Run `npm start` again

5. **Check System**:
   - Restart computer
   - Check disk space
   - Check internet connection

6. **Update Dependencies**:
   ```bash
   npm update
   npm install
   ```

---

## 📊 System Information for Debugging

When reporting issues, provide:

```
Node.js version: [output of: node --version]
npm version: [output of: npm --version]
OS: Windows/Mac/Linux
Browser: Chrome/Firefox/Safari/Edge
Browser version: [version number]
Error message: [exact error from console]
Steps to reproduce: [clear steps]
```

---

## 🆘 Getting Help

1. **Check Documentation**:
   - README.md
   - SETUP.md
   - QUICKSTART.md

2. **Search Online**:
   - Error message + "stackoverflow"
   - "react" + issue

3. **Check API Docs**:
   - OpenWeatherMap: https://openweathermap.org/api
   - Axios: https://axios-http.com/
   - React: https://react.dev

4. **Community**:
   - React Discord
   - Stack Overflow
   - GitHub Issues

---

**Good luck debugging! Most issues have simple solutions. Stay patient! 🚀**
