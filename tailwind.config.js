/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        dusk: {
          50: '#f9f6fb',
          100: '#efe7f5',
          200: '#d8ccec',
          300: '#b8a1dd',
          400: '#9d7bcf',
          500: '#8254c0',
          600: '#6a3ca3',
          700: '#532d7f',
          800: '#3a1f59',
          900: '#221233',
        },
        blush: {
          50: '#fff6f2',
          100: '#ffe8df',
          200: '#ffcfb9',
          300: '#ffb190',
          400: '#ff9167',
          500: '#fb6c3e',
          600: '#d44f25',
          700: '#a7391a',
          800: '#762511',
          900: '#451308',
        },
        mist: '#eef2ff',
        ink: '#0b0c14',
        slateglass: 'rgba(12, 16, 24, 0.55)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-light':
          'radial-gradient(circle at top, rgba(255,255,255,0.5), rgba(255,255,255,0)), linear-gradient(135deg, #f9fafc, #f3ecff)',
        'hero-dark':
          'radial-gradient(circle at top, rgba(255,255,255,0.08), rgba(0,0,0,0)), linear-gradient(135deg, #05060a, #17132a)',
      },
      boxShadow: {
        soft: '0 20px 45px rgba(12, 16, 24, 0.08)',
        glow: '0 0 35px rgba(130, 84, 192, 0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap)))' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease forwards',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        marquee: 'marquee var(--duration, 40s) linear infinite',
      },
    },
  },
  plugins: [],
}

