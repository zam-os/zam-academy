import { arrow, label, svg } from "./draw";

export function neuron(): string {
  return svg(
    630,
    216,
    "Nervenzelle mit Dendriten, Zellkörper, Axon, isolierender Hülle und Endknöpfchen. Der Impuls läuft vom Zellkörper zu den Endknöpfchen.",
    `
    <path class="anatomy-line" d="M194 104 C151 103 139 70 99 66 L64 40 M101 66l-29 12 M150 86l-11-35 M183 111Q132 106 103 132L54 145 M108 130l-18 30 M185 124Q156 127 149 153l-25 18"/>
    <path class="tissue" d="M188 89Q205 63 231 78Q247 81 257 100L282 112L258 124Q237 144 209 137Q184 136 165 117L181 105Z"/>
    <ellipse class="nucleus" cx="215" cy="108" rx="18" ry="15"/>
    <path class="anatomy-line" d="M256 113H519M519 113q26 0 46-31m-46 31h56m-56 0q26 1 46 31"/>
    ${[281, 334, 387, 440].map((x) => `<rect class="nerve-sheath" x="${x}" y="103" width="43" height="21" rx="10"/>`).join("")}
    ${[
      [566, 82],
      [576, 113],
      [566, 144],
    ]
      .map(([x, y]) => `<circle class="mark-fill" cx="${x}" cy="${y}" r="6"/>`)
      .join("")}
    ${arrow(281, 82, 507, 82)}
    ${label(394, 67, "Richtung der Impulse")}
    <path class="guide" d="M91 29l28 38m93 114v-39m179 22v-41m169 52v-23"/>
    ${label(90, 25, "Dendriten")}${label(212, 199, "Zellkörper")}
    ${label(391, 182, "Axon mit Isolierhülle")}${label(560, 196, "Endknöpfchen")}
  `,
  );
}

export type EyeShape = "normal" | "kurz" | "weit";
export type EyeGlass = "kein" | "zerstreuung" | "sammel";

const retinas: Record<EyeShape, number> = { normal: 464, kurz: 519, weit: 409 };
const glassShift: Record<EyeGlass, number> = { kein: 0, zerstreuung: 55, sammel: -55 };

export function eyeFocus(
  near: boolean,
  curvature: number,
  glass: EyeGlass,
  shape: EyeShape,
): number {
  return retinas.normal + (near ? 55 : 0) - curvature * 27.5 + glassShift[glass] - retinas[shape];
}

export function eyeScene(
  shape: EyeShape,
  glass: EyeGlass,
  near: boolean,
  curvature: number,
): string {
  const retina = retinas[shape];
  const difference = eyeFocus(near, curvature, glass, shape);
  const focus = retina + difference;
  const labelFocus =
    difference === 0
      ? "Fokus auf der Netzhaut"
      : difference < 0
        ? "Fokus vor der Netzhaut"
        : "Fokus hinter der Netzhaut";
  const rayHeight = Math.round((29 * difference) / (focus - 236));
  const stop = difference > 0 ? "" : `L${focus} 123`;
  const lensWidth = 16 + 5 * curvature;
  return svg(
    660,
    240,
    `Schematisches Auge mit Hornhaut, ${["flacher", "mittelstark gekrümmter", "runder"][curvature]} Linse und Netzhaut. ${labelFocus}.`,
    `
    <path class="eye-wall" d="M196 76Q258 18 ${retina - 63} 48Q${retina + 20} 79 ${retina} 123Q${retina + 17} 174 ${retina - 76} 197Q244 213 196 171Q154 124 196 76Z"/>
    <path class="optic-nerve" d="M${retina - 11} 150q16 17 46 21"/>
    <path class="retina" d="M${retina - 39} 60Q${retina + 42} 117 ${retina - 40} 185"/>
    <path class="cornea" d="M196 76Q154 124 196 171"/>
    <path class="iris" d="M204 79l-3 20m3 70l-3-20"/>
    <ellipse class="lens" cx="236" cy="123" rx="${lensWidth}" ry="45"/>
    ${
      glass === "kein"
        ? ""
        : glass === "sammel"
          ? '<ellipse class="lens" cx="100" cy="123" rx="15" ry="56"/>'
          : '<path class="lens" d="M86 67H114Q104 123 114 179H86Q96 123 86 67Z"/>'
    }
    <path class="light-ray" d="M32 ${near ? 119 : 95}L100 ${near ? 112 : 95}L236 94${stop}L${retina} ${123 - rayHeight} M32 ${near ? 127 : 151}L100 ${near ? 134 : 151}L236 152${stop}L${retina} ${123 + rayHeight}"/>
    ${difference > 0 ? `<path class="light-ray projected-ray" d="M${retina} ${123 - rayHeight}L${focus} 123M${retina} ${123 + rayHeight}L${focus} 123"/>` : ""}
    <circle class="focus-point" cx="${focus}" cy="123" r="6"/>
    <path class="guide" d="M132 50L181 89 M246 209V171 M${retina + 28} 68L${retina - 6} 92"/>
    ${label(134, 43, "Hornhaut")}${label(246, 225, "Augenlinse")}
    ${label(retina + 29, 61, "Netzhaut")}
    ${label(455, 222, labelFocus)}
    ${glass !== "kein" ? label(100, 197, "Brillenglas") : ""}
  `,
  );
}

