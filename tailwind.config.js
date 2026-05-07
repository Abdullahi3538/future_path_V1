import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#003366',
          'blue-dark': '#001f40',
          gold: '#C8A84B',
          cream: '#f8f6f1',
          border: '#e5e0d5',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        card: '0 6px 18px rgba(0, 34, 68, 0.08)',
        'card-lg': '0 14px 40px rgba(0, 34, 68, 0.12)',
        glow: '0 10px 28px rgba(200, 168, 75, 0.28)',
        'glow-lg': '0 14px 34px rgba(200, 168, 75, 0.38)',
      },
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.45s ease both',
        'fade-in': 'fade-in 0.35s ease both',
      },
    },
  },
  plugins: [forms],
};
