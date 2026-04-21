import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: 'var(--font-sans)',
        mono: 'var(--font-mono)',
      },

      fontSize: {
        // UI text
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],

        // PF scale from here
        lg: ['1.333rem', { lineHeight: '1.75rem' }],
        xl: ['1.777rem', { lineHeight: '2rem' }],
        '2xl': ['2.369rem', { lineHeight: '2.5rem' }],

        // Timer sizes
        'timer-sm': ['3.157rem', { lineHeight: '1' }],
        'timer-md': ['4.209rem', { lineHeight: '1' }],
        'timer-lg': ['5.61rem', { lineHeight: '1' }],
      },

      colors: {
        bg: 'var(--color-bg)',
        text: 'var(--color-text)',
        'text-secondary': 'var(--color-text-secondary)',
        border: 'var(--color-border)',
        'accent-1': 'var(--color-accent-1)',
        'accent-1--light': 'var(--color-accent-1--light)',
        'accent-2': 'var(--color-accent-2)',
        'accent-2--light': 'var(--color-accent-2--light)',
        'accent-3': 'var(--color-accent-3)',
        'accent-3--light': 'var(--color-accent-3--light)',
      },
    },
  },
  plugins: [],
} satisfies Config;
