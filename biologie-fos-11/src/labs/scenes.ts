import { esc } from "../workshop";
import { P } from "../figures/draw";

type LabBar = [string, number, string];
export type LabSceneKind =
  | "versuchsplan"
  | "selektion"
  | "membrantransport"
  | "osmose"
  | "bakterienwachstum"
  | "mikrobenwachstum"
  | "proteinfaltung"
  | "ernaehrungsbilanz"
  | "zellzyklus"
  | "replikation"
  | "immunantwort"
  | "blutgruppen"
  | "biostatistik"
  | "fotosynthese"
  | "absorption"
  | "saprobien";

const num = (value: number) => Math.round(value * 10) / 10;
const pct = (bars: LabBar[], index: number, fallback = 0) =>
  num(Math.max(0, Math.min(100, Number(bars[index]?.[1] ?? fallback))));

const particles = (
  count: number,
  x: number,
  y: number,
  spread: number,
  color: string,
  cls = "lab-particle",
) =>
  Array.from({ length: count }, (_, i) => {
    const px = x + ((i * 71) % spread);
    const py = y + ((i * 47) % 68);
    return `<circle class="${cls} delay-${(i % 3) + 1}" cx="${px}" cy="${py}" r="${4 + (i % 3)}" fill="${color}"/>`;
  }).join("");

const labTitle = (title: string) =>
  `<text class="lbl strong" x="0" y="0">${esc(title)}</text>`;

const versuchsplanScene = (bars: LabBar[]) => {
  const gas = pct(bars, 0);
  const bubbleCount = Math.max(2, Math.round(gas / 12));
  return `<g transform="translate(22 18)">
    <path d="M64 12v66l-34 68q-9 23 16 29h120q25-6 16-29l-34-68V12" fill="${P.sky}" fill-opacity=".6" stroke="${P.blue}" stroke-width="3"/>
    <path d="M48 105q60-20 120 0l14 41H34Z" fill="${P.teal}" fill-opacity=".42"/>
    <g class="lab-bubbles">${Array.from({ length: bubbleCount }, (_, i) =>
      `<circle class="lab-bubble delay-${(i % 3) + 1}" cx="${58 + ((i * 29) % 92)}" cy="${145 - ((i * 19) % 65)}" r="${5 + (i % 3)}" fill="${P.teal}"/>`,
    ).join("")}</g>
    <path d="M56 12h118" stroke="${P.ink}" stroke-width="3"/>
    <path d="M236 52h120" class="lab-flow" stroke="${P.amber}" stroke-width="5" fill="none"/>
    <path d="M338 32l24 20-24 20" fill="none" stroke="${P.amber}" stroke-width="5"/>
    <circle cx="300" cy="52" r="28" fill="${P.amber}" fill-opacity=".2" stroke="${P.amber}" stroke-width="2.5"/>
    ${labTitle("Versuchsansatz & Kontrollansatz")}
  </g>`;
};

const selektionScene = (bars: LabBar[]) => {
  const lightShare = Math.max(1, Math.round(pct(bars, 0) / 14));
  const darkShare = Math.max(1, Math.round(pct(bars, 1) / 14));
  const barrier = pct(bars, 2) >= 50;
  return `<g transform="translate(18 16)">
    <rect x="14" y="12" width="372" height="172" rx="22" fill="${P.land}" stroke="${P.earth}" stroke-width="2.5"/>
    ${barrier ? `<rect x="192" y="16" width="16" height="164" rx="6" fill="${P.earth}" fill-opacity=".65"/>` : ""}
    ${Array.from({ length: lightShare }, (_, i) => `<circle class="lab-microbe delay-${(i % 3) + 1}" cx="${44 + ((i * 37) % 130)}" cy="${48 + ((i * 43) % 108)}" r="10" fill="${P.amber}" fill-opacity=".55" stroke="${P.ink}" stroke-width="1.8"/>`).join("")}
    ${Array.from({ length: darkShare }, (_, i) => `<circle class="lab-microbe delay-${(i % 3) + 1}" cx="${226 + ((i * 39) % 134)}" cy="${48 + ((i * 41) % 108)}" r="10" fill="${P.ink}" fill-opacity=".75" stroke="${P.earth}" stroke-width="1.8"/>`).join("")}
    ${labTitle("Variabilität, Barriere & Selektion")}
  </g>`;
};

