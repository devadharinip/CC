/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f6fb',
          100: '#e7ecf5',
          200: '#c5d3e8',
          300: '#9aafd6',
          400: '#6a86bf',
          500: '#4767a8',
          600: '#35508c',
          700: '#2b4071',
          800: '#22335a',
          900: '#16233f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
