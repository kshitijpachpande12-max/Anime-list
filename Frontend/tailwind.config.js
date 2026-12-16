import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    logs: false,
    themes: [
      {
        anime: {
          "primary": "#1f6b3a",
          "primary-content": "#ffffff",
          "secondary": "#e7f2e9",
          "secondary-content": "#101410",
          "accent": "#1f6b3a",
          "accent-content": "#ffffff",
          "neutral": "#101410",
          "neutral-content": "#ffffff",
          "base-100": "#f5f7f3",
          "base-200": "#eef2eb",
          "base-300": "#d5dbd2",
          "base-content": "#101410",
          "info": "#2f6f8f",
          "info-content": "#ffffff",
          "success": "#1f6b3a",
          "success-content": "#ffffff",
          "warning": "#9a6b16",
          "warning-content": "#ffffff",
          "error": "#9d2f27",
          "error-content": "#ffffff",
          "--rounded-btn": "10px",
          "--rounded-box": "16px",
          "--border-btn": "1px",
        },
      },
    ],
  },
};
