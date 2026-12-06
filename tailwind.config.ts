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
        obsidian: {
          DEFAULT: "#160806",
          soft: "#210C09",
          card: "#270E0A",
        },
        ivory: {
          DEFAULT: "#FAF1E4",
          warm: "#F3E1C7",
          border: "#E2C9A6",
        },
        gold: {
          DEFAULT: "#C89D54",
          light: "#DFBC7A",
          dark: "#9E7836",
        },
        saffron: {
          DEFAULT: "#E07A22",
          light: "#F29849",
        },
        emerald: {
          herb: "#1E6B43",
          light: "#288856",
        },
        terracotta: {
          DEFAULT: "#7A1F16",
          dark: "#59140D",
        },
        sandstone: {
          DEFAULT: "#E4BA86",
          light: "#F6EBDC",
          warm: "#EDD6B6",
        },
        bronze: {
          DEFAULT: "#3A1C0E",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "var(--font-playfair)", "Georgia", "serif"],
        display: ["var(--font-playfair)", "var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 12px 40px -12px rgba(200, 157, 84, 0.28)",
        obsidian: "0 20px 60px -15px rgba(11, 13, 16, 0.45)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #DFBC7A 0%, #C89D54 50%, #9E7836 100%)",
        "obsidian-radial":
          "radial-gradient(circle at 50% 0%, #3C120D 0%, #160806 72%)",
      },
    },
  },
  plugins: [],
};

export default config;
