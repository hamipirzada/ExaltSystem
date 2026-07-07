import type { Config } from 'tailwindcss';

/**
 * GoExalt System — design tokens.
 * Palette, type, and spacing are fully overridden. No default Tailwind
 * color/spacing scale is left in place per the build spec (Section 3 / 7).
 * Hex values are a directional starting point — refine once real logo
 * files are supplied. // TODO: confirm brand colors with client.
 */
const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx,mdx}',
    './src/components/**/*.{ts,tsx}',
    './src/content/**/*.{ts,tsx,mdx}',
  ],
  theme: {
    // Replace the default palette entirely.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      white: '#FFFFFF',
      black: '#000000',

      // Brand
      signal: {
        DEFAULT: '#C72230', // Signal Red — primary accent
        deep: '#A31824',
        soft: '#E24451',
      },
      ink: {
        DEFAULT: '#111318', // Deep Ink — primary dark bg / text on light
        90: 'rgba(17,19,24,0.90)',
        70: 'rgba(17,19,24,0.70)',
        50: 'rgba(17,19,24,0.50)',
      },
      graphite: '#26282D', // Secondary dark surface
      slate: {
        DEFAULT: '#5B6470', // Muted text / secondary UI
        light: '#8A929C',
      },
      stone: '#E7E2DA', // Warm light surface, section alternation
      cloud: '#F7F7F5', // Primary light background
      teal: {
        DEFAULT: '#0F766E', // Success / metrics accent — sparing use
        soft: '#128378',
      },

      // Hairlines / borders
      line: {
        light: 'rgba(17,19,24,0.12)',
        dark: 'rgba(247,247,245,0.14)',
      },
    },
    fontFamily: {
      // UI / body — Manrope (not default Inter). Loaded via next/font.
      sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      // Editorial accent — Instrument Serif. Used sparingly (Section 3).
      serif: ['var(--font-serif)', 'Georgia', 'serif'],
    },
    fontSize: {
      // Editorial scale — generous headings, tight tracking handled per-use.
      '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.08em' }],
      xs: ['0.75rem', { lineHeight: '1.1rem' }],
      sm: ['0.875rem', { lineHeight: '1.5rem' }],
      base: ['1rem', { lineHeight: '1.65rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.375rem', { lineHeight: '1.8rem' }],
      '2xl': ['1.75rem', { lineHeight: '2.1rem', letterSpacing: '-0.01em' }],
      '3xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.02em' }],
      '4xl': ['3rem', { lineHeight: '3.1rem', letterSpacing: '-0.025em' }],
      '5xl': ['3.75rem', { lineHeight: '3.9rem', letterSpacing: '-0.03em' }],
      '6xl': ['4.75rem', { lineHeight: '4.9rem', letterSpacing: '-0.035em' }],
      '7xl': ['6rem', { lineHeight: '6rem', letterSpacing: '-0.04em' }],
    },
    extend: {
      maxWidth: {
        prose: '75ch', // Section 3: 75–80 char measure on body copy.
        shell: '90rem',
      },
      spacing: {
        gutter: 'clamp(1.25rem, 5vw, 4rem)',
        section: 'clamp(4.5rem, 10vw, 9rem)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'line-draw': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
