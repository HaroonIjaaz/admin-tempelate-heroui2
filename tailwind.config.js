import { heroui } from '@heroui/theme';

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // poppins font
        poppins: ['var(--font-poppins)'],
      },
    },
  },
  darkMode: 'class',
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            background: '#EFF6FF',
            foreground: '#1E293B',
            primary: {
              DEFAULT: '#3b82f6',
              main: '#3b82f6',
              light: '#60a5fa',
              dark: '#2563eb',
              contrast: '#FFFFFF',
              foreground: '#FFFFFF',
            },
            secondary: {
              DEFAULT: '#10b981',
              main: '#10b981',
              light: '#34d399',
              dark: '#059669',
              contrast: '#FFFFFF',
              foreground: '#FFFFFF',
            },
            success: {
              DEFAULT: '#10b981',
              foreground: '#FFFFFF',
            },
            warning: {
              DEFAULT: '#F59E0B',
              foreground: '#FFFFFF',
            },
            error: {
              DEFAULT: '#EF4444',
              foreground: '#FFFFFF',
            },
            info: {
              DEFAULT: '#3b82f6',
              foreground: '#FFFFFF',
            },
          },
        },
        dark: {
          colors: {
            background: '#0B1121',
            foreground: '#F1F5F9',
            primary: {
              DEFAULT: '#3b82f6',
              main: '#3b82f6',
              light: '#60a5fa',
              dark: '#2563eb',
              contrast: '#FFFFFF',
              foreground: '#FFFFFF',
            },
            secondary: {
              DEFAULT: '#10b981',
              main: '#10b981',
              light: '#34d399',
              dark: '#059669',
              contrast: '#FFFFFF',
              foreground: '#FFFFFF',
            },
            success: {
              DEFAULT: '#10b981',
              foreground: '#FFFFFF',
            },
            warning: {
              DEFAULT: '#FBBF24',
              foreground: '#FFFFFF',
            },
            error: {
              DEFAULT: '#F87171',
              foreground: '#FFFFFF',
            },
            info: {
              DEFAULT: '#3b82f6',
              foreground: '#FFFFFF',
            },
          },
        },
      },
    }),
  ],
};

module.exports = config;
