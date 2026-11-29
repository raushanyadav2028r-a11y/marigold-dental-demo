import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./site.config.ts",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#17473F",        // Primary deep green
          "green-hover": "#113832",
          ink: "#202B28",          // Dark ink text
          "warm-white": "#FAFAF7", // Warm white primary surface
          surface: "#FFFFFF",      // Pure surface
          sage: "#EFF4F0",         // Pale sage
          neutral: "#F2F0EB",      // Soft neutral
          clay: "#C77A57",         // Muted clay accent
          "clay-hover": "#B56B48",
          border: "#E5E8E3",       // Subtle borders
          muted: "#5A6763",        // Refined secondary text
        },
      },
      fontFamily: {
        serif: ["var(--font-dm-serif)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(32, 43, 40, 0.06)",
        subtle: "0 1px 3px rgba(32, 43, 40, 0.05), 0 8px 24px -4px rgba(32, 43, 40, 0.04)",
        elevated: "0 4px 6px -1px rgba(32, 43, 40, 0.06), 0 16px 32px -8px rgba(32, 43, 40, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
