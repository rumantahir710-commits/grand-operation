import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      colors: {
        brand: {
          purple: "#7C3AED",
          pink: "#EC4899",
          orange: "#F97316",
          cyan: "#06B6D4",
          lime: "#84CC16",
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "float-1": "float 6s ease-in-out infinite",
        "float-2": "float 8s ease-in-out infinite 1s",
        "float-3": "float 7s ease-in-out infinite 2s",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(124,58,237,0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(236,72,153,0.6)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
