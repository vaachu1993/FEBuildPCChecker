/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        sans: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#F5C542',
          50: '#FEF9E7',
          100: '#FDF3D0',
          200: '#FBE8A3',
          300: '#F9DC75',
          400: '#F7D148',
          500: '#F5C542',
          600: '#D4A634',
          700: '#A68228',
          800: '#785E1D',
          900: '#4A3A11',
        },
      },
    },
  },
  plugins: [],
}