export function illusion(withEnds: boolean): string {
  const ends = withEnds
    ? '<path class="trend" d="M186 48l-36-27m36 27l-36 27M444 48l36-27m-36 27l36 27M186 121l36-27m-36 27l36 27M444 121l-36-27m36 27l-36 27"/>'
    : "";
  return svg(
    630,
    171,
    `Zwei gleich lange waagerechte Strecken ${withEnds ? "mit verschiedenen schrägen Enden" : "ohne schräge Enden"}.`,
    `
    <path class="trend" d="M186 48h258M186 121h258"/>${ends}
    ${label(116, 54, "A")}${label(116, 127, "B")}
  `,
  );
}

export function ear(): string {
  return svg(
    630,
    245,
    "Durch das Außenohr erreicht Schall das Trommelfell. Die Knöchelchen im Mittelohr übertragen die Schwingung auf die Hörschnecke. Der Hörnerv leitet Signale zum Gehirn.",
    `
    <path class="tissue" d="M106 163Q62 172 56 119Q44 71 75 54Q104 38 126 62Q141 83 127 108Q113 123 124 143Q124 159 106 163Z"/>
    <path class="anatomy-line" d="M75 122q-13-25 2-45t30 9q2 13-13 24"/>
    <path class="canal" d="M115 117q60-16 114 0l-4 23q-54-12-100-3Z"/>
    <path class="membrane" d="M229 111l-9 37"/>
    <path class="ossicles" d="M230 119l19-26 17 11m-1 0l25-9 19 21m0 0l21-10 20 13"/>
    <circle class="nucleus" cx="251" cy="92" r="10"/><circle class="nucleus" cx="289" cy="94" r="10"/>
    <path class="cochlea" d="M349 121q19-31 51-33q48 0 47 37q-3 29-35 28q-27-2-26-23q1-16 18-17q15 0 14 11q-1 9-11 9"/>
    <path class="optic-nerve" d="M443 128q43 1 104-20m-101 29q53 2 101-22"/>
    ${arrow(134, 126, 209, 126)}${arrow(465, 161, 542, 144)}
    <path class="guide" d="M80 181l15-19m116 15l12-30m54-92l4 33m130 76l-11 19m110-93l-4 28"/>
    ${label(78, 200, "Ohrmuschel")}${label(209, 198, "Trommelfell")}${label(276, 47, "Gehörknöchelchen")}
    ${label(393, 202, "Hörschnecke")}${label(521, 80, "Hörnerv")}
    ${label(140, 230, "Außenohr")}${label(285, 230, "Mittelohr")}${label(452, 230, "Innenohr")}
  `,
  );
}

export function placenta(stoff = "alle"): string {
  const ascending = stoff === "alle" || stoff === "sauerstoff" || stoff === "alkohol";
  const descending = stoff === "alle" || stoff === "co2";
  const towardChild =
    stoff === "alkohol" ? "Alkohol" : stoff === "alle" ? "Sauerstoff und Nährstoffe" : "Sauerstoff";
  return svg(
    630,
    232,
    `Plazenta als Austauschfläche bei getrennten Kreisläufen. ${ascending ? towardChild + " zum Kind. " : ""}${descending ? "Kohlenstoffdioxid zur schwangeren Person." : ""}`,
    `
    <rect class="maternal" x="22" y="43" width="586" height="65" rx="21"/>
    <rect class="fetal" x="22" y="131" width="586" height="77" rx="21"/>
    <path class="barrier" d="M35 119 Q61 96 87 119T139 119T191 119T243 119T295 119T347 119T399 119T451 119T503 119T555 119T607 119"/>
    ${label(31, 30, "Mütterlicher Blutraum", "start")}${label(31, 195, "Kindliche Gefäße", "start")}
    ${ascending ? arrow(206, 85, 206, 159) + label(206, 75, towardChild) : ""}
    ${descending ? arrow(447, 157, 447, 84, "return-signal") + label(447, 180, "Kohlenstoffdioxid") : ""}
  `,
  );
}

export function receptors(hormone: "a" | "b" | ""): string {
  const active = hormone === "a" ? [118, 505] : hormone === "b" ? [315] : [];
  return svg(
    630,
    219,
    `Blutstrom über drei Zielzellen. ${hormone ? "Hormon " + hormone.toUpperCase() + " passt an " + active.length + " Rezeptorstellen." : "Zwei Rezeptortypen an drei Zellen."}`,
    `
    <rect class="maternal" x="38" y="25" width="554" height="65" rx="31"/>
    ${label(92, 62, "Blutstrom")}
    ${arrow(151, 58, 575, 58)}
    ${[118, 315, 505]
      .map((x) => {
        const round = x !== 315;
        const receiver = round
          ? `<path class="receptor" d="M${x - 16} 116q16 29 32 0"/>`
          : `<path class="receptor" d="M${x - 13} 113v18h26v-18"/>`;
        const molecule = round
          ? `<circle class="focus-point" cx="${x}" cy="111" r="9"/>`
          : `<rect class="focus-point" x="${x - 8}" y="113" width="16" height="16"/>`;
        return `<circle class="${active.includes(x) ? "cell-active" : "fetal"}" cx="${x}" cy="158" r="43"/>${receiver}${active.includes(x) ? molecule : ""}${label(x, 174, round ? "Rezeptor A" : "Rezeptor B")}`;
      })
      .join("")}
  `,
  );
}
