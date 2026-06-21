/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: '#7B2D3E',
        rose: '#C4778A',
        blush: '#F2D9DF',
        cream: '#FDF6F0',
        charcoal: '#1A1A1A',
        gold: '#C9A96E',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        logo: ['"Great Vibes"', '"Pinyon Script"', 'cursive'],
      },
      backgroundImage: {
        'rose-gradient': 'linear-gradient(135deg, #F2D9DF 0%, #FDF6F0 50%, #ffe3ea 100%)',
      }
    },
  },
  plugins: [],
}
