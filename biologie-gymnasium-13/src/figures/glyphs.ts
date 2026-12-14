/**
 * Biology glyphs for the four-part explorer scenes. Each glyph is drawn
 * around (0, 0) within about ±62 × ±62 units and uses only figure tokens,
 * so light and dark themes adapt without extra rules.
 */
import { P } from "./draw";

const helix = (w = 92, h = 100) => {
  const steps = 7;
  const rungs = Array.from({ length: steps }, (_, i) => {
    const y = -h / 2 + 8 + (i * (h - 16)) / (steps - 1);
    const dx = Math.sin((i / (steps - 1)) * Math.PI * 2) * (w / 2 - 8);
    const colors = [P.blue, P.amber, P.green, P.red];
    return `<line x1="${(-dx).toFixed(1)}" y1="${y.toFixed(1)}" x2="${dx.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${colors[i % 4]}" stroke-width="4" stroke-linecap="round"/>`;
  }).join("");
  return `<path d="M${-w / 2 + 8} ${-h / 2}C${w / 2} ${-h / 4} ${-w / 2} ${h / 4} ${w / 2 - 8} ${h / 2}" fill="none" stroke="${P.blue}" stroke-width="4"/><path d="M${w / 2 - 8} ${-h / 2}C${-w / 2} ${-h / 4} ${w / 2} ${h / 4} ${-w / 2 + 8} ${h / 2}" fill="none" stroke="${P.purple}" stroke-width="4"/>${rungs}`;
};

const cell = (r = 48, nucleus = true, color: string = P.green) =>
  `<circle r="${r}" fill="${color}" fill-opacity=".14" stroke="${color}" stroke-width="3"/>${nucleus ? `<circle cx="${-r * 0.15}" cy="${-r * 0.1}" r="${r * 0.38}" fill="${P.purple}" fill-opacity=".25" stroke="${P.purple}" stroke-width="2"/>` : ""}`;

