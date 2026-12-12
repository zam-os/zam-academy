import type { ExplorerPart } from "./draw";
import { arrow, expGroup, label, P, panel, svg } from "./draw";
import { glyph } from "./glyphs";

const HOTSPOT_X = [124, 290, 456, 622];

const hotSpot = (index: number, active: number, x: number, labelText: string) =>
  expGroup(
    index,
    active,
    labelText,
    `<g class="scene-hotspot ${active === index ? "is-active" : ""}">
      <circle class="scene-hotspot-halo" cx="${x}" cy="312" r="23"/>
      <circle class="scene-hotspot-dot" cx="${x}" cy="312" r="15" fill="${active === index ? "var(--accent)" : "var(--surface)"}" stroke="${active === index ? "var(--accent)" : P.line}" stroke-width="2"/>
      ${label(x, 317, String(index + 1), "lbl tiny strong", "middle")}
      ${label(x, 348, labelText, "lbl tiny strong", "middle")}
    </g>`,
  );

/** One tile per part: a biology glyph, its caption band and a step number. */
const tile = (part: ExplorerPart, index: number, active: boolean) => {
  const x = HOTSPOT_X[index];
  const color = [P.blue, P.green, P.amber, P.purple][index];
  return `<g class="scene-tile${active ? " is-active" : ""}">
    <rect x="${x - 76}" y="26" width="152" height="236" rx="16" fill="var(--surface)" stroke="${active ? "var(--accent)" : P.line}" stroke-width="${active ? 3 : 1.4}"/>
    <g class="scene-glyph" transform="translate(${x} 122)">${glyph(part.glyph ?? "cell")}</g>
    <rect x="${x - 66}" y="214" width="132" height="34" rx="12" fill="${color}" fill-opacity=".13" stroke="${color}" stroke-width="1.5"/>
    ${label(x, 236, part.caption ?? part.label, "lbl tiny strong", "middle")}
  </g>`;
};

export function renderScene(
  id: string,
  title: string,
  parts: ExplorerPart[],
  activeIndex: number,
): string {
  const arrows = [0, 1, 2]
    .map((i) => arrow(HOTSPOT_X[i] + 80, 122, HOTSPOT_X[i + 1] - 80, 122, "arrow scene-link"))
    .join("");
  return svg(
    720,
    376,
    title,
    `${panel(8, 8, 704, 276)}
     <g class="bio-scene" data-scene="${id}">
       ${parts.map((part, index) => tile(part, index, index === activeIndex)).join("")}
       ${arrows}
     </g>
     <path d="M124 312H622" class="scene-rail"/>
     ${parts.map((part, index) => hotSpot(index, activeIndex, HOTSPOT_X[index], part.label)).join("")}`,
  );
}
