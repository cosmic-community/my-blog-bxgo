/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Fraunces', 'serif'],
      },
      colors: {
        ocean: {
          50: '#effafc', 100: '#d6f1f7', 200: '#b0e2ef', 500: '#1f9bbd',
          600: '#157da0', 700: '#146482', 900: '#0f3c52',
        },
        sand: { 50: '#fbf8f3', 200: '#eee3d0' },
        coral: { 500: '#f2694b', 600: '#dc5033' },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};