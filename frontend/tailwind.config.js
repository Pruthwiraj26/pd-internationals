/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B192C', // Deep Navy Blue
          light: '#142847',
          dark: '#050D18',
        },
        secondary: {
          DEFAULT: '#1E3E62', // Royal Navy Blue
          light: '#285382',
          dark: '#142B45',
        },
        gold: {
          DEFAULT: '#D4AF37', // Premium Gold
          light: '#E6C655',
          dark: '#B08E22',
        },
        accent: {
          DEFAULT: '#E6A100', // Gold/Amber accent
        },
        corporate: {
          slate: '#F8FAFC',   // Clean background grey
          neutral: '#64748B',  // Muted text grey
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.6s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 15px rgba(212, 175, 55, 0.4)' },
          '50%': { opacity: '1', boxShadow: '0 0 25px rgba(212, 175, 55, 0.8)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
