/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    container: {
      center: true,
      padding: "5%",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1320px",
      },
    },

    extend: {
      /* =========================
         COLORS
      ========================= */

      colors: {
        primary: "#0E1F4D",
        secondary: "#D3B13F",
        dark: "#111827",
        light: "#F8FAFC",
        paragraph: "#64748B",

        border: "#E5E7EB",

        success: "#22C55E",
        danger: "#EF4444",
      },

      /* =========================
         FONTS
      ========================= */

      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },

      /* =========================
         SHADOWS
      ========================= */

      boxShadow: {
        navbar: "0 12px 40px rgba(15,23,42,.08)",

        card: "0 15px 40px rgba(15,23,42,.08)",

        premium:
          "0 25px 80px rgba(15,23,42,.10)",

        glow:
          "0 20px 60px rgba(211,177,63,.30)",
      },

      /* =========================
         BORDER RADIUS
      ========================= */

      borderRadius: {
        xl: "20px",
        "2xl": "24px",
        "3xl": "32px",
        "4xl": "40px",
      },

      /* =========================
         BACKGROUND
      ========================= */

      backgroundImage: {
        hero:
          "linear-gradient(135deg,#ffffff 0%,#F8FAFC 50%,#EEF5FF 100%)",

        gold:
          "linear-gradient(135deg,#D3B13F,#E7C866)",

        navy:
          "linear-gradient(135deg,#0E1F4D,#1D356F)",
      },

      /* =========================
         ANIMATION
      ========================= */

      animation: {
        float: "float 5s ease-in-out infinite",

        pulseSlow: "pulseSlow 4s infinite",

        rotateSlow: "rotateSlow 20s linear infinite",

        fadeUp: "fadeUp .8s ease forwards",
      },

      /* =========================
         KEYFRAMES
      ========================= */

      keyframes: {
        float: {
          "0%,100%": {
            transform: "translateY(0)",
          },

          "50%": {
            transform: "translateY(-14px)",
          },
        },

        pulseSlow: {
          "0%,100%": {
            opacity: "1",
          },

          "50%": {
            opacity: ".6",
          },
        },

        rotateSlow: {
          from: {
            transform: "rotate(0deg)",
          },

          to: {
            transform: "rotate(360deg)",
          },
        },

        fadeUp: {
          from: {
            opacity: "0",
            transform: "translateY(35px)",
          },

          to: {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },

      /* =========================
         SPACING
      ========================= */

      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
      },

      /* =========================
         MAX WIDTH
      ========================= */

      maxWidth: {
        content: "1320px",
      },

      /* =========================
         TRANSITION
      ========================= */

      transitionTimingFunction: {
        smooth: "cubic-bezier(.4,0,.2,1)",
      },
    },
  },

  plugins: [],
};