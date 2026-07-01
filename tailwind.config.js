/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        amathyst: {
          50: '#f3f0ff',
          100: '#e9e3ff',
          200: '#d4caff',
          300: '#b5a3ff',
          400: '#9173ff',
          500: '#7c4dff',
          600: '#6c2bd9',
          700: '#5a1db3',
          800: '#4a1991',
          900: '#3d1775',
          950: '#1e0a3d',
        },
        luxury: {
          gold: '#D4AF37',
          silver: '#C0C0C0',
          cream: '#FFF8F0',
          ink: '#0A0A0A',
          charcoal: '#1A1A1A',
          onyx: '#2A2A2A',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(4rem, 10vw, 10rem)', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(3rem, 7vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(2rem, 5vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
        'scale-in': 'scaleIn 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
        'reveal': 'reveal 1.2s cubic-bezier(0.25, 1, 0.5, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        reveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
      },
    },
  },
  plugins: [],
};
