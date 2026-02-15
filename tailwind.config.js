/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        surface: '#121212',
        border: '#2A2A2A',
        gold: '#D4AF37',
        goldDark: '#B8860B',
        success: '#1B4D3E',
        warning: '#F59E0B',
        danger: '#DC2626',
        white: '#F5F5F5',
        gray: '#A0A0A0',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
