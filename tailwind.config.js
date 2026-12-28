/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101B55',
          light: '#1B2A73',
          deep: '#0B1340',
        },
        royal: {
          DEFAULT: '#203A91',
          light: '#2C4BB0',
          deep: '#182F7A',
        },
        sapphire: {
          DEFAULT: '#315BC4',
          light: '#4E76D6',
          deep: '#26489E',
        },
        gold: {
          DEFAULT: '#D4AF63',
          light: '#E2C68C',
          deep: '#B8944A',
        },
        lavender: {
          DEFAULT: '#F1F3FF',
          dim: '#E4E8FA',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 40px -12px rgba(16, 27, 85, 0.18)',
        cardHover: '0 24px 60px -16px rgba(16, 27, 85, 0.32)',
        glass: '0 8px 32px rgba(11, 19, 64, 0.35)',
      },
      backgroundImage: {
        'hero-overlay': 'linear-gradient(135deg, rgba(11,19,64,0.92) 0%, rgba(16,27,85,0.82) 45%, rgba(32,58,145,0.65) 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF63 0%, #E2C68C 50%, #B8944A 100%)',
        'sapphire-gradient': 'linear-gradient(135deg, #101B55 0%, #203A91 55%, #315BC4 100%)',
      },
    },
  },
  plugins: [],
};
