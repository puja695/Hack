/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pastelBg: '#f7f8fc', // patient-friendly background
        pastelCard: '#fff7f8',
        therapistBlue: '#e8f1ff'
      }
    },
  },
  plugins: [],
}
