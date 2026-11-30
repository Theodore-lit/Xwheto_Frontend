module.exports = {
  content: [
  "./App.{js,jsx,ts,tsx}",
  "./src/**/*.{js,jsx,ts,tsx}",
],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      // Les valeurs viennent des variables CSS de global.css (:root = clair, .dark = sombre).
      // Les hex ci-dessous sont les valeurs CLAIRES calculées ; voir global.css pour le détail.
      colors: {
        brand: {
          primary: "hsl(var(--color-brand-primary) / <alpha-value>)", // ≈ #96E0E8 Bleu Ciel (identique clair/sombre)
          accent: "hsl(var(--color-brand-accent) / <alpha-value>)",   // ≈ #B7576C Rosé / Terracotta (identique clair/sombre)
          dark: "hsl(var(--color-brand-dark) / <alpha-value>)",       // ≈ #0F1729 Ardoise (identique clair/sombre)
          deep: "hsl(var(--color-brand-deep) / <alpha-value>)",       // ≈ #36D6E7 Cyan vif (identique clair/sombre)
          tint: "hsl(var(--color-brand-tint) / <alpha-value>)",       // ≈ #E3F0F2 clair / ≈ #0A4B52 sombre : fonds teintés, segments inactifs
        },
        glass: {
          bg: "rgba(17, 24, 39, 0.60)",
          border: "rgba(150, 225, 233, 0.2)",
          glow: "rgba(150, 225, 233, 0.15)",
        },
        liquid: {
          bg: "rgba(255, 255, 255, 0.80)",
          border: "rgba(255, 255, 255, 0.9)",
        },
        app: {
          bg: "hsl(var(--color-bg-app) / <alpha-value>)",     // ≈ #F9FAFB clair / ≈ #090E1A sombre : fond d'écran
          card: "hsl(var(--color-bg-card) / <alpha-value>)",  // #FFFFFF clair / ≈ #10192D sombre : cartes
          tint: "hsl(var(--color-bg-tint) / <alpha-value>)",  // ≈ #DAF7FB clair / ≈ #0B3C41 sombre : fonds cyan teintés
          btn: "hsl(var(--color-btn-primary) / <alpha-value>)", // ≈ #36D6E7 : bouton principal (identique clair/sombre)
        },
        content: {
          main: "hsl(var(--color-text-main) / <alpha-value>)",   // ≈ #0F1729 clair / ≈ #F8FAFC sombre : texte principal
          muted: "hsl(var(--color-text-muted) / <alpha-value>)", // ≈ #65758B clair / ≈ #94A3B8 sombre : texte secondaire
          accent: "hsl(var(--color-text-accent) / <alpha-value>)",     // ≈ #005A71 clair / ≈ #36D6E7 sombre : titres et liens accentués
          "on-btn": "hsl(var(--color-on-btn-primary) / <alpha-value>)", // ≈ #0F1729 : texte sur bouton principal
        },
        line: "hsl(var(--color-border) / <alpha-value>)", // ≈ #E1E7EF clair / ≈ #384252 sombre : bordures d'inputs et de cartes
      },
      boxShadow: {
        "glass-glow": "0 0 20px rgba(150, 225, 233, 0.35)",
        "liquid-soft":
          "-6px -6px 14px rgba(255, 255, 255, 0.9), 8px 12px 20px rgba(161, 236, 244, 0.3)",
      },
      fontFamily: {
        sora: ["Sora-Regular", "sans-serif"],
        "sora-medium": ["Sora-Medium", "sans-serif"],
        "sora-semibold": ["Sora-SemiBold", "sans-serif"],
        "sora-bold": ["Sora-Bold", "sans-serif"],

        inter: ["Inter-Regular", "sans-serif"],
        "inter-medium": ["Inter-Medium", "sans-serif"],
        "inter-semibold": ["Inter-SemiBold", "sans-serif"],
        "inter-bold": ["Inter-Bold", "sans-serif"],
      },
      borderRadius: {
        xl: "16px",
        "2xl": "24px",
        "3xl": "32px",
      },
    },
  },
  plugins: [],
};