/**
 * Labs for inheritance (LB 2.5, 2.6), evolution (LB 3) and behavioural
 * ecology (LB 4). Random processes use seeded generators, so the lab,
 * its readout and the tests always show the same numbers for a setting.
 */
import { P } from "../figures/draw";
import { choice, fmtDe, range, type LabDef, type LabState } from "./core";
import { labSvg, num, rng, tx } from "./frame";

/* ----------------------------------------------------------------- kreuzung */

export interface CrossResult {
  /** Phenotype classes with their share in percent, at most three. */
  classes: Array<[string, number]>;
  /** Punnett square: rows of cell labels and a phenotype index per cell. */
  grid: Array<Array<{ label: string; cls: number }>>;
  ratio: string;
}

const PARENTS: Record<string, [string[], string[]]> = {
  "AA×aa": [["A", "A"], ["a", "a"]],
  "Aa×Aa": [["A", "a"], ["A", "a"]],
  "Aa×aa": [["A", "a"], ["a", "a"]],
  "AaBb×AaBb": [["AB", "Ab", "aB", "ab"], ["AB", "Ab", "aB", "ab"]],
  "AaBb×aabb": [["AB", "Ab", "aB", "ab"], ["ab", "ab", "ab", "ab"]],
};

const sortAlleles = (genotype: string) => {
  const genes = [...new Set(genotype.toUpperCase().split(""))].sort();
  return genes.map((g) => genotype.split("").filter((c) => c.toUpperCase() === g).sort().join("")).join("");
};

export function cross(kind: string, mode: string): CrossResult {
  const [p1, p2] = PARENTS[kind] ?? PARENTS["AA×aa"];
  const dihybrid = p1[0].length === 2;
  const grid = p1.map((g1) =>
    p2.map((g2) => {
      const label = sortAlleles(g1 + g2);
      const aCount = label.split("").filter((c) => c === "A").length;
      const hasB = label.includes("B");
      let cls: number;
      // Dihybrid: A_B_, A_bb, aaB_, aabb stay four separate phenotype classes.
      if (dihybrid) cls = aCount > 0 ? (hasB ? 0 : 1) : hasB ? 2 : 3;
      else if (mode === "intermediaer") cls = aCount === 2 ? 0 : aCount === 1 ? 1 : 2;
      else cls = aCount > 0 ? 0 : 2;
      return { label, cls };
    }),
  );
  const cells = grid.flat();
  const share = (c: number) => (cells.filter((cell) => cell.cls === c).length / cells.length) * 100;
  const names = dihybrid
    ? ["A_B_ (beide dominant)", "A_bb (nur A dominant)", "aaB_ (nur B dominant)", "aabb (beide rezessiv)"]
    : mode === "intermediaer"
      ? ["rot (AA)", "rosa (Aa)", "weiß (aa)"]
      : ["dominanter Phänotyp", "", "rezessiver Phänotyp"];
  const classes = [0, 1, 2, 3].filter((c) => names[c] !== "" && share(c) > 0).map((c) => [names[c], share(c)] as [string, number]);
  // The ratio is counted from the square, never typed in.
  const ratio =
    classes.length === 1
      ? "alle gleich"
      : (() => {
          const counts = classes.map(([, v]) => Math.round((v / 100) * cells.length));
          const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
          const divisor = counts.reduce(gcd);
          return counts.map((count) => count / divisor).join(" : ");
        })();
  return { classes, grid, ratio };
}

const names = (s: LabState): string[] =>
  String(s.kreuzung).includes("B")
    ? ["A_B_ (beide dominant)", "A_bb (nur A dominant)", "aaB_ (nur B dominant)", "aabb (beide rezessiv)"]
    : String(s.genwirkung) === "intermediaer"
      ? ["rot (AA)", "rosa (Aa)", "weiß (aa)"]
      : ["dominanter Phänotyp", "", "rezessiver Phänotyp"];