const membrantransportScene = (bars: LabBar[]) => {
  const rate = pct(bars, 0);
  const atpNeed = pct(bars, 1);
  return `<g transform="translate(16 18)">
    ${Array.from({ length: 8 }, (_, i) => {
      const x = 32 + i * 44;
      if (i === 4) return "";
      return `<circle cx="${x}" cy="58" r="10" fill="${P.blue}" fill-opacity=".65"/><path d="M${x} 68v60" stroke="${P.amber}" stroke-width="3"/><circle cx="${x}" cy="138" r="10" fill="${P.blue}" fill-opacity=".65"/>`;
    }).join("")}
    <rect x="188" y="34" width="44" height="128" rx="14" fill="${atpNeed > 40 ? P.purple : P.teal}" fill-opacity=".28" stroke="${atpNeed > 40 ? P.purple : P.teal}" stroke-width="3"/>
    <path d="M210 18v156" class="lab-flow" stroke="${rate > 50 ? P.green : P.red}" stroke-width="5" fill="none"/>
    ${particles(Math.max(2, Math.round(rate / 16)), 176, 40, 68, P.teal)}
    ${labTitle("Biomembran & Carrier")}
  </g>`;
};

const osmoseScene = (bars: LabBar[]) => {
  const turgor = pct(bars, 1);
  const plasmolyse = pct(bars, 2);
  const inset = Math.round((plasmolyse / 100) * 34);
  return `<g transform="translate(24 18)">
    <rect x="40" y="20" width="300" height="156" rx="18" fill="${P.green}" fill-opacity=".14" stroke="${P.green}" stroke-width="6"/>
    <rect x="${48 + inset}" y="${28 + inset}" width="${284 - inset * 2}" height="${140 - inset * 2}" rx="20" fill="${turgor > 55 ? P.blue : P.red}" fill-opacity=".28" stroke="${turgor > 55 ? P.blue : P.red}" stroke-width="3"/>
    <circle class="lab-pulse" cx="190" cy="98" r="${Math.max(12, 34 - Math.round(inset * 0.5))}" fill="${P.blue}" fill-opacity=".42"/>
    ${labTitle("Pflanzenzelle: Turgor vs. Plasmolyse")}
  </g>`;
};

const bakterienwachstumScene = (bars: LabBar[]) => {
  const sens = Math.max(1, Math.round(pct(bars, 0) / 14));
  const res = Math.max(0, Math.round(pct(bars, 1) / 14));
  return `<g transform="translate(18 16)">
    <rect x="14" y="12" width="370" height="172" rx="68" fill="${P.sand}" fill-opacity=".18" stroke="${P.earth}" stroke-width="3"/>
    ${Array.from({ length: sens }, (_, i) => `<rect class="lab-microbe delay-${(i % 3) + 1}" x="${44 + ((i * 61) % 280)}" y="${40 + ((i * 47) % 104)}" width="36" height="16" rx="8" fill="${P.teal}" fill-opacity=".38" stroke="${P.teal}" stroke-width="2"/>`).join("")}
    ${Array.from({ length: res }, (_, i) => `<rect class="lab-microbe resistant delay-${(i % 3) + 1}" x="${64 + ((i * 73) % 260)}" y="${50 + ((i * 53) % 92)}" width="36" height="16" rx="8" fill="${P.red}" fill-opacity=".45" stroke="${P.red}" stroke-width="2"/>`).join("")}
    ${labTitle("Bakterienkultur & Plasmidresistenz")}
  </g>`;
};

const mikrobenwachstumScene = (bars: LabBar[]) => {
  const act = pct(bars, 0);
  const bubbleCount = Math.max(1, Math.round(act / 14));
  return `<g transform="translate(20 16)">
    <path d="M70 84Q195 14 320 84v92H70Z" fill="${P.teal}" fill-opacity=".18" stroke="${P.teal}" stroke-width="3"/>
    <path d="M70 132h250" stroke="${P.earth}" stroke-width="2.5"/>
    ${Array.from({ length: bubbleCount }, (_, i) => `<circle class="lab-bubble delay-${(i % 3) + 1}" cx="${110 + i * 24}" cy="${114 - (i % 3) * 16}" r="6" fill="${P.amber}"/>`).join("")}
    ${labTitle("Fermenter: Temperatur, O₂ & pH")}
  </g>`;
};

