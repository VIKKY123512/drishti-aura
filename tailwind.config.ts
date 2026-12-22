import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          50: '#eef2ff',
          100: '#e0e7ff',
          900: '#0b1026',
          950: '#060918',
        },
        aura: {
          purple: '#6d28d9',
          violet: '#8b5cf6',
          gold: '#eab308',
          amber: '#f59e0b',
          saffron: '#f97316',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Noto Sans', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'celestial-dark':
          'radial-gradient(ellipse at top, rgba(109, 40, 217, 0.25), transparent 60%), radial-gradient(ellipse at bottom right, rgba(245, 158, 11, 0.14), transparent 55%), linear-gradient(180deg, #060918 0%, #0b1026 50%, #090d1f 100%)',
        'celestial-light':
          'radial-gradient(ellipse at top, rgba(245, 158, 11, 0.14), transparent 55%), radial-gradient(ellipse at bottom left, rgba(109, 40, 217, 0.10), transparent 55%), linear-gradient(180deg, #fdfbf7 0%, #f8f5ee 100%)',
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'spin-reverse': 'spin 36s linear infinite reverse',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
