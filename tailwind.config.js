/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A2463',
          50: '#E8EDF7',
          100: '#D1DBEF',
          200: '#A3B7DF',
          300: '#7593CF',
          400: '#476FBF',
          500: '#0A2463',
          600: '#081D4F',
          700: '#06163B',
          800: '#040F27',
          900: '#020813',
        },
        accent: {
          DEFAULT: '#FB3640',
          50: '#FFF0F1',
          100: '#FFE1E3',
          200: '#FFC3C7',
          300: '#FFA5AB',
          400: '#FF878F',
          500: '#FB3640',
          600: '#E91D27',
          700: '#B7161E',
          800: '#850F15',
          900: '#53090C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}