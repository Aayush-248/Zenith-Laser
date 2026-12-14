/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
    '../shared-ui/src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#0E4D47',
          'green-dark': '#083A35',
          gold: '#8C6A1F',
        },
      },
    },
  },
  plugins: [],
};

