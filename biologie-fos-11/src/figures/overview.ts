import { arrow, label, labels, P, panel, svg } from "./draw";

const ICONS: Record<number, string> = {
  1: `<circle cx="10.5" cy="10.5" r="6"/><line x1="15" y1="15" x2="20.5" y2="20.5"/><path d="M7.5 10.5h6M10.5 7.5v6"/>`,
  2: `<path d="M12 20V11M12 13l-6-6M12 13l6-6"/><circle cx="6" cy="5.5" r="1.8"/><circle cx="18" cy="5.5" r="1.8"/><circle cx="12" cy="20" r="1.5"/>`,
  3: `<rect x="3.5" y="5" width="17" height="14" rx="5"/><circle cx="11" cy="12" r="3"/><circle cx="16.5" cy="9.5" r="1.3"/>`,
  4: `<circle cx="12" cy="12" r="8"/><rect x="7.5" y="9" width="5" height="2.6" rx="1.3"/><circle cx="15" cy="14" r="1.6"/><circle cx="10" cy="15" r="1.2"/>`,
  5: `<path d="M5 9l4-3 4 3v5l-4 3-4-3Z"/><path d="M13 11.5l3-2 3 2v4l-3 2-3-2"/>`,
  6: `<path d="M7 4c0 5 10 5 10 8s-10 3-10 8M17 4c0 5-10 5-10 8s10 3 10 8"/><line x1="8.5" y1="7" x2="15.5" y2="7"/><line x1="8.5" y1="17" x2="15.5" y2="17"/>`,
  7: `<path d="M12 21v-8M12 13L6.5 7.5M12 13l5.5-5.5M6.5 7.5l-2-2.5M17.5 7.5l2-2.5"/>`,
  8: `<path d="M9.5 4h5M10.5 4v5.5L6.5 18a2 2 0 0 0 1.8 2.8h7.4a2 2 0 0 0 1.8-2.8L13.5 9.5V4"/><line x1="7.8" y1="15.5" x2="16.2" y2="15.5"/>`,
};

