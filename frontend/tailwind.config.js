/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        ink: '#0F172A',
        slateInk: '#1E293B',
        hairline: '#E2E8F0',
        royal: '#6D28D9',
        royalBright: '#7C3AED',
        cyanAccent: '#0EA5E9',
        blueAccent: '#2563EB',
        amberAccent: '#F97316',
        amberDeep: '#EA580C',
      },
      boxShadow: {
        architectural: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -4px rgba(15, 23, 42, 0.06)',
        elevated: '0 4px 12px rgba(15, 23, 42, 0.05), 0 20px 40px -12px rgba(15, 23, 42, 0.12)',
      },
    },
  },
  plugins: [],
};
