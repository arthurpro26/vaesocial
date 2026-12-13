"use client";

import { CONSENT_REOPEN_EVENT } from "@/components/consent/consent-config";

// Lien du pied de page : rouvre le bandeau pour changer d'avis à tout moment.
export default function GererCookiesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_REOPEN_EVENT))}
      className={className}
    >
      Gérer les cookies
    </button>
  );
}
