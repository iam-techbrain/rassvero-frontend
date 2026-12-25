/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "#E2E8F0",
        input: "#CBD5E1",
        ring: "#0F172A",
        background: "#F8FAFC",
        foreground: "#0F172A",
        surface: "#F1F5F9",
        primary: {
          DEFAULT: "#0F172A",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#F1F5F9",
          foreground: "#0F172A",
        },
        muted: {
          DEFAULT: "#F1F5F9",
          foreground: "#475569",
        },
        accent: {
          DEFAULT: "#EEF2FF",
          foreground: "#4338CA",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F172A",
        },
      },
      fontFamily: {
        serif: ["'Inter'", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        sans: ["'Inter'", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        lg: "16px",
        md: "12px",
        sm: "8px",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03)",
        elevated: "0 12px 32px rgba(15, 23, 42, 0.08)",
        cardHover: "0 18px 38px rgba(15, 23, 42, 0.09)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
