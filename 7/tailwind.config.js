/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        frost: {
          50: "#f5fbff",
          100: "#e6f3ff",
          200: "#cce7ff",
          300: "#a3d4ff",
          400: "#75b8ff",
          500: "#4f97f5",
        },
        berry: {
          400: "#ff6fa3",
          500: "#f43f8e",
          600: "#d11d6f",
        },
        cream: {
          100: "#fff8ee",
          200: "#ffeed1",
          300: "#ffe0a8",
        },
      },
      fontFamily: {
        sans: ["var(--font-vazir)", "system-ui", "sans-serif"],
      },
      animation: {
        "float-slow": "float 9s ease-in-out infinite",
        "float-mid": "float 6s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
