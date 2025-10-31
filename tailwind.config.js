/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#0B1F4D', // deep blue
          800: '#112a63'
        },
        tealish: '#0fb9b1',
        gold: '#f59e0b'
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        card: '0 6px 24px rgba(16, 24, 40, 0.06)'
      }
    }
  },
  plugins: []
}


