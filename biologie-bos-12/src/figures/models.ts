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
    case "tree": return tree(index);
    case "micrograph": return micrograph(index);
    case "membrane": return membrane(index);
    case "cellCycle": return cellCycle(index);
    case "carbonCycle": return carbonCycle(index);
    case "virusForms": return virusForms(index);
    case "recognition": return recognition(index);
    case "molecules": return molecules(index);
    default: return "";
  }
}

function tree(index: number) {
  return frame("Stammbaum mit früherer Farnlinie und gemeinsamer Gabel von Erbse und Bohne", `
    <path d="M37 97h81v-48h201" class="${index === 1 ? "concept-highlight" : "concept-structure"}"/>
    <path d="M118 97v34h127m0-31v62m0-62h74m-74 62h74" class="${index >= 2 ? "concept-highlight" : "concept-structure"}"/>
    <circle cx="118" cy="97" r="6" class="concept-shell"/>
    <circle cx="245" cy="131" r="${index === 3 ? 10 : 6}" class="concept-shell"/>
    <text x="74" y="126">Leitgewebe</text>
    <text x="180" y="153">Samen, Blüten</text>
    <text x="352" y="54">Farn</text>
    <text x="352" y="104">Erbse</text>
    <text x="352" y="166">Bohne</text>
    ${index === 3 ? '<text x="244" y="82">jüngste Gabel</text>' : ""}
  `);
}

function micrograph(index: number) {
  if (index === 2) {
    return frame("Schematischer Ausschnitt eines Mitochondriums mit gefalteter innerer Membran", `
      <ellipse cx="198" cy="86" rx="131" ry="61" class="concept-shell"/>
      <ellipse cx="198" cy="86" rx="121" ry="53" class="concept-inner"/>
      <path d="M99 81h25q13 0 18 21t21-19 25 14 29-20 27 9 23-19h24" class="concept-highlight"/>
      <path d="M224 90l102-25" class="concept-structure"/>
      <text x="385" y="60">Innenmembran</text>
      <path d="M300 153h75m-75-6v12m75-12v12" class="concept-structure"/>
      <text x="337" y="179">1 µm</text>
    `);
  }
  const scale = index === 3 ? 1.24 : 1;
  return frame("Schematischer Zellverband mit Zellkernen und einem Maßstabsbalken von 10 Mikrometern", `
    <g transform="translate(${index === 3 ? "26 2" : "61 14"}) scale(${scale})">
      <path d="M12 12h310l24 45-18 59H12Z" class="concept-shell"/>
      <path d="M119 12l18 57-18 47m104-104 18 57-18 47M12 69h329" class="concept-structure"/>
      <g class="${index === 0 ? "concept-structure" : "concept-highlight"}">
        <circle cx="66" cy="44" r="9"/><circle cx="178" cy="40" r="9"/><circle cx="280" cy="42" r="9"/>
        <circle cx="61" cy="92" r="9"/><circle cx="182" cy="91" r="9"/><circle cx="280" cy="92" r="9"/>
      </g>
      <path d="M256 130h49m-49-5v10m49-10v10" class="concept-structure"/>
      <text x="281" y="148">10 µm</text>
    </g>
  `);
}

function membrane(index: number) {
  const structures = Array.from({ length: 14 }, (_, i) => {
    const x = 70 + 25 * i;
    if ((index === 2 && i >= 5 && i <= 6) || (index === 3 && i >= 9 && i <= 10)) return "";
    return `<path d="M${x - 3} 77v13m6-13v13m-6 10v13m6-13v13" class="concept-structure"/>
      <circle cx="${x}" cy="69" r="6" class="concept-shell"/><circle cx="${x}" cy="121" r="6" class="concept-shell"/>`;
  }).join("");
  const passage = [
    "",
    '<path d="M111 51v94m-8-10 8 10 8-10" class="concept-highlight"/><text x="112" y="166">O₂</text>',
    '<path d="M188 61h12v67h-12Zm32 0h12v67h-12Z" class="concept-inner"/><path d="M210 50v95m-7-10 7 10 7-10" class="concept-highlight"/><text x="210" y="167">Kanal</text>',
    '<rect x="281" y="64" width="54" height="62" rx="14" class="concept-inner"/><path d="M310 141V52m-8 9 8-9 8 9" class="concept-highlight"/><text x="310" y="165">Pumpe + ATP</text>',
  ][index];
  return frame("Phospholipid-Doppelschicht mit hydrophilen Köpfen außen und einem markierten Transportweg", `
    <text x="72" y="36">Außen</text><text x="72" y="168">Innen</text>
    ${structures}${passage}
  `);
}

function cellCycle(index: number) {
  const doubled = index === 1 || index === 2;
  const cells = index === 3 ? [123, 357] : [240];
  return frame(`Vereinfachte Zellen mit jeweils vier ${doubled ? "Zwei" : "Ein"}-Chromatid-Chromosomen`, `
    ${cells.map((cx) => `<ellipse cx="${cx}" cy="84" rx="101" ry="62" class="concept-shell"/>
      ${[0, 1, 2, 3].map((n) => {
        const x = index === 2 ? cx : cx - 52 + n * 35;
        const y = index === 2 ? 47 + n * 25 : 82 + (n % 2 ? 12 : -12);
        return `<g transform="translate(${x} ${y})" class="${n % 2 ? "concept-structure" : "concept-highlight"}">
          ${doubled ? '<path d="M-9-9 9 9m-18 0 18-18"/>' : '<path d="M0-12v24"/>'}<circle cx="0" cy="0" r="2"/>
        </g>`;
      }).join("")}
    `).join("")}
    ${index === 2 ? '<path d="M219 39v87m43-87v87" class="concept-structure" stroke-dasharray="4 5"/>' : ""}
    <text x="240" y="173">4 Chromosomen · ${doubled ? 8 : 4} Chromatiden je Zelle</text>
  `);
}

