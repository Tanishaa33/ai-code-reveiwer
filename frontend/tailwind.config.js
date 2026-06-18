/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        themeBg: '#fcfbfa',       // Soft off-white canvas backdrop
        themeCard: '#f7f4eb',     // Warm cream structural container blocks
        themeGrayEditor: '#e3dfd5' // The signature soft gray code workspace accent
      }
    },
  },
  plugins: [],
}