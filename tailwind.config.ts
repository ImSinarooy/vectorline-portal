import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#03121A",
          900: "#061A22",
          800: "#0D242E",
          700: "#16303B",
          600: "#1B2D33",
        },
        petrol: {
          700: "#0A4E60",
          600: "#0E6376",
          500: "#0C8AA2",
          400: "#2FA6BC",
          100: "#E3F0F3",
          50: "#F1F7F9",
        },
        ink: {
          900: "#0B1B22",
          700: "#334750",
          500: "#647880",
          400: "#8A9AA1",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F7F8F8",
          sunken: "#F1F3F4",
        },
        line: {
          DEFAULT: "#E6E9EA",
          strong: "#D6DBDD",
        },
        state: {
          success: "#1E7A55",
          successBg: "#E8F4EF",
          warning: "#A66A0B",
          warningBg: "#FCF2E2",
          danger: "#A5342C",
          dangerBg: "#FBECEA",
          info: "#0C8AA2",
          infoBg: "#E3F0F3",
        },
      },
      borderRadius: {
        card: "12px",
        control: "8px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11, 27, 34, 0.04)",
        raised: "0 6px 24px rgba(11, 27, 34, 0.08)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1440px",
      },
      spacing: {
        sidebar: "256px",
      },
    },
  },
  plugins: [],
};

export default config;
