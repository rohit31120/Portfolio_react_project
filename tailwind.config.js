/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          light: '#3B82F6',
          dark: '#1D4ED8',
        },
        secondary: {
          DEFAULT: '#38BDF8',
          light: '#7DD3FC',
          dark: '#0EA5E9',
        },
        background: {
          DEFAULT: '#0F172A',
          light: '#F8FAFC',
        },
        card: {
          DEFAULT: '#1E293B',
          light: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#22C55E',
          light: '#4ADE80',
        },
        muted: {
          DEFAULT: '#94A3B8',
          light: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.25), transparent 60%)',
      },
      boxShadow: {
        card: '0 4px 30px rgba(0, 0, 0, 0.25)',
        glow: '0 0 40px rgba(37, 99, 235, 0.35)',
        'glow-sm': '0 0 20px rgba(56, 189, 248, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'blob': 'blob 12s infinite',
        'gradient-x': 'gradientX 6s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
