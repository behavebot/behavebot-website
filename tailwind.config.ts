import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#050508",
        elevated: "#0c0c12",
        border: "rgba(139, 92, 246, 0.12)",
        muted: "#94a3b8",
        accent: {
          violet: "#8b5cf6",
          blue: "#3b82f6",
          indigo: "#6366f1",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "glow-radial":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.25), transparent)",
        "glow-purple": "radial-gradient(circle at 70% 30%, rgba(139, 92, 246, 0.15), transparent 50%)",
        "glow-blue": "radial-gradient(circle at 30% 70%, rgba(59, 130, 246, 0.12), transparent 45%)",
      },
      boxShadow: {
        card: "0 0 0 1px rgba(139, 92, 246, 0.08), 0 24px 48px -12px rgba(0, 0, 0, 0.5)",
        glow: "0 0 60px -12px rgba(139, 92, 246, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
