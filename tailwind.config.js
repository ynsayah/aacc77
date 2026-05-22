/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Bleu marine — identité principale, comme dans le logo AACC
        navy: {
          DEFAULT: '#061266',
          50: '#EEF0F8',
          100: '#D8DCEF',
          200: '#A8B0D5',
          300: '#6A77B5',
          400: '#3A4894',
          500: '#1B2C7E',
          600: '#061266',
          700: '#040E52',
          800: '#030A3F',
          900: '#02072A',
        },
        // Vert AACC — secondaire
        sage: {
          DEFAULT: '#8ABC2A',
          50: '#F4FAE9',
          100: '#E5F3CC',
          200: '#CBE69B',
          300: '#AED66A',
          400: '#9CC847',
          500: '#8ABC2A',
          600: '#6E9A1F',
          700: '#56781B',
          800: '#3F5915',
          900: '#293B0E',
        },
        // Orange AACC — accent CTA
        amber: {
          DEFAULT: '#FFAA00',
          50: '#FFF8E6',
          100: '#FFEDB8',
          200: '#FFD976',
          300: '#FFC547',
          400: '#FFB420',
          500: '#FFAA00',
          600: '#D68F00',
          700: '#A66E00',
          800: '#7A5100',
          900: '#523600',
        },
        ink: {
          DEFAULT: '#0E1116',
          50: '#F6F5F2',
          100: '#ECEAE3',
          200: '#D4D0C4',
          300: '#A39E8E',
          400: '#6B6859',
          500: '#3A3830',
          600: '#23221C',
          700: '#181711',
          800: '#0E1116',
          900: '#06070A',
        },
        cream: {
          DEFAULT: '#F8F5EE',
          50: '#FDFBF7',
          100: '#F8F5EE',
          200: '#EFEAD9',
          300: '#E0D7BB',
        },
        // ember = alias vers amber (rétrocompatibilité avec le code existant)
        ember: {
          DEFAULT: '#FFAA00',
          50: '#FFF8E6',
          100: '#FFEDB8',
          200: '#FFD976',
          300: '#FFC547',
          400: '#FFB420',
          500: '#FFAA00',
          600: '#D68F00',
          700: '#A66E00',
          800: '#7A5100',
          900: '#523600',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 8vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(2rem, 3.5vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
