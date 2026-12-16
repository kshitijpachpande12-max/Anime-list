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
          "primary": "#dafa9c",
          "primary-content": "#0f0f0f",
          "secondary": "#243018",
          "secondary-content": "#f8f8f8",
          "accent": "#dafa9c",
          "accent-content": "#0f0f0f",
          "neutral": "#f8f8f8",
          "neutral-content": "#0f0f0f",
          "base-100": "#0f0f0f",
          "base-200": "#1a1a1a",
          "base-300": "#2e2e2e",
          "base-content": "#f8f8f8",
          "info": "#7fb6d1",
          "info-content": "#0f0f0f",
          "success": "#dafa9c",
          "success-content": "#0f0f0f",
          "warning": "#e7b95f",
          "warning-content": "#0f0f0f",
          "error": "#ff9c8f",
          "error-content": "#0f0f0f",
          "--rounded-btn": "10px",
          "--rounded-box": "16px",
          "--border-btn": "1px",
        },
      },
    ],
  },
};