export const kreuzung: LabDef = {
  title: "Kreuzungsquadrat für mono- und dihybride Erbgänge",
  prompt: "Wähle eine Kreuzung und die Genwirkung. Lies Genotypen und Phänotypverhältnis im Kombinationsquadrat ab.",
  init: () => ({ kreuzung: "AA×aa", genwirkung: "dominant" }),
  controls: () => [
    choice("kreuzung", "Kreuzung", [
      ["AA×aa", "AA × aa"],
      ["Aa×Aa", "Aa × Aa"],
      ["Aa×aa", "Aa × aa"],
      ["AaBb×AaBb", "AaBb × AaBb"],
      ["AaBb×aabb", "AaBb × aabb"],
    ]),
    choice("genwirkung", "Genwirkung bei Gen A", [
      ["dominant", "dominant-rezessiv"],
      ["intermediaer", "unvollständig dominant"],
    ]),
  ],
  goals: (s) => {
    const k = String(s.kreuzung);
    return [
      { text: "Erzeuge eine F2 im Verhältnis 3 : 1.", met: k === "Aa×Aa" && s.genwirkung === "dominant" },
      { text: "Erzeuge eine F2 im Verhältnis 1 : 2 : 1 nach Phänotypen.", met: k === "Aa×Aa" && s.genwirkung === "intermediaer" },
      { text: "Zeige die Aufspaltung 9 : 3 : 3 : 1.", met: k === "AaBb×AaBb" },
    ];
  },
  draw: (s) => {
    const result = cross(String(s.kreuzung), String(s.genwirkung));
    const rows = result.grid.length;
    const cols = result.grid[0].length;
    const size = Math.min(44, Math.floor(176 / Math.max(rows, cols)));
    const colors = [P.red, P.amber, P.stone];
    const dihybrid = String(s.kreuzung).includes("B");
    const palette = dihybrid ? [P.green, P.amber, P.blue, P.stone] : String(s.genwirkung) === "intermediaer" ? [P.red, P.purple, P.stone] : colors;
    const [p1, p2] = PARENTS[String(s.kreuzung)] ?? PARENTS["AA×aa"];
    const ox = 70;
    const oy = 24;
    const cells = result.grid
      .map((row, r) =>
        row
          .map((cell, c) => `<rect x="${ox + c * size}" y="${oy + r * size}" width="${size - 3}" height="${size - 3}" rx="6" fill="${palette[cell.cls]}" fill-opacity=".3" stroke="${palette[cell.cls]}" stroke-width="1.5"/>${size >= 40 ? tx(ox + c * size + size / 2 - 1, oy + r * size + size / 2 + 3, cell.label, "lbl tiny strong") : ""}`)
          .join(""),
      )
      .join("");
    const heads = p2.map((g, c) => tx(ox + c * size + size / 2, oy - 6, g, "lbl tiny strong")).join("") + p1.map((g, r) => tx(ox - 18, oy + r * size + size / 2 + 3, g, "lbl tiny strong")).join("");
    const scene = `${heads}${cells}${tx(330, 60, "Verhältnis", "lbl small strong")}${tx(330, 92, result.ratio, "lbl strong")}${tx(330, 130, `${rows * cols} Kombinationen`, "lbl tiny")}${tx(330, 150, "gleich wahrscheinlich", "lbl tiny")}`;
    return labSvg("kreuzung", "Kombinationsquadrat", "Zeilen: Keimzellen des einen, Spalten: Keimzellen des anderen Elternteils.", scene, result.classes.map(([name, value]) => [name, value, palette[names(s).indexOf(name)]]));
  },
  readout: (s) => {
    const result = cross(String(s.kreuzung), String(s.genwirkung));
    const k = String(s.kreuzung);
    if (k === "AA×aa") return "Reinerbige Eltern: Alle Nachkommen sind Aa und gleich (Uniformitätsregel).";
    if (k.includes("B")) return `Bei zwei unabhängig vererbten Genen spalten die Nachkommen im Verhältnis ${result.ratio} auf: ${result.classes.map(([n, v]) => `${n} ${fmtDe(v, 2)} %`).join(", ")}. Beide Gene werden dominant-rezessiv gerechnet.`;
    return `Phänotypen im Verhältnis ${result.ratio}: ${result.classes.map(([n, v]) => `${n} ${fmtDe(v)} %`).join(", ")}.`;
  },
};

/* ---------------------------------------------------------------- statistik */

export function offspring(n: number, rep: number): number {
  const random = rng(n * 7919 + rep * 104729);
  let recessive = 0;
  for (let i = 0; i < n; i++) if (random() < 0.25) recessive++;
  return recessive;
}

const sampleSize = (s: LabState) => 4 ** num(s, "stichprobe", 1);

export const statistik: LabDef = {
  title: "Statistischer Charakter der Vererbung",
  prompt: "Kreuze Aa × Aa mit unterschiedlich vielen Nachkommen und wiederhole die Kreuzung. Wann zeigt sich 3 : 1?",
  init: () => ({ stichprobe: 2, wiederholung: "1" }),
  controls: () => [
    range("stichprobe", "Zahl der Nachkommen", 1, 5, 1, (v) => fmtDe(4 ** v)),
    choice("wiederholung", "Wiederholung", [
      ["1", "1"],
      ["2", "2"],
      ["3", "3"],
    ]),
  ],
  goals: (s) => {
    const n = sampleSize(s);
    const rec = offspring(n, Number(s.wiederholung));
    const dev = Math.abs(rec / n - 0.25);
    return [
      { text: "Zeige mit 1024 Nachkommen ein Verhältnis nahe 3 : 1.", met: n === 1024 && dev < 0.03 },
      { text: "Finde eine kleine Stichprobe, die deutlich von 3 : 1 abweicht.", met: n <= 16 && dev >= 0.15 },
      { text: "Vergleiche drei Wiederholungen derselben Kreuzung.", met: s.wiederholung === "3" },
    ];
  },
  draw: (s) => {
    const n = sampleSize(s);
    const rec = offspring(n, Number(s.wiederholung));
    const shown = Math.min(n, 64);
    const recShown = Math.round((rec / n) * shown);
    const dots = Array.from({ length: shown }, (_, i) => {
      const x = 20 + (i % 16) * 24;
      const y = 30 + Math.floor(i / 16) * 30;
      const recessive = i < recShown;
      return `<circle cx="${x}" cy="${y}" r="9" fill="${recessive ? P.amber : P.purple}" fill-opacity="${recessive ? 0.85 : 0.55}"/>`;
    }).join("");
    const scene = `${dots}${tx(10, 160, n > 64 ? `Ausschnitt: 64 von ${fmtDe(n)} Nachkommen` : `${fmtDe(n)} Nachkommen`, "lbl tiny", "start")}${tx(10, 186, `dominant ${fmtDe(n - rec)} : rezessiv ${fmtDe(rec)}`, "lbl small strong", "start")}`;
    return labSvg("statistik", "Ergebnis einer Kreuzung Aa × Aa", "Erwartet: 75 % dominant, 25 % rezessiv; jede Befruchtung ist ein Zufallsereignis.", scene, [
      ["Anteil dominanter Phänotyp (erwartet 75 %)", ((n - rec) / n) * 100, P.purple],
      ["Anteil rezessiver Phänotyp (erwartet 25 %)", (rec / n) * 100, P.amber],
      ["Abweichung vom erwarteten Anteil", Math.abs(rec / n - 0.25) * 100, P.red],
    ]);
  },
  readout: (s) => {
    const n = sampleSize(s);
    const rec = offspring(n, Number(s.wiederholung));
    const ratio = rec === 0 ? "kein rezessiver Nachkomme" : `${fmtDe((n - rec) / rec, 2)} : 1`;
    return `${fmtDe(n)} Nachkommen, davon ${fmtDe(rec)} rezessiv (${ratio}). ${n <= 16 ? "Bei so wenigen Nachkommen sind große Zufallsabweichungen normal." : n >= 256 ? "Bei vielen Nachkommen nähert sich das Ergebnis dem erwarteten 3 : 1." : "Die Abweichung wird mit wachsender Stichprobe kleiner."}`;
  },
};

