/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        academic: {
          background: '#FFF4F1',
          ivory: '#FCF9F8',
          blush: '#FFDAD5',
          pastel: '#FFF0ED',
          rose: '#F7CCD1',
          'deep-rose': '#892D23',
          ink: '#1C1B1B',
          muted: '#56423F',
          border: '#DDC0BC',
          card: '#FCF9F8',
          sidebar: '#2C1419',
          'sidebar-border': '#E6BCC1',
          navy: '#313030',
          'hero-blue': '#634449',
          blue: '#7D5C60',
          cyan: '#FFEFEC',
          'blue-light': '#FFB4A9',
          warning: '#8A726E',
          yellow: '#FFE4DE',
          lavender: '#FFD9DD',
          magenta: '#A94438',
        },
      },
      fontFamily: {
        sans: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"EB Garamond"', 'Georgia', 'ui-serif', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(135, 57, 78, 0.10)',
        glass: '0 28px 80px rgba(135, 57, 78, 0.15)',
      },
    },
  },
  plugins: [],
};
