import type { Metadata } from "next";
import Container from "@/components/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de VAESocial : données collectées via le formulaire de prédiagnostic, finalités du traitement, conservation et vos droits RGPD.",
  alternates: { canonical: "/confidentialite" },
  // noindex tant que la durée de conservation et l'identité de l'éditeur ne sont
  // pas confirmées — à retirer une fois ces informations complétées.
  robots: { index: false, follow: true },
};

export default function ConfidentialitePage() {
  return (
    <section className="bg-white py-20">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Politique de confidentialité
        </h1>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Responsable du traitement</h2>
            <p className="mt-2">
              {siteConfig.name} est responsable du traitement des données collectées sur ce site.
              Contact :{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-brand-700 hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Données collectées</h2>
            <p className="mt-2">
              Via le formulaire de prédiagnostic : prénom, nom, téléphone, email, ainsi que vos
              réponses sur le diplôme visé, votre situation professionnelle, votre structure
              d&apos;exercice et votre expérience.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Finalité du traitement</h2>
            <p className="mt-2">
              Ces données sont utilisées exclusivement pour étudier votre éligibilité à un
              accompagnement VAE et vous recontacter à ce sujet. Elles ne sont ni revendues ni
              transmises à des tiers à des fins commerciales.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Durée de conservation</h2>
            <p className="mt-2">
              Vos données sont conservées pour une durée n&apos;excédant pas celle nécessaire aux
              finalités pour lesquelles elles ont été collectées, conformément à la réglementation
              applicable en matière de protection des données.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Cookies et mesure d&apos;audience</h2>
            <p className="mt-2">
              Ce site peut utiliser des outils de mesure d&apos;audience et de suivi des
              conversions (Google Tag Manager, Google Analytics, Google Ads) pour comprendre la
              fréquentation du site et l&apos;efficacité de nos campagnes. Lorsque vous
              arrivez sur le site depuis une annonce Google Ads, l&apos;identifiant technique
              du clic et le mot clé de l&apos;annonce sont conservés dans votre navigateur
              (90 jours au plus) et joints à votre demande si vous remplissez le formulaire,
              afin de mesurer quelles annonces aboutissent à un accompagnement. Ces données ne
              servent à aucune autre finalité.
            </p>
            <p className="mt-2">
              Les cookies de Google (mesure des annonces et d&apos;audience) ne sont déposés
              qu&apos;avec votre accord, donné dans le bandeau affiché à votre première visite.
              Votre choix est conservé 6 mois. Vous pouvez le modifier à tout moment avec le
              lien « Gérer les cookies » en bas de chaque page.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Vos droits</h2>
            <p className="mt-2">
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification,
              d&apos;opposition et de suppression de vos données. Pour l&apos;exercer, écrivez-nous
              à{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-brand-700 hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
