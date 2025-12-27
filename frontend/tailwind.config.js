/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Sans"', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        ink: '#0f172a',
        smoke: '#1f2937',
        fog: '#e5e7eb',
        accent: '#1d4ed8',
        accentSoft: '#e0e7ff',
        success: '#16a34a',
        warning: '#eab308',
      },
      boxShadow: {
        card: '0 14px 40px -24px rgba(15, 23, 42, 0.55)',
      },
    },
  },
  plugins: [],
};
