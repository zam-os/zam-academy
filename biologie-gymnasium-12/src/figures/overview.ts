import { arrow, label, labels, P, panel, svg } from "./draw";
import { glyph } from "./glyphs";

const ICONS: Record<number, string> = {
  1: `<circle cx="10.5" cy="10.5" r="6"/><line x1="15" y1="15" x2="20.5" y2="20.5"/><path d="M7.5 10.5h6M10.5 7.5v6"/>`,
  2: `<path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12s10 6 10 6"/><path d="M8.5 7h7M8.5 17h7"/>`,
  3: `<path d="M12 21v-6M12 15L6 6M12 15l6-9M9 10.5l3-4.5"/><circle cx="6" cy="5" r="1.6"/><circle cx="18" cy="5" r="1.6"/>`,
  4: `<circle cx="8" cy="9" r="3"/><circle cx="16.5" cy="9" r="3"/><path d="M3 20c1-4 9-4 10 0M11.5 20c1-4 9-4 10 0"/>`,
};

export function stageIcon(lb: number): string {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[lb] ?? ICONS[1]}</svg>`;
}

export function heroPanorama(): string {
  const stations: Array<[number, string, string]> = [
    [105, "flask", "Forschen & bewerten"],
    [300, "dna", "Genetik & Gentechnik"],
    [500, "tree", "Evolution"],
    [710, "group", "Verhaltensökologie"],
  ];
  return svg(
    860,
    190,
    "Überblick Biologie 12 Gymnasium: Erkenntnisgewinnung, Genetik und Gentechnik, Evolution sowie Verhaltensökologie",
    `<rect width="860" height="190" rx="14" class="sky"/>
     <rect y="140" width="860" height="50" fill="${P.land}"/>
     ${stations.map(([x, g, text]) => `<g transform="translate(${x} 78) scale(.82)">${glyph(g)}</g>${label(x, 166, text, "lbl tiny strong")}`).join("")}
     ${arrow(165, 78, 225, 78)}${arrow(368, 78, 428, 78)}${arrow(568, 78, 630, 78)}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    ["B12 LB 1", "Erkennen, kommunizieren, bewerten", "Basiskonzepte · Erkenntnisweg\nWissenschaft prüfen · Quellen\nkriteriengeleitet bewerten", "5 Lektionen", P.amber],
    ["B12 LB 2 · gA 51 · eA 86 Std.", "Genetik und Gentechnik", "Proteinbiosynthese · Genregulation\nReplikation · Meiose · Mutationen\nCRISPR · Vererbung · DNA-Analytik", "21 + 12 eA", P.blue],
    ["B12 LB 3 · gA 18 · eA 30 Std.", "Evolution", "Homologien · Kladogramm · Systematik\nEvolutionsfaktoren · Selektion\nArtbildung · Koevolution · Mensch", "9 + 3 eA", P.purple],
    ["B12 LB 4 · gA 15 · eA 24 Std.", "Verhaltensökologie", "Gesamtfitness · Optimalität\nKooperation · Aggression\nPartnerwahl · Elternaufwand", "6 + 2 eA", P.green],
  ] as const;
  return svg(
    780,
    276,
    "Überblick über die vier Lernbereiche von Biologie 12 Gymnasium",
    `${panel(6, 6, 768, 264)}
     ${label(24, 32, "Biologie 12 Gymnasium Bayern · 58 Lektionen · 41 für gA und eA, 17 nur eA", "lbl small strong", "start")}
     ${blocks.map(([code, title, sub, count, color], index) => {
       const x = 22 + (index % 2) * 374;
       const y = 50 + Math.floor(index / 2) * 102;
       return `<rect x="${x}" y="${y}" width="360" height="90" rx="10" fill="var(--surface)" stroke="${color}" stroke-width="1.8"/>
         <rect x="${x}" y="${y}" width="360" height="22" rx="8" fill="${color}"/>
         ${label(x + 12, y + 15, code, "lbl tiny on-dark strong", "start")}
         ${label(x + 348, y + 15, count, "lbl tiny on-dark", "end")}
         ${label(x + 180, y + 42, title, "lbl small strong")}
         ${labels(x + 180, y + 58, sub, "lbl tiny muted", "middle", 13)}`;
     }).join("")}`,
  );
}
