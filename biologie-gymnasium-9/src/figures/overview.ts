/**
 * Inline SVG orientation graphics: stage icons (1..6), Lernpfad hero panorama,
 * and Nachschlagen curriculum overview grid.
 */
import { arrow, label, labels, P, panel, svg } from "./draw";

const ICON_PATHS: Record<number, string> = {
  1: `<circle cx="10.5" cy="10.5" r="6"/><line x1="15" y1="15" x2="20.5" y2="20.5"/><line x1="8" y1="10.5" x2="13" y2="10.5"/><line x1="10.5" y1="8" x2="10.5" y2="13"/>`,
  2: `<rect x="5" y="7" width="14" height="10" rx="5"/><circle cx="10" cy="12" r="2.2"/><path d="M5 10.5c-2.2 0-2.5 3 0 3"/><path d="M19 10c2-.5 2.5-2.5 3.5-2"/>`,
  3: `<path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/><path d="M17 3c0 5-10 5-10 9s10 4 10 9"/><line x1="8.5" y1="7" x2="15.5" y2="7"/><line x1="8.5" y1="17" x2="15.5" y2="17"/>`,
  4: `<line x1="12" y1="20" x2="12" y2="12"/><path d="M12 12L6 6M12 12l6-6"/><circle cx="6" cy="5.5" r="1.8"/><circle cx="18" cy="5.5" r="1.8"/><circle cx="12" cy="19.5" r="1.5"/>`,
  5: `<ellipse cx="12" cy="13.5" rx="3.2" ry="5.5"/><circle cx="12" cy="6.5" r="2.2"/><path d="M10 5L7.5 2.5M14 5l2.5-2.5M9 11L4.5 9M15 11l4.5-2M9 14L4 14M15 14l5 0M9.5 17L5.5 20M14.5 17l4 3"/>`,
  6: `<line x1="3.5" y1="8.5" x2="20.5" y2="8.5"/><line x1="3.5" y1="14" x2="20.5" y2="14"/><rect x="4" y="4.5" width="16" height="15" rx="2"/><circle cx="8" cy="11.2" r="1"/><circle cx="15" cy="17" r="1.2"/><circle cx="11" cy="17" r="0.8"/>`,
};

