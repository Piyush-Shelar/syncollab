/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        corporate: {
          dark: '#0f172a', // deep navy
          navy: '#1e293b', // slate/navy elements
          blue: '#2563eb', // primary corporate blue
          lightBlue: '#eff6ff', // soft light blue background
          accent: '#3b82f6', // secondary blue accent
        }
      }
    },
  },
  plugins: [],
}
