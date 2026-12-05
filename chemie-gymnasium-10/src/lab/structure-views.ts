import { circle, line, open, path, polyline, rect, text } from "./svg";

export function fatStructure(example: number): string {
  const zigzag = (y: number, kinked: boolean) => polyline(
    [{ x: 208, y }, { x: 244, y: y - 10 }, { x: 280, y },
      { x: 316, y: y - 10 }, { x: 352, y }, { x: 382, y: y + (kinked ? 22 : -10) },
      { x: kinked ? 388 : 427, y: y + (kinked ? 64 : 0) }],
    "lab-side-b",
  ) + (kinked ? line(349, y + 6, 378, y + 28, "lab-side-b") : "");
  const rows = example === 2 ? [95, 160, 225] : [128, 169, 210];
  return open("Fettsäurereste in einem vereinfachten Strukturmodell") +
    (example === 0 ? rect(46, 104, 100, 130, "lab-fill-a", 'rx="14"') + text(96, 173, "C₃-Gerüst", "lab-text", "middle") : "") +
    rows.map((y) =>
      (example === 0 ? line(146, y, 165, y, "lab-side-a") + text(185, y + 5, "O–C=O", "lab-text", "middle") : "") +
      zigzag(y, example === 2),
    ).join("") +
    text(260, 302, ["Drei Estergruppen verbinden Gerüst und Reste.", "Gerade Ketten können dicht packen.", "Z-Doppelbindung: Knick in der Kohlenwasserstoffkette."][example], "lab-text", "middle") +
    "</svg>";
}

export function tensideStructure(example: number): string {
  const head = (x: number, y: number) => circle(x, y, 12, "lab-fill-a-strong");
  const tail = (x: number, y: number) =>
    polyline([{ x, y }, { x: x + 7, y: y + 17 }, { x: x - 5, y: y + 32 }, { x: x + 2, y: y + 53 }], "lab-side-b");
  const flippedTail = (x: number, y: number) =>
    `<g transform="translate(${2 * x},${2 * y}) rotate(180)">${tail(x, y)}</g>`;
  let body: string;
  if (example === 0) {
    body = rect(40, 50, 440, 117, "lab-fill-a", 'rx="10"') +
      rect(40, 167, 440, 116, "lab-fill-b", 'rx="10"') +
      text(68, 84, "Wasser", "lab-text", "start") + text(68, 253, "Öl", "lab-text", "start") +
      [144, 222, 300, 378].map((x) => tail(x, 151) + head(x, 151)).join("");
  } else if (example === 1) {
    body = rect(40, 51, 440, 231, "lab-fill-a", 'rx="12"') +
      tail(164, 151) + head(164, 151) + text(164, 156, "−", "lab-atom-label", "middle") +
      line(180, 151, 230, 151, "lab-bond") +
      circle(260, 151, 27, "lab-fill-c") + text(260, 156, "Ca²⁺", "lab-text", "middle") +
      line(288, 151, 340, 151, "lab-bond") +
      tail(355, 151) + head(355, 151) + text(355, 156, "−", "lab-atom-label", "middle") +
      text(260, 244, "Calcium-Ion bindet zwei Carboxylate", "lab-text", "middle");
  } else {
    body = rect(40, 51, 440, 231, "lab-fill-a", 'rx="12"') +
      circle(260, 166, 42, "lab-fill-b") + text(260, 171, "Fett", "lab-text", "middle") +
      [198, 250, 302].map((x) => tail(x, 92) + head(x, 92) + flippedTail(x, 239) + head(x, 239)).join("") +
      text(64, 82, "Wasser", "lab-text", "start");
  }
  return open("Ausrichtung und Wechselwirkung von Tensidteilchen") + body +
    text(260, 315, "Kreis: hydrophiler Kopf · Linie: hydrophober Rest", "lab-text-small", "middle") + "</svg>";
}

export function esterMechanism(example: number): string {
  if (example === 2) {
    return open("Abgang von Wasser aus dem tetraedrischen Zwischenprodukt") +
      rect(35, 44, 450, 231, "lab-box", 'rx="18"') +
      text(260, 165, "C", "lab-text-big", "middle") +
      line(260, 143, 260, 111, "lab-side-b") + text(260, 101, "OH", "lab-text-big", "middle") +
      line(273, 157, 330, 157, "lab-side-b") + text(365, 163, "OH₂⁺", "lab-text-big", "middle") +
      line(245, 157, 186, 157, "lab-side-a") + text(165, 163, "R", "lab-text-big", "middle") +
      line(260, 175, 260, 212, "lab-side-b") + text(260, 237, "OR′", "lab-text-big", "middle") +
      path("M250 104 Q220 122 249 138 M239 138l10 0-4-10", "lab-side-c") +
      path("M300 153 Q323 113 348 144 M338 141l10 3-2-10", "lab-side-c") +
      text(260, 314, "Ein O-Paar bildet C=O. Das andere O nimmt das Bindungspaar mit.", "lab-text", "middle") +
      "</svg>";
  }

  const protonation = example === 0;
  const caption = protonation ? "Protonierung am Carbonyl-O" : "Das freie Elektronenpaar greift am C an";
  return open(caption) +
    rect(35, 44, 450, 231, "lab-box", 'rx="18"') +
    text(145, 161, protonation ? "H⁺" : "R′–O–H", "lab-text-big", "middle") +
    text(260, 103, protonation ? "O" : "O–H⁺", "lab-text-big", "middle") +
    line(255, 115, 255, 148, "lab-side-b") + line(265, 115, 265, 148, "lab-side-b") +
    text(260, 172, "C", "lab-text-big", "middle") +
    line(272, 164, 325, 182, "lab-side-a") + text(351, 191, "R", "lab-text-big", "middle") +
    line(258, 185, 258, 214, "lab-side-b") + text(258, 238, "OH", "lab-text-big", "middle") +
    (protonation
      ? path("M247 97 Q197 68 159 137 M162 126l-3 11 11-2", "lab-side-c")
      : path("M148 168 Q200 223 239 174 M229 180l10-6-4 12 M267 139 Q308 127 284 99 M286 111l-2-12 11 5", "lab-side-c")) +
    text(260, 314, caption, "lab-text", "middle") + "</svg>";
}
