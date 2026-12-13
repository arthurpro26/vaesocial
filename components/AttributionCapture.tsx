"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";
import { CONSENT_ACCEPTED_EVENT } from "@/components/consent/consent-config";

/**
 * Mémorise, à l'arrivée sur le site, les paramètres du clic Google Ads
 * (gclid, mot clé, annonce, campagne) et l'origine de la visite, pour les
 * joindre au lead plus tard. Monté une seule fois dans app/layout.tsx ; ne rend rien.
 * Voir lib/attribution.ts (19/10/2026).
 * 13/12/2026 (CNIL) : seulement si le visiteur a accepté les cookies ; on relance
 * la capture au moment où il clique « Accepter » dans le bandeau.
 */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
    const surAccord = () => captureAttribution();
    window.addEventListener(CONSENT_ACCEPTED_EVENT, surAccord);
    return () => window.removeEventListener(CONSENT_ACCEPTED_EVENT, surAccord);
  }, []);
  return null;
}
