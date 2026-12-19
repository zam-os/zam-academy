import { languages } from "./languages";
import { learning } from "./learning";
import { lab, label, flow, strip, fmt } from "./workshop";
import { rect } from "./svg";

export function sortCount(data: number[], merge: boolean) {
  let count = 0;
  function split(a: number[]): number[] {
    if (a.length < 2) return a;
    const m = Math.floor(a.length / 2),
      left = split(a.slice(0, m)),
      right = split(a.slice(m)),
      out = [];
    while (left.length && right.length) {
      count++;
      out.push((left[0] <= right[0] ? left : right).shift()!);
    }
    return out.concat(left, right);
  }
  if (merge) return { sorted: split(data), count };
  const sorted = [...data];
  for (let end = data.length - 1; end > 0; end--) {
    let changed = false;
    for (let i = 0; i < end; i++) {
      count++;
      if (sorted[i] > sorted[i + 1]) {
        [sorted[i], sorted[i + 1]] = [sorted[i + 1], sorted[i]];
        changed = true;
      }
    }
    if (!changed) break;
  }
  return { sorted, count };
}

export function searchCount(n: number, last: number) {
  let comparisons = 0;
  for (let j = 1; j <= n; j++) {
    comparisons++;
    if (j === last) break;
  }
  return comparisons;
}

const runtime = lab(
  "Lineare Suche im Vergleich",
  [
    ["Länge", "8", "16", "32"],
    ["Treffer", "Erster", "Letzter", "Mittel über alle Positionen"],
  ],
  [
    ["Zähle bei Länge 8 im schlechtesten Trefferfall.", 0, 1],
    ["Bilde den Mittelwert für 16 gleich wahrscheinliche Treffer.", 1, 2],
    ["Zeige bei Länge 32 den besten Fall.", 2, 0],
  ],
  (i, j) => {
    const n = 8 * 2 ** i,
      counts = [1, n, (n + 1) / 2];
    return [
      (counts[j] === 1 ? "1 Vergleich" : fmt(counts[j]) + " Vergleiche") + ". Die Balken zeigen die Zahl der geprüften Einträge.",
      label(260, 30, "Treffer in einer Liste mit " + n + " Einträgen") +
        counts
          .map(
            (c, r) =>
              label(68, 77 + r * 49, ["Anfang", "Ende", "Mittel"][r]) +
              rect(120, 58 + r * 49, c * 10, 26, j === r ? "lab-fill-ok" : "lab-fill-a") +
              label(463, 77 + r * 49, fmt(c)),
          )
          .join(""),
    ];
  },
);
runtime.params.push({ type: "state", key: "micros", value: -1, resetOnChange: true });
runtime.actions = [
  {
    id: "measure",
    label: "Zeit für 100 000 Suchläufe messen",
    apply: (v) => {
      const n = 8 * 2 ** v.p0;
      let sum = 0;
      const start = performance.now();
      for (let i = 0; i < 100000; i++) sum += searchCount(n, [1, n, (i % n) + 1][v.p1]);
      return { ...v, micros: sum > 0 ? (performance.now() - start) * 1000 : 0 };
    },
  },
];
runtime.readouts.push({
  key: "time",
  label: "Lokale Messung",
  compute: (v) => (v.micros < 0 ? "Noch keine Messung" : fmt(v.micros / 1000) + " ms"),
});

