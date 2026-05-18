import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0705",
        "deep-ink": "#120E0A",
        lacquer: "#1C1410",
        ember: "#C4391A",
        "gold-leaf": "#C8963E",
        jade: "#3D7A5F",
        cream: "#F5EDD8",
        muted: "#8A7A6A",
        line: "#2A1F18",
      },
      fontFamily: {
        display: ["var(--font-shippori)", "serif"],
        body: ["var(--font-outfit)", "sans-serif"],
        accent: ["var(--font-dm-serif)", "serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
        "width-grow": "widthGrow 1s ease forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        widthGrow: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