export function stageIcon(lb: number): string {
  const path = ICON_PATHS[lb] ?? ICON_PATHS[1];
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

export function heroPanorama(): string {
  return svg(
    860,
    180,
    "Überblick Biologie 9 Gymnasium: Mikroorganismen und Biotechnologie, DNA und Genetik, Evolution, Vielfalt der Wirbellosen und Ökosystem Boden",
    `<rect width="860" height="180" rx="14" class="sky"/>
     <rect x="0" y="130" width="860" height="50" fill="${P.land}"/>
     <line x1="0" y1="130" x2="860" y2="130" stroke="${P.line}" stroke-width="1.5"/>
     <!-- 1: Mikroorganismen -->
     <g transform="translate(85 74)">
       <rect x="-34" y="-22" width="68" height="44" rx="22" fill="var(--surface)" stroke="${P.blue}" stroke-width="2.5"/>
       <rect x="-26" y="-14" width="52" height="28" rx="14" fill="none" stroke="${P.teal}" stroke-width="1.8" stroke-dasharray="4 3"/>
       <circle cx="-4" cy="0" r="8" fill="none" stroke="${P.purple}" stroke-width="2"/>
       <circle cx="14" cy="-3" r="4" fill="none" stroke="${P.amber}" stroke-width="1.8"/>
     </g>
     ${label(85, 152, "Biotechnologie", "lbl tiny strong")}
     <!-- 2: DNA & Genetik -->
     <g transform="translate(260 72)">
       <path d="M-24 -36 C-24 -12 24 -12 24 12 C24 26 -8 30 -24 38" fill="none" stroke="${P.purple}" stroke-width="3"/>
       <path d="M24 -36 C24 -12 -24 -12 -24 12 C-24 26 8 30 24 38" fill="none" stroke="${P.blue}" stroke-width="3"/>
       <line x1="-18" y1="-22" x2="18" y2="-22" stroke="${P.amber}" stroke-width="2.2"/>
       <line x1="-18" y1="0" x2="18" y2="0" stroke="${P.green}" stroke-width="2.2"/>
       <line x1="-18" y1="22" x2="18" y2="22" stroke="${P.red}" stroke-width="2.2"/>
     </g>
     ${label(260, 152, "Genetik & DNA", "lbl tiny strong")}
     ${arrow(315, 74, 360, 74)}
     <!-- 3: Evolution -->
     <g transform="translate(435 76)">
       <circle cx="0" cy="-2" r="34" fill="var(--surface)" stroke="${P.green}" stroke-width="2.2"/>
       <line x1="0" y1="24" x2="0" y2="2" stroke="${P.green}" stroke-width="2.4"/>
       <path d="M0 2 L-18 -14 M0 2 L16 -14 M-18 -14 L-24 -22 M16 -14 L22 -22" stroke="${P.green}" stroke-width="2.2" fill="none"/>
       <circle cx="-24" cy="-22" r="3" fill="${P.amber}"/>
       <circle cx="22" cy="-22" r="3" fill="${P.blue}"/>
     </g>
     ${label(435, 152, "Evolution", "lbl tiny strong")}
     ${arrow(495, 74, 540, 74)}
     <!-- 4: Wirbellose -->
     <g transform="translate(615 74)">
       <ellipse cx="-14" cy="-14" rx="18" ry="10" transform="rotate(-24 -14 -14)" fill="${P.amber}" fill-opacity="0.22" stroke="${P.amber}" stroke-width="2"/>
       <ellipse cx="14" cy="-14" rx="18" ry="10" transform="rotate(24 14 -14)" fill="${P.amber}" fill-opacity="0.22" stroke="${P.amber}" stroke-width="2"/>
       <ellipse cx="0" cy="4" rx="7" ry="18" fill="var(--surface)" stroke="${P.red}" stroke-width="2.2"/>
       <circle cx="0" cy="-16" r="6" fill="var(--surface)" stroke="${P.red}" stroke-width="2.2"/>
       <path d="M-4 -20L-11 -30M4 -20L11 -30" stroke="${P.ink}" stroke-width="1.6"/>
     </g>
     ${label(615, 152, "Wirbellose", "lbl tiny strong")}
     <!-- 5: Ökosystem Boden -->
     <g transform="translate(775 74)">
       <rect x="-42" y="-26" width="84" height="16" rx="4" fill="${P.earth}" fill-opacity="0.55" stroke="${P.line}" stroke-width="1.4"/>
       <rect x="-42" y="-10" width="84" height="18" fill="${P.sand}" stroke="${P.line}" stroke-width="1.4"/>
       <rect x="-42" y="8" width="84" height="18" rx="4" fill="${P.stone}" fill-opacity="0.6" stroke="${P.line}" stroke-width="1.4"/>
       <path d="M-20 -34 C-20 -26 -8 -26 -8 -34" stroke="${P.green}" stroke-width="2.5" fill="none"/>
       <line x1="-14" y1="-26" x2="-14" y2="-40" stroke="${P.green}" stroke-width="2.2"/>
     </g>
     ${label(775, 152, "Ökosystem Boden", "lbl tiny strong")}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    {
      code: "B9 LB 1 · fortlaufend",
      title: "Forschen und bewerten",
      sub: "Fragestellung · Mikroskop\nBestimmung · Modelle\nQuellen & Urteilen",
      count: "5 Lektionen",
      c: P.amber,
    },
    {
      code: "B9 LB 2 · ca. 8 Std.",
      title: "Mikroorganismen",
      sub: "Pro-/Eukaryoten · Wachstum\nGärung & Biogas · Hygiene\nKonservierung",
      count: "4 Lektionen",
      c: P.blue,
    },
    {
      code: "B9 LB 3 · ca. 18 Std.",
      title: "Genetik & Gentechnik",
      sub: "Proteine · DNA · Synthese\nMitose · Meiose · Karyogramm\nPND / PID · Fremd-DNA",
      count: "10 Lektionen",
      c: P.purple,
    },
    {
      code: "B9 LB 4 · ca. 8 Std.",
      title: "Evolution",
      sub: "Fossilien & Brückentiere\nVariabilität & Selektion\nIsolation & Artenvielfalt",
      count: "4 Lektionen",
      c: P.green,
    },
    {
      code: "B9 LB 5 · ca. 16 Std.",
      title: "Vielfalt der Wirbellosen",
      sub: "Skelett · Bewegung · Tracheen\nMundwerkzeuge · Verwandlung\nNerven, Facettenauge, Signale",
      count: "6 Lektionen",
      c: P.red,
    },
    {
      code: "B9 LB 6 · ca. 6 Std.",
      title: "Ökosystem Boden",
      sub: "Horizonte & Wasserkapazität\nHumus & Kohlenstoffkreislauf\nGefährdung & Bodenschutz",
      count: "3 Lektionen",
      c: P.teal,
    },
  ];
  return svg(
    780,
    276,
    "Überblick über alle sechs Lernbereiche des Lehrplans Biologie 9 Gymnasium Bayern (32 Lektionen)",
    `${panel(6, 6, 768, 264, "panel-bg")}
     ${label(24, 32, "Sechs Lernbereiche in Biologie 9 Gymnasium Bayern · 32 Lektionen · ca. 56 Std. + LB 1", "lbl small strong", "start")}
     ${blocks
       .map((b, i) => {
         const col = i % 3;
         const row = Math.floor(i / 3);
         const x = 22 + col * 248;
         const y = 48 + row * 108;
         return `<rect x="${x}" y="${y}" width="234" height="96" rx="10" fill="var(--surface)" stroke="${b.c}" stroke-width="1.8"/>
           <rect x="${x}" y="${y}" width="234" height="22" rx="8" fill="${b.c}"/>
           ${label(x + 12, y + 15, b.code, "lbl tiny on-dark strong", "start")}
           ${label(x + 222, y + 15, b.count, "lbl tiny on-dark", "end")}
           ${label(x + 117, y + 40, b.title, "lbl small strong")}
           ${labels(x + 117, y + 57, b.sub, "lbl tiny muted", "middle", 14)}`;
       })
       .join("")}`,
  );
}
