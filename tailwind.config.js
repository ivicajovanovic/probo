/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    fontFamily: {
      sans: ['Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
    },
    extend: {
      colors: {
        cream: '#F5F3EE',
        ink: '#1A1A1A',
        'accent-red': '#E63946',
        mute: '#888888',
      },
    },
  },
  plugins: [],
};
