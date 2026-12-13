// Consentement aux cookies (13/12/2026, demande d'Arthur). Partagé entre le
// script de démarrage (app/layout.tsx), le bandeau et le lien du pied de page.
// Le choix est gardé 6 mois (durée recommandée par la CNIL), puis redemandé.
export const CONSENT_STORAGE_KEY = "vaesocial-consentement-cookies";
export const CONSENT_MAX_AGE_JOURS = 183;
export const CONSENT_REOPEN_EVENT = "vaesocial:gerer-cookies";
// 13/12/2026 (CNIL) : envoyé quand le visiteur ACCEPTE, pour que lib/attribution.ts
// mémorise alors le clic publicitaire et l'origine de la visite (jamais avant).
export const CONSENT_ACCEPTED_EVENT = "vaesocial:cookies-acceptes";

/** Vrai seulement si le visiteur a accepté les cookies il y a moins de 6 mois. */
export function consentementAccepte(): boolean {
  try {
    const c = JSON.parse(window.localStorage.getItem(CONSENT_STORAGE_KEY) || "null");
    return Boolean(c && c.choix === "accepte" && Date.now() - c.date < CONSENT_MAX_AGE_JOURS * 864e5);
  } catch {
    return false;
  }
}

// Exécuté dans <head> AVANT la balise Google : tout est refusé par défaut
// (mode Consentement de Google, v2). Si le visiteur a déjà accepté il y a moins
// de 6 mois, on rétablit l'accord tout de suite, avant le premier envoi.
export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied'
});
gtag('set', 'ads_data_redaction', true);
try {
  var c = JSON.parse(localStorage.getItem('${CONSENT_STORAGE_KEY}') || 'null');
  if (c && c.choix === 'accepte' && Date.now() - c.date < ${CONSENT_MAX_AGE_JOURS} * 864e5) {
    gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
  }
} catch (e) {}
`;