/* ---------------------------------------------------------------- stammbaum */

interface Person {
  x: number;
  y: number;
  male: boolean;
  affected: boolean;
}
const PEDIGREES: Record<string, { people: Person[]; lines: string; ok: string[]; risk: Record<string, number>; note: string }> = {
  f1: {
    people: [
      { x: 120, y: 40, male: true, affected: false },
      { x: 220, y: 40, male: false, affected: false },
      { x: 120, y: 140, male: false, affected: true },
      { x: 220, y: 140, male: true, affected: false },
    ],
    lines: "M134 40h72M170 40v50M120 90h100M120 90v36M220 90v36",
    ok: ["ar"],
    risk: { ar: 25 },
    note: "Gesunde Eltern, betroffene Tochter",
  },
  f2: {
    people: [
      { x: 120, y: 40, male: true, affected: true },
      { x: 220, y: 40, male: false, affected: true },
      { x: 120, y: 140, male: false, affected: false },
      { x: 220, y: 140, male: true, affected: true },
    ],
    lines: "M134 40h72M170 40v50M120 90h100M120 90v36M220 90v36",
    ok: ["ad"],
    risk: { ad: 75 },
    note: "Zwei betroffene Eltern, gesunde Tochter",
  },
  f3: {
    people: [
      { x: 70, y: 20, male: true, affected: false },
      { x: 150, y: 20, male: false, affected: false },
      { x: 70, y: 100, male: true, affected: true },
      { x: 170, y: 100, male: false, affected: false },
      { x: 260, y: 100, male: true, affected: false },
      { x: 215, y: 180, male: true, affected: true },
    ],
    lines: "M84 20h52M110 20v40M70 60h100M70 60v26M170 60v26M184 100h62M215 100v66",
    ok: ["ar", "xr"],
    risk: { ar: 25, xr: 25 },
    note: "Betroffener Onkel und Enkel über gesunde Mutter",
  },
};

const symbol = (p: Person) =>
  p.male
    ? `<rect x="${p.x - 14}" y="${p.y - 14}" width="28" height="28" fill="${p.affected ? P.ink : "var(--surface)"}" stroke="${P.ink}" stroke-width="2.5"/>`
    : `<circle cx="${p.x}" cy="${p.y}" r="14" fill="${p.affected ? P.ink : "var(--surface)"}" stroke="${P.ink}" stroke-width="2.5"/>`;

export const pedigreeConsistent = (family: string, hypothesis: string): boolean =>
  (PEDIGREES[family] ?? PEDIGREES.f1).ok.includes(hypothesis);

export const stammbaum: LabDef = {
  title: "Erbgänge im Familienstammbaum prüfen",
  prompt: "Wähle eine Familie und eine Hypothese zum Erbgang. Ist der Stammbaum mit ihr vereinbar?",
  init: () => ({ familie: "f1", hypothese: "ad" }),
  controls: () => [
    choice("familie", "Familie", [
      ["f1", "Familie 1"],
      ["f2", "Familie 2"],
      ["f3", "Familie 3"],
    ]),
    choice("hypothese", "Hypothese", [
      ["ad", "autosomal-dominant"],
      ["ar", "autosomal-rezessiv"],
      ["xr", "X-chromosomal-rezessiv"],
    ]),
  ],
  goals: (s) => [
    { text: "Finde den einzigen passenden Erbgang für Familie 1.", met: s.familie === "f1" && pedigreeConsistent("f1", String(s.hypothese)) },
    { text: "Finde den einzigen passenden Erbgang für Familie 2.", met: s.familie === "f2" && pedigreeConsistent("f2", String(s.hypothese)) },
    { text: "Zeige, dass Familie 3 mit einem X-chromosomal-rezessiven Erbgang vereinbar ist.", met: s.familie === "f3" && s.hypothese === "xr" },
  ],
  draw: (s) => {
    const fam = PEDIGREES[String(s.familie)] ?? PEDIGREES.f1;
    const ok = fam.ok.includes(String(s.hypothese));
    const scene = `<path d="${fam.lines}" fill="none" stroke="${P.ink}" stroke-width="2"/>${fam.people.map(symbol).join("")}
      <g transform="translate(330 70)"><circle r="30" fill="${ok ? P.green : P.red}" fill-opacity=".18" stroke="${ok ? P.green : P.red}" stroke-width="3"/>${tx(0, 7, ok ? "✓" : "✗", "lbl strong")}${tx(0, 54, ok ? "vereinbar" : "ausgeschlossen", "lbl small strong")}</g>
      ${tx(330, 190, fam.note, "lbl tiny")}`;
    return labSvg("stammbaum", "Stammbaum und Hypothese", "Quadrat: Mann, Kreis: Frau; ausgefüllt: betroffen.", scene, [
      ["Vereinbarkeit mit der Hypothese", ok ? 100 : 0, ok ? P.green : P.red],
      ["Risiko für ein weiteres Kind der jüngsten Eltern", ok ? fam.risk[String(s.hypothese)] ?? 0 : 0, P.amber],
    ]);
  },
  readout: (s) => {
    const f = String(s.familie);
    const h = String(s.hypothese);
    const ok = pedigreeConsistent(f, h);
    const why: Record<string, string> = {
      "f1:ad": "Ausgeschlossen: Beide Eltern sind gesund, bei dominantem Erbgang müsste mindestens einer betroffen sein.",
      "f1:ar": "Vereinbar: Beide gesunden Eltern sind Aa; jedes weitere Kind ist mit 25 % betroffen.",
      "f1:xr": "Ausgeschlossen: Eine betroffene Tochter bräuchte einen betroffenen Vater, der Vater ist aber gesund.",
      "f2:ad": "Vereinbar: Beide Eltern sind Aa, die gesunde Tochter aa; weitere Kinder sind mit 75 % betroffen.",
      "f2:ar": "Ausgeschlossen: Zwei Betroffene wären aa und könnten kein gesundes Kind haben.",
      "f2:xr": "Ausgeschlossen: Eine betroffene Mutter (XᵃXᵃ) und ein betroffener Vater (XᵃY) hätten nur betroffene Töchter.",
      "f3:ad": "Ausgeschlossen: Die Eltern des Betroffenen in der dritten Generation sind gesund.",
      "f3:ar": "Vereinbar, aber unwahrscheinlicher: Beide Eltern des Enkels müssten zufällig Überträger sein.",
      "f3:xr": "Vereinbar: Die gesunde Mutter ist wie ihre Mutter Konduktorin; Söhne einer Konduktorin sind mit 50 % betroffen.",
    };
    return `${why[`${f}:${h}`] ?? ""}${ok ? "" : " Probiere eine andere Hypothese."}`;
  },
};

