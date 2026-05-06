/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Dark theme base
        void:    '#0a0a0f',
        ink:     '#111118',
        dusk:    '#1a1a26',
        slate:   '#252535',
        mist:    '#32324a',
        // Accent — warm amber/gold
        glow:    '#c9a84c',
        shine:   '#e8c97a',
        ember:   '#f0d9a0',
        // Soft accents
        sage:    '#6b9f7a',
        rose:    '#c97a8c',
        sky:     '#7a9fc9',
        // Text
        chalk:   '#e8e8f0',
        fog:     '#9090b0',
        ghost:   '#4a4a65',
      },
      animation: {
        'fade-in':    'fadeIn 0.4s ease-out',
        'slide-up':   'slideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-in':   'slideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'scale-in':   'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'shimmer':    'shimmer 2s linear infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'ring-fill':  'ringFill 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn:    { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp:   { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideIn:   { from: { opacity: 0, transform: 'translateX(30px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        scaleIn:   { from: { opacity: 0, transform: 'scale(0.9)' }, to: { opacity: 1, transform: 'scale(1)' } },
        shimmer:   { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        pulseSoft: { '0%,100%': { opacity: 0.6 }, '50%': { opacity: 1 } },
        ringFill:  { from: { strokeDashoffset: '283' }, to: { strokeDashoffset: 'var(--target-offset)' } },
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(201,168,76,0.15)',
        'glow':    '0 0 30px rgba(201,168,76,0.2)',
        'glass':   '0 8px 32px rgba(0,0,0,0.4)',
        'panel':   '0 2px 20px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}