const person = (x: number, y: number, color: string, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"><circle cy="-36" r="11" fill="${color}" fill-opacity=".2"/><path d="M0-24v34M0-14l-18 14M0-14l18 14M0 10l-14 26M0 10l14 26"/></g>`;

const bird = (x: number, y: number, color: string, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 6c6-20 34-22 44-6l14-4-10 10c-4 12-24 18-40 10z" fill="${color}" fill-opacity=".3" stroke="${color}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="-4" r="2.5" fill="${P.ink}"/><path d="M-8 18v14M4 18v14" stroke="${color}" stroke-width="3"/></g>`;

const mammal = (x: number, y: number, color: string, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0c0-14 12-20 30-20s24 6 28 0l10-6 2 14c-4 8-10 12-14 12H-24c-4 0-6-4-6 0zM-24 0v22M-12 0v22M10 0v22M20 0v22" fill="${color}" fill-opacity=".28" stroke="${color}" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="-12" r="2.5" fill="${P.ink}"/></g>`;

const sheaths = (start: number, count: number) =>
  Array.from(
    { length: count },
    (_, i) =>
      `<rect x="${start + i * 20}" y="-8" width="14" height="16" rx="6" fill="${P.amber}"/>`,
  ).join("");

const bilayer = () =>
  Array.from({ length: 9 }, (_, i) =>
    [1, -1]
      .map(
        (side) =>
          `<g transform="translate(${i * 14 - 56} 0) scale(1 ${side})"><path d="M-3 2V18M3 2V18" stroke="${P.amber}" stroke-width="3"/><circle cy="19" r="6" fill="${P.blue}"/></g>`,
      )
      .join(""),
  ).join("");

export const GLYPHS: Record<string, () => string> = {
  neuron: () =>
    `<path d="M-21 0H43l17-19M43 0l17 19M-19 0l-20-24-20-4m20 4 3-23M-20 0l-18 25-18 6m18-6 2 22M-23 0h-38" fill="none" stroke="${P.purple}" stroke-width="4"/><circle cx="-19" r="18" fill="${P.blue}"/><circle cx="-19" r="8" fill="${P.sky}"/>${sheaths(3, 3)}`,
  axon: () =>
    `<path d="M-64 0H64" stroke="${P.purple}" stroke-width="6"/>${sheaths(-57, 6)}<path d="M0-12V-34M-40-12V-34" stroke="${P.amber}" stroke-width="3"/>`,
  gate: () =>
    `${bilayer()}<path d="M-18-26V26M18-26V26" stroke="${P.purple}" stroke-width="17" stroke-linecap="round"/><path d="M0-54V52l-8-10m8 10 8-10" stroke="${P.amber}" stroke-width="4" fill="none"/>`,
  layer: bilayer,
  spike: () =>
    `<path d="M-62 32H-25C-10 30-10-48 0-48S10 48 30 48Q40 32 60 32" stroke="${P.blue}" fill="none" stroke-width="5"/><path d="M-60 16H60" stroke="${P.red}" stroke-dasharray="5 5" stroke-width="2"/>`,
  synapse: () =>
    `<path d="M-21-60Q-21-45-42-32Q-65 0 0 0T42-32Q21-45 21-60" stroke="${P.blue}" stroke-width="3" fill="${P.sky}"/><path d="M-60 32H60" stroke="${P.teal}" stroke-width="8"/>${[-25, 0, 25].map((x) => `<circle cx="${x}" cy="-18" r="10" stroke="${P.blue}" stroke-width="2" fill="none"/><circle cx="${x}" cy="-18" r="5" fill="${P.amber}"/><circle cx="${x}" cy="14" r="5" fill="${P.amber}"/><path d="M${x - 8} 22v18h16v-18" fill="none" stroke="${P.purple}" stroke-width="5"/>`).join("")}`,
  chloro: () =>
    `<ellipse rx="63" ry="43" fill="${P.land}" stroke="${P.green}" stroke-width="4"/><path d="M-42 0H42" stroke="${P.green}" stroke-width="3"/>${[-34, 0, 34].map((x) => [-16, -6, 4, 14].map((y) => `<rect x="${x - 12}" y="${y}" width="24" height="8" rx="4" fill="${P.green}"/>`).join("")).join("")}`,
  mito: () =>
    `<rect x="-62" y="-38" width="124" height="76" rx="35" stroke="${P.red}" stroke-width="4" fill="${P.sand}"/><path d="M-32 28C-60 28-60-28-32-28H-22V8Q-15 19-9 8V-28H9V8Q15 19 22 8V-28H32C60-28 60 28 32 28H5V0Q0-8-5 0V28Z" stroke="${P.earth}" stroke-width="4" fill="none"/>`,
  leaf: () =>
    `<path d="M-42 42Q-62-44 48-48Q54 46-42 42Z" stroke="${P.green}" fill="${P.land}" stroke-width="4"/><path d="M-55 55 38-38M-20 20v-37M-20 20h37M3-3v-26M3-3h26" stroke="${P.green}" stroke-width="3"/>`,
  sun: () =>
    `<circle r="30" fill="${P.amber}"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0-40V-58" transform="rotate(${i * 30})" stroke="${P.amber}" stroke-width="6"/>`).join("")}`,
  bands: () =>
    `<rect x="-34" y="-56" width="68" height="112" rx="5" fill="${P.sky}" stroke="${P.line}" stroke-width="2"/>${[P.amber, P.red, P.teal, P.green].map((c, i) => `<rect x="-22" y="${i * 23 - 41}" width="44" height="10" rx="5" fill="${c}"/>`).join("")}`,
  dots: () =>
    Array.from(
      { length: 13 },
      (_, i) =>
        `<circle cx="${Math.sin(i * 2.4) * Math.sqrt(i) * 15}" cy="${Math.cos(i * 2.4) * Math.sqrt(i) * 15}" r="8" fill="${[P.blue, P.purple, P.amber][i % 3]}"/>`,
    ).join(""),
  atp: () =>
    `<path d="M-50 0H52" stroke="${P.line}" stroke-width="6"/><rect x="-62" y="-18" width="42" height="36" rx="9" fill="${P.blue}"/>${[-6, 21, 48].map((x) => `<circle cx="${x}" r="12" fill="${P.amber}"/>`).join("")}<text class="lbl strong" text-anchor="middle" y="46">ATP</text>`,
  thermo: () =>
    `<rect x="-12" y="-54" width="24" height="94" rx="12" fill="${P.sky}" stroke="${P.blue}" stroke-width="3"/><path d="M0-20V36" stroke="${P.red}" stroke-width="10"/><circle cy="36" r="18" fill="${P.red}"/>`,
  key: () =>
    `<path d="M-50-6H-16V18H16V-6H50Q44 54 0 54T-50-6" fill="${P.teal}"/><rect x="-13" y="-44" width="26" height="26" rx="3" fill="${P.amber}"/>`,
  cycle: () =>
    [P.green, P.amber, P.blue]
      .map(
        (c, i) =>
          `<path d="M0-44A44 44 0 0 1 43 9L34-2M43 9L54-2" transform="rotate(${120 * i})" fill="none" stroke="${c}" stroke-width="6"/>`,
      )
      .join(""),
  chain: () =>
    `<path d="M-50 0H50M-30-8l9 8-9 8M21-8l9 8-9 8" stroke="${P.ink}" stroke-width="3" fill="none"/>${[-48, 0, 48].map((x, i) => `<circle cx="${x}" r="15" fill="${[P.blue, P.teal, P.amber][i]}"/>`).join("")}`,
  bacterium: () =>
    `<rect x="-56" y="-24" width="112" height="48" rx="24" fill="${P.green}" fill-opacity=".2" stroke="${P.green}" stroke-width="3"/><path d="M-30-4c14-14 26 14 44 0" fill="none" stroke="${P.purple}" stroke-width="3"/><circle cx="30" cy="10" r="7" fill="none" stroke="${P.purple}" stroke-width="2"/>${[-40, -20, 0, 20, 40].map((x) => `<circle cx="${x}" cy="14" r="2.5" fill="${P.amber}"/>`).join("")}<path d="M56 0c10 0 10 12 18 12" fill="none" stroke="${P.green}" stroke-width="2"/>`,
  bell: () =>
    `<path d="M-60 40C-30 40-24-40 0-40S30 40 60 40" fill="${P.green}" fill-opacity=".25" stroke="${P.green}" stroke-width="3"/><path d="M-60 40C-46 40-40-10 -20-10S0 20 20-10 46 40 60 40" fill="none" stroke="${P.red}" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M-62 40h124" stroke="${P.line}" stroke-width="2"/>`,
  bird: () => bird(0, 0, P.blue, 1.4),
  cell: () => cell(52, true, P.green),
  chart: () =>
    `<path d="M-56 46V-50M-56 46H60" stroke="${P.line}" stroke-width="2.5"/>${[
      [-40, 70, P.blue],
      [-14, 50, P.teal],
      [12, 30, P.amber],
      [38, 12, P.red],
    ]
      .map(
        ([x, h, c]) =>
          `<rect x="${x}" y="${46 - Number(h)}" width="18" height="${h}" rx="3" fill="${c}" fill-opacity=".6"/><line x1="${Number(x) + 9}" y1="${36 - Number(h)}" x2="${Number(x) + 9}" y2="${56 - Number(h)}" stroke="${P.ink}" stroke-width="2"/>`,
      )
      .join("")}`,
  dna: () => helix(),
  document: () =>
    `<path d="M-36-50h52l20 20v80h-72z" fill="var(--surface)" stroke="${P.line}" stroke-width="3"/><path d="M16-50v20h20" fill="none" stroke="${P.line}" stroke-width="3"/>${[-26, -12, 2, 16, 30].map((y, i) => `<line x1="-24" y1="${y}" x2="${i % 2 ? 14 : 24}" y2="${y}" stroke="${P.stone}" stroke-width="4" stroke-linecap="round"/>`).join("")}<circle cx="30" cy="38" r="14" fill="${P.green}"/><path d="M23 38l5 5 9-10" fill="none" stroke="var(--surface)" stroke-width="3"/>`,
  field: () =>
    `<rect x="-62" y="10" width="124" height="40" fill="${P.land}"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${-50 + i * 20} 44v-34" stroke="${P.green}" stroke-width="3"/><ellipse cx="${-50 + i * 20}" cy="6" rx="5" ry="10" fill="${P.amber}"/>`).join("")}${mammal(0, -30, P.earth, 0.6)}`,
  flask: () =>
    `<path d="M-14-50v34l-34 56c-6 12 2 20 14 20h68c12 0 20-8 14-20l-34-56v-34" fill="${P.sky}" stroke="${P.blue}" stroke-width="3"/><path d="M-36 30h72l8 14c2 6-2 10-8 10h-72c-6 0-10-4-8-10z" fill="${P.teal}" fill-opacity=".45"/><path d="M-20-50h40" stroke="${P.ink}" stroke-width="3"/>`,
  flower: () =>
    `${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${(Math.cos((i * 2 * Math.PI) / 5) * 20 - 20).toFixed(1)}" cy="${(Math.sin((i * 2 * Math.PI) / 5) * 20 - 10).toFixed(1)}" rx="12" ry="8" fill="var(--surface)" stroke="${P.purple}" stroke-width="2"/>`).join("")}<circle cx="-20" cy="-10" r="7" fill="${P.amber}"/><path d="M-20 0v56" stroke="${P.green}" stroke-width="4"/><path d="M-12-4l60 44" stroke="${P.green}" stroke-width="3"/><g transform="translate(44 -24)"><ellipse rx="16" ry="8" fill="${P.earth}" fill-opacity=".5"/><path d="M-6-4l-14-16M6-4l14-16" stroke="${P.earth}" stroke-width="3"/><path d="M-16 0c-20 6-26 30-14 54" fill="none" stroke="${P.ink}" stroke-width="2"/></g>`,
  globe: () =>
    `<circle r="50" fill="${P.sea}" stroke="${P.blue}" stroke-width="3"/><path d="M-30-30c10 6 20 0 26 10s-6 22 6 30 20-4 28 6M-40 10c10 10 0 24 14 28" fill="none" stroke="${P.green}" stroke-width="6" stroke-linecap="round"/><ellipse rx="50" ry="18" fill="none" stroke="${P.blue}" stroke-width="1.5" stroke-dasharray="4 4"/>`,
  graph: () =>
    `<path d="M-56 46V-50M-56 46H60" stroke="${P.line}" stroke-width="2.5"/><path d="M-56 40C-20-50 20-50 56 30" fill="none" stroke="${P.green}" stroke-width="4"/><circle cx="0" cy="-27" r="7" fill="${P.amber}"/><path d="M0-27V46" stroke="${P.amber}" stroke-width="2" stroke-dasharray="4 3"/>`,
  human: () => `${person(-24, 20, P.blue)}${person(24, 20, P.red)}`,
  insect: () =>
    `<ellipse cx="0" cy="0" rx="14" ry="30" fill="${P.amber}" fill-opacity=".5" stroke="${P.ink}" stroke-width="2.5"/>${[-14, 0, 14].map((y) => `<path d="M-12 ${y}l-24 ${y / 2 - 8}M12 ${y}l24 ${y / 2 - 8}" stroke="${P.ink}" stroke-width="2.5"/>`).join("")}<ellipse cx="-22" cy="-18" rx="20" ry="10" fill="var(--surface)" fill-opacity=".7" stroke="${P.line}" stroke-width="2"/><ellipse cx="22" cy="-18" rx="20" ry="10" fill="var(--surface)" fill-opacity=".7" stroke="${P.line}" stroke-width="2"/>${[-8, 4, 16].map((y) => `<line x1="-12" y1="${y}" x2="12" y2="${y}" stroke="${P.ink}" stroke-width="4"/>`).join("")}`,
  mammal: () => mammal(0, 0, P.earth, 1.4),
  people: () =>
    `${person(-36, 20, P.blue, 0.85)}${person(0, 14, P.amber, 0.85)}${person(36, 20, P.green, 0.85)}<path d="M-20-40q20-14 40 0" fill="none" stroke="${P.purple}" stroke-width="3"/>`,
  pill: () =>
    `<g transform="rotate(-30)"><rect x="-44" y="-18" width="88" height="36" rx="18" fill="var(--surface)" stroke="${P.blue}" stroke-width="3"/><path d="M0-18h26a18 18 0 0 1 0 36H0z" fill="${P.blue}" fill-opacity=".45"/></g>`,
  plant: () =>
    `<path d="M0 60V-40" stroke="${P.green}" stroke-width="5"/>${[-20, 0, 20].map((y, i) => `<path d="M0 ${y}c${i % 2 ? 30 : -30}-10 ${i % 2 ? 40 : -40} 10 ${i % 2 ? 46 : -46} 20" fill="${P.green}" fill-opacity=".25" stroke="${P.green}" stroke-width="3"/>`).join("")}<ellipse cx="10" cy="-44" rx="10" ry="20" fill="${P.amber}" fill-opacity=".6" stroke="${P.amber}" stroke-width="2"/>`,
  protein: () =>
    `<path d="M-50 20c10-40 30 10 40-20s30 30 40 0 20-30 20-30" fill="none" stroke="${P.green}" stroke-width="8" stroke-linecap="round"/>${[-50, -26, 0, 24, 50].map((x, i) => `<circle cx="${x}" cy="${[20, -6, 10, -8, -10][i]}" r="7" fill="${[P.red, P.blue, P.amber, P.purple, P.teal][i]}"/>`).join("")}`,
  scale: () =>
    `<path d="M0 50V-30" stroke="${P.ink}" stroke-width="4"/><path d="M-14 50h28" stroke="${P.ink}" stroke-width="4"/><g transform="rotate(-8)"><line x1="-56" y1="-30" x2="56" y2="-30" stroke="${P.ink}" stroke-width="4"/><path d="M-56-30l-16 30h32zM56-30l-16 30h32z" fill="${P.amber}" fill-opacity=".3" stroke="${P.amber}" stroke-width="2"/></g>`,
  shield: () =>
    `<path d="M0-54L46-34v30c0 40-20 60-46 74-26-14-46-34-46-74v-30z" fill="${P.green}" fill-opacity=".18" stroke="${P.green}" stroke-width="3"/><path d="M-18 4l12 12 26-28" fill="none" stroke="${P.green}" stroke-width="5"/>`,
  timeline: () =>
    `<path d="M-60 0H60" stroke="${P.line}" stroke-width="4"/>${[-48, -16, 16, 48].map((x, i) => `<circle cx="${x}" cy="0" r="10" fill="${[P.stone, P.amber, P.blue, P.green][i]}"/><line x1="${x}" y1="${i % 2 ? 12 : -12}" x2="${x}" y2="${i % 2 ? 34 : -34}" stroke="${P.line}" stroke-width="2"/>`).join("")}`,
  wave: () =>
    `<circle cx="-40" cy="0" r="12" fill="${P.amber}"/>${[18, 32, 46].map((r) => `<path d="M${-40 + r} ${-r * 0.8}A${r} ${r} 0 0 1 ${-40 + r} ${r * 0.8}" fill="none" stroke="${P.amber}" stroke-width="3"/>`).join("")}<circle cx="44" cy="0" r="14" fill="${P.blue}" fill-opacity=".35" stroke="${P.blue}" stroke-width="2.5"/>`,
};

export const glyph = (name: string): string => (GLYPHS[name] ?? GLYPHS.cell)();
