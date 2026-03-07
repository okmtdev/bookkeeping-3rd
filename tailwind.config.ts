import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        asset: { light: '#DBEAFE', DEFAULT: '#3B82F6', dark: '#1E40AF' },
        liability: { light: '#FCE7F3', DEFAULT: '#EC4899', dark: '#9D174D' },
        equity: { light: '#F3E8FF', DEFAULT: '#A855F7', dark: '#6B21A8' },
        revenue: { light: '#D1FAE5', DEFAULT: '#10B981', dark: '#065F46' },
        expense: { light: '#FEF3C7', DEFAULT: '#F59E0B', dark: '#92400E' },
      },
    },
  },
  plugins: [],
};

export default config;
