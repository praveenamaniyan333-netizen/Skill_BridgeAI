/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040914',
          900: '#071021',
          850: '#0a162d',
          800: '#0f1f3d',
          750: '#13284d',
          700: '#18325f',
          600: '#21427a',
          500: '#2e589e',
        },
        steel: {
          50: '#f0f6fc',
          100: '#dce9f7',
          200: '#b8d1eb',
          300: '#8fb2d6',
          400: '#6a8fb8',
          500: '#4f7199',
        },
        signal: {
          blue: '#3b82f6',
          sky: '#38bdf8',
          ice: '#7dd3fc',
          cobalt: '#2563eb',
          emerald: '#10b981',
          amber: '#f59e0b',
          rose: '#f43f5e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 8px 32px rgba(2, 6, 23, 0.45)',
        elevated: '0 20px 56px rgba(2, 6, 23, 0.65)',
        passport: '0 24px 64px rgba(2, 12, 34, 0.78)',
      },
    },
  },
  plugins: [],
};