function carbonCycle(index: number) {
  return frame("Kohlenstoffkreislauf zwischen Kohlenstoffdioxid, Algenbiomasse und Destruenten", `
    <rect x="177" y="13" width="126" height="46" rx="19" class="concept-shell"/>
    <rect x="303" y="124" width="150" height="46" rx="19" class="concept-shell"/>
    <rect x="27" y="124" width="150" height="46" rx="19" class="concept-shell"/>
    <text x="240" y="42">CO₂ im Wasser</text>
    <text x="377" y="153">Algenbiomasse</text>
    <text x="101" y="153">Destruenten</text>
    <path d="M304 56l62 60m-5-13 5 13-13-3" class="${index === 1 || index === 3 ? "concept-highlight" : "concept-structure"}"/>
    <path d="M296 146h-112m10-7-10 7 10 7M111 116l66-60m-12 3 12-3-3 12" class="${index >= 2 ? "concept-highlight" : "concept-structure"}"/>
    <text x="367" y="78">Aufbau</text><text x="240" y="135">Abbau</text>
  `);
}

function virusForms(index: number) {
  if (index === 1) {
    return frame("Schematischer Phage mit Kapsid, Erbmaterial und Schwanz", `
      <path d="M192 17h74l24 31-23 45h-75l-24-45Z" class="concept-shell"/>
      <path d="M194 58q17-28 33 0t35-5" class="concept-highlight"/>
      <path d="M229 92v43m-22 12 22-12 22 12m-48 21 5-21m42 0 3 21" class="concept-structure"/>
      <path d="M169 39l-57-10m152 30 55-4m-85 64 79 15" class="concept-structure"/>
      <text x="80" y="31">Kapsid</text><text x="366" y="59">Erbmaterial</text><text x="353" y="145">Schwanz</text>
    `);
  }
  const wrapper = index === 2 ? '<circle cx="232" cy="87" r="70" class="concept-shell"/>' : "";
  return frame(index === 2 ? "Viruspartikel mit zusätzlicher Membranhülle" : "Viruspartikel mit Erbmaterial im Kapsid", `
    ${wrapper}
    <path d="M198 51h68l24 36-24 36h-68l-24-36Z" class="concept-inner"/>
    <path d="M191 89q13-19 26 0t26 1 27-4" class="concept-highlight"/>
    <path d="M174 87h-49m144 7h40" class="concept-structure"/>
    <text x="89" y="91">Kapsid</text><text x="363" y="98">Erbmaterial</text>
    ${index === 2 ? '<path d="M249 153l68 8" class="concept-structure"/><text x="387" y="168">Membranhülle</text>' : ""}
    ${index === 3 ? '<text x="234" y="168">Vermehrung nur in Wirtszellen</text>' : ""}
  `);
}

function recognition(index: number) {
  const labels = ["Zielstruktur", "Allergen", "Zellmerkmal", "A-Antigen"];
  return frame(`Immunologische Erkennung am Beispiel ${labels[index]}`, `
    <rect x="49" y="91" width="180" height="61" rx="26" class="concept-shell"/>
    <path d="M115 91v-27l26-12 26 12v27" class="concept-highlight"/>
    <path d="M294 46l27 30 26-30m-26 30v48" class="concept-structure"/>
    <path d="M184 72h77m-9-8 9 8-9 8" class="concept-structure" stroke-dasharray="5 5"/>
    <text x="139" y="126">${labels[index]}</text>
    <text x="324" y="150">${index === 3 ? "Anti-A" : "Passender Rezeptor"}</text>
  `);
}

function molecules(index: number) {
  const diagrams = [
    '<circle cx="117" cy="83" r="27" class="concept-shell"/><rect x="213" y="55" width="54" height="54" rx="9" class="concept-inner"/><path d="M340 94q23-47 41 0t40-14" class="concept-highlight"/><text x="112" y="143">Zucker</text><text x="240" y="143">Lipid</text><text x="378" y="143">Protein</text>',
    '<path d="M134 45h58l30 40-30 41h-58l-30-41Zm154 0h58l30 40-30 41h-58l-30-41Z" class="concept-shell"/><path d="M221 86h37" class="concept-highlight"/><text x="164" y="91">Glucose</text><text x="317" y="91">Glucose</text><text x="240" y="166">Maltose</text>',
    '<rect x="97" y="35" width="104" height="104" rx="20" class="concept-shell"/><path d="M201 57h133m-133 31h133m-133 31h133" class="concept-highlight"/><text x="148" y="93">Glycerin</text><text x="282" y="151">Fettsäureketten</text>',
    '<path d="M106 100l49-38 47 28 45-46 37 63 48-25 46 28" class="concept-structure"/><g class="concept-highlight"><circle cx="106" cy="100" r="10"/><circle cx="155" cy="62" r="10"/><circle cx="202" cy="90" r="10"/><circle cx="247" cy="44" r="10"/><circle cx="284" cy="107" r="10"/><circle cx="332" cy="82" r="10"/><circle cx="378" cy="110" r="10"/></g><text x="241" y="151">Kette aus Aminosäuren</text>',
  ];
  return frame("Symbolmodell für Bausteine von Kohlenhydraten, Lipiden und Proteinen", diagrams[index]);
}
