import { arrow, label, labels, P, panel, svg } from "./draw";

const ICONS: Record<number, string> = {
  // 1: Denk- und Arbeitsweisen (Lupe + Prüfsymbol)
  1: `<circle cx="10.5" cy="10.5" r="6"/><line x1="15" y1="15" x2="20.5" y2="20.5"/><path d="M7.5 10.5h6M10.5 7.5v6"/>`,
  // 2: Neuro- & Muskelphysiologie (Neuron / Impulskurve)
  2: `<path d="M3 15h4l2.5-9 3 13 2.5-4H21"/>`,
  // 3: Hormonsystem & Stress (Regelkreis mit Pfeilen)
  3: `<path d="M18 8a7 7 0 0 0-12-2M6 16a7 7 0 0 0 12 2"/><path d="M18 4v4h-4M6 20v-4h4"/>`,
  // 4: Evolution (Verzweigter Stammbaum)
  4: `<path d="M12 20V11M12 13l-6-6M12 13l6-6"/><circle cx="6" cy="5.5" r="1.8"/><circle cx="18" cy="5.5" r="1.8"/><circle cx="12" cy="20" r="1.5"/>`,
  // 5: Angewandte Genetik (DNA-Doppelhelix)
  5: `<path d="M7 4c0 5 10 5 10 8s-10 3-10 8M17 4c0 5-10 5-10 8s10 3 10 8"/><line x1="8.5" y1="7" x2="15.5" y2="7"/><line x1="8.5" y1="17" x2="15.5" y2="17"/>`,
  // 6: Immunologie (Antikörper Y)
  6: `<path d="M12 21v-8M12 13L6.5 7.5M12 13l5.5-5.5M6.5 7.5l-2-2.5M17.5 7.5l2-2.5"/>`,
  // 7: Ökologie (Blatt + Wasserwelle)
  7: `<path d="M6 15c0-6 5-10 12-10 0 7-4 11-10 11H6Z"/><path d="M4 20c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0"/>`,
};

