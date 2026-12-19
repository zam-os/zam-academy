import { arrow, label, labels, P, panel, svg } from "./draw";

const ICONS: Record<number, string> = {
  1: `<circle cx="10.5" cy="10.5" r="6"/><line x1="15" y1="15" x2="20.5" y2="20.5"/><path d="M7.5 10.5h6M10.5 7.5v6"/>`,
  2: `<path d="M4 10c4-5 12-5 16 0v7c-4 4-12 4-16 0z"/><circle cx="12" cy="9" r="3"/><path d="M7 17l3-3m4 3 3 3"/>`,
  3: `<path d="M12 3v18M5 8l7-5 7 5M6 17l6 4 6-4"/><circle cx="12" cy="12" r="4"/>`,
  4: `<path d="M4 19h16M6 17V9l4-3 3 6 5 2v3"/><circle cx="11" cy="5" r="2"/><path d="M4 21h16"/>`,
};

export function stageIcon(lb: number): string {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[lb] ?? ICONS[1]}</svg>`;
}

export function heroPanorama(): string {
  return svg(
    860,
    180,
    "Überblick Biologie 10 Gymnasium: Ökosystem Mensch, Biomoleküle, Stoff- und Energieumwandlung sowie Humanevolution",
    `<rect width="860" height="180" rx="14" class="sky"/>
     <rect y="130" width="860" height="50" fill="${P.land}"/>
     <g transform="translate(105 76)">
       <path d="M0-39c-35 12-45 64 0 78 45-14 35-66 0-78z" fill="var(--surface)" stroke="${P.red}" stroke-width="2.5"/>
       <circle cx="0" cy="-7" r="14" fill="${P.blue}" fill-opacity=".25" stroke="${P.blue}" stroke-width="2"/>
       <path d="M-20 17c12-18 28-18 40 0" fill="none" stroke="${P.green}" stroke-width="2"/>
     </g>${label(105, 152, "Ökosystem Mensch", "lbl tiny strong")}
     ${arrow(165, 75, 220, 75)}
     <g transform="translate(300 76)">
       <circle cx="-24" cy="0" r="18" fill="${P.amber}" fill-opacity=".3" stroke="${P.amber}" stroke-width="2"/>
       <circle cx="18" cy="-10" r="14" fill="${P.blue}" fill-opacity=".3" stroke="${P.blue}" stroke-width="2"/>
       <path d="M-8-16l12 12M-5 22L8-2M15 16l16-18" stroke="${P.ink}" stroke-width="2"/>
     </g>${label(300, 152, "Biomoleküle", "lbl tiny strong")}
     ${arrow(365, 75, 420, 75)}
     <g transform="translate(500 76)">
       <path d="M-34 16c14-36 54-36 68 0" fill="none" stroke="${P.red}" stroke-width="5"/>
       <path d="M-18 16L0-25l18 41" fill="none" stroke="${P.blue}" stroke-width="3"/>
       <circle cx="0" cy="1" r="17" fill="var(--surface)" stroke="${P.green}" stroke-width="2.5"/>
       <text x="0" y="6" class="lbl tiny strong" text-anchor="middle">ATP</text>
     </g>${label(500, 152, "Stoffwechsel", "lbl tiny strong")}
     ${arrow(565, 75, 620, 75)}
     <g transform="translate(710 76)">
       <path d="M0 30V-15M0-8l-22-20M0-8l22-20M-12-35l-12-4M12-35l12-4" stroke="${P.green}" stroke-width="3"/>
       <circle cx="-24" cy="-28" r="5" fill="${P.amber}"/><circle cx="24" cy="-28" r="5" fill="${P.blue}"/>
       <path d="M-30 24c8-12 52-12 60 0" fill="${P.sand}" fill-opacity=".6" stroke="${P.line}" stroke-width="1.5"/>
     </g>${label(710, 152, "Humanevolution", "lbl tiny strong")}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    ["B10 LB 1", "Forschen und bewerten", "Fragestellung · Daten\nModelle · Quellen\nGesundheitsentscheidung", "5 Lektionen", P.amber],
    ["B10 LB 2 · 16 Std.", "Ökosystem Mensch", "Mikrobiom · Infektion\nAbwehr & Allergie\nImpfung · Antibiotika", "5 Lektionen", P.red],
    ["B10 LB 3 · 33 Std.", "Stoffwechsel im Menschen", "Nährstoffe · Enzyme\nVerdauung · Diffusion\nKreislauf · ATP", "11 Lektionen", P.blue],
    ["B10 LB 4 · 7 Std.", "Mensch und Evolution", "Erdgeschichte · System\nFossilien & Hypothesen\nbiologische & kulturelle Evolution", "3 Lektionen", P.green],
  ] as const;
  return svg(
    780,
    276,
    "Überblick über die vier Lernbereiche von Biologie 10 Gymnasium",
    `${panel(6, 6, 768, 264)}
     ${label(24, 32, "Vier Lernbereiche in Biologie 10 Gymnasium Bayern · 24 Lektionen · ca. 56 Std. + LB 1", "lbl small strong", "start")}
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
