import { arrow, circle, line, rect, text } from "./svg";

export type Diagram = "objects" | "stack" | "links" | "tree" | "graph" | "bus" | "bits" | "timeline" | "layers" | "shield" | "project";

const labels: Record<Diagram, [string, string, string]> = {
  objects: ["Objekte", "Referenz oder Aufruf", "Zustand"],
  stack: ["Aufruf", "Teilproblem", "Rückgabe"],
  links: ["Kopf", "Nächster Knoten", "Ende"],
  tree: ["Wurzel", "Linker Teilbaum", "Rechter Teilbaum"],
  graph: ["Startknoten", "Zwischenknoten", "Zielknoten"],
  bus: ["Eingabe", "Verarbeitung", "Ausgabe"],
  bits: ["Bitmuster", "Operation", "Interpretation"],
  timeline: ["Start", "Ausführung", "Folge"],
  layers: ["Anwendung", "Schnittstelle", "Ressource"],
  shield: ["Daten oder Dienst", "Prüfung", "Schutzziel"],
  project: ["Anforderung", "Umsetzung", "Prüfung"],
};

function wrap(value: string, width: number): string[] {
  return value.split(" ").reduce<string[]>((lines, word) => {
    const last = lines.at(-1) ?? "";
    if (!last || last.length + word.length + 1 > width) return [...lines, word];
    return [...lines.slice(0, -1), last + " " + word];
  }, []);
}

/** Each diagram uses the topology of its subject. The displayed change and result follow the active control. */
export function chain(diagram: Diagram, change: string): string {
  const names = labels[diagram];
  const positions = diagram === "tree" ? [[260, 34], [138, 104], [382, 104]]
    : diagram === "layers" || diagram === "stack" ? [[260, 24], [260, 66], [260, 108]]
    : [[92, 63], [260, 63], [428, 63]];
  const box = ([x, y]: number[], index: number) => rect(x - 70, y - 15, 140, 30,
    index === 1 ? "lab-fill-c" : "lab-fill-a", 'rx="8"')
    + text(x, y + 4, names[index], "lab-text-small", "middle");
  const edges = diagram === "tree" ? arrow(235, 50, 165, 88, "lab-axis") + arrow(285, 50, 355, 88, "lab-axis")
    : diagram === "layers" || diagram === "stack" ? arrow(260, 39, 260, 50, "lab-axis") + arrow(260, 81, 260, 93, "lab-axis")
    : arrow(162, 63, 188, 63, "lab-axis") + arrow(330, 63, 356, 63, "lab-axis");
  const details = (title: string, value: string, y: number) =>
    text(32, y, title, "lab-text-small") + wrap(value, 55)
      .map((row, i) => text(128, y + i * 18, row, "lab-text-small")).join("");
  return edges + positions.map(box).join("")
    + details("Einstellung", change, 158);
}

export function treeDrawing(nodes: (number | undefined)[], path: number[]): string {
  const points = [[260, 25], [152, 84], [368, 84], [92, 144], [206, 144], [314, 144], [428, 144]];
  const edges = points.map(([x, y], i) => {
    if (!i || nodes[i] === undefined) return "";
    const [parentX, parentY] = points[Math.floor((i - 1) / 2)];
    return line(parentX, parentY, x, y, "lab-axis");
  }).join("");
  return edges + points.map(([x,y], i) => {
    const value = nodes[i];
    return value === undefined ? "" : circle(x, y, 16, path.includes(value) ? "lab-fill-ok" : "lab-fill-a")
      + text(x, y + 4, String(value), "lab-text-small", "middle");
  }).join("");
}
