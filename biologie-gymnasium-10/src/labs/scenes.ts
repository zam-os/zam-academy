import { esc } from "../workshop";
import { P } from "../figures/draw";

type LabBar = [string, number, string];
export type LabSceneKind =
  | "versuch"
  | "enzyme"
  | "mikrobiom"
  | "immunisierung"
  | "ernaehrung"
  | "verdauung"
  | "gasaustausch"
  | "kreislauf"
  | "atp"
  | "fossilien";

const number = (value: number) => Math.round(value * 10) / 10;
const pct = (bars: LabBar[], index: number, fallback = 0) =>
  number(Math.max(0, Math.min(100, Number(bars[index]?.[1] ?? fallback))));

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

const yeastScene = (bars: LabBar[]) => {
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
    ${labTitle("Versuchsansatz & Gasmessung")}
  </g>`;
};

const enzymeScene = (bars: LabBar[]) => {
  const active = pct(bars, 1);
  return `<g transform="translate(18 15)">
    <path d="M18 90C53 20 150 18 188 88c-28 94-142 104-170 2Z" fill="${P.blue}" fill-opacity="${0.12 + active / 300}" stroke="${P.blue}" stroke-width="4"/>
    <path d="M188 88l-58-36 4 77Z" fill="var(--f-panel)" stroke="${P.blue}" stroke-width="3"/>
    <g class="lab-substrate"><path d="M274 64l-56 26 56 29 40-29Z" fill="${P.amber}" fill-opacity=".72" stroke="${P.ink}" stroke-width="2"/></g>
    <path d="M247 91h-62" class="lab-flow" stroke="${P.amber}" stroke-width="5" fill="none"/>
    <path d="M304 122h76" class="lab-flow delay-2" stroke="${P.green}" stroke-width="5" fill="none"/>
    <path d="M364 104l24 18-24 18" fill="none" stroke="${P.green}" stroke-width="4"/>
    <circle cx="348" cy="40" r="28" fill="${P.green}" fill-opacity=".15" stroke="${P.green}" stroke-width="2"/>
    ${labTitle("Aktives Zentrum & Substrat")}
  </g>`;
};

const microbeScene = (bars: LabBar[]) => {
  const helpful = Math.max(2, Math.round(pct(bars, 0) / 15));
  const resistant = Math.max(1, Math.round(pct(bars, 1) / 15));
  return `<g transform="translate(18 16)">
    <rect x="14" y="10" width="370" height="176" rx="68" fill="${P.sand}" fill-opacity=".18" stroke="${P.earth}" stroke-width="3"/>
    ${Array.from({ length: helpful }, (_, i) =>
      `<rect class="lab-microbe delay-${(i % 3) + 1}" x="${42 + ((i * 61) % 295)}" y="${39 + ((i * 47) % 108)}" width="38" height="17" rx="9" fill="${P.green}" fill-opacity=".38" stroke="${P.green}" stroke-width="2"/>`,
    ).join("")}
    ${Array.from({ length: resistant }, (_, i) =>
      `<rect class="lab-microbe resistant delay-${(i % 3) + 1}" x="${70 + ((i * 89) % 260)}" y="${52 + ((i * 53) % 92)}" width="38" height="17" rx="9" fill="${P.red}" fill-opacity=".45" stroke="${P.red}" stroke-width="2"/>`,
    ).join("")}
    <path d="M60 174c70-34 220 14 300-20" fill="none" stroke="${P.blue}" stroke-width="5" stroke-dasharray="10 7" class="lab-flow"/>
    ${labTitle("Biozönose im Körperbiotop")}
  </g>`;
};

const immuneScene = (bars: LabBar[]) => {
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

const plateScene = (bars: LabBar[]) => {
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

const digestionScene = (bars: LabBar[]) => {
  const transport = pct(bars, 0);
  const digestion = pct(bars, 1);
  const absorption = pct(bars, 2);
  return (
  `<g transform="translate(18 10)">
    <path d="M28 80c40-42 74 12 78 55 4 40 46 46 86 35 37-10 65-20 93-1 42 30 68 2 86-24" fill="none" stroke="${P.red}" stroke-width="${12 + transport / 12}" stroke-linecap="round"/>
    <path d="M35 77c45-24 64 20 78 55 17 42 48 47 79 38 38-10 62-20 93-2 42 26 66 1 78-23" fill="none" stroke="${P.amber}" stroke-width="6" stroke-dasharray="12 8" class="lab-flow"/>
    <circle class="lab-pulse" cx="270" cy="151" r="${8 + digestion / 8}" fill="${P.blue}" fill-opacity=".28" stroke="${P.blue}" stroke-width="2"/>
    ${particles(Math.max(2, Math.round(absorption / 12)), 44, 62, 320, P.amber)}
    <path d="M112 48v-30M84 18h56" stroke="${P.ink}" stroke-width="4"/>
    ${labTitle("Verdauungsweg im Menschen")}
  </g>`
  );
};

const gasScene = (bars: LabBar[]) => {
  const intensity = pct(bars, 2);
  const count = Math.max(4, Math.round(intensity / 10));
  return `<g transform="translate(16 18)">
    <circle cx="128" cy="102" r="82" fill="${P.blue}" fill-opacity=".16" stroke="${P.blue}" stroke-width="4"/>
    ${[-42,-14,18,48].map((x,i)=>`<circle class="lab-breathe delay-${i+1}" cx="${128+x}" cy="${82+(i%2)*34}" r="${24+(i%2)*8}" fill="${P.sky}" stroke="${P.blue}" stroke-width="2.5"/>`).join("")}
    <path d="M226 55C300 20 365 58 390 102s-26 86-94 76" fill="none" stroke="${P.red}" stroke-width="18" opacity=".28"/>
    <path d="M226 55C300 20 365 58 390 102s-26 86-94 76" fill="none" stroke="${P.red}" stroke-width="4"/>
    ${particles(count, 210, 55, 150, P.blue, "lab-gas-particle")}
    ${particles(Math.max(2, count - 2), 278, 95, 108, P.red, "lab-gas-particle reverse")}
    ${labTitle("Alveole, Kapillare & Diffusion")}
  </g>`;
};

const circulationScene = (bars: LabBar[]) =>
  `<g transform="translate(20 15)">
    <path d="M200 30C72 25 50 125 130 166c58 29 148 4 178-34 34-44-1-98-108-102" fill="none" stroke="${P.red}" stroke-width="12" class="lab-flow"/>
    <path d="M200 44c86 20 108 86 48 128-55 33-134 6-150-47" fill="none" stroke="${P.blue}" stroke-width="8" class="lab-flow delay-2"/>
    <path class="lab-heart" d="M196 124c-58-44-49-94 0-63 49-31 58 19 0 63Z" fill="${P.red}" fill-opacity=".58" stroke="${P.red}" stroke-width="4"/>
    ${particles(10, 58, 50, 230, pct(bars, 0) > 50 ? P.red : P.blue, "lab-flow-dot")}
    <path d="M320 58h58M320 130h58" stroke="${P.green}" stroke-width="5"/>
    ${labTitle("Lungen- & Körperkreislauf")}
  </g>`;

const atpScene = (bars: LabBar[]) => {
  const direct = pct(bars, 0);
  const aerobic = pct(bars, 1);
  const anaerobic = pct(bars, 2);
  return (
  `<g transform="translate(12 16)">
    <ellipse cx="108" cy="105" rx="88" ry="62" fill="${P.purple}" fill-opacity=".18" stroke="${P.purple}" stroke-width="4"/>
    <path d="M55 92c29-35 40 40 70 6s36-28 43 7-25 44-48 24-34-24-65-37Z" fill="none" stroke="${P.purple}" stroke-width="5"/>
    <g transform="translate(240 58)">
      <rect width="148" height="96" rx="18" fill="var(--surface)" stroke="${P.green}" stroke-width="5"/>
      <rect x="20" y="24" width="34" height="48" rx="5" fill="${P.green}"/>
      <rect x="57" y="24" width="34" height="48" rx="5" fill="${P.green}" fill-opacity=".64"/>
      <path d="M105 20l-18 31h23l-18 34 46-44h-23l12-21Z" fill="${P.amber}" class="lab-energy"/>
    </g>
    <path d="M184 104h56" class="lab-flow" stroke="${P.amber}" stroke-width="${3 + direct / 12}" fill="none"/>
    ${particles(Math.max(2, Math.round(aerobic / 18)), 300, 32, 70, P.green, "lab-energy-dot")}
    <path d="M196 142h56" class="lab-flow delay-2" stroke="${P.red}" stroke-width="${2.5 + anaerobic / 16}" fill="none"/>
    ${labTitle("Energiebereitstellung der Zelle")}
  </g>`
  );
};

const fossilScene = (bars: LabBar[]) => {
  const evidence = pct(bars, 2);
  return `<g transform="translate(18 14)">
    <path d="M10 180C72 126 120 152 176 126s98-38 202-19v93H10Z" fill="${P.sand}" fill-opacity=".58" stroke="${P.earth}" stroke-width="3"/>
    <path d="M10 136C75 105 132 126 189 97s118-24 189-13" fill="none" stroke="${P.earth}" stroke-width="3"/>
    <path d="M86 108c26-37 66-41 103-9 38 33 5 63-32 76-39-4-68-21-71-67Z" fill="var(--surface)" stroke="${P.ink}" stroke-width="4"/>
    <path d="M103 109c24 22 51 25 75 7M130 151v26" fill="none" stroke="${P.ink}" stroke-width="3"/>
    <g class="lab-fossil-marks">
      ${Array.from({ length: Math.max(1, Math.round(evidence / 22)) }, (_, i) =>
        `<circle cx="${232 + ((i * 48) % 120)}" cy="${118 + ((i * 31) % 54)}" r="8" fill="${P.green}" class="lab-pulse delay-${(i % 3) + 1}"/>`,
      ).join("")}
    </g>
    ${labTitle("Fossilfund & Datierung")}
  </g>`;
};

const SCENES: Record<LabSceneKind, (bars: LabBar[]) => string> = {
  versuch: yeastScene,
  enzyme: enzymeScene,
  mikrobiom: microbeScene,
  immunisierung: immuneScene,
  ernaehrung: plateScene,
  verdauung: digestionScene,
  gasaustausch: gasScene,
  kreislauf: circulationScene,
  atp: atpScene,
  fossilien: fossilScene,
};

export function renderLabScene(scene: LabSceneKind, bars: LabBar[]): string {
  return SCENES[scene](bars);
}
