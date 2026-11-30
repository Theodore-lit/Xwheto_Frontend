import { useColorScheme } from "nativewind";

/**
 * Couleurs pour les props qui n'acceptent pas de classe Tailwind
 * (color d'une icône, couleurs d'un LinearGradient…).
 *
 * ⚠️ À garder synchronisé avec les variables de global.css
 * (les hex sont les valeurs calculées du HSL, :root = clair, .dark = sombre).
 */
const COLORS = {
  light: {
    brandPrimary: "#96E0E8", // --color-brand-primary (Bleu Ciel)
    brandDeep: "#36D6E7", // --color-brand-deep
    accent: "#005A71", //    --color-text-accent
    muted: "#65758B", //     --color-text-muted
    main: "#0F1729", //      --color-text-main
  },
  dark: {
    brandPrimary: "#96E0E8",
    brandDeep: "#36D6E7",
    accent: "#36D6E7",
    muted: "#94A3B8",
    main: "#F8FAFC",
  },
} as const;

export function useThemeColors() {
  const { colorScheme } = useColorScheme();
  return COLORS[colorScheme === "dark" ? "dark" : "light"];
}
