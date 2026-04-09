/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        virtuosa: {
          pink: '#D81B60', // Rosa da fachada
          dark: '#111827', // Preto premium
          gold: '#D4AF37'  // Dourado para detalhes
        }
      }
    },
  },
  plugins: [],
}