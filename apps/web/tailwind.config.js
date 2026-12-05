/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        /* ---- The Living Land tokens ---- */
        ink: "#1B1030",
        cream: "#FFE2A8",
        sand: "#FFD58A",
        "text-on-scene": "#FFFFFF",
        "scene-sky-start": "var(--scene-sky-start)",
        "scene-sky-mid": "var(--scene-sky-mid)",
        "scene-sky-end": "var(--scene-sky-end)",
        "scene-hill-1": "var(--scene-hill-1)",
        "scene-hill-2": "var(--scene-hill-2)",
        "scene-hill-3": "var(--scene-hill-3)",
        "scene-tree": "var(--scene-tree)",
        "scene-sun": "var(--scene-sun)",

        /* ---- Semantic palette ---- */
        border: "rgba(255,255,255,0.18)",
        "border-medium": "rgba(255,255,255,0.24)",
        input: "rgba(255,255,255,0.20)",
        ring: "#FFFFFF",
        background: "#140C26",
        "background-primary": "rgba(14,8,28,0.55)",
        "background-secondary": "rgba(255,255,255,0.06)",
        surface: "rgba(255,255,255,0.06)",
        foreground: "#FFFFFF",
        "foreground-primary": "#FFFFFF",
        "foreground-secondary": "rgba(255,255,255,0.72)",
        "muted-foreground": "rgba(255,255,255,0.72)",
        primary: { DEFAULT: "#2F8F6B", foreground: "#FFFFFF" },
        secondary: { DEFAULT: "#FFD58A", foreground: "#1B1030" },
        muted: { DEFAULT: "rgba(255,255,255,0.12)", foreground: "rgba(255,255,255,0.72)" },
        accent: { DEFAULT: "#FFE2A8", foreground: "#1B1030" },
        card: { DEFAULT: "rgba(14,8,28,0.55)", foreground: "#FFFFFF" },
        popover: { DEFAULT: "rgba(14,8,28,0.95)", foreground: "#FFFFFF" },
        success: "#3DD68C",
        warning: "#F6B94A",
        danger: "#FF7A6B",
        error: "#FF7A6B",
        info: "#7CC7FF",
        line: "rgba(255,255,255,0.12)",

        /* ---- Legacy token compatibility (marketing pages) ---- */
        "climate-color-brand-forest": "#2F8F6B",
        "climate-color-border-medium": "rgba(255,255,255,0.24)",
        "climate-color-background-secondary": "rgba(255,255,255,0.06)",
        "climate-color-background-primary": "rgba(14,8,28,0.55)",
        "climate-color-foreground-primary": "#FFFFFF",
        "climate-color-foreground-secondary": "rgba(255,255,255,0.72)",
        "climate-color-semantic-success": "#3DD68C",
        "climate-color-semantic-warning": "#F6B94A",
        "climate-color-semantic-error": "#FF7A6B",
        "climate-color-primary": "#FFE2A8",
        "climate-color-overlay-focus": "#FFFFFF",
        "climate-color-overlay-selected": "rgba(255,226,168,0.12)",
      },
      borderRadius: {
        card: "24px",
        pill: "26px",
        orb: "50%",
      },
      fontFamily: {
        sans: ["var(--font-ui)", "system-ui", "sans-serif"],
        heading: ["var(--font-display)", "Georgia", "serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      maxWidth: {
        scene: "1180px",
      },
      keyframes: {
        "orb-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 24px rgba(196, 106, 30, 0.45)",
            transform: "scale(1)",
          },
          "50%": {
            boxShadow: "0 0 44px rgba(255, 226, 168, 0.75)",
            transform: "scale(1.05)",
          },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "orb-pulse": "orb-pulse 2400ms ease-in-out infinite",
        "fade-up": "fade-up 400ms ease-out both",
      },
    },
  },
  plugins: [],
};
