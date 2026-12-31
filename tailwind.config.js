/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F8F5EE',
          deep: '#EFEAE0',
        },
        softwhite: '#FFFEFA',
        navy: {
          DEFAULT: '#17283F',
          deep: '#101D2E',
          soft: '#1F3452',
        },
        orangebrand: {
          DEFAULT: '#F26B38',
          dark: '#D95624',
          muted: '#E9A17F',
          tint: '#FDF0EA',
        },
        slatebrand: '#687382',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 24px 60px -28px rgba(23, 40, 63, 0.24)',
        card: '0 10px 30px -18px rgba(23, 40, 63, 0.14)',
      },
    },
  },
  plugins: [],
};
