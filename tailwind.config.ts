import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: "#8C3A2F",
        coral: "#B83E2E",
        mint: "#F8E4DB",
        ink: "#241816",
        muted: "#6E5B55",
        success: "#2E7D5B",
        amber: "#B7791F",
        urgent: "#B42318",
        paper: "#FFF6F1",
        blush: "#FFE8DF",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 18px 40px rgba(92, 42, 32, 0.08)",
        soft: "0 8px 24px rgba(36, 24, 22, 0.06)",
      },
      maxWidth: {
        quiz: "760px",
        sales: "1080px",
      },
      borderRadius: {
        card: "24px",
      },
    },
  },
  plugins: [],
};

export default config;
