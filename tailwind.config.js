/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1A99FE",
          dark: "#007ADC",
          light: "#4DB0FF",
        },
        secondary: {
          DEFAULT: "#013056",
          dark: "#001225",
          light: "#024A7A",
        },
        danger: {
          DEFAULT: "#D71624",
          dark: "#BD000E",
          light: "#E74452",
        },
        success: {
          DEFAULT: "#34C759",
          dark: "#28A745",
          light: "#5DD37C",
        },
        warning: {
          DEFAULT: "#FFCC00",
          dark: "#E6B800",
          light: "#FFD633",
        },
        light: {
          DEFAULT: "#EEF3FB",
          dark: "#D9E4F5",
          light: "#F7FAFD",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        "sm/20": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
