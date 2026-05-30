/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'emerald-green': '#34D399', // A vibrant green for accents
        'forest-green': '#10B981',  // A deeper green for primary elements
        'mint-green': '#D1FAE5',    // A light green for backgrounds/highlights
        'brand': '#10B981',         // Primary brand color
        'accent': '#34D399',        // Secondary accent color
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}