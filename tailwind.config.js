/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#F2ECE1',
        bg: '#14120F',
        surface: '#1D1A15',
        surface2: '#242019',
        gold: '#C6A15B',
        goldsoft: '#8B7648',
      },
    },
  },
  plugins: [],
};
