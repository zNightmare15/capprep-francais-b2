/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        capblue: {
          50: '#f0f8ff',
          100: '#e0f0fe',
          500: '#0070ad',
          600: '#005b8f',
          700: '#004771',
          800: '#003554',
          900: '#002238',
        },
        capcyan: {
          400: '#12abdb',
          500: '#0096c7',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

