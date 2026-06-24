/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: '#0F1117',
        slate: '#1E2130',
        muted: '#2D3148',
        border: '#363B5C',
        accent: '#6C63FF',
        'accent-light': '#8B85FF',
        'accent-dim': '#2A2847',
        gold: '#F5A623',
        'gold-dim': '#3A2F14',
        emerald: '#10B981',
        'emerald-dim': '#0D2E22',
        rose: '#F43F5E',
        'rose-dim': '#2E0D15',
        text: '#E8EAF6',
        'text-muted': '#8B92B8',
      },
      boxShadow: {
        'glow': '0 0 30px rgba(108, 99, 255, 0.15)',
        'glow-gold': '0 0 20px rgba(245, 166, 35, 0.12)',
      },
    },
  },
  plugins: [],
}
