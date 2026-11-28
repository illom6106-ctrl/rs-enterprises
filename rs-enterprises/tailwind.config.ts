import type { Config } from 'tailwindcss';
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: { colors: { ink: '#0a1224', navy: '#0f1b36', brand: '#22d3ee', electric: '#3b82f6' },
    fontFamily: { sans: ['"Segoe UI"', 'system-ui', '-apple-system', 'Roboto', 'sans-serif'] } } },
  plugins: [],
} satisfies Config;
