module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0f172a',
        'dark-card': '#1e293b',
        'light-bg': '#f8fafc',
        'light-card': '#ffffff',
      },
      animation: {
        'spin-slow': 'spin 2s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'gradient-sunny': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-cloudy': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-rainy': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-night': 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
