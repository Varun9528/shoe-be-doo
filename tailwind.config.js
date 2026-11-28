/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        charcoal: '#111114',
        slateDark: '#18181B',
        warmWhite: '#FAFAFA',
        ivory: '#E4E4E7',
        champagne: '#C9B38C',
        titanium: '#A1A1AA',
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
