import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light page / section / card surfaces
        ink: {
          DEFAULT: "#ffffff",
          900: "#ffffff",
          800: "#f4f6fa",
          700: "#eaeef4",
          600: "#dfe5ee",
        },
        charcoal: {
          DEFAULT: "#ffffff",
          light: "#f4f6fa",
        },
        // Brand navy — headings, logo, deep accents
        navy: {
          DEFAULT: "#16265c",
          50: "#eef1f8",
          400: "#4a5fa8",
          600: "#23398a",
          700: "#1b2e6f",
          800: "#16265c",
          900: "#101d46",
        },
        // Text tones (dark-on-light)
        silver: {
          DEFAULT: "#5b6573",
          light: "#3a4250",
          dark: "#7b8696",
        },
        // Red accent (replaces the old orange flame)
        flame: {
          DEFAULT: "#e11d2a",
          50: "#fdecec",
          400: "#ef4452",
          500: "#e11d2a",
          600: "#c4111e",
          700: "#9e0c17",
        },
        ember: {
          DEFAULT: "#e11d2a",
          light: "#f43f3f",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        flame: "0 10px 40px -12px rgba(225,29,42,0.35)",
        card: "0 12px 34px -16px rgba(22,38,92,0.22)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%, 100%": { transform: "scale(1.6)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        float: "float 4s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
