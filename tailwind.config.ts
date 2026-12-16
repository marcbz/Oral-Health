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
        teal: "#0F4C5C",
        coral: "#E3644A",
        mint: "#DDF3EC",
        ink: "#172026",
        muted: "#5B6770",
        success: "#2E7D5B",
        amber: "#B7791F",
        urgent: "#B42318",
        paper: "#F7F5F2",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 16px 40px rgba(15, 76, 92, 0.08)",
        soft: "0 8px 24px rgba(23, 32, 38, 0.06)",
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