/* ---------------------------------------------------------------------- gel */

const STR: Record<string, number[]> = {
  marker: [100, 200, 300, 400],
  spur: [150, 230, 320],
  A: [150, 240, 320],
  B: [150, 230, 320],
  C: [170, 210, 300],
};

const bandY = (bp: number, laufzeit: number) => 34 + (1 - Math.log(bp / 80) / Math.log(500 / 80)) * 46 * laufzeit;

export const gel: LabDef = {
  title: "Genetischer Fingerabdruck mit Gelelektrophorese",
  prompt: "Lass das Gel unterschiedlich lange laufen und vergleiche die Tatortspur mit drei Personen.",
  init: () => ({ person: "A", laufzeit: 1 }),
  controls: () => [
    choice("person", "Vergleichsprobe", [
      ["A", "Person A"],
      ["B", "Person B"],
      ["C", "Person C"],
    ]),
    range("laufzeit", "Laufzeit", 1, 3, 1, (v) => `${fmtDe(v * 20)} min`),
  ],
  goals: (s) => {
    const t = num(s, "laufzeit", 1);
    return [
      { text: "Trenne die Banden vollständig durch eine lange Laufzeit.", met: t === 3 },
      { text: "Schließe Person A sicher aus.", met: s.person === "A" && t >= 2 },
      { text: "Finde die Person, deren Muster an allen Orten übereinstimmt.", met: s.person === "B" && t >= 2 },
    ];
  },
  draw: (s) => {
    const t = num(s, "laufzeit", 1);
    const lanes: Array<[string, number[], string]> = [
      ["Marker", STR.marker, P.stone],
      ["Tatort", STR.spur, P.red],
      [`Person ${s.person}`, STR[String(s.person)] ?? STR.A, P.blue],
    ];
    const gelBox = `<rect x="30" y="10" width="300" height="190" rx="8" fill="${P.sky}" stroke="${P.line}" stroke-width="2"/>${tx(360, 24, "−  Kathode", "lbl tiny strong")}${tx(360, 196, "+  Anode", "lbl tiny strong")}<path class="lab-flow" d="M360 40v130" stroke="${P.line}" stroke-width="3"/>`;
    const bands = lanes
      .map(([name, sizes, color], i) => {
        const x = 60 + i * 95;
        return `<rect x="${x}" y="16" width="60" height="8" rx="2" fill="${P.ink}" fill-opacity=".4"/>${tx(x + 30, 214, name, "lbl tiny strong")}${sizes
          .map((bp) => {
            const y = Math.min(190, bandY(bp, t));
            return `<rect x="${x}" y="${y.toFixed(1)}" width="60" height="${t === 1 ? 10 : 6}" rx="2" fill="${color}" fill-opacity="${t === 1 ? 0.45 : 0.85}"/>${i === 0 && t >= 2 ? tx(x - 6, Number((y + 6).toFixed(1)), `${bp}`, "lbl tiny", "end") : ""}`;
          })
          .join("")}`;
      })
      .join("");
    const person = STR[String(s.person)] ?? STR.A;
    const matches = person.filter((bp, i) => bp === STR.spur[i]).length;
    const scene = `${gelBox}${bands}`;
    return labSvg("gel", "Gelelektrophorese von drei STR-Orten", "Längen in Basenpaaren; kleine Fragmente wandern weiter zur Anode.", scene, [
      ["Übereinstimmende STR-Orte", t >= 2 ? (matches / 3) * 100 : 0, P.green],
      ["Trennschärfe des Gels", (t / 3) * 100, P.blue],
    ]);
  },
  readout: (s) => {
    const t = num(s, "laufzeit", 1);
    if (t === 1) return "Nach kurzer Laufzeit liegen die Banden noch dicht beieinander; ähnliche Längen lassen sich nicht sicher unterscheiden.";
    const person = STR[String(s.person)] ?? STR.A;
    const matches = person.filter((bp, i) => bp === STR.spur[i]).length;
    return matches === 3
      ? `Person ${s.person} stimmt an allen drei Orten mit der Tatortspur überein. Mit vielen weiteren Orten wird die Übereinstimmung praktisch eindeutig.`
      : `Person ${s.person} stimmt nur an ${matches} von 3 Orten überein und ist damit als Spurenleger ausgeschlossen.`;
  },
};

/* -------------------------------------------------------------------- drift */

const driftCache = new Map<string, number[]>();

