import { STAGES } from "../curriculum";
import { P, barRow, label, panel, person, svg } from "./draw";

const colours = [P.plum, P.teal, P.amber, P.blue, P.green];

/** Illustrated panorama: methods, constitution, society, influences, world. */
export function heroPanorama() {
  const motifs = [
    // Methods: magnifying glass over a bar chart.
    '<path d="M-38 30V8M-26 30V-6M-14 30V2"/><circle cx="12" cy="-8" r="20"/><path d="M26 6l16 16"/>',
    // Constitution: the Reichstag building with its dome.
    '<path d="M-44 30H44M-38 30V0H38V30M-24 30V10M-8 30V10M8 30V10M24 30V10M-44 0L0-14 44 0"/><path d="M-16-14a16 16 0 0 1 32 0"/>',
    // Society: three people of different generations.
    person(-24, 28, 0.8) + person(0, 28, 1, "cloth-b") + person(24, 28, 0.65),
    // Influences: screen, note and coin.
    '<rect x="-44" y="-26" width="40" height="30" rx="4"/><path d="M-30 12h12M-24 4v8"/><path d="M14-22v30"/><circle cx="8" cy="8" r="6"/><path d="M14-22l12 4"/><circle cx="30" cy="22" r="11"/><path d="M30 15v14"/>',
    // World: globe.
    '<circle r="34"/><ellipse rx="14" ry="34"/><path d="M-34 0h68M-28-18h56M-28 18h56"/>',
  ];
  return svg(
    840,
    156,
    "Von den Methoden über das politische System und die Gesellschaft bis zur internationalen Politik",
    STAGES.map((stage, i) => {
      const x = 84 + 168 * i;
      return (
        `<circle cx="${x}" cy="60" r="52" fill="${colours[i]}" opacity=".14"/>
        <g transform="translate(${x},60)" stroke="${colours[i]}" fill="none"
          stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${motifs[i]}</g>` +
        label(x, 138, stage.shortTitle, "lbl strong")
      );
    }).join(""),
  );
}

/** Hours per Lernbereich on one 16-hour scale; LB 1 has no hours of its own. */
export function gesamtUebersicht() {
  return svg(
    560,
    410,
    "Unterrichtsstunden nach Lernbereich im Fachlehrplan Politik und Gesellschaft 12 FOS",
    STAGES.map((stage, i) => {
      const y = 82 * i;
      const hours = Number(stage.hours.match(/\d+/)?.[0] ?? 0);
      return (
        panel(0, y, 560, 76) +
        label(16, y + 24, `${stage.code} · ${stage.shortTitle}`, "lbl strong", "start") +
        (hours
          ? barRow(16, y + 50, 528, hours / 16, colours[i], stage.choiceNote ?? "Pflicht", stage.hours)
          : label(16, y + 54, "In alle anderen Lernbereiche integriert, ohne eigene Stunden", "lbl small", "start"))
      );
    }).join(""),
  );
}
