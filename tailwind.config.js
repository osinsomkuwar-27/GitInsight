/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
        mono:    ['"DM Mono"', 'monospace'],
      },
      colors: {
        beige: {
          DEFAULT: '#F4EFE8',
          dark:    '#E8E1D8',
          darker:  '#DDD5C8',
          border:  '#D6CEC3',
        },
        ink: {
          DEFAULT: '#1A1A1A',
          2:       '#2E2E2E',
          3:       '#555555',
          4:       '#888888',
          5:       '#AAAAAA',
        },
        red: {
          DEFAULT: '#E24A3B',
          dark:    '#C73E30',
          light:   '#FDECEA',
          border:  '#F5C4BE',
        },
      },
      boxShadow: {
        card:    '0 1px 4px rgba(26,26,26,0.06), 0 4px 16px rgba(26,26,26,0.04)',
        'card-hover': '0 4px 12px rgba(26,26,26,0.1), 0 8px 32px rgba(26,26,26,0.06)',
        'card-dark':  '0 2px 8px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.12)',
      },
      letterSpacing: {
        tight2: '-0.03em',
        tight3: '-0.04em',
      },
    },
  },
  plugins: [],
}

theme: {
  extend: {
    animation: {
      aurora: "aurora 60s linear infinite",
    },
    keyframes: {
      aurora: {
        from: { backgroundPosition: "50% 50%, 50% 50%" },
        to:   { backgroundPosition: "350% 50%, 350% 50%" },
      },
    },
  },
},