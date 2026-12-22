import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    ink: "#0a0a0a", coal: "#141414", ash: "#1f1f1f",
    ember: { DEFAULT: "#f26a1b", dark: "#d4560f" },
    gold: { DEFAULT: "#c9a24b", soft: "#e4cd8f" },
  }, fontFamily: { sans: ["var(--font-body)", "system-ui", "sans-serif"], display: ["var(--font-display)", "serif"] } } },
  plugins: [],
} satisfies Config;
