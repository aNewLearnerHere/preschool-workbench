/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cream: "#FFF9F0",
        sun: { DEFAULT: "#FFB84D", dark: "#FF9F1C", light: "#FFD89B" },
        sky: { DEFAULT: "#54A0FF", dark: "#2E86DE", light: "#A0D0FF" },
        grass: { DEFAULT: "#1DD1A1", dark: "#10AC84", light: "#7EE9C8" },
        peach: { DEFAULT: "#FF6B9D", dark: "#EE5A6F", light: "#FFA0C0" },
        grape: { DEFAULT: "#A55EEA", dark: "#8854D0", light: "#C8A8F0" },
        ink: { DEFAULT: "#3D3D4E", soft: "#6B6B80", light: "#9B9BAF" },
      },
      fontFamily: {
        cute: ['"PingFang SC"', '"Hiragino Sans GB"', '"Noto Sans SC"', '"Microsoft YaHei"', "system-ui", "sans-serif"],
        sans: ['"PingFang SC"', '"Hiragino Sans GB"', '"Noto Sans SC"', '"Microsoft YaHei"', "system-ui", "sans-serif"],
        fred: ['"Fredoka"', '"PingFang SC"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        blob: "2rem",
        mega: "1.5rem",
      },
      boxShadow: {
        pop: "0 6px 0 0 rgba(0,0,0,0.12), 0 12px 24px -4px rgba(0,0,0,0.15)",
        "pop-sm": "0 4px 0 0 rgba(0,0,0,0.1), 0 8px 16px -4px rgba(0,0,0,0.12)",
        soft: "0 8px 30px -6px rgba(0,0,0,0.12)",
        glow: "0 0 24px -2px rgba(255,184,77,0.5)",
      },
      keyframes: {
        wiggle: {
          "0%,100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pop: {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "60%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        sparkle: {
          "0%,100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
          "50%": { transform: "scale(1.3) rotate(180deg)", opacity: "0.7" },
        },
        bounceSlow: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        wiggle: "wiggle 0.5s ease-in-out infinite",
        floaty: "floaty 3s ease-in-out infinite",
        pop: "pop 0.4s ease-out",
        sparkle: "sparkle 1.5s ease-in-out infinite",
        "bounce-slow": "bounceSlow 2s ease-in-out infinite",
        "slide-up": "slideUp 0.4s ease-out",
      },
    },
  },
  plugins: [],
};
