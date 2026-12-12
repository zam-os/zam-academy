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

const chromo = (x: number, y: number, color: string, h = 44, w = 8) =>
  `<g transform="translate(${x} ${y})"><path d="M-${w} ${-h / 2}q${w / 2} ${h / 2} 0 ${h}M${w} ${-h / 2}q${-w / 2} ${h / 2} 0 ${h}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><circle r="3.5" fill="${P.ink}"/></g>`;

const bird = (x: number, y: number, color: string, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 6c6-20 34-22 44-6l14-4-10 10c-4 12-24 18-40 10z" fill="${color}" fill-opacity=".3" stroke="${color}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="-4" r="2.5" fill="${P.ink}"/><path d="M-8 18v14M4 18v14" stroke="${color}" stroke-width="3"/></g>`;

const mammal = (x: number, y: number, color: string, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0c0-14 12-20 30-20s24 6 28 0l10-6 2 14c-4 8-10 12-14 12H-24c-4 0-6-4-6 0zM-24 0v22M-12 0v22M10 0v22M20 0v22" fill="${color}" fill-opacity=".28" stroke="${color}" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="-12" r="2.5" fill="${P.ink}"/></g>`;

export const GLYPHS: Record<string, () => string> = {
  dna: () => helix(),
  rna: () =>
    `<path d="M-50 30C-30-40 -10 50 10-20S40 30 50-30" fill="none" stroke="${P.purple}" stroke-width="5"/>${[-40, -20, 0, 20, 40].map((x, i) => `<line x1="${x}" y1="${(Math.sin(i) * 20).toFixed(1)}" x2="${x}" y2="${(Math.sin(i) * 20 + 16).toFixed(1)}" stroke="${[P.blue, P.amber, P.green, P.red, P.purple][i]}" stroke-width="5" stroke-linecap="round"/>`).join("")}<text class="lbl tiny strong" x="0" y="56" text-anchor="middle">U statt T</text>`,
  codon: () =>
    `${[0, 1, 2, 3].map((i) => `<path d="M0 0L${(Math.cos((i * Math.PI) / 2) * 56).toFixed(1)} ${(Math.sin((i * Math.PI) / 2) * 56).toFixed(1)}A56 56 0 0 1 ${(Math.cos(((i + 1) * Math.PI) / 2) * 56).toFixed(1)} ${(Math.sin(((i + 1) * Math.PI) / 2) * 56).toFixed(1)}Z" fill="${[P.blue, P.amber, P.green, P.red][i]}" fill-opacity=".3" stroke="var(--surface)" stroke-width="2"/>`).join("")}<circle r="22" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/><text class="lbl small strong" x="0" y="5" text-anchor="middle">AUG</text>`,
  ribosome: () =>
    `<path d="M-60 30H60" stroke="${P.purple}" stroke-width="5"/><ellipse cx="0" cy="18" rx="40" ry="18" fill="${P.amber}" fill-opacity=".35" stroke="${P.amber}" stroke-width="3"/><ellipse cx="0" cy="-14" rx="46" ry="26" fill="${P.amber}" fill-opacity=".25" stroke="${P.amber}" stroke-width="3"/>${[0, 1, 2, 3].map((i) => `<circle cx="${20 + i * 12}" cy="${-46 - (i % 2) * 8}" r="7" fill="${[P.red, P.green, P.blue, P.teal][i]}"/>`).join("")}`,
  protein: () =>
    `<path d="M-50 20c10-40 30 10 40-20s30 30 40 0 20-30 20-30" fill="none" stroke="${P.green}" stroke-width="8" stroke-linecap="round"/>${[-50, -26, 0, 24, 50].map((x, i) => `<circle cx="${x}" cy="${[20, -6, 10, -8, -10][i]}" r="7" fill="${[P.red, P.blue, P.amber, P.purple, P.teal][i]}"/>`).join("")}`,
  gene: () =>
    `<rect x="-62" y="-10" width="22" height="20" rx="4" fill="${P.amber}"/><rect x="-36" y="-10" width="26" height="20" rx="4" fill="${P.blue}"/><rect x="-10" y="-6" width="20" height="12" rx="3" fill="${P.stone}"/><rect x="10" y="-10" width="26" height="20" rx="4" fill="${P.teal}"/><rect x="36" y="-6" width="12" height="12" rx="3" fill="${P.stone}"/><rect x="48" y="-10" width="16" height="20" rx="4" fill="${P.green}"/><text class="lbl tiny" x="-51" y="30" text-anchor="middle">Promotor</text><text class="lbl tiny" x="0" y="-20" text-anchor="middle">Intron</text>`,
  nucleus: () => cell(56, true, P.blue),
  chain: () =>
    `${[-48, 0, 48].map((x, i) => `<circle cx="${x}" cy="0" r="16" fill="${[P.stone, P.amber, P.earth][i]}" fill-opacity=".5" stroke="${P.ink}" stroke-width="2"/>`).join("")}<path d="M-30 0h10M18 0h10" stroke="${P.ink}" stroke-width="3"/><path d="M-22-6l8 6-8 6M26-6l8 6-8 6" fill="none" stroke="${P.ink}" stroke-width="3"/>${[-24, 24].map((x) => `<path d="M${x - 10}-34h20v14h-20z" fill="${P.green}" fill-opacity=".35" stroke="${P.green}" stroke-width="2"/>`).join("")}<text class="lbl tiny strong" x="-24" y="-40" text-anchor="middle">E1</text><text class="lbl tiny strong" x="24" y="-40" text-anchor="middle">E2</text>`,
  switch: () =>
    `<path d="M-60 30H60" stroke="${P.ink}" stroke-width="5"/><path d="M-50 30C-50-30 10-30 10 26" fill="none" stroke="${P.ink}" stroke-width="3" stroke-dasharray="5 4"/><circle cx="-50" cy="16" r="12" fill="${P.green}"/><ellipse cx="20" cy="16" rx="20" ry="11" fill="${P.teal}" fill-opacity=".5" stroke="${P.teal}" stroke-width="2"/><path d="M40 10c10-18 0-34 16-44" fill="none" stroke="${P.purple}" stroke-width="3"/>`,
  methyl: () =>
    `<path d="M-60 20H60" stroke="${P.ink}" stroke-width="5"/>${[-40, -16, 8, 32].map((x) => `<line x1="${x}" y1="20" x2="${x}" y2="-4" stroke="${P.ink}" stroke-width="2.5"/><circle cx="${x}" cy="-10" r="7" fill="${P.ink}"/><text class="lbl tiny on-dark" x="${x}" y="-6" text-anchor="middle">M</text>`).join("")}<path d="M-56 40h112" stroke="${P.red}" stroke-width="4" stroke-dasharray="6 5"/>`,
  xchrom: () =>
    `${chromo(-26, 0, P.blue, 70, 10)}<g opacity=".9">${chromo(26, 0, P.stone, 70, 10)}</g><circle cx="26" cy="0" r="30" fill="${P.stone}" fill-opacity=".2" stroke="${P.stone}" stroke-width="2" stroke-dasharray="4 3"/>`,
  stemcell: () =>
    `${cell(24, true, P.amber)}${[[-48, -40, P.red], [48, -40, P.blue], [0, 52, P.green]].map(([x, y, c]) => `<path d="M${Number(x) * 0.4} ${Number(y) * 0.4}L${Number(x) * 0.75} ${Number(y) * 0.75}" stroke="${P.ink}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="13" fill="${c}" fill-opacity=".3" stroke="${c}" stroke-width="2.5"/>`).join("")}`,
  virus: () =>
    `<polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" fill="${P.red}" fill-opacity=".2" stroke="${P.red}" stroke-width="3"/>${Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return `<line x1="${(Math.cos(a) * 30).toFixed(1)}" y1="${(Math.sin(a) * 30).toFixed(1)}" x2="${(Math.cos(a) * 44).toFixed(1)}" y2="${(Math.sin(a) * 44).toFixed(1)}" stroke="${P.red}" stroke-width="3"/><circle cx="${(Math.cos(a) * 46).toFixed(1)}" cy="${(Math.sin(a) * 46).toFixed(1)}" r="4" fill="${P.red}"/>`;
    }).join("")}<path d="M-10-8q10 8 0 16 10 8 20 0" fill="none" stroke="${P.purple}" stroke-width="3"/>`,
  bacterium: () =>
    `<rect x="-56" y="-24" width="112" height="48" rx="24" fill="${P.green}" fill-opacity=".2" stroke="${P.green}" stroke-width="3"/><path d="M-30-4c14-14 26 14 44 0" fill="none" stroke="${P.purple}" stroke-width="3"/><circle cx="30" cy="10" r="7" fill="none" stroke="${P.purple}" stroke-width="2"/>${[-40, -20, 0, 20, 40].map((x) => `<circle cx="${x}" cy="14" r="2.5" fill="${P.amber}"/>`).join("")}<path d="M56 0c10 0 10 12 18 12" fill="none" stroke="${P.green}" stroke-width="2"/>`,
  pill: () =>
    `<g transform="rotate(-30)"><rect x="-44" y="-18" width="88" height="36" rx="18" fill="var(--surface)" stroke="${P.blue}" stroke-width="3"/><path d="M0-18h26a18 18 0 0 1 0 36H0z" fill="${P.blue}" fill-opacity=".45"/></g>`,
  scissors: () =>
    `${helix(70, 90)}<g transform="translate(26 -6) rotate(20)"><circle cx="-10" cy="22" r="8" fill="none" stroke="${P.red}" stroke-width="3"/><circle cx="10" cy="22" r="8" fill="none" stroke="${P.red}" stroke-width="3"/><path d="M-6 15L8-24M6 15L-8-24" stroke="${P.red}" stroke-width="4" stroke-linecap="round"/></g>`,
  fork: () =>
    `<path d="M-60 0H-10" stroke="${P.blue}" stroke-width="5"/><path d="M-60 10H-10" stroke="${P.red}" stroke-width="5"/><path d="M-10 0L56-40" stroke="${P.blue}" stroke-width="5"/><path d="M-10 10L56 50" stroke="${P.red}" stroke-width="5"/><path d="M0-12L50-42" stroke="${P.green}" stroke-width="4"/><path d="M14 30l14 8M34 42l14 8" stroke="${P.green}" stroke-width="4"/><circle cx="-8" cy="5" r="9" fill="${P.amber}"/>`,
  thermo: () =>
    `<polyline points="-60,-30 -30,-30 -24,30 0,30 6,10 30,10 36,-30 60,-30" fill="none" stroke="${P.red}" stroke-width="4"/><text class="lbl tiny" x="-45" y="-40" text-anchor="middle">95 °C</text><text class="lbl tiny" x="-12" y="48" text-anchor="middle">55 °C</text><text class="lbl tiny" x="18" y="2" text-anchor="middle">72 °C</text>`,
  cycle: () =>
    `<circle r="44" fill="none" stroke="${P.line}" stroke-width="10"/><path d="M0-44A44 44 0 0 1 44 0" fill="none" stroke="${P.green}" stroke-width="10"/><path d="M44 0A44 44 0 0 1 0 44" fill="none" stroke="${P.blue}" stroke-width="10"/><path d="M0 44A44 44 0 0 1-44 0" fill="none" stroke="${P.amber}" stroke-width="10"/><path d="M-44 0A44 44 0 0 1 0-44" fill="none" stroke="${P.red}" stroke-width="10"/><text class="lbl tiny strong" x="0" y="4" text-anchor="middle">G1 S G2 M</text>`,
  mitosis: () =>
    `<path d="M-50 0c0-34 100-34 100 0s-100 34-100 0" fill="${P.green}" fill-opacity=".12" stroke="${P.green}" stroke-width="3"/><line x1="0" y1="-26" x2="0" y2="26" stroke="${P.green}" stroke-width="2" stroke-dasharray="4 3"/>${chromo(-26, 0, P.blue, 26, 5)}${chromo(26, 0, P.blue, 26, 5)}${chromo(-14, 0, P.red, 22, 5)}${chromo(14, 0, P.red, 22, 5)}`,
  meiosis: () =>
    `${[[-30, -28], [30, -28], [-30, 28], [30, 28]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="24" fill="${P.purple}" fill-opacity=".12" stroke="${P.purple}" stroke-width="2.5"/><line x1="${x}" y1="${y - 12}" x2="${x}" y2="${y + 12}" stroke="${i % 2 ? P.red : P.blue}" stroke-width="6" stroke-linecap="round"/>`).join("")}<text class="lbl tiny strong" x="0" y="66" text-anchor="middle">4 × n</text>`,
  chromosome: () => `${chromo(-16, 0, P.blue, 80, 10)}${chromo(16, 0, P.red, 80, 10)}`,
  karyogram: () =>
    `${Array.from({ length: 12 }, (_, i) => {
      const x = -54 + (i % 6) * 22;
      const y = -26 + Math.floor(i / 6) * 50;
      const h = 34 - (i % 6) * 3;
      return `<line x1="${x - 3}" y1="${y - h / 2}" x2="${x - 3}" y2="${y + h / 2}" stroke="${P.purple}" stroke-width="4" stroke-linecap="round"/><line x1="${x + 3}" y1="${y - h / 2}" x2="${x + 3}" y2="${y + h / 2}" stroke="${P.purple}" stroke-width="4" stroke-linecap="round"/>`;
    }).join("")}<line x1="64" y1="18" x2="64" y2="38" stroke="${P.red}" stroke-width="4" stroke-linecap="round"/>`,
  mutation: () =>
    `${["A", "T", "G", "C", "A"].map((b, i) => `<rect x="${-60 + i * 24}" y="-14" width="22" height="28" rx="4" fill="${i === 2 ? P.red : [P.blue, P.amber, P.green, P.red, P.blue][i]}" fill-opacity="${i === 2 ? 0.75 : 0.25}"/><text class="lbl small strong" x="${-49 + i * 24}" y="6" text-anchor="middle">${i === 2 ? "A" : b}</text>`).join("")}<path d="M-12 24v14" stroke="${P.red}" stroke-width="3"/><text class="lbl tiny strong" x="-12" y="52" text-anchor="middle">G → A</text>`,
  plant: () =>
    `<path d="M0 60V-40" stroke="${P.green}" stroke-width="5"/>${[-20, 0, 20].map((y, i) => `<path d="M0 ${y}c${i % 2 ? 30 : -30}-10 ${i % 2 ? 40 : -40} 10 ${i % 2 ? 46 : -46} 20" fill="${P.green}" fill-opacity=".25" stroke="${P.green}" stroke-width="3"/>`).join("")}<ellipse cx="10" cy="-44" rx="10" ry="20" fill="${P.amber}" fill-opacity=".6" stroke="${P.amber}" stroke-width="2"/>`,
  punnett: () =>
    `${[0, 1].map((r) => [0, 1].map((c) => `<rect x="${-40 + c * 42}" y="${-40 + r * 42}" width="38" height="38" rx="6" fill="${r + c === 2 ? P.stone : P.red}" fill-opacity="${r + c === 2 ? 0.35 : 0.3}" stroke="${P.line}" stroke-width="1.5"/>`).join("")).join("")}<text class="lbl tiny strong" x="-21" y="-46" text-anchor="middle">A</text><text class="lbl tiny strong" x="21" y="-46" text-anchor="middle">a</text><text class="lbl tiny strong" x="-50" y="-17" text-anchor="middle">A</text><text class="lbl tiny strong" x="-50" y="25" text-anchor="middle">a</text>`,
  pea: () =>
    `<path d="M-56 10c20-40 92-40 112 0-20 30-92 30-112 0z" fill="${P.green}" fill-opacity=".25" stroke="${P.green}" stroke-width="3"/>${[-30, -6, 18, 40].map((x, i) => `<circle cx="${x}" cy="6" r="11" fill="${i === 2 ? P.green : P.amber}" fill-opacity=".8"/>`).join("")}`,
  pedigree: () =>
    `<rect x="-54" y="-50" width="24" height="24" fill="var(--surface)" stroke="${P.ink}" stroke-width="2.5"/><circle cx="42" cy="-38" r="12" fill="var(--surface)" stroke="${P.ink}" stroke-width="2.5"/><path d="M-30-38h60M0-38v30M-40-8h80M-40-8v18M40-8v18" fill="none" stroke="${P.ink}" stroke-width="2"/><rect x="-52" y="10" width="24" height="24" fill="${P.ink}"/><circle cx="40" cy="22" r="12" fill="var(--surface)" stroke="${P.ink}" stroke-width="2.5"/><circle cx="40" cy="22" r="4" fill="${P.ink}"/>`,
  gel: () =>
    `<rect x="-52" y="-50" width="104" height="100" rx="6" fill="${P.sky}" stroke="${P.line}" stroke-width="2"/>${[-34, -6, 22].map((x, i) => `<rect x="${x - 2}" y="-44" width="24" height="5" fill="${P.ink}" fill-opacity=".4"/>${[[-20, 4], [6, 4], [30, 4]].map(([y]) => `<rect x="${x - 2}" y="${Number(y) + (i === 2 ? (y === 6 ? 8 : 0) : 0)}" width="24" height="5" rx="2" fill="${[P.stone, P.red, P.blue][i]}"/>`).join("")}`).join("")}<text class="lbl tiny strong" x="0" y="64" text-anchor="middle">+ Anode</text>`,
  sequence: () =>
    `${["A", "T", "G", "G", "C", "A"].map((b, i) => `<text class="lbl small strong" x="${-50 + i * 20}" y="-14" text-anchor="middle">${b}</text>`).join("")}${["A", "T", "G", "C", "C", "A"].map((b, i) => `<text class="lbl small strong" x="${-50 + i * 20}" y="16" text-anchor="middle" style="fill:${i === 3 ? P.red : P.ink}">${b}</text>`).join("")}<rect x="2" y="-30" width="16" height="54" rx="5" fill="none" stroke="${P.red}" stroke-width="2.5"/>`,
  tree: () =>
    `<path d="M0 56V20M0 20L-46-40M0 20L46-40M-23-10L0-40M23-10L10-40" fill="none" stroke="${P.green}" stroke-width="4" stroke-linecap="round"/>${[-46, 0, 10, 46].map((x, i) => `<circle cx="${x}" cy="-48" r="8" fill="${[P.blue, P.amber, P.red, P.purple][i]}"/>`).join("")}<circle cx="0" cy="20" r="5" fill="${P.ink}"/>`,
  key: () =>
    `<path d="M0-50V-24M0-24H-40V0M0-24H40V0M40 0H18V24M40 0H62V24" fill="none" stroke="${P.ink}" stroke-width="3"/>${[[-40, 12, P.green], [18, 36, P.amber], [62, 36, P.red]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}" fill-opacity=".4" stroke="${c}" stroke-width="2"/>`).join("")}<circle cx="-40" cy="-46" r="14" fill="none" stroke="${P.blue}" stroke-width="3"/><path d="M-30-36l12 12" stroke="${P.blue}" stroke-width="4"/>`,
  fossil: () =>
    `<path d="M-40 20c-10-50 30-72 54-60 24 10 34 40 20 60-10 14-60 18-74 0z" fill="${P.sand}" stroke="${P.earth}" stroke-width="3"/><circle cx="-6" cy="-10" r="9" fill="${P.earth}" fill-opacity=".5"/><path d="M-26 30h56" stroke="${P.earth}" stroke-width="3"/><path d="M-60 48h120" stroke="${P.line}" stroke-width="2"/>`,
  human: () => `${person(-24, 20, P.blue)}${person(24, 20, P.red)}`,
  giraffe: () =>
    `<path d="M-30 50V10h40v40M-30 10c0-10 30-10 40 0l20-60h14l-4 14-14 46" fill="${P.amber}" fill-opacity=".3" stroke="${P.amber}" stroke-width="3" stroke-linejoin="round"/>${[[-18, 22], [0, 30], [18, -10], [26, -34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${P.earth}"/>`).join("")}<path d="M50-56c6-8 14-8 16 0" fill="none" stroke="${P.green}" stroke-width="4"/>`,
  bell: () =>
    `<path d="M-60 40C-30 40-24-40 0-40S30 40 60 40" fill="${P.green}" fill-opacity=".25" stroke="${P.green}" stroke-width="3"/><path d="M-60 40C-46 40-40-10 -20-10S0 20 20-10 46 40 60 40" fill="none" stroke="${P.red}" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M-62 40h124" stroke="${P.line}" stroke-width="2"/>`,
  island: () =>
    `<rect x="-62" y="10" width="124" height="40" rx="8" fill="${P.sea}"/><path d="M-56 14c6-20 30-20 34 0zM20 14c6-24 34-24 38 0z" fill="${P.land}" stroke="${P.earth}" stroke-width="2"/>${bird(-38, -26, P.blue, 0.7)}${bird(40, -26, P.purple, 0.7)}<path d="M-8-20h16" stroke="${P.red}" stroke-width="3" stroke-dasharray="4 3"/>`,
  flower: () =>
    `${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${(Math.cos((i * 2 * Math.PI) / 5) * 20 - 20).toFixed(1)}" cy="${(Math.sin((i * 2 * Math.PI) / 5) * 20 - 10).toFixed(1)}" rx="12" ry="8" fill="var(--surface)" stroke="${P.purple}" stroke-width="2"/>`).join("")}<circle cx="-20" cy="-10" r="7" fill="${P.amber}"/><path d="M-20 0v56" stroke="${P.green}" stroke-width="4"/><path d="M-12-4l60 44" stroke="${P.green}" stroke-width="3"/><g transform="translate(44 -24)"><ellipse rx="16" ry="8" fill="${P.earth}" fill-opacity=".5"/><path d="M-6-4l-14-16M6-4l14-16" stroke="${P.earth}" stroke-width="3"/><path d="M-16 0c-20 6-26 30-14 54" fill="none" stroke="${P.ink}" stroke-width="2"/></g>`,
  group: () => `${mammal(-30, -16, P.earth, 0.7)}${mammal(26, -16, P.wood, 0.7)}${mammal(-2, 28, P.amber, 0.7)}`,
  scale: () =>
    `<path d="M0 50V-30" stroke="${P.ink}" stroke-width="4"/><path d="M-14 50h28" stroke="${P.ink}" stroke-width="4"/><g transform="rotate(-8)"><line x1="-56" y1="-30" x2="56" y2="-30" stroke="${P.ink}" stroke-width="4"/><path d="M-56-30l-16 30h32zM56-30l-16 30h32z" fill="${P.amber}" fill-opacity=".3" stroke="${P.amber}" stroke-width="2"/></g><text class="lbl tiny strong" x="-56" y="16" text-anchor="middle">Nutzen</text><text class="lbl tiny strong" x="56" y="6" text-anchor="middle">Kosten</text>`,
  graph: () =>
    `<path d="M-56 46V-50M-56 46H60" stroke="${P.line}" stroke-width="2.5"/><path d="M-56 40C-20-50 20-50 56 30" fill="none" stroke="${P.green}" stroke-width="4"/><circle cx="0" cy="-27" r="7" fill="${P.amber}"/><path d="M0-27V46" stroke="${P.amber}" stroke-width="2" stroke-dasharray="4 3"/>`,
  antlers: () => `${mammal(-12, 20, P.earth, 1)}<path d="M18-8l10-30M24-26l14-6M28-38l-8-14M28-38l12-6" fill="none" stroke="${P.earth}" stroke-width="3" stroke-linecap="round"/>`,
  peacock: () =>
    `${Array.from({ length: 9 }, (_, i) => {
      const a = Math.PI + (i * Math.PI) / 8;
      return `<line x1="0" y1="20" x2="${(Math.cos(a) * 56).toFixed(1)}" y2="${(20 + Math.sin(a) * 56).toFixed(1)}" stroke="${P.teal}" stroke-width="3"/><circle cx="${(Math.cos(a) * 52).toFixed(1)}" cy="${(20 + Math.sin(a) * 52).toFixed(1)}" r="6" fill="${P.blue}" stroke="${P.amber}" stroke-width="2"/>`;
    }).join("")}${bird(0, 26, P.blue, 0.8)}`,
  nest: () =>
    `<path d="M-56 10c10 34 102 34 112 0" fill="${P.wood}" fill-opacity=".35" stroke="${P.wood}" stroke-width="4"/>${[-24, 0, 24].map((x) => `<ellipse cx="${x}" cy="6" rx="10" ry="13" fill="${P.sky}" stroke="${P.blue}" stroke-width="2"/>`).join("")}${bird(0, -34, P.amber, 0.8)}`,
  wave: () =>
    `<circle cx="-40" cy="0" r="12" fill="${P.amber}"/>${[18, 32, 46].map((r) => `<path d="M${-40 + r} ${-r * 0.8}A${r} ${r} 0 0 1 ${-40 + r} ${r * 0.8}" fill="none" stroke="${P.amber}" stroke-width="3"/>`).join("")}<circle cx="44" cy="0" r="14" fill="${P.blue}" fill-opacity=".35" stroke="${P.blue}" stroke-width="2.5"/><text class="lbl tiny strong" x="-40" y="34" text-anchor="middle">Sender</text><text class="lbl tiny strong" x="44" y="34" text-anchor="middle">Empfänger</text>`,
  primate: () =>
    `<circle r="40" fill="${P.earth}" fill-opacity=".3" stroke="${P.earth}" stroke-width="3"/><ellipse cx="0" cy="12" rx="26" ry="20" fill="${P.sand}" stroke="${P.earth}" stroke-width="2"/><circle cx="-14" cy="-10" r="5" fill="${P.ink}"/><circle cx="14" cy="-10" r="5" fill="${P.ink}"/><path d="M-10 20q10 8 20 0" fill="none" stroke="${P.ink}" stroke-width="2.5"/><circle cx="-42" cy="0" r="9" fill="${P.earth}" fill-opacity=".4"/><circle cx="42" cy="0" r="9" fill="${P.earth}" fill-opacity=".4"/>`,
  flask: () =>
    `<path d="M-14-50v34l-34 56c-6 12 2 20 14 20h68c12 0 20-8 14-20l-34-56v-34" fill="${P.sky}" stroke="${P.blue}" stroke-width="3"/><path d="M-36 30h72l8 14c2 6-2 10-8 10h-72c-6 0-10-4-8-10z" fill="${P.teal}" fill-opacity=".45"/><path d="M-20-50h40" stroke="${P.ink}" stroke-width="3"/>`,
  chart: () =>
    `<path d="M-56 46V-50M-56 46H60" stroke="${P.line}" stroke-width="2.5"/>${[[-40, 70, P.blue], [-14, 50, P.teal], [12, 30, P.amber], [38, 12, P.red]].map(([x, h, c]) => `<rect x="${x}" y="${46 - Number(h)}" width="18" height="${h}" rx="3" fill="${c}" fill-opacity=".6"/><line x1="${Number(x) + 9}" y1="${36 - Number(h)}" x2="${Number(x) + 9}" y2="${56 - Number(h)}" stroke="${P.ink}" stroke-width="2"/>`).join("")}`,
  document: () =>
    `<path d="M-36-50h52l20 20v80h-72z" fill="var(--surface)" stroke="${P.line}" stroke-width="3"/><path d="M16-50v20h20" fill="none" stroke="${P.line}" stroke-width="3"/>${[-26, -12, 2, 16, 30].map((y, i) => `<line x1="-24" y1="${y}" x2="${i % 2 ? 14 : 24}" y2="${y}" stroke="${P.stone}" stroke-width="4" stroke-linecap="round"/>`).join("")}<circle cx="30" cy="38" r="14" fill="${P.green}"/><path d="M23 38l5 5 9-10" fill="none" stroke="var(--surface)" stroke-width="3"/>`,
  people: () => `${person(-36, 20, P.blue, 0.85)}${person(0, 14, P.amber, 0.85)}${person(36, 20, P.green, 0.85)}<path d="M-20-40q20-14 40 0" fill="none" stroke="${P.purple}" stroke-width="3"/>`,
  globe: () =>
    `<circle r="50" fill="${P.sea}" stroke="${P.blue}" stroke-width="3"/><path d="M-30-30c10 6 20 0 26 10s-6 22 6 30 20-4 28 6M-40 10c10 10 0 24 14 28" fill="none" stroke="${P.green}" stroke-width="6" stroke-linecap="round"/><ellipse rx="50" ry="18" fill="none" stroke="${P.blue}" stroke-width="1.5" stroke-dasharray="4 4"/>`,
  field: () =>
    `<rect x="-62" y="10" width="124" height="40" fill="${P.land}"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${-50 + i * 20} 44v-34" stroke="${P.green}" stroke-width="3"/><ellipse cx="${-50 + i * 20}" cy="6" rx="5" ry="10" fill="${P.amber}"/>`).join("")}${mammal(0, -30, P.earth, 0.6)}`,
  paragraph: () =>
    `<circle r="48" fill="${P.blue}" fill-opacity=".12" stroke="${P.blue}" stroke-width="3"/><text class="lbl strong" x="0" y="16" text-anchor="middle" style="font-size:52px">§</text>`,
  dice: () =>
    `<rect x="-40" y="-40" width="80" height="80" rx="14" fill="var(--surface)" stroke="${P.purple}" stroke-width="3"/>${[[-20, -20], [20, -20], [0, 0], [-20, 20], [20, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${P.purple}"/>`).join("")}`,
  shield: () =>
    `<path d="M0-54L46-34v30c0 40-20 60-46 74-26-14-46-34-46-74v-30z" fill="${P.green}" fill-opacity=".18" stroke="${P.green}" stroke-width="3"/><path d="M-18 4l12 12 26-28" fill="none" stroke="${P.green}" stroke-width="5"/>`,
  warning: () =>
    `<path d="M0-52L56 44H-56z" fill="${P.amber}" fill-opacity=".25" stroke="${P.amber}" stroke-width="3" stroke-linejoin="round"/><path d="M0-14v30" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="30" r="4" fill="${P.ink}"/>`,
  timeline: () =>
    `<path d="M-60 0H60" stroke="${P.line}" stroke-width="4"/>${[-48, -16, 16, 48].map((x, i) => `<circle cx="${x}" cy="0" r="10" fill="${[P.stone, P.amber, P.blue, P.green][i]}"/><line x1="${x}" y1="${i % 2 ? 12 : -12}" x2="${x}" y2="${i % 2 ? 34 : -34}" stroke="${P.line}" stroke-width="2"/>`).join("")}`,
  bird: () => bird(0, 0, P.blue, 1.4),
  mammal: () => mammal(0, 0, P.earth, 1.4),
  insect: () =>
    `<ellipse cx="0" cy="0" rx="14" ry="30" fill="${P.amber}" fill-opacity=".5" stroke="${P.ink}" stroke-width="2.5"/>${[-14, 0, 14].map((y) => `<path d="M-12 ${y}l-24 ${y / 2 - 8}M12 ${y}l24 ${y / 2 - 8}" stroke="${P.ink}" stroke-width="2.5"/>`).join("")}<ellipse cx="-22" cy="-18" rx="20" ry="10" fill="var(--surface)" fill-opacity=".7" stroke="${P.line}" stroke-width="2"/><ellipse cx="22" cy="-18" rx="20" ry="10" fill="var(--surface)" fill-opacity=".7" stroke="${P.line}" stroke-width="2"/>${[-8, 4, 16].map((y) => `<line x1="-12" y1="${y}" x2="12" y2="${y}" stroke="${P.ink}" stroke-width="4"/>`).join("")}`,
  cell: () => cell(52, true, P.green),
};

export const glyph = (name: string): string => (GLYPHS[name] ?? GLYPHS.cell)();
