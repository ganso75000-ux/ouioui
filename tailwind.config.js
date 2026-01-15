/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brisanceBlue: '#00BFFF', // 🔵 ta couleur personnalisée
      },
    },
  },
  plugins: [],
}

