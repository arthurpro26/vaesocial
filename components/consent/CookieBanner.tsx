"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_ACCEPTED_EVENT,
  CONSENT_MAX_AGE_JOURS,
  CONSENT_REOPEN_EVENT,
  CONSENT_STORAGE_KEY,
} from "@/components/consent/consent-config";

type Choix = "accepte" | "refuse";

function lireChoix(): Choix | null {
  try {
    const c = JSON.parse(window.localStorage.getItem(CONSENT_STORAGE_KEY) || "null");
    if (c && (c.choix === "accepte" || c.choix === "refuse") && Date.now() - c.date < CONSENT_MAX_AGE_JOURS * 864e5) {
      return c.choix;
    }
  } catch {}
  return null;
}

function appliquer(choix: Choix) {
  const etat = choix === "accepte" ? "granted" : "denied";
  // window.gtag est défini dans <head> par le script de démarrage (consent-config.ts).
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (!w.gtag) return;
  w.gtag("consent", "update", {
    ad_storage: etat,
    ad_user_data: etat,
    ad_personalization: etat,
    analytics_storage: etat,
  });
}

// Bandeau cookies : « Refuser » et « Accepter » ont exactement le même poids
// (exigence CNIL). Tant qu'aucun choix n'est fait, rien n'est déposé : le
// script de démarrage a tout mis sur « refusé ».
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Lu après le premier affichage (le choix est dans le navigateur, pas sur le serveur).
    const t = window.setTimeout(() => {
      if (!lireChoix()) setVisible(true);
    }, 0);
    const rouvrir = () => setVisible(true);
    window.addEventListener(CONSENT_REOPEN_EVENT, rouvrir);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(CONSENT_REOPEN_EVENT, rouvrir);
    };
  }, []);

  function choisir(choix: Choix) {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ choix, date: Date.now() }));
    } catch {}
    appliquer(choix);
    setVisible(false);
    if (choix === "accepte") {
      try {
        window.dispatchEvent(new Event(CONSENT_ACCEPTED_EVENT));
      } catch {}
    }
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookies"
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4"
    >
      <div className="mx-auto max-w-3xl rounded-lg bg-white p-4 shadow-2xl ring-1 ring-brand-900/15 sm:flex sm:items-center sm:gap-5 sm:p-5">
        <p className="text-sm leading-relaxed text-slate-700">
          Nous utilisons des cookies Google pour mesurer l&apos;efficacité de nos annonces. Ils ne sont
          déposés que si vous acceptez.{" "}
          <Link href="/confidentialite" className="font-medium text-brand-700 underline underline-offset-2">
            En savoir plus
          </Link>
        </p>
        <div className="mt-3 flex flex-none gap-2 sm:mt-0">
          <button
            type="button"
            onClick={() => choisir("refuse")}
            className="flex-1 rounded-md bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 sm:flex-none"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => choisir("accepte")}
            className="flex-1 rounded-md bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 sm:flex-none"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
