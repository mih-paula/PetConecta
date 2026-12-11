/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1E3354',
          cream: '#FFF9EB',
          orange: '#F97316',
          lightorange: '#FED7AA',
          hoverorange: '#EA580C',
          border: '#D1C4B0',
          green: '#22C55E',
          red: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
