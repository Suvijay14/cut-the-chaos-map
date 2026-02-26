import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: "#0EA5A4",
        navy: "#1e2139",
        "dark-gray": "#2d3142",
        "light-bg": "#f5f6fa",
        "text-primary": "#1e2139",
        "text-secondary": "#64748b",
        "text-light": "#e8e9f3",
        "border-light": "#e2e8f0",
        "border-medium": "#cbd5e1",
        "border-dark": "#94a3b8",
        success: "#00c853",
        warning: "#f59e0b",
        critical: "#dc2626",
      },
      transitionDuration: {
        "300": "300ms",
      },
      boxShadow: {
        "nav-scroll": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