export function stageIcon(lb: number): string {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[lb] ?? ICONS[1]}</svg>`;
}

export function heroPanorama(): string {
  return svg(
    860,
    180,
    "Überblick Biologie 11 Fachoberschule (ABU): Evolution & Zelle, Mikroben & Biomoleküle, Cytogenetik & Immunologie sowie Biologisches Praktikum",
    `<rect width="860" height="180" rx="14" class="sky"/>
     <rect y="130" width="860" height="50" fill="${P.land}"/>
     <g transform="translate(105 76)">
       <rect x="-36" y="-26" width="72" height="52" rx="14" fill="var(--surface)" stroke="${P.blue}" stroke-width="2.5"/>
       <circle cx="-8" cy="-2" r="13" fill="${P.purple}" fill-opacity=".24" stroke="${P.purple}" stroke-width="2"/>
       <ellipse cx="18" cy="7" rx="10" ry="6" fill="${P.green}" fill-opacity=".35" stroke="${P.green}" stroke-width="1.8"/>
     </g>${label(105, 152, "Evolution & Zelle", "lbl tiny strong")}
     ${arrow(165, 75, 220, 75)}
     <g transform="translate(300 76)">
       <circle cx="-18" cy="-4" r="18" fill="${P.teal}" fill-opacity=".22" stroke="${P.teal}" stroke-width="2"/>
       <rect x="-28" y="-10" width="20" height="9" rx="4.5" fill="${P.teal}" fill-opacity=".45" stroke="${P.teal}" stroke-width="1.6"/>
       <path d="M8 -16l14 -8 14 8v16l-14 8-14-8Z" fill="${P.amber}" fill-opacity=".28" stroke="${P.amber}" stroke-width="2"/>
     </g>${label(300, 152, "Mikroben & Moleküle", "lbl tiny strong")}
     ${arrow(365, 75, 420, 75)}
     <g transform="translate(500 76)">
       <path d="M-28 -28C-28 -6 -8 -6 -8 8S-28 22 -28 34M-8 -28C-8 -6 -28 -6 -28 8S-8 22 -8 34" fill="none" stroke="${P.blue}" stroke-width="3"/>
       <g fill="none" stroke="${P.red}" stroke-width="3.2" stroke-linecap="round">
         <path d="M22 26V4M22 4L10 -10M22 4L34 -10M10 -10l-5 -7M34 -10l5 -7"/>
       </g>
     </g>${label(500, 152, "DNA & Immunologie", "lbl tiny strong")}
     ${arrow(565, 75, 620, 75)}
     <g transform="translate(715 76)">
       <path d="M-12 -32h24M-7 -32v20l-20 40h54l-20-40v-20" fill="${P.sky}" fill-opacity=".75" stroke="${P.green}" stroke-width="2.4"/>
       <path d="M-20 14h40l7 14h-54Z" fill="${P.green}" fill-opacity=".35"/>
       <circle cx="-4" cy="2" r="4" fill="${P.teal}"/><circle cx="7" cy="-8" r="3" fill="${P.teal}"/>
     </g>${label(715, 152, "Biologisches Praktikum", "lbl tiny strong")}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    ["B11 LB 1 · integriert", "Denk- und Arbeitsweisen", "Basiskonzepte · Modelle\nErkenntnisweg · Validität\nQuellen & fpA-Praxis", "4 Lektionen", P.amber],
    ["B11 LB 2 · ca. 6 Std.", "Grundlagen der Evolution", "Kennzeichen des Lebens\nTaxonomie & Stammbaum\nVariabilität & Artbildung", "3 Lektionen", P.green],
    ["B11 LB 3 · ca. 12 Std.", "Cytologie", "Procyte vs. Eucyte · LM/EM\nBiomembran & Transport\nOsmose, Turgor & Plasmolyse", "4 Lektionen", P.blue],
    ["B11 LB 4 · ca. 10 Std.", "Mikrobiologie", "Spaltung & Konjugation\nAutotroph vs. heterotroph\nGärung, Biogas & Pilze", "4 Lektionen", P.teal],
    ["B11 LB 5 · ca. 6 Std.", "Biomoleküle", "Kohlenhydrate · Lipide\nProteinstrukturen\nNährwert & Ernährung", "4 Lektionen", P.purple],
    ["B11 LB 6 · ca. 10 Std.", "Cytogenetik", "DNA & Chromatin\nZellzyklus & Karyogramm\nMeselson-Stahl & Replikation", "3 Lektionen", P.blue],
    ["B11 LB 7 · ca. 12 Std.", "Immunologie", "Viren & Infektionen\nAbwehr & Immunisierung\nHIV & Blutgruppen", "6 Lektionen", P.red],
    ["B11 LB 8 · ca. 28 Std.", "Biologisches Praktikum", "8.1 Mikroskopie · 8.2 Steril\n8.3 Fotosynthese & Pigmente\n8.4 Umwelt · 8.5 Pflanzen", "6 Lektionen", P.earth],
  ] as const;
  return svg(
    780,
    492,
    "Überblick über die acht Lernbereiche von Biologie 11 Fachoberschule (ABU)",
    `${panel(6, 6, 768, 480)}
     ${label(24, 32, "Acht Lernbereiche in Biologie 11 FOS (ABU) · 34 Lektionen · ca. 84 Std. + LB 1", "lbl small strong", "start")}
     ${blocks.map(([code, title, sub, count, color], index) => {
       const x = 22 + (index % 2) * 374;
       const y = 50 + Math.floor(index / 2) * 106;
       return `<rect x="${x}" y="${y}" width="360" height="94" rx="10" fill="var(--surface)" stroke="${color}" stroke-width="1.8"/>
         <rect x="${x}" y="${y}" width="360" height="22" rx="8" fill="${color}"/>
         ${label(x + 12, y + 15, code, "lbl tiny on-dark strong", "start")}
         ${label(x + 348, y + 15, count, "lbl tiny on-dark", "end")}
         ${label(x + 180, y + 42, title, "lbl small strong")}
         ${labels(x + 180, y + 58, sub, "lbl tiny muted", "middle", 13)}`;
     }).join("")}`,
  );
}
