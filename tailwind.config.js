/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1B3A6B',
        accent: '#F5A623',
        dark: '#0D1B2A',
        muted: '#64748B',
        surface: '#F5F7FA',
        border: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 16px rgba(13, 27, 42, 0.07)',
        card: '0 8px 32px rgba(13, 27, 42, 0.13)',
        glow: '0 0 40px rgba(27, 58, 107, 0.18)',
      },
    },
  },
  plugins: [],
};
