import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta del logo: azul marino / índigo + azul claro
        teal: {
          dark: "#2B2A8C", // índigo del logo (paneles y secciones oscuras)
          darker: "#1E1D63", // variación más oscura (footer / video)
          soft: "#3A39A6", // variación para inputs sobre fondo oscuro
        },
        cream: "#F4F7FB", // fondo claro azulado
        mint: {
          DEFAULT: "#A8C8E8", // azul claro del logo (botones)
          dark: "#8FB6DD",
        },
        // Azul de acento con contraste AA sobre fondos claros
        accent: "#2F6AAB",
        ink: {
          DEFAULT: "#2B2A8C",
          soft: "#4B5563", // gris más oscuro para mejor legibilidad (AA)
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-montserrat)", "var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