const proteinfaltungScene = (bars: LabBar[]) => {
  const folded = pct(bars, 1);
  return `<g transform="translate(20 18)">
    ${folded >= 55
      ? `<path class="lab-pulse" d="M62 124C44 46 168 32 184 96c16 64-98 76-122 28Z" fill="${P.purple}" fill-opacity=".28" stroke="${P.purple}" stroke-width="4"/>
         <path d="M220 82l52 20-52 24Z" fill="${P.amber}" fill-opacity=".7" stroke="${P.ink}" stroke-width="2"/>
         <path d="M294 102h70" class="lab-flow" stroke="${P.green}" stroke-width="5" fill="none"/>`
      : `<path d="M40 128c36-62 66 56 108-26s56 54 96-14 64 46 92-4" fill="none" stroke="${P.red}" stroke-width="4.5"/>`}
    ${labTitle("Raumstruktur & Denaturierung")}
  </g>`;
};

const ernaehrungScene = (bars: LabBar[]) => {
  const carb = pct(bars, 0);
  const protein = pct(bars, 1);
  const fat = pct(bars, 2);
  const amount = carb + protein + fat;
  const c = amount > 0 ? carb / amount : 0;
  const p = amount > 0 ? protein / amount : 0;
  const point = (angle: number, radius = 72) => [
    195 + Math.cos(angle) * radius,
    98 + Math.sin(angle) * radius,
  ];
  const sector = (start: number, end: number, color: string) => {
    const sweep = end - start;
    if (sweep <= 0.0001) return "";
    if (sweep >= Math.PI * 2 - 0.0001) {
      return `<circle class="lab-full-slice" cx="195" cy="98" r="72" fill="${color}" fill-opacity=".68" stroke="var(--surface)" stroke-width="4"/>`;
    }
    const [sx, sy] = point(start);
    const [ex, ey] = point(end);
    const large = end - start > Math.PI ? 1 : 0;
    return `<path d="M195 98L${sx} ${sy}A72 72 0 ${large} 1 ${ex} ${ey}Z" fill="${color}" fill-opacity=".68" stroke="var(--surface)" stroke-width="4"/>`;
  };
  const a1 = -Math.PI / 2;
  const a2 = a1 + c * Math.PI * 2;
  const a3 = a2 + p * Math.PI * 2;
  const slices =
    amount > 0
      ? `${sector(a1, a2, P.amber)}
    ${sector(a2, a3, P.blue)}
    ${sector(a3, a1 + Math.PI * 2, P.purple)}`
      : `<circle class="lab-empty-plate" cx="195" cy="98" r="72" fill="var(--soft)" stroke="${P.line}" stroke-width="3" stroke-dasharray="8 6"/>
    <text class="lbl tiny strong" x="195" y="102" text-anchor="middle">keine Zufuhr gewählt</text>`;
  return `<g transform="translate(0 12)">
    <circle cx="195" cy="98" r="88" fill="var(--surface)" stroke="${P.ink}" stroke-width="4"/>
    ${slices}
    <circle class="lab-pulse" cx="195" cy="98" r="28" fill="var(--surface)" stroke="${P.ink}" stroke-width="2"/>
    ${labTitle("Makronährstoff-Verteilung")}
  </g>`;
};

const zellzyklusScene = (bars: LabBar[]) => {
  const dna = pct(bars, 0);
  const cond = pct(bars, 1);
  return `<g transform="translate(22 18)">
    <circle cx="190" cy="100" r="76" fill="${P.blue}" fill-opacity=".12" stroke="${P.blue}" stroke-width="3"/>
    ${cond >= 60
      ? `<path d="M150 66l36 68M186 66l-36 68M204 66l36 68M240 66l-36 68" stroke="${P.purple}" stroke-width="7" stroke-linecap="round"/>`
      : `<path d="M140 100c22-34 38 34 60 0s34-34 50 0" fill="none" stroke="${dna > 60 ? P.purple : P.blue}" stroke-width="4"/>`}
    ${labTitle("Chromosomenzustand im Zellzyklus")}
  </g>`;
};

