/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        background: '#0a0a0b',
        surface: '#121214',
        surfaceHighlight: '#1c1c1f',
        primary: '#3b82f6', // bright blue
        secondary: '#8b5cf6', // violet
        accent: '#f43f5e', // rose
        text: '#ededed',
        textMuted: '#a1a1aa',
      }
    },
  },
  plugins: [],
}
