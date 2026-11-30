import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { isRateLimited } from "@/lib/rate-limit";

// Questionnaire « site de mariage » (page cachée public/questionnaire-mariage-7k2.html).
// Indépendant du prédiagnostic VAE : ne touche ni au formulaire VAE, ni au Sheet.
// Reçoit les réponses + photos + faire-part et les envoie par e-mail à Arthur
// avec le même SMTP que les leads VAE.

export const runtime = "nodejs";

const DESTINATAIRE = process.env.LEADS_RECIPIENT_EMAIL || "arthurpro@avenir-professionnel.fr";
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
  const emailClient = get("email");

  const texte = lignes.map(([c, v]) => `${c} : ${v}`).join("\n") + `\n\nFichiers joints : ${pieces.length}`;
  const html =
    `<h2 style="font-family:Georgia,serif">💍 Questionnaire site de mariage — ${echap(couple)}</h2>` +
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

  return NextResponse.json({ ok: true });
}
