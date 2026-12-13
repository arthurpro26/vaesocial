// Petit titre de section. 13/12/2026 (décision d'Arthur) : le mini-filet tricolore répété au-dessus de chaque
// titre est retiré ; le tricolore reste seulement en haut et en bas du site (en-tête, pied de page).
export default function Eyebrow({ children, left = false }: { children: React.ReactNode; left?: boolean }) {
  return (
    <div className={`flex flex-col gap-2 ${left ? "items-start" : "items-center"}`}>
      <p className="text-xs font-bold uppercase tracking-widest text-accent-600 sm:text-sm">{children}</p>
    </div>
  );
}
