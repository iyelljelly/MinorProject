import type { Config } from "tailwindcss";

// Phase 1: base tokens only. Phase 2 extends this into the full
// "Pure White × Soft Editorial Red" design system.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FFFFFF",
        surface: "#F8F8F9",
        blush: "#FFF5F5",
        brand: { DEFAULT: "#C83232", hover: "#A92626", deep: "#7F1D1D" },
        ink: { DEFAULT: "#18181B", secondary: "#52525B", muted: "#9CA3AF" },
      },
    },
  },
  plugins: [],
};

export default config;
