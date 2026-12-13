import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrganizationJsonLd from "@/components/JsonLd";
import { GoogleTagManagerScript, GoogleTagManagerNoScript } from "@/components/GoogleTagManager";
import { GoogleAdsTag } from "@/components/GoogleAdsTag";
import { AttributionCapture } from "@/components/AttributionCapture";
import CookieBanner from "@/components/consent/CookieBanner";
import { CONSENT_DEFAULT_SCRIPT } from "@/components/consent/consent-config";
import { FormProgressProvider } from "@/lib/form-progress-context";
import { siteConfig, OG_IMAGE } from "@/lib/site-config";
import "./globals.css";

// 13/12/2026 — Thème 3 « Énergie » (choix d'Arthur, claude/refonte-concurrence-et-7-themes-13-decembre.md).
// Polices hébergées sur le site (fichiers dans app/fonts, licence SIL OFL) : plus d'appel à Google Fonts.
// Figtree pour le texte, Fredoka (arrondie) pour les titres, Outfit pour le logo (inchangée).
const figtree = localFont({
  src: [
    { path: "./fonts/figtree-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/figtree-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/figtree-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/figtree-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/figtree-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-sans",
  display: "swap",
});
const fredoka = localFont({
  src: [
    { path: "./fonts/fredoka-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/fredoka-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/fredoka-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/fredoka-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-display",
  display: "swap",
});
const outfit = localFont({
  src: [
    { path: "./fonts/outfit-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/outfit-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    images: [OG_IMAGE],
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    images: [OG_IMAGE],
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Explicite plutôt que de compter sur le défaut de Next.js : garantit un
// rendu 1:1 avec la largeur de l'écran sur tous les mobiles, sans zoom forcé.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Couleur des barres du navigateur sur téléphone (Safari iOS teinte sa barre
  // d'adresse). Sans cette ligne, Safari prenait l'orange du bouton collé en bas
  // (StickyCta) : barre orange sous le site, signalée par Arthur le 20/10/2026.
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${figtree.variable} ${fredoka.variable} ${outfit.variable}`}>
      <head>
        {/* Consentement cookies (13/12/2026) : tout refusé par défaut, AVANT toute
            balise Google. Voir components/consent/. */}
        <script id="consent-default" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }} />
        <OrganizationJsonLd />
        <GoogleTagManagerScript />
        <GoogleAdsTag />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        {/* Mémorise les paramètres du clic Google Ads (gclid, mot clé) pour les
            joindre au lead — voir lib/attribution.ts (19/10/2026). */}
        <AttributionCapture />
        {/* Lien d'évitement : invisible tant qu'il n'a pas le focus clavier,
            permet de sauter directement au contenu sans repasser par tout le
            header à chaque page (accessibilité clavier). */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-700 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Aller au contenu principal
        </a>
        <FormProgressProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </FormProgressProvider>
        <CookieBanner />
      </body>
    </html>
  );
}
