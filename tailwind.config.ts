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
        navy: {
          DEFAULT: "#0a0f1e",
          light: "#111827",
          card: "#0d1529",
          border: "#1a2744",
        },
        teal: {
          DEFAULT: "#00f5d4",
          dim: "#00c4aa",
          glow: "rgba(0,245,212,0.15)",
        },
        amber: {
          DEFAULT: "#ffbe0b",
          dim: "#e5a800",
          glow: "rgba(255,190,11,0.15)",
        },
        muted: "#8b97b3",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        float: "float 4s ease-in-out infinite",
        pulse_soft: "pulseSoft 2s ease-in-out infinite",
        gradient: "gradient 6s ease infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        pulseSoft: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        gradient: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backgroundSize: {
        "200%": "200% 200%",
      },
      boxShadow: {
        teal: "0 0 30px rgba(0,245,212,0.25)",
        amber: "0 0 30px rgba(255,190,11,0.25)",
        glow: "0 8px 40px rgba(0,245,212,0.15)",
      },
    },
  },
  plugins: [],
};
export default config;
