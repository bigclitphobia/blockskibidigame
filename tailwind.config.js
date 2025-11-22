/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        minecraft: {
          dark: '#1a1a1a',
          darker: '#0d0d0d',
          stone: '#7a7a7a',
          wood: '#8B4513',
          dirt: '#6B4423',
          grass: '#5a8c3a',
          gold: '#FFAA00',
          emerald: '#50C878',
          diamond: '#5DADE2',
          redstone: '#CC0000',
          coal: '#333333',
          iron: '#D8D8D8',
          lava: '#FF6600',
          water: '#3366FF',
        }
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
        'glow': 'glow 2s ease-in-out infinite',
        'bounce-soft': 'bounce-soft 2s ease-in-out infinite',
        'flicker': 'flicker 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(80, 200, 120, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(80, 200, 120, 1)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
      },
      boxShadow: {
        'pixel': '4px 4px 0px rgba(0, 0, 0, 0.5)',
        'pixel-lg': '8px 8px 0px rgba(0, 0, 0, 0.5)',
        'glow-green': '0 0 20px rgba(80, 200, 120, 0.6)',
        'glow-gold': '0 0 20px rgba(255, 170, 0, 0.6)',
      }
    },
  },
  plugins: [],
}
