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
        teal: "#E0A45A",
        coral: "#E0A45A",
        mint: "#2E211A",
        ink: "#F7F0E8",
        muted: "#D2C3B6",
        success: "#8FCBAA",
        amber: "#E0A45A",
        urgent: "#FFB4A8",
        paper: "#120C09",
        blush: "#3A281C",
        panel: "#241814",
        night: "#120C09",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 18px 40px rgba(0, 0, 0, 0.28)",
        soft: "0 8px 24px rgba(0, 0, 0, 0.18)",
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