export function stageIcon(lb: number): string {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[lb] ?? ICONS[1]}</svg>`;
}

export function heroPanorama(): string {
  return svg(
    860,
    180,
    "Überblick Biologie 13 Berufsoberschule (ABU, GH und S): Neuro- und Muskelphysiologie, Hormonsystem, Evolution und Angewandte Genetik, Immunologie sowie Ökologie",
    `<rect width="860" height="180" rx="14" class="sky"/>
     <rect y="130" width="860" height="50" fill="${P.land}"/>
     <g transform="translate(105 76)">
       <rect x="-46" y="-30" width="92" height="58" rx="12" fill="var(--surface)" stroke="${P.blue}" stroke-width="2.2"/>
       <path d="M-36 12h16l10-34 10 44 10-10h24" fill="none" stroke="${P.blue}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
     </g>${label(105, 152, "Neuro & Hormone", "lbl tiny strong")}
     ${arrow(165, 75, 220, 75)}
     <g transform="translate(300 76)">
       <path d="M0 24V-2M0 2l-26-22M0 2l26-22M-14-10l-14 0M14-10l14 0" fill="none" stroke="${P.green}" stroke-width="2.8" stroke-linecap="round"/>
       <circle cx="-26" cy="-20" r="6" fill="${P.green}" fill-opacity=".35" stroke="${P.green}" stroke-width="2"/>
       <circle cx="26" cy="-20" r="6" fill="${P.amber}" fill-opacity=".35" stroke="${P.amber}" stroke-width="2"/>
       <circle cx="0" cy="24" r="5" fill="${P.green}"/>
     </g>${label(300, 152, "Evolution & Artbildung", "lbl tiny strong")}
     ${arrow(365, 75, 420, 75)}
     <g transform="translate(500 76)">
       <path d="M-28 -28C-28 -6 -8 -6 -8 8S-28 22 -28 34M-8 -28C-8 -6 -28 -6 -28 8S-8 22 -8 34" fill="none" stroke="${P.purple}" stroke-width="3"/>
       <g fill="none" stroke="${P.red}" stroke-width="3.2" stroke-linecap="round">
         <path d="M22 26V4M22 4L10 -10M22 4L34 -10M10 -10l-5 -7M34 -10l5 -7"/>
       </g>
     </g>${label(500, 152, "Genetik & Immunologie", "lbl tiny strong")}
     ${arrow(565, 75, 620, 75)}
     <g transform="translate(715 76)">
       <path d="M-24 14l14-42 14 42Z M4 14l12-32 12 32Z" fill="${P.green}" fill-opacity=".35" stroke="${P.green}" stroke-width="2.2"/>
       <path d="M-38 24c12-6 24-6 36 0s24 6 36 0" fill="none" stroke="${P.teal}" stroke-width="3" stroke-linecap="round"/>
     </g>${label(715, 152, "Ökologie & Umwelt", "lbl tiny strong")}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    ["LB 1 · ABU, GH, S", "Denk- und Arbeitsweisen", "Ideelle Modelle · Erkenntnisweg\nVersuchsdesign & Quellenkritik\nBioethik & Praxisbezug", "3 Lektionen", P.amber],
    ["LB 2 (ABU/GH) · LB 3 (S)", "Neuro- & Muskelphysiologie", "Sinne · Neuron · Ruhe-/Aktionspotenzial\nErregungsleitung · Synapse · Sucht\nSarkomer (S) · Auge & Sehen (ABU/GH)", "10 Lektionen", P.blue],
    ["LB 2 · ABU, GH", "Hormonsystem & Stress", "Drüsen, Wirkmechanismen & Hierarchie\nBlutzucker, Diabetes & Schilddrüse\nZyklus (GH) · Disstress", "4 Lektionen", P.teal],
    ["LB 3 (ABU) · LB 2 (S)", "Evolution", "Theorien · Homologie · Molekularbiologie\nArtbildung & Aussterben\nHardy-Weinberg · Verhalten · Mensch (ABU)", "7 Lektionen", P.green],
    ["LB 4 · ABU", "Angewandte Genetik", "Werkzeuge & GVO · GenTG\nPCR, Gel & Fingerabdruck · PND/PID\nStammzellen · Epigenetik", "5 Lektionen", P.purple],
    ["LB 4 · S", "Immunologie", "Erreger & Antibiotikaresistenz\nUnspezifische & spezifische Abwehr\nImpfschutz, Herdenimmunität & Störungen", "3 Lektionen", P.red],
    ["LB 5 (ABU) · LB 3 (GH)", "Ökologie", "Fotosynthese, See, Heilpflanzen (GH)\nWald, Ellenberg, Landbau (ABU)\nOzon, Gewässergüte & Neobiota (ABU/GH)", "9 Lektionen", P.earth],
  ] as const;
  return svg(
    780,
    492,
    "Überblick über die sieben Themenbereiche von Biologie 13 Berufsoberschule (ABU, GH und S)",
    `${panel(6, 6, 768, 480)}
     ${label(24, 32, "Sieben Themenbereiche in Biologie 13 BOS (ABU, GH und S) · 41 Lektionen · 22 Modelle", "lbl small strong", "start")}
     ${blocks
       .map(([code, title, sub, count, color], index) => {
         const isLast = index === 6;
         const x = isLast ? 22 : 22 + (index % 2) * 374;
         const y = 50 + Math.floor(index / 2) * 106;
         const w = isLast ? 734 : 360;
         return `<rect x="${x}" y="${y}" width="${w}" height="94" rx="10" fill="var(--surface)" stroke="${color}" stroke-width="1.8"/>
           <rect x="${x}" y="${y}" width="${w}" height="22" rx="8" fill="${color}"/>
           ${label(x + 12, y + 15, code, "lbl tiny on-dark strong", "start")}
           ${label(x + w - 12, y + 15, count, "lbl tiny on-dark", "end")}
           ${label(x + w / 2, y + 42, title, "lbl small strong")}
           ${labels(x + w / 2, y + 58, sub, "lbl tiny muted", "middle", 13)}`;
       })
       .join("")}`,
  );
}
