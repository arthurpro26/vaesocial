import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette teal/émeraude profonde — identité visuelle originale VAESocial
        // (volontairement différente des références du secteur type "bleu marine + blanc").
        // Version assombrie/désaturée par rapport au teal Tailwind standard pour un
        // rendu plus premium, moins "vif" — retour utilisateur du 2026-08-01.
        //
        // 2026-09-03 — Les valeurs ne sont plus écrites en dur ici mais lues dans
        // des variables CSS définies sur :root (voir app/globals.css). Les valeurs
        // teal sont EXACTEMENT les mêmes qu'avant : aucun changement visuel sur les
        // pages existantes. Le seul intérêt du passage par variables est de pouvoir
        // repeindre une page entière en ajoutant une classe sur un conteneur
        // (`.theme-rose` sur /auxiliaire-puericulture), sans dupliquer un seul
        // composant ni toucher aux ~37 classes `brand-*` utilisées dans le site.
        //
        // Format `rgb(var(--x) / <alpha-value>)` : indispensable pour que les
        // variantes avec opacité déjà présentes (bg-brand-50/60,
        // shadow-brand-900/5, text-brand-50/90...) continuent de fonctionner.
        brand: {
          50: "rgb(var(--brand-50) / <alpha-value>)",
          100: "rgb(var(--brand-100) / <alpha-value>)",
          200: "rgb(var(--brand-200) / <alpha-value>)",
          300: "rgb(var(--brand-300) / <alpha-value>)",
          400: "rgb(var(--brand-400) / <alpha-value>)",
          500: "rgb(var(--brand-500) / <alpha-value>)",
          600: "rgb(var(--brand-600) / <alpha-value>)",
          700: "rgb(var(--brand-700) / <alpha-value>)",
          800: "rgb(var(--brand-800) / <alpha-value>)",
          900: "rgb(var(--brand-900) / <alpha-value>)",
        },
        // Accent des boutons d'action. 23/11/2026 : bleu institutionnel (maquette 6),
        // à la place du corail/orange. Les boutons posés sur un fond marine
        // (appel final, étape centrale) sont passés en blanc dans leurs composants.
        // 13/12/2026 — Thème 3 « Énergie » : boutons rose framboise. 600 (#D42A80) garde un
        // contraste de 4,7:1 avec un texte blanc (norme d'accessibilité AA) ; 400/500 (rose vif)
        // servent aux mots mis en valeur sur fond prune, jamais pour un texte sur fond blanc.
        accent: {
          50: "#fff0f7",
          100: "#ffd9eb",
          400: "#ff73b5",
          500: "#ff4fa3",
          600: "#d42a80",
          700: "#b81f6c",
          900: "#5c0a35",
        },
        // Vert menthe : chiffres et petits titres sur fond prune uniquement.
        menthe: { 300: "#9ff6eb", 400: "#6ef0e0", 500: "#3fd9c6" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        logo: ["var(--font-logo)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      // 23/11/2026 — angles sobres (maquette 6 « Fiche officielle ») : les cartes
      // passent de 1 à 1,5 rem d'arrondi à 6 et 8 px, partout, sans toucher aux classes.
      // 13/12/2026 — Thème 3 « Énergie » : retour à des angles généreux (cartes 16 à 28 px).
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
