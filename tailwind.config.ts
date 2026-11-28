import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        element: {
          primary: "var(--element-primary)",
          secondary: "var(--element-secondary)",
          tertiary: "var(--element-tertiary)",
          inverse: "var(--element-inverse)",
          accent: "var(--element-accent)",
          "divider-primary": "var(--element-divider-primary)",
          "divider-accent": "var(--element-divider-accent)",
          "divider-inverse": "var(--element-divider-inverse)"
        },
        container: {
          primary: "var(--container-primary)",
          secondary: "var(--container-secondary)",
          tertiary: "var(--container-tertiary)",
          inverse: "var(--container-inverse)",
          accent: "var(--container-accent)",
          opacity: "var(--container-opacity)"
        }
      },
      backgroundImage: {
        "gradient-green": "var(--paint-gradient-green)"
      },
      borderRadius: {
        zero: "var(--corner-zero)",
        xs: "var(--corner-xs)",
        s: "var(--corner-s)",
        m: "var(--corner-m)",
        l: "var(--corner-l)",
        xl: "var(--corner-xl)",
        "2xl": "var(--corner-2xl)",
        "3xl": "var(--corner-3xl)",
        "4xl": "var(--corner-4xl)",
        "5xl": "var(--corner-5xl)",
        circle: "var(--corner-circle)"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        logo: ["var(--font-logo)"]
      },
      spacing: {
        zero: "var(--padding-zero)",
        "5xs": "var(--padding-5xs)",
        "4xs": "var(--padding-4xs)",
        "3xs": "var(--padding-3xs)",
        "2xs": "var(--padding-2xs)",
        xs: "var(--padding-xs)",
        s: "var(--padding-s)",
        m: "var(--padding-m)",
        l: "var(--padding-l)",
        xl: "var(--padding-xl)",
        "2xl": "var(--padding-2xl)",
        "3xl": "var(--padding-3xl)",
        "4xl": "var(--padding-4xl)"
      }
    }
  },
  plugins: []
};

export default config;
