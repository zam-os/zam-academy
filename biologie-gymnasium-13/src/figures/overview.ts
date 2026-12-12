import { arrow, label, labels, P, panel, svg } from "./draw";
import { glyph } from "./glyphs";

const ICONS: Record<number, string> = {
  1: `<circle cx="10.5" cy="10.5" r="6"/><line x1="15" y1="15" x2="20.5" y2="20.5"/><path d="M7.5 10.5h6M10.5 7.5v6"/>`,
  2: `<path d="M2 12h5l3-9 4 18 3-9h5"/>`,
  3: `<path d="M4 10a8 8 0 0 1 15-2l1-5M20 8l-5-1M20 14a8 8 0 0 1-15 2l-1 5M4 16l5 1"/><circle cx="6" cy="5" r="1.6"/><circle cx="18" cy="5" r="1.6"/>`,
  4: `<path d="M4 20Q1 5 21 3Q20 21 4 20L16 8"/>`,
};

export function stageIcon(lb: number): string {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[lb] ?? ICONS[1]}</svg>`;
}

export function heroPanorama(): string {
  const stations: Array<[number, string, string]> = [
    [105, "flask", "Forschen & bewerten"],
    [300, "neuron", "Nervensystem"],
    [500, "chloro", "Stoffwechsel"],
    [710, "field", "Ökologie"],
  ];
  return svg(
    860,
    190,
    "Überblick Biologie 13 Gymnasium: Erkenntnisgewinnung, Neuronale Informationsverarbeitung, Stoffwechselphysiologie, Ökologie und Biodiversität",
    `<rect width="860" height="190" rx="14" class="sky"/>
     <rect y="140" width="860" height="50" fill="${P.land}"/>
     ${stations.map(([x, g, text]) => `<g transform="translate(${x} 78) scale(.82)">${glyph(g)}</g>${label(x, 166, text, "lbl tiny strong")}`).join("")}
     ${arrow(165, 78, 225, 78)}${arrow(368, 78, 428, 78)}${arrow(568, 78, 630, 78)}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    [
      "B13 LB 1",
      "Erkenntnisse und Urteile",
      "Basiskonzepte · Erkenntnisweg\nModelle prüfen · Quellen\nkriteriengeleitet bewerten",
      "5 Lektionen",
      P.amber,
    ],
    [
      "B13 LB 2 · gA 15 · eA 28 Std.",
      "Neuronale Informationsverarbeitung",
      "Membran · Erregungsleitung\nSynapse · Depression\nPlastizität · Stress · Sehen",
      "8 + 8 eA",
      P.blue,
    ],
    [
      "B13 LB 3 · gA 27 · eA 43 Std.",
      "Stoffwechselphysiologie der Zelle",
      "Photosynthese · Calvin-Zyklus\nBaustoffwechsel · Enzyme\nGärung · Atmung · Fettabbau",
      "12 + 7 eA",
      P.purple,
    ],
    [
      "B13 LB 4 · gA 21 · eA 34 Std.",
      "Ökologie und Biodiversität",
      "Stoffkreisläufe · Populationen\nÖkosystemleistungen · Artenvielfalt\nBiosphäre · Nachhaltigkeit",
      "9 + 6 eA",
      P.green,
    ],
  ] as const;
  return svg(
    780,
    276,
    "Überblick über die vier Lernbereiche von Biologie 13 Gymnasium",
    `${panel(6, 6, 768, 264)}
     ${label(24, 32, "Biologie 13 Gymnasium Bayern · 55 Lektionen · 34 für gA und eA, 21 nur eA", "lbl small strong", "start")}
     ${blocks
       .map(([code, title, sub, count, color], index) => {
         const x = 22 + (index % 2) * 374;
         const y = 50 + Math.floor(index / 2) * 102;
         return `<rect x="${x}" y="${y}" width="360" height="90" rx="10" fill="var(--surface)" stroke="${color}" stroke-width="1.8"/>
         <rect x="${x}" y="${y}" width="360" height="22" rx="8" fill="${color}"/>
         ${label(x + 12, y + 15, code, "lbl tiny on-dark strong", "start")}
         ${label(x + 348, y + 15, count, "lbl tiny on-dark", "end")}
         ${label(x + 180, y + 42, title, "lbl small strong")}
         ${labels(x + 180, y + 58, sub, "lbl tiny muted", "middle", 13)}`;
       })
       .join("")}`,
  );
}
