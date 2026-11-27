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
        bg: {
          light: "#fbfaf8",
          dark: "#161513",
        },
        surface: {
          light: "#ffffff",
          dark: "#1e1d1a",
        },
        text: {
          primary: {
            light: "#1c1b19",
            dark: "#f1efea",
          },
          secondary: {
            light: "#5d5a54",
            dark: "#b0ada5",
          },
          tertiary: {
            light: "#8a867e",
            dark: "#85827a",
          },
        },
        line: {
          light: "#e7e4dd",
          dark: "#2e2c28",
        },
        accent: {
          light: "#d9480f",
          dark: "#ff8a4c",
        },
        "accent-bg": {
          light: "#fff0e8",
          dark: "#2b1d14",
        },
      },
      borderRadius: {
        DEFAULT: "8px",
      },
      maxWidth: {
        content: "760px",
      },
      fontSize: {
        xs: "0.8125rem",
        sm: "0.875rem",
        base: "0.9375rem",
      },
      spacing: {
        4.5: "11px",
      },
      animation: {
        pulse: "pulse 1.4s ease-in-out infinite",
      },
      keyframes: {
        pulse: {
          "50%": { opacity: "0.5" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
