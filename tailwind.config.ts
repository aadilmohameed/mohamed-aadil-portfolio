import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#07111F",
        secondary: "#0C1729",
        card: "#101827",
        accent: {
          DEFAULT: "#2563EB",
          light: "#3B82F6",
          dark: "#1D4ED8"
        },
        success: "#10B981",
        surface: {
          DEFAULT: "#101827",
          light: "#162031",
          border: "#1E2A3E"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        display: ["var(--font-poppins)", "Poppins", "sans-serif"],
        plex: ["var(--font-plex)", "IBM Plex Sans", "sans-serif"]
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        "hero-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(37,99,235,0.22) 0%, rgba(7,17,31,0) 70%)",
        "accent-gradient": "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
        "card-sheen": "linear-gradient(160deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 40%)"
      },
      boxShadow: {
        glow: "0 0 48px rgba(37,99,235,0.28)",
        "glow-sm": "0 0 22px rgba(37,99,235,0.2)",
        card: "0 1px 1px rgba(0,0,0,0.2), 0 12px 32px rgba(0,0,0,0.45)",
        "card-hover": "0 1px 1px rgba(0,0,0,0.2), 0 20px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(37,99,235,0.25)"
      },
      backdropBlur: {
        xs: "2px"
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulseSlow 3s ease-in-out infinite",
        "scan-line": "scanLine 4s linear infinite",
        "node-pulse": "nodePulse 2.4s ease-in-out infinite",
        "dash-flow": "dashFlow 22s linear infinite"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" }
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" }
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        nodePulse: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.25)" }
        },
        dashFlow: {
          "0%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-1000" }
        }
      }
    }
  },
  plugins: []
};

export default config;
