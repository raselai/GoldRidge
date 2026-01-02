import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          primary: '#FFD700',
          secondary: '#D4AF37',
          dark: '#DAA520',
          light: '#FFA500',
        },
        amber: '#FFBF00',
        'warm-yellow': '#FFE55C',
        'deep-brown': '#2B1D0E',
        'pure-black': '#0A0602',
      },
      fontFamily: {
        cinzel: ['var(--font-cinzel)', 'serif'],
        outfit: ['var(--font-outfit)', 'sans-serif'],
      },
      backgroundImage: {
        'molten-gold': 'linear-gradient(135deg, #0A0602 0%, #2B1D0E 25%, #3D2817 45%, #8B4513 60%, #CD853F 70%, #FFA500 80%, #FFBF00 90%, #FFE55C 100%)',
      },
      animation: {
        'molten-flow': 'moltenFlow 8s ease-in-out infinite alternate',
        'heat-pulse': 'heatPulse 4s ease-in-out infinite alternate',
        'logo-glow': 'logoGlow 3s ease-in-out infinite alternate',
        'gold-shimmer': 'goldShimmer 3s ease-in-out infinite',
        'cta-pulse': 'ctaPulse 2s ease-in-out infinite',
        'fade-in-down': 'fadeInDown 1s ease-out',
        'fade-in-left': 'fadeInLeft 1.2s ease-out 0.3s backwards',
        'fade-in-right': 'fadeInRight 1.2s ease-out 0.5s backwards',
        'fade-in-up': 'fadeInUp 1s ease-out 1.3s backwards',
      },
      keyframes: {
        moltenFlow: {
          '0%': { backgroundPosition: '0% 50%', backgroundSize: '200% 200%' },
          '100%': { backgroundPosition: '100% 50%', backgroundSize: '250% 250%' },
        },
        heatPulse: {
          '0%': { opacity: '0.8', transform: 'translateY(-50%) scale(1)' },
          '100%': { opacity: '1', transform: 'translateY(-50%) scale(1.1)' },
        },
        logoGlow: {
          from: { filter: 'drop-shadow(0 8px 30px rgba(255, 215, 0, 0.4))' },
          to: { filter: 'drop-shadow(0 12px 40px rgba(255, 215, 0, 0.6))' },
        },
        goldShimmer: {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.2)' },
        },
        ctaPulse: {
          '0%, 100%': { boxShadow: '0 10px 40px rgba(255, 215, 0, 0.5)' },
          '50%': { boxShadow: '0 15px 50px rgba(255, 215, 0, 0.7)' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          from: { opacity: '0', transform: 'translateX(-60px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          from: { opacity: '0', transform: 'translateX(60px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
