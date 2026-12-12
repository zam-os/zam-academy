import { STAGES } from "../curriculum";
import { P, label, panel, person, svg, barRow } from "./draw";

const colours = [P.plum, P.teal, P.amber, P.blue, P.green];

/** Illustrated panorama from a personal choice to international cooperation. */
export function heroPanorama() {
  const motifs = [
    '<circle cx="0" cy="-6" r="23"/><path d="M17 11l22 22M-12 0l8-10 8 4 9-10"/>',
    '<path d="M-42-5L0-36 42-5M-34-10V32H34V-10"/>' +
      person(-13, 27, 1) +
      person(13, 27, 0.75, "cloth-b"),
    '<path d="M-42 30h25V8H9v-22h27v-19"/>' + person(-5, 6, 0.85),
    '<path d="M0-34l38 12v18Q35 21 0 36Q-35 21-38-4v-18Z"/><path d="M0-15v32M-16 1h32"/>',
    '<circle r="35"/><ellipse rx="15" ry="35"/><path d="M-35 0h70M-29-18h58M-29 18h58"/>',
  ];
  return svg(
    840,
    156,
    "Von gesellschaftlichen Entwicklungen zur internationalen Zusammenarbeit",
    STAGES.map((stage, i) => {
      const x = 84 + 168 * i;
      return (
        `<circle cx="${x}" cy="60" r="52" fill="${colours[i]}" opacity=".12"/>
        <g transform="translate(${x},60)" stroke="currentColor" fill="none"
          stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${motifs[i]}</g>` +
        label(x, 138, stage.shortTitle, "lbl strong")
      );
    }).join(""),
  );
}

/** The two bars share the same 36-hour scale. */
export function gesamtUebersicht() {
  return svg(
    560,
    500,
    "Unterrichtsstunden nach Lernbereich und Anforderungsniveau",
    STAGES.map((stage, i) => {
      const y = 100 * i;
      return (
        panel(0, y, 560, 95) +
        label(16, y + 24, stage.shortTitle, "lbl strong", "start") +
        (["gA", "eA"] as const)
          .map((track, j) => {
            const code = stage.code[track];
            const hours = stage.hours[track];
            if (code === "—")
              return label(16, y + 52, "Nur im erhöhten Niveau", "lbl small", "start");
            return barRow(
              16,
              y + 46 + j * 30,
              528,
              Number(hours.split(" ")[1]) / 36,
              colours[i],
              track + " · " + code,
              hours,
            );
          })
          .join("")
      );
    }).join(""),
  );
}