export function driftPath(size: number, run: number): number[] {
  const key = `${size}:${run}`;
  const cached = driftCache.get(key);
  if (cached) return cached;
  const random = rng(size * 31 + run * 977);
  let p = 0.5;
  const path = [p];
  for (let g = 0; g < 50; g++) {
    let count = 0;
    for (let i = 0; i < 2 * size; i++) if (random() < p) count++;
    p = count / (2 * size);
    path.push(p);
  }
  driftCache.set(key, path);
  return path;
}

export const drift: LabDef = {
  title: "Alleldrift in Populationen verschiedener Größe",
  prompt: "Ändere Populationsgröße, Generationenzahl und Lauf. Beobachte die Häufigkeit des Allels A ohne jede Selektion.",
  init: () => ({ groesse: "100", generationen: 0, lauf: "1" }),
  controls: () => [
    choice("groesse", "Populationsgröße", [
      ["10", "10 Tiere"],
      ["100", "100 Tiere"],
      ["1000", "1000 Tiere"],
    ]),
    range("generationen", "Generationen", 0, 50, 10, (v) => fmtDe(v)),
    choice("lauf", "Lauf", [
      ["1", "1"],
      ["2", "2"],
      ["3", "3"],
    ]),
  ],
  goals: (s) => {
    const n = Number(s.groesse);
    const g = num(s, "generationen", 0);
    const p = driftPath(n, Number(s.lauf))[g];
    return [
      { text: "Lass in einer kleinen Population ein Allel ganz verschwinden.", met: n === 10 && (p === 0 || p === 1) },
      { text: "Halte das Allel in einer großen Population 50 Generationen nahe 50 %.", met: n === 1000 && g === 50 && Math.abs(p - 0.5) <= 0.1 },
      { text: "Vergleiche zwei Läufe der kleinen Population nach 50 Generationen.", met: n === 10 && g === 50 && s.lauf !== "1" && p !== driftPath(10, 1)[50] },
    ];
  },
  draw: (s) => {
    const n = Number(s.groesse);
    const g = num(s, "generationen", 0);
    const path = driftPath(n, Number(s.lauf));
    const x = (gen: number) => 40 + gen * 7.4;
    const y = (p: number) => 180 - p * 160;
    const points = path.slice(0, g + 1).map((p, gen) => `${x(gen).toFixed(1)},${y(p).toFixed(1)}`).join(" ");
    const scene = `<line x1="40" y1="20" x2="40" y2="180" stroke="${P.line}" stroke-width="2"/><line x1="40" y1="180" x2="412" y2="180" stroke="${P.line}" stroke-width="2"/>
      <line x1="40" y1="100" x2="412" y2="100" stroke="${P.line}" stroke-dasharray="4 4"/>
      ${tx(32, 24, "100 %", "lbl tiny", "end")}${tx(32, 104, "50 %", "lbl tiny", "end")}${tx(32, 184, "0 %", "lbl tiny", "end")}${tx(226, 202, "Generationen", "lbl tiny")}
      ${g > 0 ? `<polyline class="lab-curve" points="${points}" fill="none" stroke="${P.purple}" stroke-width="3.5"/>` : ""}
      <circle cx="${x(g).toFixed(1)}" cy="${y(path[g]).toFixed(1)}" r="6" fill="${P.purple}"/>`;
    return labSvg("drift", `Population mit ${fmtDe(n)} Tieren, Lauf ${s.lauf}`, "Jede Generation erbt eine zufällige Stichprobe der Allele; kein Allel hat einen Vorteil.", scene, [
      ["Häufigkeit Allel A", path[g] * 100, P.purple],
      ["Häufigkeit Allel a", (1 - path[g]) * 100, P.amber],
    ]);
  },
  readout: (s) => {
    const n = Number(s.groesse);
    const g = num(s, "generationen", 0);
    const p = driftPath(n, Number(s.lauf))[g];
    const state = p === 0 ? "Allel A ist verloren gegangen" : p === 1 ? "Allel A ist fixiert, a verloren" : `Allel A hat eine Häufigkeit von ${fmtDe(p * 100)} %`;
    return `Nach ${g} Generationen: ${state}. ${n === 10 ? "In kleinen Populationen schwanken Allelhäufigkeiten stark." : n === 1000 ? "In großen Populationen bleibt der Zufallseinfluss gering." : "Die Schwankungen sind mittelgroß."}`;
  },
};

/* ---------------------------------------------------------------- selektion */

const BINS = Array.from({ length: 21 }, (_, i) => i * 5);
const fitness: Record<string, (x: number) => number> = {
  stabilisierend: (x) => Math.exp(-((x - 50) ** 2) / (2 * 14 ** 2)),
  transformierend: (x) => Math.exp(0.05 * (x - 50)),
  disruptiv: (x) => 1 - 0.85 * Math.exp(-((x - 50) ** 2) / (2 * 9 ** 2)),
};

export function distribution(form: string, generations: number): number[] {
  let freq = BINS.map((x) => Math.exp(-((x - 50) ** 2) / (2 * 15 ** 2)));
  const w = fitness[form] ?? fitness.stabilisierend;
  for (let g = 0; g < generations; g++) {
    freq = freq.map((f, i) => f * w(BINS[i]));
    // Offspring vary around their parents: a small spread keeps the curve smooth.
    freq = freq.map((_, i) => 0.25 * (freq[i - 1] ?? freq[i]) + 0.5 * freq[i] + 0.25 * (freq[i + 1] ?? freq[i]));
    const total = freq.reduce((a, b) => a + b, 0);
    freq = freq.map((f) => f / total);
  }
  const total = freq.reduce((a, b) => a + b, 0);
  return freq.map((f) => f / total);
}

