export const siteConfig = {
  name: "VAESocial",
  title: "VAESocial — Accompagnement VAE dans le secteur social et médico-social",
  description:
    "VAESocial accompagne les professionnels du secteur social et médico-social dans l'obtention de leur diplôme par la Validation des Acquis de l'Expérience (DEES, DEAES, DEEJE, DEME, DEAP, DEAS, DEASS, CAFERUIS, DEETS).",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vae-social.fr",
  phone: "+33 0000000000",
  email: "arthurpro@avenir-professionnel.fr",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID,
  gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  googleAdsConversionId: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID,
} as const;

// Image de partage (WhatsApp, Facebook, LinkedIn…), 1200 × 630, ajoutée le
// 13/12/2026. Une page qui définit son propre `openGraph` ou `twitter` doit la
// remettre elle-même : Next.js remplace l'objet entier au lieu de le fusionner.
export const OG_IMAGE = {
  url: "/og-vaesocial.png",
  width: 1200,
  height: 630,
  alt: "VAESocial : accompagnement à la VAE dans le social, le médico-social et la santé",
};
