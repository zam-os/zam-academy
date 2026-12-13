import type { LessonModel } from "../model/types";

function frame(label: string, scene: string): string {
  return `<svg class="concept-model" viewBox="0 0 480 190" role="img" aria-label="${label}">${scene}</svg>`;
}

function chloroplast(index: number) {
  return frame("Chloroplast mit Thylakoidstapeln und Stroma", `
    <ellipse cx="240" cy="94" rx="211" ry="76" class="concept-shell"/>
    <ellipse cx="240" cy="94" rx="201" ry="68" class="concept-inner"/>
    <g class="${index === 1 || index === 3 ? "concept-highlight" : "concept-structure"}">
      <path d="M92 101h120m-104-12h97m-97 24h97" />
      <path d="M95 62h83m-83 12h83m-83 53h83" />
    </g>
    <text x="146" y="52">Thylakoide</text>
    <g class="${index === 2 ? "concept-highlight" : "concept-structure"}">
      <path d="M337 69a26 26 0 1 1-24 34m-2 12 2-13 12 4" />
    </g>
    <text x="333" y="52">Stroma</text>
    <text x="333" y="145">Calvin-Zyklus</text>
    <path d="M201 91h86m-8-7 8 7-8 7" class="concept-structure"/>
    <text x="244" y="79">ATP · NADPH</text>
    <text x="151" y="153">${index === 3 ? "H₂¹⁸O → ¹⁸O₂" : "Lichtreaktion"}</text>
  `);
}

function lake(index: number) {
  return frame("Seeschnitt mit Oberwasser, Tiefenwasser und drei Organismengruppen", `
    <path d="M18 45h445q-35 111-216 119Q56 174 18 45Z" class="concept-shell"/>
    <path d="M18 45h445q-10 33-27 53H45Q29 73 18 45Z" class="concept-inner"/>
    <path d="M43 98h395" class="${index === 3 ? "concept-highlight" : "concept-structure"}" stroke-dasharray="6 6"/>
    <g class="${index === 1 ? "concept-highlight" : "concept-structure"}">
      <path d="M112 79q-11-18-22-17m22 17q8-20 23-22m-23 23v6"/>
      <path d="M306 68q18-17 42 0-22 16-42 0l-14 11V57Z"/>
    </g>
    <text x="113" y="39">Produzenten</text>
    <text x="319" y="39">Konsumenten</text>
    <path class="${index === 2 || index === 3 ? "concept-highlight" : "concept-structure"}" d="M218 112v14m-5-5 5 5 5-5m30-9v14m-5-5 5 5 5-5"/>
    <text x="239" y="148">Destruenten</text>
    <text x="377" y="122">${index === 3 ? "weniger O₂" : "Tiefenwasser"}</text>
  `);
}

function chromosomes(index: number) {
  const count = index < 2 ? 4 : 2;
  const doubled = index === 1 || index === 2;
  return frame(`Modell einer Zelle mit ${count} ${doubled ? "Zwei" : "Ein"}-Chromatid-Chromosomen`, `
    <rect x="34" y="23" width="412" height="140" rx="65" class="concept-shell"/>
    ${Array.from({ length: count }, (_, nth) => {
      const x = 240 + (nth - (count - 1) / 2) * 62;
      return `<g transform="translate(${x} 62)" class="${nth % 2 ? "concept-structure" : "concept-highlight"}">
        ${doubled ? '<path d="M-12 0l24 58m0-58-24 58"/>' : '<path d="M0 0v58"/>'}
        <circle cx="0" cy="29" r="4"/>
      </g>`;
    }).join("")}
    <text x="240" y="183">${count} Chromosomen · ${count * (doubled ? 2 : 1)} Chromatiden</text>
  `);
}

function replication(index: number) {
  const bands = [[135], [94], [53, 94], [53, 135]][index];
  return frame("Schematisches Dichtebanden-Profil nach der Replikation", `
    <text x="240" y="18">DNA-Dichte</text>
    <rect x="169" y="29" width="141" height="132" rx="19" class="concept-shell"/>
    <text x="127" y="58">leicht</text><text x="127" y="99">hybrid</text><text x="127" y="140">schwer</text>
    <path d="M170 53h139m-139 41h139m-139 41h139" class="concept-structure" stroke-dasharray="4 5"/>
    ${bands.map((y) => `<path d="M195 ${y}h89" class="concept-highlight concept-band"/>`).join("")}
  `);
}

export function modelIllustration(kind: LessonModel["illustration"], index: number): string {
  switch (kind) {
    case "chloroplast": return chloroplast(index);
    case "lake": return lake(index);
    case "chromosomes": return chromosomes(index);
    case "replication": return replication(index);
    default: return "";
  }
}
