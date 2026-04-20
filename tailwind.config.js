/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6DD5ED',
        secondary: '#2C8F8F',
        accent: '#15C784',
      },
    },
  },
  plugins: [],
}
