import type { Config } from 'tailwindcss';
import { GridTemplate } from './layouts/layout.template';
import Themes from './lib/theme';
import { typography } from './lib/theme/typography';

export default {
  content: [
    './pages/**/*.{tsx,mdx}',
    './components/**/*.tsx',
    './lib/shad/**/*.tsx',
    './providers/**/*.tsx',
    './layouts/**/*.tsx',
    './.storybook/preview.tsx',
    './.storybook/main.ts',
    './app/**/*.tsx',
    './@/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: { ...Themes },

      boxShadow: {
        xs: '0px 1px 2px 0px theme(colors.shadow / 5%)',
        lg: '0px 4px 6px -2px theme(colors.shadow / 3%), 0px 12px 16px -4px theme(colors.shadow / 8%)',
      },
      gridTemplateAreas: GridTemplate,
      fontSize: {
        ...typography.size,
      },
      fontWeight: {
        ...typography.weight,
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'caret-blink': {
          '0%,70%,100%': { opacity: '1' },
          '20%,50%': { opacity: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'caret-blink': 'caret-blink 1.25s ease-out infinite',
      },
    },
  },
  fontSize: {
    ...typography.size,
    xs: ['0.75rem', '1rem'],
    sm: ['0.875rem', '1.25rem'],
    base: ['1rem', '1.5rem'],
    lg: ['1.125rem', '1.75rem'],
    xl: ['1.25rem', '1.875rem'],
    '2xl': ['1.5rem', '2rem'],
    '3xl': ['1.875rem', '2.25rem'],
    '4xl': ['2.25rem', '2.5rem'],
    '5xl': ['3rem', '3rem'],
    '6xl': ['3.75rem', '3.75rem'],
    '7xl': ['4.5rem', '4.5rem'],
  },
  darkMode: ['class', '[data-theme="darker"]'],
  plugins: [
    require('@savvywombat/tailwindcss-grid-areas'),
    require('@tailwindcss/container-queries'),
    require('tailwindcss-aria-attributes'),
    require('tailwindcss-animate'),
  ],
  variants: {
    gridTemplateAreas: ['responsive'],
  },
} satisfies Config;