export function stats(freq: number[]): { mean: number; sd: number; centreDip: boolean } {
  const mean = freq.reduce((a, f, i) => a + f * BINS[i], 0);
  const sd = Math.sqrt(freq.reduce((a, f, i) => a + f * (BINS[i] - mean) ** 2, 0));
  const centreDip = freq[10] < freq[6] && freq[10] < freq[14];
  return { mean, sd, centreDip };
}

export const selektion: LabDef = {
  title: "Selektionsformen im Modell",
  prompt: "Wähle eine Selektionsform und lass Generationen vergehen. Vergleiche die neue Verteilung mit der Ausgangsverteilung.",
  init: () => ({ form: "stabilisierend", generationen: 0 }),
  controls: () => [
    choice("form", "Selektionsform", [
      ["stabilisierend", "stabilisierend"],
      ["transformierend", "transformierend"],
      ["disruptiv", "disruptiv"],
    ]),
    range("generationen", "Generationen", 0, 20, 5, (v) => fmtDe(v)),
  ],
  goals: (s) => {
    const g = num(s, "generationen", 0);
    const st = stats(distribution(String(s.form), g));
    return [
      { text: "Mache die Verteilung durch stabilisierende Selektion deutlich schmaler.", met: s.form === "stabilisierend" && st.sd < 11 },
      { text: "Verschiebe den Mittelwert um mindestens 10 Einheiten.", met: st.mean >= 60 },
      { text: "Spalte die Verteilung in zwei Gipfel.", met: s.form === "disruptiv" && st.centreDip },
    ];
  },
  draw: (s) => {
    const g = num(s, "generationen", 0);
    const now = distribution(String(s.form), g);
    const start = distribution(String(s.form), 0);
    const max = Math.max(...now, ...start);
    const x = (i: number) => 30 + i * 18.5;
    const y = (f: number) => 180 - (f / max) * 150;
    const area = `M${x(0)} 180 ${now.map((f, i) => `L${x(i).toFixed(1)} ${y(f).toFixed(1)}`).join(" ")} L${x(20)} 180Z`;
    const line = start.map((f, i) => `${x(i).toFixed(1)},${y(f).toFixed(1)}`).join(" ");
    const w = fitness[String(s.form)] ?? fitness.stabilisierend;
    const wMax = Math.max(...BINS.map(w));
    const fit = BINS.map((b, i) => `${x(i).toFixed(1)},${(190 - (w(b) / wMax) * 40).toFixed(1)}`).join(" ");
    const st = stats(now);
    const scene = `<path d="${area}" fill="${P.green}" fill-opacity=".3" stroke="${P.green}" stroke-width="2.5"/>
      <polyline points="${line}" fill="none" stroke="${P.ink}" stroke-width="2" stroke-dasharray="6 4"/>
      <polyline points="${fit}" fill="none" stroke="${P.red}" stroke-width="2" opacity=".7"/>
      <line x1="30" y1="180" x2="400" y2="180" stroke="${P.line}" stroke-width="2"/>
      ${tx(30, 200, "klein", "lbl tiny", "start")}${tx(400, 200, "groß", "lbl tiny", "end")}${tx(215, 200, "Merkmal (zum Beispiel Schnabelhöhe)", "lbl tiny")}
      <line x1="${(30 + (st.mean / 5) * 18.5).toFixed(1)}" y1="20" x2="${(30 + (st.mean / 5) * 18.5).toFixed(1)}" y2="180" stroke="${P.purple}" stroke-width="2"/>
      ${tx(380, 30, "gestrichelt: Start", "lbl tiny", "end")}${tx(380, 46, "rot: Fitness", "lbl tiny", "end")}`;
    return labSvg("selektion", `${String(s.form)[0].toUpperCase()}${String(s.form).slice(1)}e Selektion nach ${g} Generationen`, "Grün: heutige Verteilung; Selektion wirkt über die Fitness der Merkmalsträger.", scene, [
      ["Mittelwert des Merkmals", st.mean, P.purple],
      ["Streuung (Start = 100 %)", (st.sd / stats(start).sd) * 100, P.green],
    ], "");
  },
  readout: (s) => {
    const g = num(s, "generationen", 0);
    const st = stats(distribution(String(s.form), g));
    const form = String(s.form);
    const what =
      form === "stabilisierend"
        ? "Mittlere Werte sind begünstigt; die Verteilung wird schmaler, der Mittelwert bleibt."
        : form === "transformierend"
          ? "Große Werte sind begünstigt; der Mittelwert verschiebt sich."
          : "Beide Extreme sind begünstigt; die Mitte wird seltener.";
    return `Nach ${g} Generationen: Mittelwert ${fmtDe(st.mean)}, Streuung ${fmtDe(st.sd, 1)}. ${what}`;
  },
};

/* ----------------------------------------------------------------- hamilton */

