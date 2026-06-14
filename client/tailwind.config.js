/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#edfdf3",
          100: "#d4f7e0",
          200: "#abedc5",
          300: "#74dda3",
          400: "#3cc47d",
          500: "#14a800", // Upwork-ish green
          600: "#108a00",
          700: "#0e6c06",
          800: "#10560b",
          900: "#0f470f",
        },
        ink: {
          50: "#f6f7f9",
          100: "#eceef2",
          200: "#d5d9e2",
          300: "#b0b8c8",
          400: "#8591a8",
          500: "#66738d",
          600: "#515c74",
          700: "#434b5e",
          800: "#3a4150",
          900: "#1f2430",
          950: "#13161e",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,24,40,.04), 0 4px 16px rgba(16,24,40,.06)",
        card: "0 2px 8px rgba(16,24,40,.04), 0 12px 32px rgba(16,24,40,.06)",
        lift: "0 8px 24px rgba(16,24,40,.10), 0 24px 48px rgba(16,24,40,.10)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up .5s ease both",
      },
    },
  },
  plugins: [],
};
