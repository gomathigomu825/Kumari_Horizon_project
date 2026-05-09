/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B35', // Sunrise Orange
          light: '#ff855c',
          dark: '#e6511b',
        },
        secondary: {
          DEFAULT: '#2D6A4F', // Forest Green
          light: '#40916c',
          dark: '#1b4332',
        },
        accent: {
          DEFAULT: '#0077B6', // Ocean Blue
          light: '#0096c7',
          dark: '#023e8a',
        },
        background: {
          light: '#f8fafc',
          dark: '#0f172a',
        },
        slate: {
          850: '#1e293b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Outfit', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s infinite',
        'shimmer': 'shimmer 3s infinite',
        'gradient': 'gradient 10s ease infinite',
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      }
    },
  },
  plugins: [],
}