const replikationScene = (bars: LabBar[]) => {
  const heavy = pct(bars, 0);
  const hybrid = pct(bars, 1);
  const light = pct(bars, 2);
  return `<g transform="translate(28 16)">
    <rect x="118" y="24" width="136" height="156" rx="18" fill="var(--surface)" stroke="${P.ink}" stroke-width="3"/>
    ${light > 0 ? `<rect x="128" y="54" width="116" height="14" rx="6" fill="${P.blue}"/>` : ""}
    ${hybrid > 0 ? `<rect x="128" y="96" width="116" height="14" rx="6" fill="${P.amber}"/>` : ""}
    ${heavy > 0 ? `<rect x="128" y="138" width="116" height="14" rx="6" fill="${P.purple}"/>` : ""}
    ${labTitle("Dichtegradienten-Zentrifugation")}
  </g>`;
};

const immunantwortScene = (bars: LabBar[]) => {
  const own = pct(bars, 0);
  const donated = pct(bars, 1);
  const memory = pct(bars, 2);
  const antibodyCount = 2 + Math.round((own + donated) / 35);
  return `<g transform="translate(18 18)">
    <path d="M28 30h350" class="lab-flow" stroke="${P.red}" stroke-width="8" fill="none"/>
    <circle cx="78" cy="30" r="${18 + own / 18}" fill="${P.blue}" fill-opacity=".22" stroke="${P.blue}" stroke-width="3" class="lab-pulse"/>
    <circle cx="220" cy="30" r="31" fill="${P.purple}" fill-opacity=".2" stroke="${P.purple}" stroke-width="3"/>
    ${[
      [78, 112, P.blue],
      [150, 136, P.blue],
      [246, 114, P.blue],
      [320, 142, P.green],
      [188, 164, P.green],
      [284, 168, P.green],
      [352, 112, P.blue],
      [112, 166, P.blue],
    ].slice(0, antibodyCount).map(([x, y, color], i) =>
      `<g transform="translate(${x} ${y})"><g class="lab-antibody delay-${(i % 3) + 1}" stroke="${color}" stroke-width="4" fill="none"><path d="M0 22V0l-16-16M0 0l16-16M-16-16l-8-10M16-16l8-10"/></g></g>`,
    ).join("")}
    <path d="M55 178C116 164 141 124 188 112S268 58 352 65" class="lab-curve" fill="none" stroke="${P.green}" stroke-width="${2.5 + memory / 25}"/>
    ${labTitle("Aktive und passive Abwehr")}
  </g>`;
};

const blutgruppenScene = (bars: LabBar[]) => {
  const risk = pct(bars, 1);
  return `<g transform="translate(22 18)">
    <rect x="28" y="24" width="326" height="154" rx="22" fill="${risk > 50 ? P.red : P.green}" fill-opacity=".12" stroke="${risk > 50 ? P.red : P.green}" stroke-width="3"/>
    ${risk > 50
      ? [0, 1, 2, 3].map((i) => `<circle cx="${165 + (i % 2) * 26}" cy="${82 + Math.floor(i / 2) * 26}" r="18" fill="${P.red}" fill-opacity=".65" stroke="${P.ink}" stroke-width="2"/>`).join("")
      : [0, 1, 2, 3].map((i) => `<circle class="lab-pulse delay-${(i % 3) + 1}" cx="${84 + i * 68}" cy="100" r="18" fill="${P.red}" fill-opacity=".42" stroke="${P.red}" stroke-width="2.5"/>`).join("")}
    ${labTitle(risk > 50 ? "Agglutination (Verklumpung)!" : "Verträgliche Erythrocyten")}
  </g>`;
};

