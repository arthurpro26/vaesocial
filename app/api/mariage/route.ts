import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { isRateLimited } from "@/lib/rate-limit";

// Questionnaire « site de mariage » (page cachée public/questionnaire-mariage-7k2.html).
// Indépendant du prédiagnostic VAE : ne touche ni au formulaire VAE, ni au Sheet.
// Reçoit les réponses + photos + faire-part et les envoie par e-mail à Arthur
// avec le même SMTP que les leads VAE.

export const runtime = "nodejs";

const DESTINATAIRE = process.env.LEADS_RECIPIENT_EMAIL || "arthurpro@avenir-professionnel.fr";

// Sites de mariage en ligne : réponses des invités copiées aux mariés
// + e-mail de confirmation à l'invité. Clé = champ caché « _site » de la page.
const SITES: Record<string, { couple: string; email: string }> = {
  "celia-celio": { couple: "Celia & Celio", email: "celiatibi@yahoo.com" },
};
const MAX_FICHIERS = 12; // 10 photos + 1 PDF + 1 MP3
const MAX_TOTAL = 20 * 1024 * 1024; // 20 Mo

const echap = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited("mariage:" + ip)) {
    return NextResponse.json({ error: "Trop d'envois. Réessayez dans quelques minutes." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Envoi illisible." }, { status: 400 });
  }

  // Piège à robots
  if (String(form.get("_honey") || "").trim()) return NextResponse.json({ ok: true });

  const lignes: [string, string][] = [];
  const pieces: { filename: string; content: Buffer; contentType: string }[] = [];
  let total = 0;

  for (const [cle, valeur] of form.entries()) {
    if (cle.startsWith("_")) continue;
    if (typeof valeur === "string") {
      if (valeur.trim()) lignes.push([cle, valeur.trim().slice(0, 4000)]);
      continue;
    }
    if (!valeur.size) continue;
    const typeOk =
      valeur.type.startsWith("image/") ||
      valeur.type.startsWith("audio/") ||
      valeur.type === "application/pdf" ||
      /\.(mp3|m4a)$/i.test(valeur.name || "");
    if (!typeOk || pieces.length >= MAX_FICHIERS) continue;
    total += valeur.size;
    if (total > MAX_TOTAL) {
      return NextResponse.json({ error: "Fichiers trop lourds (20 Mo maximum au total)." }, { status: 413 });
    }
    pieces.push({
      filename: valeur.name || `${cle}.${valeur.type === "application/pdf" ? "pdf" : "jpg"}`,
      content: Buffer.from(await valeur.arrayBuffer()),
      contentType: valeur.type,
    });
  }

  const get = (k: string) => lignes.find(([c]) => c === k)?.[1] || "";
  const couple = [get("Prénom 1"), get("Prénom 2")].filter(Boolean).join(" & ") || "Couple";
  const sujetPage = String(form.get("_sujet") || "").trim().slice(0, 150);
  const site = SITES[String(form.get("_site") || "")];
  const emailClient = get("email");

  const texte = lignes.map(([c, v]) => `${c} : ${v}`).join("\n") + `\n\nFichiers joints : ${pieces.length}`;
  const html =
    `<h2 style="font-family:Georgia,serif">${echap(sujetPage || "💍 Questionnaire site de mariage — " + couple)}</h2>` +
    `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">` +
    lignes
      .map(
        ([c, v]) =>
          `<tr><td style="border:1px solid #ddd;background:#f7f3ec;font-weight:bold">${echap(c)}</td>` +
          `<td style="border:1px solid #ddd">${echap(v).replace(/\n/g, "<br>")}</td></tr>`
      )
      .join("") +
    `</table><p style="font-family:Arial,sans-serif">Fichiers joints : ${pieces.length}</p>`;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    console.warn("[mariage] SMTP non configuré — réponse non envoyée :\n" + texte);
    return NextResponse.json({ error: "Envoi indisponible pour le moment." }, { status: 500 });
  }
  const port = Number(SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 30000,
  });

  try {
    await transporter.sendMail({
      from: process.env.LEADS_FROM_EMAIL || SMTP_USER,
      to: DESTINATAIRE,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClient) ? emailClient : undefined,
      subject: sujetPage || `💍 Nouveau questionnaire site de mariage — ${couple}`,
      text: texte,
      html,
      attachments: pieces,
    });
  } catch (e) {
    console.error("[mariage] échec d'envoi", e);
    return NextResponse.json({ error: "L'envoi a échoué. Réessayez dans un instant." }, { status: 502 });
  }

  if (site) {
    const from = process.env.LEADS_FROM_EMAIL || SMTP_USER;
    const invite = get("Invité") || "un invité";
    const recap = lignes.filter(([c]) => !["email", "Téléphone invité", "Invité"].includes(c));
    const recapTexte = recap.map(([c, v]) => `- ${c} : ${v}`).join("\n");
    const recapHtml =
      `<ul style="font-family:Georgia,serif;font-size:16px;line-height:1.7">` +
      recap.map(([c, v]) => `<li><b>${echap(c)}</b> : ${echap(v)}</li>`).join("") +
      `</ul>`;
    const envois: Promise<unknown>[] = [
      transporter.sendMail({
        from,
        to: site.email,
        replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClient) ? emailClient : undefined,
        subject: `💌 Nouvelle réponse à votre mariage — ${invite}`,
        text: texte,
        html,
      }),
    ];
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClient)) {
      envois.push(
        transporter.sendMail({
          from,
          to: emailClient,
          subject: `Votre réponse au mariage de ${site.couple} est bien enregistrée 💙`,
          text: `Bonjour ${invite},\n\nMerci ! Votre réponse au mariage de ${site.couple} a bien été enregistrée :\n${recapTexte}\n\nÀ très bientôt,\n${site.couple}`,
          html:
            `<div style="font-family:Georgia,serif;font-size:17px;color:#2c3440;max-width:560px">` +
            `<p>Bonjour ${echap(invite)},</p>` +
            `<p>Merci ! Votre réponse au mariage de <b>${echap(site.couple)}</b> a bien été enregistrée :</p>` +
            recapHtml +
            `<p>À très bientôt,<br><span style="font-size:22px;color:#173f6e">${echap(site.couple)}</span></p></div>`,
        })
      );
    }
    const res = await Promise.allSettled(envois);
    res.forEach((r) => r.status === "rejected" && console.error("[mariage] copie/confirmation non envoyée", r.reason));
  }

  return NextResponse.json({ ok: true });
}
