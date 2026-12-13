// 13/12/2026 — Illustrations des chiffres clés (demande d'Arthur : « au lieu de petites icônes pâles,
// crée un visuel qui raconte le chiffre »). Dessins originaux en SVG, aux couleurs du thème 3
// (prune #1B0F3F, rose #FF4FA3 / #D42A80, menthe #3FD9C6), nets à toutes les tailles et très légers.
// Chaque dessin MONTRE le chiffre :
//  - « personnes » : 15 silhouettes, les 8 premières pleines, les 7 suivantes en rose (= 8 à 15 par jour) ;
//  - « visio »     : un cadran de 60 minutes, rempli jusqu'à 40 min, pointillé rose jusqu'à 1 h, écran de visio au centre ;
//  - « jury »      : une jauge remplie à 97 %, un sceau de diplôme coché au centre ;
//  - « dossiers »  : 400 points (20 × 20), un par VAE accompagnée, et un « + ».
// Animation douce au chargement (classe .ill-anim, coupée si l'utilisateur réduit les animations).
// Décoratif : aria-hidden, le chiffre et son texte restent dans la page pour les lecteurs d'écran et Google.

export type ChiffreDessin = "personnes" | "visio" | "jury" | "dossiers";

const PRUNE = "#1B0F3F";
const ROSE = "#FF4FA3";
const ROSE_FONCE = "#D42A80";
const MENTHE = "#3FD9C6";
const LILAS = "#DCD1F7";

function Personne({ x, y, plein, i }: { x: number; y: number; plein: boolean; i: number }) {
  const c = plein ? PRUNE : ROSE;
  return (
    <g className="ill-anim ill-pop" style={{ animationDelay: `${i * 45}ms` }} transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-7" r="4.6" fill={plein ? c : "none"} stroke={c} strokeWidth={plein ? 0 : 1.8} />
      <path d="M-7.5 9 C-7.5 1 -4 -1.2 0 -1.2 S7.5 1 7.5 9 Z" fill={plein ? c : "none"} stroke={c} strokeWidth={plein ? 0 : 1.8} strokeLinejoin="round" />
    </g>
  );
}

function Personnes() {
  const items = [];
  for (let i = 0; i < 15; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    items.push(<Personne key={i} i={i} x={22 + col * 25} y={26 + row * 30} plein={i < 8} />);
  }
  return (
    <svg viewBox="0 0 200 104" className="h-full w-full" aria-hidden>
      {items}
      <g transform="translate(170 52)">
        <circle r="22" fill={ROSE} opacity=".14" />
        <text textAnchor="middle" y="5" fontSize="14" fontWeight="700" fill={ROSE_FONCE} fontFamily="var(--font-display)">/jour</text>
      </g>
    </svg>
  );
}

function arc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