const biostatistikScene = (bars: LabBar[]) => {
  const prec = pct(bars, 1);
  const spread = Math.max(12, 110 - prec);
  return `<g transform="translate(20 16)">
    <line x1="28" y1="164" x2="368" y2="164" class="axes"/>
    <path class="lab-curve" d="M38 158C${198 - spread} 156 ${198 - spread * 0.4} 34 198 34S${198 + spread} 156 358 158" fill="none" stroke="${P.blue}" stroke-width="4.5"/>
    <line x1="198" y1="28" x2="198" y2="164" stroke="${P.amber}" stroke-width="2.5" stroke-dasharray="6 4"/>
    ${labTitle("Häufigkeitsverteilung & Streuung")}
  </g>`;
};

const fotosyntheseScene = (bars: LabBar[]) => {
  const rate = pct(bars, 2);
  const bubbles = Math.max(1, Math.round(rate / 12));
  return `<g transform="translate(24 16)">
    <circle cx="56" cy="96" r="24" fill="${P.amber}" fill-opacity="${0.2 + pct(bars, 0) / 140}" stroke="${P.amber}" stroke-width="3"/>
    <rect x="136" y="28" width="160" height="148" rx="14" fill="${P.sky}" fill-opacity=".65" stroke="${P.blue}" stroke-width="3"/>
    <path d="M216 164V72M216 138l-26-18M216 138l26-18M216 108l-22-16M216 108l22-16" stroke="${P.green}" stroke-width="4"/>
    ${Array.from({ length: bubbles }, (_, i) => `<circle class="lab-bubble delay-${(i % 3) + 1}" cx="${208 + ((i * 11) % 24)}" cy="${62 - i * 4}" r="5" fill="${P.teal}"/>`).join("")}
    ${labTitle("Elodea-Versuch: O₂-Bläschen")}
  </g>`;
};

const absorptionScene = (bars: LabBar[]) => {
  const abs = pct(bars, 0);
  const hueColor = pct(bars, 1) > 60 ? P.green : pct(bars, 2) > 50 ? P.blue : P.red;
  return `<g transform="translate(20 18)">
    <rect x="28" y="28" width="330" height="148" rx="14" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
    <line x1="48" y1="152" x2="338" y2="152" class="axes"/>
    <path class="lab-curve" d="M56 146C88 44 114 44 142 134C172 146 218 144 242 136C270 52 296 56 324 146" fill="none" stroke="${P.green}" stroke-width="4"/>
    <circle class="lab-pulse" cx="${188}" cy="${148 - Math.round(abs * 0.95)}" r="12" fill="${hueColor}" stroke="${P.ink}" stroke-width="2"/>
    ${labTitle("Absorptionsspektrum (400–700 nm)")}
  </g>`;
};

const saprobienScene = (bars: LabBar[]) => {
  const qual = pct(bars, 0);
  const vit = pct(bars, 2);
  return `<g transform="translate(20 18)">
    <path d="M18 122c60-24 120 20 180 0s110-20 164 4v48H18Z" fill="${qual > 55 ? P.sea : P.sand}" stroke="${qual > 55 ? P.blue : P.earth}" stroke-width="3"/>
    <circle cx="96" cy="94" r="16" fill="${qual > 55 ? P.green : P.red}" fill-opacity=".45" stroke="${qual > 55 ? P.green : P.red}" stroke-width="2.5"/>
    <path d="M274 122V56M274 88l-22-18M274 88l22-18" stroke="${vit > 55 ? P.green : P.earth}" stroke-width="5"/>
    ${labTitle("Gewässerindikator & Keimvitalität")}
  </g>`;
};

const SCENES: Record<LabSceneKind, (bars: LabBar[]) => string> = {
  versuchsplan: versuchsplanScene,
  selektion: selektionScene,
  membrantransport: membrantransportScene,
  osmose: osmoseScene,
  bakterienwachstum: bakterienwachstumScene,
  mikrobenwachstum: mikrobenwachstumScene,
  proteinfaltung: proteinfaltungScene,
  ernaehrungsbilanz: ernaehrungScene,
  zellzyklus: zellzyklusScene,
  replikation: replikationScene,
  immunantwort: immunantwortScene,
  blutgruppen: blutgruppenScene,
  biostatistik: biostatistikScene,
  fotosynthese: fotosyntheseScene,
  absorption: absorptionScene,
  saprobien: saprobienScene,
};

export function renderLabScene(scene: LabSceneKind, bars: LabBar[]): string {
  return SCENES[scene](bars);
}
