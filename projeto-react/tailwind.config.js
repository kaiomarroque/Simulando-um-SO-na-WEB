/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'marrom-premium': '#1a1412',
        'marrom-claro': '#d4a373',
      }
    },
  },
  plugins: [],
}