export const hamilton: LabDef = {
  title: "Hamilton-Regel: Wann lohnt sich Helfen?",
  prompt: "Wähle den Verwandtschaftsgrad, den Nutzen für den Empfänger und die Kosten für den Helfer. Gilt r · B > C?",
  init: () => ({ r: "0.25", nutzen: 1, kosten: 1 }),
  controls: () => [
    choice("r", "Empfänger", [
      ["0.5", "Geschwister (r = 0,5)"],
      ["0.25", "Halbgeschwister (r = 0,25)"],
      ["0.125", "Cousine (r = 0,125)"],
      ["0", "nicht verwandt (r = 0)"],
    ]),
    range("nutzen", "Nutzen B (zusätzliche Nachkommen des Empfängers)", 0, 4, 1, (v) => fmtDe(v)),
    range("kosten", "Kosten C (eigene Nachkommen)", 0.5, 2, 0.5, (v) => fmtDe(v, 1)),
  ],
  goals: (s) => {
    const r = Number(s.r);
    const b = num(s, "nutzen", 1);
    const c = num(s, "kosten", 1);
    return [
      { text: "Finde einen Fall, in dem Helfen unter Geschwistern lohnt.", met: r === 0.5 && r * b > c },
      { text: "Zeige: Trotz Nutzen von mindestens 3 lohnt Helfen nicht.", met: b >= 3 && r * b < c },
      { text: "Zeige, dass Verwandtenselektion bei Nicht-Verwandten nicht wirkt.", met: r === 0 && b >= 1 },
    ];
  },
  draw: (s) => {
    const r = Number(s.r);
    const b = num(s, "nutzen", 1);
    const c = num(s, "kosten", 1);
    const rb = r * b;
    const tilt = Math.max(-14, Math.min(14, (c - rb) * 10));
    const scene = `<g transform="translate(215 110)">
      <path d="M-10 90h20l-10-80z" fill="${P.line}"/>
      <g transform="rotate(${tilt.toFixed(1)})">
        <line x1="-150" y1="0" x2="150" y2="0" stroke="${P.ink}" stroke-width="5"/>
        <path d="M-150 0l-30 40h60z" fill="${P.green}" fill-opacity=".25" stroke="${P.green}" stroke-width="2"/>
        <path d="M150 0l-30 40h60z" fill="${P.red}" fill-opacity=".25" stroke="${P.red}" stroke-width="2"/>
        ${tx(-150, 32, `r · B = ${fmtDe(rb, 2)}`, "lbl small strong")}${tx(150, 32, `C = ${fmtDe(c, 1)}`, "lbl small strong")}
      </g></g>
      ${tx(215, 196, rb > c ? "Helfen erhöht die Gesamtfitness" : rb === c ? "Gleichstand" : "Helfen senkt die Gesamtfitness", "lbl small strong")}
      ${tx(65, 22, "Nutzen für Verwandte", "lbl tiny strong")}${tx(365, 22, "Kosten für den Helfer", "lbl tiny strong")}`;
    return labSvg("hamilton", "Waage der Verwandtenselektion", "Nutzen und Kosten in Nachkommen; r ist die Wahrscheinlichkeit gemeinsamer Allele.", scene, [
      ["r · B (gewichteter Nutzen, 4 = voll)", (rb / 4) * 100, P.green],
      ["C (Kosten, 4 = voll)", (c / 4) * 100, P.red],
    ], "");
  },
  readout: (s) => {
    const r = Number(s.r);
    const b = num(s, "nutzen", 1);
    const c = num(s, "kosten", 1);
    const rb = r * b;
    return `r · B = ${fmtDe(r, 3)} · ${fmtDe(b)} = ${fmtDe(rb, 2)} gegenüber C = ${fmtDe(c, 1)}: ${rb > c ? "Altruismus wird durch Verwandtenselektion begünstigt." : r === 0 ? "Ohne Verwandtschaft bringt Helfen keine indirekte Fitness; nur Gegenseitigkeit könnte es erklären." : "Die Kosten überwiegen; Helfen wird nicht begünstigt."}`;
  },
};

/* ------------------------------------------------------------------ optimal */

const TRAVEL: Record<string, number> = { kurz: 2, lang: 8 };
export const gain = (t: number) => 10 * (1 - Math.exp(-t / 3));
export const rate = (t: number, travel: number) => gain(t) / (t + travel);
export const bestTime = (travel: number) => {
  let best = 1;
  for (let t = 1; t <= 10; t++) if (rate(t, travel) > rate(best, travel)) best = t;
  return best;
};

export const optimal: LabDef = {
  title: "Optimale Verweildauer am Futterplatz",
  prompt: "Ein Vogel sammelt Insekten an einem Busch; je länger er bleibt, desto weniger findet er. Wähle Verweildauer und Weg zum nächsten Busch.",
  init: () => ({ verweildauer: 1, weg: "kurz" }),
  controls: () => [
    range("verweildauer", "Verweildauer am Busch", 1, 10, 1, (v) => `${fmtDe(v)} min`),
    choice("weg", "Weg zum nächsten Busch", [
      ["kurz", "kurz (2 min)"],
      ["lang", "lang (8 min)"],
    ]),
  ],
  goals: (s) => {
    const t = num(s, "verweildauer", 1);
    const travel = TRAVEL[String(s.weg)] ?? 2;
    return [
      { text: "Finde die beste Verweildauer bei kurzem Weg.", met: s.weg === "kurz" && t === bestTime(2) },
      { text: "Finde die beste Verweildauer bei langem Weg.", met: s.weg === "lang" && t === bestTime(8) },
      { text: "Zeige, dass zu langes Bleiben den Gewinn pro Zeit deutlich senkt.", met: rate(t, travel) < 0.8 * rate(bestTime(travel), travel) && t > bestTime(travel) },
    ];
  },
  draw: (s) => {
    const t = num(s, "verweildauer", 1);
    const travel = TRAVEL[String(s.weg)] ?? 2;
    const x0 = 140;
    const sx = 26;
    const sy = 16;
    const curve = Array.from({ length: 41 }, (_, i) => {
      const tt = i / 4;
      return `${(x0 + tt * sx).toFixed(1)},${(180 - gain(tt) * sy).toFixed(1)}`;
    }).join(" ");
    const px = x0 + t * sx;
    const py = 180 - gain(t) * sy;
    const scene = `<line x1="20" y1="180" x2="410" y2="180" stroke="${P.line}" stroke-width="2"/><line x1="${x0}" y1="10" x2="${x0}" y2="180" stroke="${P.line}" stroke-width="2"/>
      <polyline class="lab-curve" points="${curve}" fill="none" stroke="${P.green}" stroke-width="3.5"/>
      <line x1="${x0 - travel * sx}" y1="180" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${P.amber}" stroke-width="3"/>
      <circle cx="${x0 - travel * sx}" cy="180" r="5" fill="${P.amber}"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="${P.amber}"/>
      ${tx(x0 - (travel * sx) / 2, 198, "Weg", "lbl tiny")}${tx(300, 198, "Zeit am Busch", "lbl tiny")}${tx(x0 + 6, 22, "Energie", "lbl tiny", "start")}
      ${tx(20, 40, "Je steiler die orange Linie,", "lbl tiny", "start")}${tx(20, 56, "desto mehr Energie pro Minute.", "lbl tiny", "start")}`;
    const relative = (rate(t, travel) / rate(bestTime(travel), travel)) * 100;
    return labSvg("optimal", "Energiegewinn und Zeitaufwand", "Modell: Gewinn steigt mit sinkendem Zuwachs; der Weg kostet Zeit ohne Gewinn.", scene, [
      ["Energie pro Minute (Optimum = 100 %)", relative, P.amber],
      ["Anteil der Zeit am Busch", (t / (t + travel)) * 100, P.green],
    ]);
  },
  readout: (s) => {
    const t = num(s, "verweildauer", 1);
    const travel = TRAVEL[String(s.weg)] ?? 2;
    const best = bestTime(travel);
    return `Bei ${t} min am Busch und ${travel} min Weg gewinnt der Vogel ${fmtDe(rate(t, travel), 2)} Energieeinheiten pro Minute. ${t === best ? "Das ist für diesen Weg das Optimum." : t < best ? "Er verlässt den Busch zu früh und verliert zu viel Zeit auf dem Weg." : "Er bleibt zu lange, obwohl der Busch kaum noch etwas hergibt."} Bei längerem Weg lohnt längeres Bleiben.`;
  },
};