export const models = {
  ...languages,
  ...learning,
  bus: lab(
    "CPU und Speicher",
    [
      ["Richtung", "Lesen", "Schreiben"],
      ["Leitung", "Adressbus", "Datenbus", "Steuerbus"],
    ],
    [
      ["Hole beim Lesen das Wort aus Zelle 12.", 0, 1],
      ["Übertrage beim Schreiben die Zieladresse.", 1, 0],
      ["Signalisiere einen Schreibzugriff.", 1, 2],
    ],
    (w, i) => {
      const read = !w && i === 1,
        value = ["Adresse 12", "Wort 7", w ? "Schreiben" : "Lesen"][i];
      return [
        value + " · " + (read ? "Speicher an CPU" : "CPU an Speicher"),
        flow(
          "Zelle 12 · Wort 7",
          [read ? "Speicher" : "CPU", value, read ? "CPU" : "Speicher"],
          ["Adressbus", "Datenbus", "Steuerbus"][i],
          1,
        ),
      ];
    },
  ),
  sensor: lab(
    "Lüftung im Gewächshaus",
    [
      ["Temperatur", "20 °C", "24 °C", "28 °C"],
      ["Schaltschwelle", "22 °C", "24 °C", "26 °C"],
    ],
    [
      ["Teste Gleichheit bei 24 °C.", 1, 1],
      ["Halte bei 24 °C die Lüftung mit höherer Schwelle aus.", 1, 2],
      ["Schalte bei 28 °C trotz höchster Schwelle ein.", 2, 2],
    ],
    (i, j) => {
      const t = 20 + i * 4,
        s = 22 + j * 2,
        on = t >= s;
      return [
        t + " °C " + (on ? "≥" : "<") + " " + s + " °C · Lüfter " + (on ? "an" : "aus"),
        flow(
          "Sensor → Steuerung → Aktor",
          [t + " °C", "ab " + s + " °C", on ? "Lüfter an" : "Lüfter aus"],
          "Regel wird bei jeder Messung neu geprüft",
        ),
      ];
    },
  ),
  server: lab(
    "Vom Messpunkt zum Verlauf",
    [
      ["Ablage", "Arbeitsspeicher", "Datenbank"],
      ["Nachricht", "24 °C", "Kein Zahlenwert", "24 °C, dann Neustart"],
    ],
    [
      ["Speichere 24 °C dauerhaft ohne Neustart.", 1, 0],
      ["Verwirf eine ungültige Nachricht vor der Datenbank.", 1, 1],
      ["Lass einen Messwert den Neustart überstehen.", 1, 2],
    ],
    (db, n) => {
      const result = n === 1 ? "Abgelehnt" : n === 2 && !db ? "Verloren" : "24 °C";
      return [
        result +
          ". " +
          (n === 1
            ? "Der Server prüft den Datentyp."
            : db
              ? "Der bestätigte Eintrag bleibt erhalten."
              : "Flüchtiger Speicher wird beim Neustart geleert."),
        flow(
          "Client → Server → Anzeige",
          [n === 1 ? "Fehlwert" : "24 °C", db ? "Datenbank" : "RAM", result],
          n === 2 ? "Nach Neustart" : "Vor Neustart",
        ),
      ];
    },
  ),
  schutz: lab(
    "Fernanzeige mit Rollen",
    [
      ["Konto", "Gast", "Lesedienst", "Technik"],
      ["Vorgang", "Anzeigen", "Schalten"],
    ],
    [
      ["Erlaube dem Lesedienst den Abruf.", 1, 0],
      ["Teste einen Schaltwunsch mit Leserecht.", 1, 1],
      ["Erteile der Technik den Schaltauftrag.", 2, 1],
    ],
    (i, j) => {
      const out = i > j ? "Freigegeben" : "Verweigert";
      return [
        out + ". Nur die Technik darf schalten. Der Gast hat keine Rechte.",
        flow(
          "Zugriffsprüfung im Modell",
          [["Gast", "Lesedienst", "Technik"][i], j ? "Schalten" : "Anzeigen", out],
          "Der Server entscheidet für jede Anfrage.",
        ),
      ];
    },
  ),
  laufzeit: runtime,
  suchraum: lab(
    "Alle Belegungen eines Schaltersystems",
    [
      ["Schalter", "3", "6", "9"],
      ["Zustände pro Schalter", "2", "3"],
    ],
    [
      ["Verdopple die Schalterzahl von 3 auf 6 bei zwei Zuständen.", 1, 0],
      ["Erzeuge 729 Belegungen mit sechs Schaltern.", 1, 1],
      ["Finde 512 binäre Belegungen.", 2, 0],
    ],
    (i, j) => {
      const n = (i + 1) * 3,
        k = j + 2;
      return [
        fmt(k ** n) +
          " Belegungen. Jeder weitere Schalter vervielfacht die Zahl um den Faktor " +
          k +
          ".",
        label(260, 37, "Unabhängige Schalter · Möglichkeiten pro Stelle") +
          strip(Array(n).fill(String(k)), 74) +
          label(260, 161, k + " hoch " + n + " = " + fmt(k ** n)),
      ];
    },
  ),
  halten: lab(
    "Die Vorhersage umkehren",
    [
      ["Eingabe", "Festes Testprogramm", "D selbst"],
      ["Prognose von H", "Hält", "Läuft endlos"],
    ],
    [
      ["Erzeuge auf D selbst einen Widerspruch zur Halteprognose.", 1, 0],
      ["Kehre für D selbst auch die zweite Prognose um.", 1, 1],
      ["Teste die Endlosprognose bei fremdem Code.", 0, 1],
    ],
    (self, p) => {
      const out = self ? "Widerspruch für denselben Lauf" : "Verschiedene Programme · kein Widerspruch";
      return [
        out + ". D tut das Gegenteil der Vorhersage für sein Eingabeprogramm auf sich selbst.",
        flow(
          self ? "D(D)" : "D(P), P verschieden von D",
          [
            self ? "H(D,D)" : "H(P,P)",
            p ? "Prognose ∞" : "Prognose Halt",
            p ? "D hält" : "D läuft ewig",
          ],
          out,
        ),
      ];
    },
  ),
  sortieren: lab(
    "Vergleiche beim Sortieren",
    [
      ["Eingabe", "4 3 2 1", "1 2 3 4", "3 1 4 2"],
      ["Verfahren", "Bubblesort", "Mergesort"],
    ],
    [
      ["Zeige den frühen Abbruch auf sortierten Daten.", 1, 0],
      ["Mische die beiden Hälften der fallenden Folge.", 0, 1],
      ["Erzeuge fünf Vergleiche beim Mischen der ungeordneten Folge.", 2, 1],
    ],
    (i, j) => {
      const data = [
          [4, 3, 2, 1],
          [1, 2, 3, 4],
          [3, 1, 4, 2],
        ][i],
        { sorted, count } = sortCount(data, !!j);
      return [
        count +
          " Schlüsselvergleiche · " +
          (j
            ? "Teile und mische sortierte Hälften."
            : "Tausche benachbarte Fehlstände bis zum sortierten Ende."),
        strip(data.map(String), 25) +
          label(260, 106, count + " Vergleiche") +
          strip(sorted.map(String), 143),
      ];
    },
  ),
  rucksack: lab(
    "Packen nach Wertdichte",
    [
      ["Kapazität", "3", "4", "5"],
      ["Auswahl", "Gierig", "Alle Teilmengen prüfen"],
    ],
    [
      ["Packe gierig bei Kapazität 4.", 1, 0],
      ["Verbessere bei Kapazität 4 durch vollständige Suche.", 1, 1],
      ["Prüfe das Optimum bei Kapazität 5.", 2, 1],
    ],
    (i, j) => {
      const options = [
        [0, 0],
        [3, 5],
        [2, 3],
        [5, 8],
        [2, 3],
        [5, 8],
        [4, 6],
        [7, 11],
      ];
      const mask = j
        ? options.reduce(
            (m, [weight, value], n) => (weight <= i + 3 && value > options[m][1] ? n : m),
            0,
          )
        : i === 2
          ? 3
          : 1;
      const [weight, value] = options[mask];
      return [
        `Gewicht ${weight}, Wert ${value}. Markiert sind die gewählten Gegenstände.`,
        label(260, 32, "Gegenstand · Gewicht / Wert") +
          ["A · 3 / 5", "B · 2 / 3", "C · 2 / 3"]
            .map(
              (item, n) =>
                rect(25 + 160 * n, 65, 146, 56, mask & (1 << n) ? "lab-fill-ok" : "lab-fill-a") +
                label(98 + 160 * n, 99, (mask & (1 << n) ? "✓ " : "") + item),
            )
            .join("") +
          label(260, 172, "Belegt " + weight + " von " + (i + 3) + " · Wert " + value),
      ];
    },
  ),
  clique: lab(
    "Von der Formel zur Kante",
    [
      ["Klausel 1", "x", "y"],
      ["Klausel 2", "¬x", "z"],
    ],
    [
      ["Verbinde y mit ¬x.", 1, 0],
      ["Erfülle mit x und z beide Klauseln.", 0, 1],
      ["Bilde eine Kante ohne x und ¬x.", 1, 1],
    ],
    (a, b) => {
      const yes = a || b;
      return [
        yes
          ? "Eine Kante verbindet die verträglichen Literale."
          : "Die beiden Literale verlangen verschiedene Wahrheitswerte für x.",
        label(260, 30, "(x ∨ y) ∧ (¬x ∨ z)") +
          (yes
            ? '<line x1="120" y1="' +
              (82 + a * 75) +
              '" x2="400" y2="' +
              (82 + b * 75) +
              '" class="lab-axis"/>'
            : "") +
          ["x", "y", "¬x", "z"]
            .map((v, i) => {
              const x = i < 2 ? 80 : 360,
                y = 62 + (i % 2) * 75;
              return (
                rect(x, y, 80, 40, i % 2 === (i < 2 ? a : b) ? "lab-fill-ok" : "lab-fill-a") +
                label(x + 40, y + 25, v)
              );
            })
            .join(""),
      ];
    },
  ),
  np: lab(
    "Zertifikat für eine Clique",
    [
      ["Kandidat", "ABC", "ABD", "ACD"],
      ["Graph", "Dreieck ABC und AD", "Zusätzlich BD"],
    ],
    [
      ["Verwirf ABD im Ausgangsgraphen.", 1, 0],
      ["Vervollständige das Dreieck ABD.", 1, 1],
      ["Zeige, dass ACD selbst mit BD scheitert.", 2, 1],
    ],
    (i, j) => {
      const [a, b, c] = ["ABC", "ABD", "ACD"][i],
        edges = ["AB", "BC", "AC", "AD", ...(j ? ["BD"] : [])];
      const pairs = [a + b, a + c, b + c],
        missing = pairs.filter((p) => !edges.includes(p));
      return [
        missing.length
          ? "Fehlende Kante: " + missing.join(", ")
          : "Alle Paare verbunden. Das Zertifikat gilt.",
        label(260, 40, "Kanten: " + edges.join(", ")) +
          strip(
            pairs.map((p) => p + (edges.includes(p) ? " ✓" : " ×")),
            78,
          ) +
          label(260, 170, "Drei Paarprüfungen für drei Knoten"),
      ];
    },
  ),
};
