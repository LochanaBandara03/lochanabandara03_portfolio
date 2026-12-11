import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F2EFE9',
          elevated: '#FAF8F4',
          recessed: '#E8E4DA',
          border: '#DCD7CC',
        },
        ink: {
          DEFAULT: '#141413',
          muted: '#57534E',
          subtle: '#78716C',
        },
        accent: {
          DEFAULT: '#1E3A8A',
          hover: '#1E40AF',
          soft: '#EFF4FF',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
