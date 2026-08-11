/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5F6F4',
        paperDim: '#EDEEEA',
        ink: '#10221E',
        inkSoft: '#1B2E29',
        teal: {
          DEFAULT: '#1B4B43',
          dark: '#123531',
          light: '#2E6A5F',
        },
        amber: {
          DEFAULT: '#E8A33D',
          dark: '#C6822A',
          light: '#F3C079',
        },
        slate: {
          DEFAULT: '#6B7280',
          light: '#9CA3AF',
        },
        line: '#E1DFD8',
        alert: '#B5432E',
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,34,30,0.04), 0 4px 16px rgba(16,34,30,0.06)',
        raised: '0 2px 4px rgba(16,34,30,0.06), 0 12px 32px rgba(16,34,30,0.10)',
      },
      maxWidth: {
        content: '1120px',
      },
    },
  },
  plugins: [],
}
