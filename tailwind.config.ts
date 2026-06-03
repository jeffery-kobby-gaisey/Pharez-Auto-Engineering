import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light page / section / card surfaces (Uncle Fitter neutrals)
        ink: {
          DEFAULT: "#ffffff",
          900: "#ffffff",
          800: "#f8f9fa",
          700: "#f1f3f5",
          600: "#e5e7eb",
        },
        charcoal: {
          DEFAULT: "#ffffff",
          light: "#f8f9fa",
        },
        // Brand dark — headings, logo, deep accents (Uncle Fitter #1a1a2e)
        navy: {
          DEFAULT: "#1a1a2e",
          50: "#eeeef3",
          400: "#52526a",
          600: "#26263f",
          700: "#1f1f36",
          800: "#1a1a2e",
          900: "#141426",
        },
        // Text tones (Uncle Fitter grays)
        silver: {
          DEFAULT: "#6b7280",
          light: "#374151",
          dark: "#9ca3af",
        },
        // Primary red accent (Uncle Fitter #dc2626)
        flame: {
          DEFAULT: "#dc2626",
          50: "#fef2f2",
          400: "#ef4444",
          500: "#dc2626",
          600: "#b91c1c",
          700: "#991b1b",
        },
        // Warm amber (Uncle Fitter #f59e0b / #f9a01a) — pairs with red in gradients
        amber: {
          DEFAULT: "#f59e0b",
          50: "#fffbeb",
          400: "#f9a01a",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
        },
        ember: {
          DEFAULT: "#dc2626",
          light: "#ef4444",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "flame-gradient": "linear-gradient(135deg, #f9a01a 0%, #dc2626 100%)",
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(245,158,11,0.12) 0%, transparent 55%)",
      },
      boxShadow: {
        flame: "0 10px 40px -12px rgba(220,38,38,0.38)",
        card: "0 12px 34px -16px rgba(26,26,46,0.20)",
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
