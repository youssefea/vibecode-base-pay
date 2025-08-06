/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'mono': ['ui-monospace', 'SFMono-Regular', 'Monaco', 'Consolas', 'monospace'],
        'pixel': ['Courier', 'monospace'],
      },
      colors: {
        'neon-cyan': '#00ffff',
        'neon-pink': '#ff00ff',
        'neon-green': '#00ff00',
        'dark-bg': '#0a0a0a',
        'pixel-gray': '#1a1a1a',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pixel-blink': 'pixelBlink 1s infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px cyan, 0 0 10px cyan, 0 0 15px cyan' },
          '100%': { boxShadow: '0 0 10px cyan, 0 0 20px cyan, 0 0 30px cyan' }
        },
        pixelBlink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0.3' }
        }
      },
      backgroundImage: {
        'pixel-grid': 'repeating-conic-gradient(from 0deg at 1px 1px, transparent 0deg 90deg, rgba(0,255,255,0.1) 90deg 180deg)',
      }
    },
  },
  plugins: [],
}