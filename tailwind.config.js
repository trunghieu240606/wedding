/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0B0B0C',
          soft: '#121214',
          card: '#161619',
        },
        burgundy: {
          DEFAULT: '#3A0711',
          deep: '#1E0308',
          glow: '#580C1B',
        },
        cream: {
          DEFAULT: '#F7F4EF',
          warm: '#EDE7DD',
          ink: '#1C1917',
          muted: '#615851',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3E5AB',
          dark: '#9A7B1C',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        goldGlow: '0 0 35px -8px rgba(212, 175, 55, 0.35)',
        cinema: '0 28px 70px -20px rgba(0, 0, 0, 0.78)',
        editorialLight: '0 22px 50px -18px rgba(28, 25, 23, 0.14)',
      },
      keyframes: {
        spinVinyl: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        radarPing: {
          '0%': { transform: 'scale(0.65)', opacity: '0.9' },
          '80%, 100%': { transform: 'scale(2.6)', opacity: '0' },
        },
        shimmerSweep: {
          '0%': { transform: 'translateX(-140%) skewX(-22deg)' },
          '100%': { transform: 'translateX(250%) skewX(-22deg)' },
        },
      },
      animation: {
        'spin-vinyl': 'spinVinyl 8s linear infinite',
        'radar-ping': 'radarPing 2.6s cubic-bezier(0, 0, 0.2, 1) infinite',
        'shimmer-sweep': 'shimmerSweep 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