function Visio() {
  const cx = 100, cy = 52, r = 38;
  const ticks = [];
  for (let m = 0; m < 60; m += 5) {
    const a = (m / 60) * 2 * Math.PI;
    const long = m % 15 === 0;
    ticks.push(
      <line key={m} x1={cx + (r - 13) * Math.sin(a)} y1={cy - (r - 13) * Math.cos(a)} x2={cx + (r - (long ? 7 : 10)) * Math.sin(a)} y2={cy - (r - (long ? 7 : 10)) * Math.cos(a)} stroke={LILAS} strokeWidth={long ? 2 : 1.2} strokeLinecap="round" />,
    );
  }
  return (
    <svg viewBox="0 0 200 104" className="h-full w-full" aria-hidden>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={LILAS} strokeWidth="7" opacity=".55" />
      {ticks}
      <path className="ill-anim ill-trace" d={arc(cx, cy, r, 0, (40 / 60) * 2 * Math.PI)} fill="none" stroke={PRUNE} strokeWidth="7" strokeLinecap="round" pathLength={100} />
      <path d={arc(cx, cy, r, (41 / 60) * 2 * Math.PI, 2 * Math.PI - 0.06)} fill="none" stroke={ROSE} strokeWidth="7" strokeLinecap="round" strokeDasharray="0.1 10" />
      {/* écran de visio au centre : deux visages */}
      <rect x={cx - 15} y={cy - 11} width="30" height="20" rx="4" fill={PRUNE} />
      <rect x={cx - 4} y={cy + 9} width="8" height="3" fill={PRUNE} />
      <circle cx={cx - 6} cy={cy - 3} r="3" fill={MENTHE} />
      <path d={`M${cx - 11} ${cy + 6} q5 -7 10 0`} fill={MENTHE} />
      <circle cx={cx + 6} cy={cy - 3} r="3" fill={ROSE} />
      <path d={`M${cx + 1} ${cy + 6} q5 -7 10 0`} fill={ROSE} />
      {/* repères : l'arc plein s'arrête à 40 min (vers 8 h sur le cadran), le pointillé rose va jusqu'à 1 h */}
      <text x={cx - r - 12} y={cy + 32} textAnchor="end" fontSize="15" fontWeight="700" fill={PRUNE} fontFamily="var(--font-display)">40 min</text>
      <text x={cx - r - 12} y={cy - 22} textAnchor="end" fontSize="15" fontWeight="700" fill={ROSE_FONCE} fontFamily="var(--font-display)">1 h</text>
      <text x={cx + r + 12} y={cy + 5} fontSize="12" fontWeight="600" fill="#6A4CC2" fontFamily="var(--font-display)">en visio</text>
    </svg>
  );
}

function Jury() {
  const cx = 100, cy = 52, r = 38;
  const dents = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 2 * Math.PI;
    dents.push(`${(cx + 22 * Math.sin(a)).toFixed(1)},${(cy - 22 * Math.cos(a)).toFixed(1)}`);
    const b = a + Math.PI / 16;
    dents.push(`${(cx + 18.5 * Math.sin(b)).toFixed(1)},${(cy - 18.5 * Math.cos(b)).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 200 104" className="h-full w-full" aria-hidden>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={LILAS} strokeWidth="7" opacity=".55" />
      <path className="ill-anim ill-trace" d={arc(cx, cy, r, 0, 0.97 * 2 * Math.PI)} fill="none" stroke={MENTHE} strokeWidth="7" strokeLinecap="round" pathLength={100} />
      {/* rubans du sceau */}
      <path d={`M${cx - 9} ${cy + 14} l-6 22 l8 -5 l5 8 l5 -22 Z`} fill={ROSE} />
      <path d={`M${cx + 9} ${cy + 14} l6 22 l-8 -5 l-5 8 l-5 -22 Z`} fill={ROSE_FONCE} />
      <polygon points={dents.join(" ")} fill={PRUNE} />
      <path d={`M${cx - 8} ${cy} l5.5 5.5 l10 -11`} fill="none" stroke={MENTHE} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dossiers() {
  const pts = [];
  for (let i = 0; i < 400; i++) {
    const c = i % 20;
    const l = Math.floor(i / 20);
    const t = (c + l) / 38;
    const fill = t < 0.45 ? PRUNE : t < 0.8 ? "#6A4CC2" : ROSE;
    pts.push(<rect key={i} x={50 + c * 5} y={2 + l * 5} width="3.4" height="3.4" rx="1" fill={fill} />);
  }
  return (
    <svg viewBox="0 0 200 104" className="h-full w-full" aria-hidden>
      <g className="ill-anim ill-fade">{pts}</g>
      <g transform="translate(166 52)">
        <circle r="13" fill={MENTHE} />
        <path d="M-6 0 H6 M0 -6 V6" stroke={PRUNE} strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function ChiffreIllustration({ dessin, className = "" }: { dessin: ChiffreDessin; className?: string }) {
  return (
    <div className={`rounded-2xl bg-brand-50 p-2 ${className}`}>
      <div className="h-[84px] sm:h-[96px]">
        {dessin === "personnes" && <Personnes />}
        {dessin === "visio" && <Visio />}
        {dessin === "jury" && <Jury />}
        {dessin === "dossiers" && <Dossiers />}
      </div>
    </div>
  );
}
