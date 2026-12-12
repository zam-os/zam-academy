import { lab, strip, label, fmt, flow } from "./workshop";
import { circle, line, rect } from "./svg";

export function cluster(points: number[], k: number, rounds: number) {
  let centers = points.slice(0, k);
  function assign() {
    return points.map((x) =>
      centers.reduce((best, c, i) => (Math.abs(x - c) < Math.abs(x - centers[best]) ? i : best), 0),
    );
  }
  for (let r = 0; r < rounds; r++) {
    const groups = assign();
    centers = centers.map((old, j) => {
      const xs = points.filter((_, i) => groups[i] === j);
      return xs.length ? xs.reduce((a, b) => a + b) / xs.length : old;
    });
  }
  return { centers, groups: assign() };
}

// Online gradient descent. Each row has an extra weight for the constant input 1.
export function train(depth: number, width: number, biased: boolean) {
  const inputs = [-1, -0.5, 0.5, 1];
  const samples = biased ? [-1, -1, 1, 1] : inputs;
  let seed = 1;
  const sizes = [1, ...Array<number>(depth).fill(width), 1];
  const weights = sizes
    .slice(1)
    .map((count, i) =>
      Array.from({ length: count }, () => Array.from({ length: sizes[i] + 1 }, () => Math.sin(seed++))),
    );
  function forward(x: number) {
    const layers = [[x]];
    for (const layer of weights) {
      const prev = [...layers.at(-1)!, 1];
      layers.push(layer.map((row) => Math.tanh(row.reduce((s, w, j) => s + w * prev[j], 0))));
    }
    return layers;
  }
  // Estimate the squared horizontal distance from the origin.
  for (let epoch = 0; epoch < 150; epoch++)
    for (const x of samples) {
      const a = forward(x);
      let delta = [a.at(-1)![0] - x * x];
      for (let i = weights.length - 1; i >= 0; i--) {
        const layer = weights[i];
        const grad = delta.map((d, j) => d * (1 - a[i + 1][j] ** 2));
        delta = a[i].map((_, k) => layer.reduce((sum, row, j) => sum + row[k] * grad[j], 0));
        for (const [j, row] of layer.entries())
          for (const [k, v] of [...a[i], 1].entries()) row[k] -= 0.08 * grad[j] * v;
      }
    }
  return [-0.8, -0.2, 0.2, 0.8].map((x) => ({ x, target: x * x, y: forward(x).at(-1)![0] }));
}

export function ancestors(edges: string[], start: string) {
  const found = new Set<string>();
  function visit(parent: string) {
    for (const [a, b] of edges)
      if (a === parent && !found.has(b)) {
        found.add(b);
        visit(b);
      }
  }
  visit(start);
  return [...found];
}

