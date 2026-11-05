import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,json}"],
  theme: {
    extend: {
      screens: {
        xs: "380px",
      },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        shine: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        shimmerText: { to: { backgroundPosition: "-220% 0" } },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
        shine: "shine 4s linear infinite",
        spinSlow: "spinSlow 22s linear infinite",
        shimmerText: "shimmerText 4.5s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
