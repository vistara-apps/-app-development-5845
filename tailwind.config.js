/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220 50% 98%)',
        'accent': 'hsl(340 70% 55%)',
        'border': 'hsl(220 40% 85%)',
        'danger': 'hsl(0 70% 50%)',
        'primary': 'hsl(220 60% 50%)',
        'success': 'hsl(140 60% 40%)',
        'surface': 'hsl(0 0% 100%)',
        'warning': 'hsl(34 80% 50%)',
        'secondary': 'hsl(180 50% 45%)',
        'neutral-100': 'hsl(0 0% 95%)',
        'neutral-500': 'hsl(0 0% 60%)',
        'neutral-900': 'hsl(220 30% 10%)',
        'dark': {
          'bg': 'hsl(220 30% 8%)',
          'surface': 'hsl(220 25% 12%)',
          'border': 'hsl(220 20% 20%)',
          'text': 'hsl(220 20% 85%)',
          'muted': 'hsl(220 15% 60%)'
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px'
      },
      boxShadow: {
        'sm': '0 2px 4px hsla(0, 0%, 0%, 0.08)',
        'md': '0 4px 8px hsla(0, 0%, 0%, 0.12)',
        'lg': '0 8px 24px hsla(0, 0%, 0%, 0.16)',
        'card': '0 4px 12px hsla(220, 30%, 10%, 0.10)'
      }
    },
  },
  plugins: [],
}