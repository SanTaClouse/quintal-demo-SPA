/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50:  '#faf8f4',
          100: '#f5f0e8',
          200: '#ede3d0',
          300: '#dfd0b4',
          400: '#cdb892',
          500: '#bda070',
        },
        olive: {
          50:  '#f4f6f0',
          100: '#e4eadb',
          200: '#c9d5ba',
          300: '#a8ba90',
          400: '#849e67',
          500: '#65824a',
          600: '#4d6537',
          700: '#3c4f2b',
          800: '#2e3c21',
          900: '#212b18',
        },
        wood: {
          50:  '#f8f3ee',
          100: '#ede1d3',
          200: '#d9c0a6',
          300: '#c49976',
          400: '#b07a50',
          500: '#8c5e38',
          600: '#6e482b',
          700: '#533620',
          800: '#3a2516',
          900: '#251710',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Georgia', 'Cambria', 'serif'],
      },
      boxShadow: {
        'card': '0 2px 16px 0 rgba(60,40,10,0.08)',
        'card-hover': '0 8px 32px 0 rgba(60,40,10,0.16)',
      },
    },
  },
  plugins: [],
}
