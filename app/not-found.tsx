import Link from "next/link";
import Container from "@/components/Container";

// 13/12/2026 — Page « introuvable » aux couleurs du thème 3 (avant : page par défaut de Next.js,
// sans titre H1 ni texte en français). Statut 404 conservé, non indexée.
export const metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-brand-900 bg-[radial-gradient(circle_at_85%_15%,rgba(255,79,163,0.24),transparent_38%)] py-20 text-white sm:py-28">
      <Container className="max-w-2xl text-center">
        <p className="text-sm font-semibold text-menthe-400">Erreur 404</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Cette page n&apos;existe pas (ou plus).</h1>
        <p className="mt-5 text-lg leading-relaxed text-brand-100">Le lien est peut-être ancien. Retrouvez votre diplôme ou testez votre éligibilité depuis l&apos;accueil.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/#prediagnostic-form" className="rounded-full bg-accent-600 px-7 py-3.5 font-bold text-white transition hover:bg-accent-700">Tester mon éligibilité</Link>
          <Link href="/#diplomes" className="rounded-full bg-white/10 px-7 py-3.5 font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20">Voir les diplômes</Link>
        </div>
      </Container>
    </section>
  );
}
