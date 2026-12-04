/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'Rajdhani', 'Space Mono', 'monospace'],
        mono: ['Space Mono', 'JetBrains Mono', 'IBM Plex Mono', 'monospace'],
        synth: ['Orbitron', 'Rajdhani', 'monospace'],
      },
      colors: {
        synth: {
          bg: '#0a0a1a',
          bgSecondary: '#12122a',
          bgCard: '#1a1a3a',
          bgElevated: '#222244',
          border: '#2a2a5a',
          borderBright: '#3a3a7a',
          text: '#f0f0ff',
          textMuted: '#a0a0d0',
          textDim: '#606090',
          neonPink: '#ff2a6d',
          neonPinkBright: '#ff5a8d',
          neonPinkDim: '#cc2255',
          neonCyan: '#00ffff',
          neonCyanBright: '#40ffff',
          neonCyanDim: '#00cccc',
          neonPurple: '#bc13fe',
          neonPurpleBright: '#d44dff',
          neonPurpleDim: '#9900cc',
          neonBlue: '#0066ff',
          neonBlueBright: '#4d94ff',
          neonGreen: '#00ff88',
          neonGreenBright: '#4dffaa',
          neonOrange: '#ff6b00',
          neonOrangeBright: '#ff9933',
          grid: '#1a1a3a',
          gridBright: '#2a2a5a',
        },
      },
      animation: {
        'scanlines': 'scanlines 8s linear infinite',
        'flicker': 'flicker 0.15s infinite alternate',
        'grid-move': 'gridMove 20s linear infinite',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glitch': 'glitch 3s infinite',
        'glitch-text': 'glitchText 2s infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        scanlines: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100%' },
        },
        flicker: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0.7' },
        },
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '400px 400px' },
        },
        neonPulse: {
          '0%, 100%': { 
            textShadow: '0 0 5px currentColor, 0 0 10px currentColor, 0 0 20px currentColor, 0 0 40px currentColor',
            filter: 'brightness(1)',
          },
          '50%': { 
            textShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 40px currentColor, 0 0 80px currentColor',
            filter: 'brightness(1.2)',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        glitch: {
          '0%, 90%, 100%': { transform: 'translate(0)' },
          '92%': { transform: 'translate(-3px, 2px)' },
          '94%': { transform: 'translate(3px, -2px)' },
          '96%': { transform: 'translate(-2px, 3px)' },
          '98%': { transform: 'translate(2px, -3px)' },
        },
        glitchText: {
          '0%, 100%': { clipPath: 'inset(0 0 0 0)' },
          '20%': { clipPath: 'inset(10% 0 80% 0)' },
          '40%': { clipPath: 'inset(50% 0 30% 0)' },
          '60%': { clipPath: 'inset(80% 0 10% 0)' },
          '80%': { clipPath: 'inset(30% 0 60% 0)' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.05)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'scanlines-pattern': 'repeating-linear-gradient(0deg, rgba(0,0,0,0.3), rgba(0,0,0,0.3) 1px, transparent 1px, transparent 3px)',
        'grid-pattern': 'linear-gradient(rgba(0,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.05) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'neon-grid': 'linear-gradient(90deg, rgba(255,42,109,0.03) 1px, transparent 1px), linear-gradient(rgba(0,255,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '40px 40px',
        'grid-large': '80px 80px',
      },
      boxShadow: {
        'neon-pink': '0 0 5px #ff2a6d, 0 0 10px #ff2a6d, 0 0 20px #ff2a6d, 0 0 40px #ff2a6d',
        'neon-cyan': '0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 40px #00ffff',
        'neon-purple': '0 0 5px #bc13fe, 0 0 10px #bc13fe, 0 0 20px #bc13fe, 0 0 40px #bc13fe',
        'neon-blue': '0 0 5px #0066ff, 0 0 10px #0066ff, 0 0 20px #0066ff, 0 0 40px #0066ff',
        'neon-green': '0 0 5px #00ff88, 0 0 10px #00ff88, 0 0 20px #00ff88, 0 0 40px #00ff88',
        'inner-neon': 'inset 0 0 20px rgba(255,42,109,0.1), inset 0 0 40px rgba(0,255,255,0.05)',
        'card-glow': '0 0 30px rgba(255,42,109,0.15), 0 0 60px rgba(0,255,255,0.1)',
      },
      perspective: {
        '1000': '1000px',
      },
    },
  },
  plugins: [],
}