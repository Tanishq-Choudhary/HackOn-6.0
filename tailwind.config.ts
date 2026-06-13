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
        "amz-dark": "#131921",
        "amz-blue": "#232F3E",
        "amz-blue-light": "#37475A",
        "amz-orange": "#FF9900",
        "amz-orange-hover": "#FA8900",
        "amz-link": "#007185",
        "amz-link-hover": "#C7511F",
        "amz-green": "#067D62",
        "amz-green-light": "#067D62",
        "amz-bg": "#EAEDED",
        "amz-card": "#FFFFFF",
        "amz-star": "#FFA41C",
        "amz-red": "#B12704",
        "amz-yellow-btn": "#FFD814",
        "amz-yellow-btn-hover": "#F7CA00",
        "amz-orange-btn": "#FFA41C",
        "amz-orange-btn-hover": "#FA8900",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        amazon: [
          "Amazon Ember",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        "xxs": "11px",
        "xs-amz": "12px",
        "sm-amz": "13px",
        "base-amz": "14px",
        "lg-amz": "16px",
        "xl-amz": "18px",
        "2xl-amz": "21px",
        "3xl-amz": "24px",
        "4xl-amz": "28px",
      },
      maxWidth: {
        "amz": "1500px",
      },
      animation: {
        "fadeIn": "fadeIn 0.4s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
