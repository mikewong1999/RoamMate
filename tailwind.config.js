/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F7F4EB',
          primary: '#8DBA5E',
          secondary: '#B89060',
          text: '#5D574F',
          shadow: '#E0E5D5',
        }
      },
    },
  },
  plugins: [],
}