export const learning = {
  wissen: lab(
    "Wer stammt von wem ab?",
    [
      ["Fakten", "A→B, B→C", "A→B, B→C, A→D", "A→B, D→C"],
      ["Anfrage", "Nachfahren von A", "Nachfahren von B", "Nachfahren von D"],
    ],
    [
      ["Finde zu A auch D und den indirekten Nachfahren C.", 1, 0],
      ["Frage beim ersten Stammbaum nach B als Vorfahr.", 0, 1],
      ["Ermittle die Nachfahren von D im geteilten Stammbaum.", 2, 2],
    ],
    (f, q) => {
      const edges = [
          ["AB", "BC"],
          ["AB", "BC", "AD"],
          ["AB", "DC"],
        ][f],
        root = ["A", "B", "D"][q];
      const found = ancestors(edges, root);
      return [
        "Nachfahren von " +
          root +
          " in der Reihenfolge der Tiefensuche: " +
          (found.join(", ") || "keine") +
          ".",
        label(260, 30, "Fakten · Elternteil → Kind") +
          strip(
            edges.map(([a, b]) => a + " → " + b),
            48,
          ) +
          label(260, 122, "nachfahre(" + root + ", X) · Lösungen für X") +
          strip(found.length ? found : ["∅"], 140),
      ];
    },
  ),
  lernen: lab(
    "Wie lernt der Sortierroboter?",
    [
      ["Rückmeldung", "Etikett je Bild", "Nur Bilder", "Punkte nach Aktionen"],
      ["Auftrag", "Klasse lernen", "Gruppen finden", "Greifen optimieren"],
    ],
    [
      ["Finde ohne Etiketten Bildgruppen.", 1, 1],
      ["Optimiere die Greifstrategie anhand von Punkten.", 2, 2],
      ["Prüfe, ob Bilder allein die vorgegebene Klasse lehren.", 1, 0],
    ],
    (i, j) => {
      const signal = ["Etiketten", "Rohdaten", "Belohnung"][i],
        method = ["Überwacht", "Unüberwacht", "Bestärkend"][j];
      const match =
        i === j ? "Signal passt" : i === 0 && j === 1 ? "Etiketten ignorieren" : "Signal fehlt";
      return [
        method +
          " · " +
          match +
          ". Benötigt werden " +
          ["Klassenbeispiele", "Merkmale ohne Zielvorgabe", "Rückmeldungen zu Aktionen"][j] +
          ".",
        flow(
          "Lernsignal und gewähltes Verfahren",
          [signal, method, match],
          ["Klasse vorhersagen", "Ähnlichkeit untersuchen", "Ertrag über mehrere Schritte erhöhen"][j],
          i === j ? 2 : 0,
        ),
      ];
    },
  ),
  netz: lab(
    "Durch das Netz bis zum Fehler",
    [
      ["Eingabe x", "0", "1", "2"],
      ["Gewicht w", "1", "2", "−1"],
    ],
    [
      ["Erreiche den Zielwert 3 mit x = 2.", 2, 1],
      ["Erzeuge eine negative Summe bei x = 1 und w unter null.", 1, 2],
      ["Erreiche mit x = 2 genau die Ausgabe 1.", 2, 0],
    ],
    (x, i) => {
      const w = [1, 2, -1][i],
        s = x * w - 1,
        y = Math.max(0, s),
        cost = (3 - y) ** 2;
      return [
        `Summe ${fmt(s)}, Ausgabe ${y}, quadratischer Fehler ${cost}.`,
        label(260, 26, "Verdecktes Neuron · Bias −1 · ReLU") +
          line(92, 100, 226, 100, "lab-axis") +
          line(294, 100, 426, 100, "lab-axis") +
          label(158, 82, "w = " + fmt(w)) +
          label(360, 82, "w = 1") +
          [x, y, y]
            .map(
              (v, j) =>
                circle(60 + j * 200, 100, 31, ["lab-fill-a", "lab-fill-c", "lab-fill-ok"][j]) +
                label(60 + j * 200, 105, String(v)) +
                label(60 + j * 200, 157, ["Eingabe", "ReLU", "Ausgabe"][j]),
            )
            .join("") +
          label(260, 196, "Ziel 3 · Fehler² = " + cost),
      ];
    },
  ),
  training: lab(
    "Abstand zum Mittelpunkt lernen",
    [
      ["Trainingsorte", "Nur Ränder", "Ränder und Orte bei ±0,5"],
      ["Verdeckte Schichten", "1", "2"],
      ["Neuronen je Schicht", "1", "4"],
    ],
    [
      ["Vergleiche bei einer Schicht und einem Neuron mit breiteren Daten.", 1, 0, 0],
      ["Nutze vier Neuronen in einer Schicht mit breiteren Daten.", 1, 0, 1],
      ["Prüfe zwei Schichten zu je vier Neuronen mit breiteren Daten.", 1, 1, 1],
    ],
    (d, s, n) => {
      const points = train(s + 1, n ? 4 : 1, !d);
      const error = points.reduce((sum, p) => sum + (p.target - p.y) ** 2, 0) / points.length;
      return [
        "Mittlerer quadratischer Fehler an vier neuen Orten: " +
          fmt(error) +
          ". Gleiche Lernrate und 150 Durchgänge.",
        label(260, 20, "Soll (links) und Vorhersage (rechts) · Testorte") +
          line(18, 115, 502, 115, "lab-axis") +
          points
            .map(({ x, target, y }, j) => {
              const cx = 78 + j * 120;
              return (
                rect(cx - 26, 115 - 73 * target, 24, 73 * target, "lab-fill-a") +
                rect(cx + 2, 115 - 73 * y, 24, 73 * y, "lab-fill-c") +
                label(cx, 179, "x = " + fmt(x)) +
                label(cx, 201, fmt(target) + " / " + fmt(y))
              );
            })
            .join(""),
      ];
    },
  ),
  cluster: lab(
    "Messwerte gruppieren",
    [
      ["Messreihe", "1, 2, 8, 9", "1, 2, 8, 15"],
      ["k", "1", "2", "3"],
      ["Aktualisierungen", "0", "1", "5"],
    ],
    [
      ["Trenne mit k = 2 die erste Reihe nach fünf Runden.", 0, 1, 2],
      ["Vergleiche mit dem Extremwert 15 bei gleichem k und fünf Runden.", 1, 1, 2],
      ["Prüfe nach fünf Runden drei Zentren für die zweite Reihe.", 1, 2, 2],
    ],
    (i, n, r) => {
      const xs = [1, 2, 8, i ? 15 : 9],
        { centers, groups } = cluster(xs, n + 1, [0, 1, 5][r]);
      const color = ["lab-fill-a", "lab-fill-b", "lab-fill-ok"];
      return [
        "Zentren: " +
          centers.map(fmt).join(" · ") +
          ". Gruppen je Messwert: " +
          groups.map((g) => g + 1).join(", ") +
          ".",
        label(260, 22, "Punkte · Nummer der zugehörigen Gruppe") +
          line(20, 105, 500, 105, "lab-axis") +
          xs
            .map(
              (x, j) =>
                circle(20 + 30 * x, 63, 13, color[groups[j]]) +
                label(20 + 30 * x, 68, String(groups[j] + 1)) +
                label(20 + 30 * x, 97, String(x)),
            )
            .join("") +
          centers
            .map(
              (c, j) => rect(8 + 30 * c, 119, 24, 27, color[j]) + label(20 + 30 * c, 138, String(j + 1)),
            )
            .join("") +
          label(260, 185, "Quadrate · aktuelle Zentren"),
      ];
    },
  ),
  urteil: lab(
    "Wer wird beim Einlass abgewiesen?",
    [
      ["Testgruppe", "A", "B"],
      ["Verfahren", "Automatisch", "Mit Nachprüfung", "Karte ohne Gesichtsscan"],
    ],
    [
      ["Vergleiche Gruppe B beim automatischen Einlass.", 1, 0],
      ["Korrigiere in B vier von fünf Fehlentscheidungen.", 1, 1],
      ["Vermeide in A den Scan ganz.", 0, 2],
    ],
    (g, m) => {
      const errors = m === 2 ? 0 : g ? 5 : 1,
        fixed = m === 1 ? Math.floor(errors * 0.8) : 0;
      return [
        m === 2
          ? "Kein biometrischer Abgleich. Der Verlust der Karte bleibt ein eigenes Risiko."
          : `Fehlablehnungen bei 20 Berechtigten nach der Prüfung: ${errors - fixed}. Die Nachprüfung korrigiert im Modell ${fixed} Fälle.`,
        label(260, 28, "20 Berechtigte · Modellgruppe " + (g ? "B" : "A")) +
          Array.from(
            { length: 20 },
            (_, j) =>
              circle(
                53 + 46 * (j % 10),
                74 + 47 * Math.floor(j / 10),
                17,
                j < errors - fixed ? "lab-fill-b" : j < errors ? "lab-fill-c" : "lab-fill-ok",
              ) +
              label(
                53 + 46 * (j % 10),
                79 + 47 * Math.floor(j / 10),
                j < errors - fixed ? "×" : j < errors ? "↻" : "✓",
              ),
          ).join("") +
          label(260, 178, "× abgewiesen    ↻ korrigiert    ✓ eingelassen"),
      ];
    },
  ),
};
