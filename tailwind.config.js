/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1F1A',
        secondary: '#2A3129',
        accent: '#5C7F5E',
        'accent-dark': '#4A6B4C',
        surface: '#2A3129',
        border: 'rgba(255, 255, 255, 0.08)',
        text: '#E8EAE6',
        'text-muted': '#9BA39C',
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 8px 32px rgba(92, 127, 94, 0.15)',
        'button': '0 2px 12px rgba(92, 127, 94, 0.3)',
        'button-hover': '0 4px 16px rgba(92, 127, 94, 0.4)',
      },
      backdropBlur: {
        'md': '12px',
      },
    },
  },
  plugins: [],
}
