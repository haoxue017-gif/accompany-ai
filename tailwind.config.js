/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './client/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './client/components/**/*.{js,ts,jsx,tsx,mdx}',
    './client/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#A8A5A0',
        secondary: '#D4CFC4',
        accent: '#8B9DC3',
        background: '#F8F6F3',
        card: '#FFFFFF',
        anxiety: '#E6B89C',
        emptiness: '#B8A9C9',
        low: '#A8B8C8',
        calm: '#A8C8B8',
        happy: '#E6D4A8',
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'md': '16px',
        'lg': '18px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
      },
      lineHeight: {
        'tight': '1.2',
        'normal': '1.5',
        'relaxed': '1.8',
      }
    },
  },
  plugins: [],
}