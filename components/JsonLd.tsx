import { siteConfig } from "@/lib/site-config";

// Balisage schema.org de base (Organization) affiché sur toutes les pages.
// Chaque future page diplôme ajoutera son propre JSON-LD (Course /
// EducationalOccupationalCredential) en plus de celui-ci.
export default function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.email,
    logo: `${siteConfig.url}/logo-square-1200.png`,
  };

  // 13/12/2026 : WebSite (nom du site dans les résultats Google) + raison sociale.
  const site = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "fr-FR",
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...data, legalName: "YL KADIMA" }) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(site) }}
      />
    </>
  );
}
