import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        surface: "#0D0D0D",
        panel: "#141414",
        pearl: "#F4F2ED",
        cream: "#F0EEE9",
        muted: "#8C877F",
        hairline: "rgba(240,238,233,0.10)",
        gold: {
          DEFAULT: "#E5B84F",
          light: "#E6C476",
          deep: "#B8912F",
        },
        platinum: {
          DEFAULT: "#E1E0DB",
          deep: "#A8A6A0",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-figtree)", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.28em",
        wordmark: "0.42em",
      },
      backgroundImage: {
        "bi-metal":
          "linear-gradient(100deg, #E5B84F 0%, #E6C476 45%, #E1E0DB 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
