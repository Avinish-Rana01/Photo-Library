/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        script: ['Dancing Script', 'cursive'],
      },
      colors: {
        brand: {
          50:  '#f0f7f2',
          100: '#dceddf',
          200: '#bbdcc2',
          300: '#8ec49a',
          400: '#5da671',
          500: '#3a7d44',   // Celebrare primary green
          600: '#2d6a4f',   // darker green (nav/banner)
          700: '#1e4d38',
          800: '#163827',
          900: '#0e2419',
        },
        celebrare: {
          banner: '#3a7d44',   // top bar green
          nav:    '#2d6a4f',   // nav link green
          accent: '#52b788',   // lighter accent green
          gold:   '#c9a84c',   // warm gold for accents
          warm:   '#f9f5f0',   // warm off-white background
          card:   '#ffffff',
          border: '#e8f0eb',   // very light green-tinted border
          text:   '#3d3d3d',   // body text
          muted:  '#7a8b7e',   // muted/secondary text
          heading:'#2c2c2c',   // heading gray
        },
      },
      boxShadow: {
        'card': '0 2px 12px rgba(58, 125, 68, 0.08)',
        'card-hover': '0 8px 30px rgba(58, 125, 68, 0.15)',
        'nav': '0 1px 8px rgba(0,0,0,0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'heart-pop': 'heartPop 0.3s ease-out',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        heartPop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.5)' },
          '100%': { transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
