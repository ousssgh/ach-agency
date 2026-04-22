import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7B1D24',
          dark: '#5A1219',
        },
        cream: {
          DEFAULT: '#F5EDE0',
          dark: '#EBE0D0',
        },
        charcoal: {
          DEFAULT: '#1C1C1C',
          light: '#3A3A3A',
        },
      },
      fontFamily: {
        headline: ['"Playfair Display"', 'serif'],
        body: ['Raleway', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
      },
    },
  },
  plugins: [],
}

export default config
