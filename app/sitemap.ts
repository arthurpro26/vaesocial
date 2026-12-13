import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { DIPLOMES } from "@/lib/site-data";
import { BLOG_ARTICLES } from "@/lib/blog-data";

// N'inclut que les pages réellement indexables : /cgv et /confidentialite
// restent en noindex (contenu juridique pas encore entièrement confirmé —
// voir les commentaires dans ces fichiers) et sont donc volontairement
// absentes d'ici tant que ce n'est pas levé.
// Dates de DERNIÈRE MODIFICATION RÉELLE du contenu (13/12/2026). Avant, chaque
// page annonçait la date du build : Google ignore un lastmod qui bouge à chaque
// mise en ligne sans vrai changement. RÈGLE : quand on change vraiment le texte
// d'une page, on met à jour SA date ici (les articles utilisent dateModified).
const MAJ = {
  accueil: "2026-12-13",
  diplomes: "2026-12-13", // gabarit commun + lib/diplomes-data.ts
  aesh: "2026-12-13",
  prediagnostic: "2026-11-19",
  quiSommesNous: "2026-12-13",
  blog: "2026-11-19",
  mentions: "2026-12-13",
};
const d = (iso: string) => new Date(`${iso}T12:00:00+01:00`);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = d(MAJ.diplomes);

  return [
    {
      url: siteConfig.url,
      lastModified: d(MAJ.accueil),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...DIPLOMES.map((d) => ({
      url: `${siteConfig.url}/${d.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${siteConfig.url}/vae-aesh`,
      lastModified: d(MAJ.aesh),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/prediagnostic`,
      lastModified: d(MAJ.prediagnostic),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/qui-sommes-nous`,
      lastModified: d(MAJ.quiSommesNous),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: d(MAJ.blog),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...BLOG_ARTICLES.map((a) => ({
      url: `${siteConfig.url}/blog/${a.slug}`,
      lastModified: new Date(a.dateModified ?? a.datePublished),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${siteConfig.url}/mentions-legales`,
      lastModified: d(MAJ.mentions),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
