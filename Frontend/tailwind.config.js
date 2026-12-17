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
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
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
          "primary": "#d7b06a",
          "primary-content": "#141210",
          "secondary": "#2a2521",
          "secondary-content": "#f3eee7",
          "accent": "#d7b06a",
          "accent-content": "#141210",
          "neutral": "#f3eee7",
          "neutral-content": "#141210",
          "base-100": "#141210",
          "base-200": "#1d1a17",
          "base-300": "#3a342d",
          "base-content": "#f3eee7",
          "info": "#8fb7c9",
          "success": "#9bc28a",
          "warning": "#e3c16f",
          "error": "#e07a6a",
          "--rounded-btn": "6px",
          "--rounded-box": "10px",
          "--border-btn": "1px",
        },
      },
    ],
  },
};