/* --------------------------------------------------------------- aggression */

export function escalation(state: LabState): number {
  if (state.groesse !== "gleich") return 1;
  const v = num(state, "ressource", 2);
  if (v <= 2) return 2;
  if (v <= 4) return 3;
  return 4;
}

const STAGES = ["Drohen", "Parallelmarsch", "Kommentkampf", "Beschädigungskampf"];
const RISK = [5, 10, 25, 80];

export const aggression: LabDef = {
  title: "Eskalation eines Rivalenkampfes",
  prompt: "Lege den Wert der umkämpften Ressource und den Größenunterschied der Rivalen fest. Bis zu welcher Stufe eskaliert der Kampf?",
  init: () => ({ ressource: 2, groesse: "gleich" }),
  controls: () => [
    range("ressource", "Wert der Ressource", 1, 5, 1, (v) => fmtDe(v)),
    choice("groesse", "Rivale ist", [
      ["kleiner", "deutlich kleiner"],
      ["gleich", "gleich groß"],
      ["groesser", "deutlich größer"],
    ]),
  ],
  goals: (s) => [
    { text: "Beende den Konflikt schon beim Drohen.", met: escalation(s) === 1 },
    { text: "Führe zu einem Kommentkampf.", met: escalation(s) === 3 },
    { text: "Zeige, wann ein Beschädigungskampf eintritt.", met: escalation(s) === 4 },
  ],
  draw: (s) => {
    const stage = escalation(s);
    const rivalScale = s.groesse === "kleiner" ? 0.7 : s.groesse === "groesser" ? 1.25 : 1;
    const deer = (x: number, scale: number, flip: boolean, color: string) =>
      `<g transform="translate(${x} 120) scale(${flip ? -scale : scale} ${scale})"><path d="M-34 0h52l10-22-6-4-10 16h-40c-8 0-12 6-12 10zM-30 0v30M-18 0v30M8 0v30M16 0v30" fill="${color}" fill-opacity=".3" stroke="${color}" stroke-width="3" stroke-linejoin="round"/><path d="M26-24l8-24M30-36l12-6M34-48l-6-10M34-48l10-4" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/></g>`;
    const ladder = STAGES.map((name, i) => {
      const active = i + 1 <= stage;
      return `<rect x="290" y="${170 - i * 40}" width="136" height="32" rx="8" fill="${active ? [P.green, P.amber, P.purple, P.red][i] : "var(--surface)"}" fill-opacity="${active ? 0.3 : 1}" stroke="${active ? [P.green, P.amber, P.purple, P.red][i] : P.line}" stroke-width="${i + 1 === stage ? 3 : 1.5}"/>${tx(358, 191 - i * 40, name, i + 1 === stage ? "lbl tiny strong" : "lbl tiny")}`;
    }).join("");
    const scene = `${deer(80, 1, false, P.earth)}${deer(210, rivalScale, true, P.wood)}${stage >= 3 ? `<path class="lab-flow" d="M120 90h50" stroke="${P.red}" stroke-width="3"/>` : ""}${ladder}`;
    return labSvg("aggression", "Kosten und Nutzen eines Kampfes", "Modellannahme: Rivalen eskalieren nur, solange keiner deutlich überlegen ist und der Nutzen die Kosten rechtfertigt.", scene, [
      ["Eskalationsstufe", stage * 25, P.purple],
      ["Verletzungsrisiko", RISK[stage - 1], P.red],
    ]);
  },
  readout: (s) => {
    const stage = escalation(s);
    const texts = [
      "Ein deutlicher Größenunterschied ist schon beim Imponieren erkennbar: Der Unterlegene zieht sich zurück, bevor Kosten entstehen.",
      "Bei geringem Ressourcenwert und gleicher Größe reicht der Parallelmarsch; ein Kampf lohnt sich nicht.",
      "Gleich starke Rivalen und ein wertvolles Gut: Im Kommentkampf messen sie ihre Kräfte nach Regeln mit begrenztem Risiko.",
      "Nur bei höchstem Ressourcenwert und Gleichstand kann sich das hohe Risiko eines Beschädigungskampfes lohnen.",
    ];
    return texts[stage - 1];
  },
};
