/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#1e293b',    // slate-800
        secondary: '#0f172a',  // slate-900
        accent: '#f59e0b',     // amber-500
        light: '#e2e8f0',      // slate-200
      },
    },
  },
  plugins: [],
}