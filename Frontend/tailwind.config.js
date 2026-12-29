import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    logs: false,
    themes: [
      {
        anime: {
          "primary": "#f76046",
          "primary-content": "#110c09",
          "secondary": "#201914",
          "secondary-content": "#f5f1e9",
          "accent": "#f76046",
          "accent-content": "#110c09",
          "neutral": "#f5f1e9",
          "neutral-content": "#130e0a",
          "base-100": "#130e0a",
          "base-200": "#201914",
          "base-300": "#433c35",
          "base-content": "#f5f1e9",
          "info": "#9bc2d4",
          "success": "#9bd19b",
          "warning": "#f2b66d",
          "error": "#f76046",
          "--rounded-btn": "6px",
          "--rounded-box": "10px",
          "--border-btn": "1px",
        },
      },
    ],
  },
};
