/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(240, 80%, 50%)',
        accent: 'hsl(170, 60%, 45%)',
        bg: 'hsl(230, 20%, 15%)',
        surface: 'hsl(230, 20%, 20%)',
        text: 'hsl(0, 0%, 90%)',
      },
      fontSize: {
        'display': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.75', fontWeight: '400' }],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.2)',
      },
      animation: {
        'fast': '150ms cubic-bezier(0.22,1,0.36,1)',
        'base': '250ms cubic-bezier(0.22,1,0.36,1)',
        'slow': '400ms cubic-bezier(0.22,1,0.36,1)',
      },
      maxWidth: {
        'container': '80rem',
      },
    },
  },
  plugins: [],
}