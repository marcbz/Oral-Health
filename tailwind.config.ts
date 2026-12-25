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
        teal: "#E8896A",
        coral: "#E8896A",
        mint: "#2A2032",
        ink: "#F8F1EA",
        muted: "#D4C4D0",
        success: "#9DCEB0",
        amber: "#E8896A",
        urgent: "#FFB3A6",
        paper: "#140F18",
        blush: "#3A2740",
        panel: "#231A2B",
        night: "#140F18",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 18px 40px rgba(8, 4, 12, 0.38)",
        soft: "0 8px 24px rgba(8, 4, 12, 0.24)",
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
