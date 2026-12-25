import type { Config } from "tailwindcss";

const config: Config = {
  // Touch screens keep :hover after a tap, which would highlight an answer on the next question.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFCFB",
        ink: "#2F1830",
        muted: "#6A5267",
        line: "#EDDFDC",
        plum: { DEFAULT: "#4A1E48", deep: "#35122F", soft: "#6B3A67" },
        coral: { DEFAULT: "#B93F28", bright: "#E8765A", soft: "#F5B9A5" },
        petal: "#FCEDE8",
        lilac: "#EFE7F4",
        butter: "#FBF1D8",
        sage: "#E6EDE0",
        apricot: "#FADFD2",
        mauve: "#EBDDE7",
        sand: "#F4EADF",
        success: "#2F6B4A",
        urgent: "#A92B1D",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(74, 30, 72, 0.05), 0 6px 18px rgba(74, 30, 72, 0.06)",
        card: "0 1px 2px rgba(74, 30, 72, 0.05), 0 18px 44px rgba(74, 30, 72, 0.09)",
        lift: "0 2px 4px rgba(74, 30, 72, 0.06), 0 28px 60px rgba(74, 30, 72, 0.16)",
      },
      maxWidth: {
        quiz: "680px",
        sales: "1160px",
      },
      borderRadius: {
        card: "24px",
      },
    },
  },
  plugins: [],
};

export default config;
