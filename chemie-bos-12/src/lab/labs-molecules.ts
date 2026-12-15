import {
  ALCOHOL_BOILING,
  ALKANE_BOILING,
  ALKANE_NAMES,
  STEMS,
  alcoholMass,
  alcoholName,
  alcoholSolubilityText,
  alkaneMass,
  deltaEN,
  hydrocarbonName,
  sub,
  vseprShape,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { choice, goal, range, read, state } from "./kit";
import { Plot, arrow, circle, infoBox, line, open, path, polygon, polyline, rect, text } from "./svg";

/**
 * Labs of LB 4 (Molekulare Stoffe und Elektronenpaarbindung) and the
 * representation lab of LB 1.
 */

// ─── Darstellungsformen (LB 1) ──────────────────────────────────────────

const ALCOHOLS = ["Methanol", "Ethanol", "Propan-1-ol"];
const FORMS = ["Summenformel", "Valenzstrichformel", "Keilstrichformel", "Skelettformel"];
const FORM_MEANING = [
  "Art und Anzahl der Atome, aber nicht ihre Verknüpfung",
  "alle Bindungen und freien Elektronenpaare, in die Ebene gezeichnet",
  "räumlicher Bau: Keil zeigt nach vorn, gestrichelter Keil nach hinten",
  "C-Atome an Ecken und Enden, H an C weggelassen, O und H der OH-Gruppe ausgeschrieben",
];

function valenceDrawing(n: number): string {
  let out = "";
  const x0 = 140;
  const y = 170;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 70;
    out += text(x, y + 6, "C", "lab-text-big", "middle");
    out += line(x, y - 12, x, y - 34, "lab-bond") + text(x, y - 40, "H", "lab-text", "middle");
    out += line(x, y + 12, x, y + 34, "lab-bond") + text(x, y + 52, "H", "lab-text", "middle");
    if (i > 0) out += line(x - 58, y, x - 12, y, "lab-bond");
  }
  out += line(x0 - 12, y, x0 - 40, y, "lab-bond") + text(x0 - 50, y + 6, "H", "lab-text", "middle");
  const xo = x0 + n * 70;
  out += line(xo - 58, y, xo - 12, y, "lab-bond") + text(xo, y + 6, "O", "lab-text-big", "middle");
  // Two lone pairs at oxygen as short bars above and below.
  out += line(xo - 8, y - 18, xo + 8, y - 18, "lab-bond") + line(xo - 8, y + 20, xo + 8, y + 20, "lab-bond");
  out += line(xo + 12, y, xo + 40, y, "lab-bond") + text(xo + 50, y + 6, "H", "lab-text", "middle");
  return out;
}

function wedgeDrawing(n: number): string {
  const cx = 260;
  const cy = 170;
  let out = text(cx, cy + 6, "C", "lab-text-big", "middle");
  out += line(cx + 12, cy, cx + 70, cy, "lab-bond") + text(cx + 86, cy + 6, "OH", "lab-text-big", "start");
  const left = n === 1 ? "H" : n === 2 ? "H₃C" : "H₃C–CH₂";
  out += line(cx - 12, cy - 4, cx - 54, cy - 40, "lab-bond") + text(cx - 60, cy - 44, left, "lab-text", "end");
  out += polygon([{ x: cx - 6, y: cy + 12 }, { x: cx - 44, y: cy + 58 }, { x: cx - 30, y: cy + 64 }], "lab-axis-fill") + text(cx - 46, cy + 84, "H", "lab-text", "middle");
  for (let k = 1; k <= 5; k++) out += line(cx + 4 + k * 4, cy + 10 + k * 9, cx + 12 + k * 6, cy + 10 + k * 8, "lab-bond");
  out += text(cx + 50, cy + 84, "H", "lab-text", "middle");
  return out + text(cx, 300, "Keil: zum Betrachter · gestrichelt: vom Betrachter weg", "lab-text-small", "middle");
}

function skeletonDrawing(n: number): string {
  const points = Array.from({ length: n + 1 }, (_, i) => ({ x: 170 + i * 60, y: i % 2 === 0 ? 190 : 150 }));
  const chain = polyline(points, "lab-bond");
  const last = points[points.length - 1];
  return chain + rect(last.x - 4, last.y - 20, 50, 28, "lab-box", 'rx="6"') + text(last.x + 20, last.y, "OH", "lab-text-big", "middle") +
    points.slice(0, n).map((p) => circle(p.x, p.y, 4, "lab-ink")).join("") +
    text(260, 280, "Jede Ecke und jedes Ende ohne Beschriftung ist ein C-Atom.", "lab-text-small", "middle");
}

export const darstellungLab: LabDefinition = {
  kind: "darstellung",
  title: "Ein Molekül, vier Darstellungen",
  intro: "Wähle einen Alkohol und eine Darstellungsform. Vergleiche, welche Information jede Form zeigt und welche sie weglässt.",
  params: [choice("molecule", "Molekül", ALCOHOLS), choice("form", "Darstellung", FORMS)],
  readouts: [
    read("shows", "Diese Form zeigt", (v) => FORM_MEANING[v.form]),
    read("formula", "Summenformel", (v) => `C${sub(v.molecule + 1)}H${sub(2 * (v.molecule + 1) + 2)}O`),
  ],
  goals: [
    goal("g-valence", "Zeige die Valenzstrichformel von Ethanol mit den freien Elektronenpaaren", (v) => v.molecule === 1 && v.form === 1),
    goal("g-skeleton", "Zeige die Skelettformel von Propan-1-ol", (v) => v.molecule === 2 && v.form === 3),
    goal("g-wedge", "Zeige den räumlichen Bau von Methanol", (v) => v.molecule === 0 && v.form === 2),
  ],
  view: {
    render: (v) => {
      const n = v.molecule + 1;
      let body = "";
      if (v.form === 0) body = rect(170, 140, 180, 60, "lab-box", 'rx="12"') + text(260, 180, `C${sub(n)}H${sub(2 * n + 2)}O`, "lab-text-big", "middle") + text(260, 240, "Welche Atome sind wie verbunden? Das zeigt die Summenformel nicht.", "lab-text-small", "middle");
      if (v.form === 1) body = valenceDrawing(n);
      if (v.form === 2) body = wedgeDrawing(n);
      if (v.form === 3) body = skeletonDrawing(n);
      return open(`${ALCOHOLS[v.molecule]} als ${FORMS[v.form]}`) + text(260, 40, `${ALCOHOLS[v.molecule]} · ${FORMS[v.form]}`, "lab-text", "middle") + body + "</svg>";
    },
  },
};

// ─── Elektronenpaarbindung ──────────────────────────────────────────────

const DIATOMICS = [
  { formula: "H₂", a: "H", b: "H", va: 1, vb: 1 },
  { formula: "Cl₂", a: "Cl", b: "Cl", va: 7, vb: 7 },
  { formula: "O₂", a: "O", b: "O", va: 6, vb: 6 },
  { formula: "N₂", a: "N", b: "N", va: 5, vb: 5 },
  { formula: "HCl", a: "H", b: "Cl", va: 1, vb: 7 },
];
const target = (valence: number) => (valence === 1 ? 2 : 8);
const around = (valence: number, pairs: number) => valence + pairs;

function octetOk(v: LabValues): boolean {
  const m = DIATOMICS[v.molecule];
  return around(m.va, v.pairs) === target(m.va) && around(m.vb, v.pairs) === target(m.vb);
}

export const bindungLab: LabDefinition = {
  kind: "bindungsbaukasten",
  title: "Gemeinsame Elektronenpaare und Edelgasregel",
  intro: "Wähle ein Molekül und stelle ein, wie viele Elektronenpaare die beiden Atome gemeinsam nutzen. Gemeinsame Elektronen zählen für beide Atome.",
  params: [
    choice("molecule", "Molekül", DIATOMICS.map((m) => m.formula)),
    range("pairs", "Bindende Elektronenpaare", 1, 3, 1, 1),
  ],
  readouts: [
    read("electrons", "Elektronen um jedes Atom", (v) => {
      const m = DIATOMICS[v.molecule];
      return `${m.a}: ${Math.max(0, around(m.va, v.pairs))} · ${m.b}: ${Math.max(0, around(m.vb, v.pairs))}`;
    }),
    read("bond", "Bindung", (v) => ["Einfachbindung", "Doppelbindung", "Dreifachbindung"][v.pairs - 1]),
    read("rule", "Edelgasregel", (v) => {
      const m = DIATOMICS[v.molecule];
      if (v.pairs > Math.min(m.va, m.vb, 8 - m.va, 8 - m.vb) && (m.va === 1 || m.vb === 1)) return "unmöglich: Ein H-Atom bildet nur eine Bindung.";
      return octetOk(v) ? "erfüllt: Beide Atome erreichen Edelgaskonfiguration." : "nicht erfüllt";
    }),
  ],
  goals: [
    goal("g-o2", "Gib beiden Sauerstoff-Atomen Edelgaskonfiguration", (v) => v.molecule === 2 && octetOk(v)),
    goal("g-n2", "Gib beiden Stickstoff-Atomen Edelgaskonfiguration", (v) => v.molecule === 3 && octetOk(v)),
    goal("g-n2-short", "Zeige, dass beim Stickstoff eine Doppelbindung nicht reicht", (v) => v.molecule === 3 && v.pairs === 2),
  ],
  view: {
    render: (v) => {
      const m = DIATOMICS[v.molecule];
      const ok = octetOk(v);
      let out = open(`${m.formula} mit ${v.pairs} gemeinsamen Elektronenpaaren`);
      out += circle(190, 160, 70, "lab-orbit-fill") + circle(330, 160, 70, "lab-orbit-fill");
      out += text(190, 168, m.a, "lab-text-big", "middle") + text(330, 168, m.b, "lab-text-big", "middle");
      for (let p = 0; p < v.pairs; p++) {
        const y = 160 + (p - (v.pairs - 1) / 2) * 24;
        out += circle(252, y, 6, "lab-electron") + circle(268, y, 6, "lab-electron");
      }
      const lone = (valence: number, cx: number, side: number) => {
        const free = Math.max(0, valence - v.pairs);
        let s = "";
        const spots = [[cx + side * 44, 120], [cx + side * 44, 200], [cx + side * 62, 160], [cx, 104]];
        for (let k = 0; k < free; k++) {
          const [x, y] = spots[Math.floor(k / 2)] ?? [cx, 216];
          s += circle(x + (k % 2) * 12 - 6, y, 5, "lab-fill-a-strong");
        }
        return s;
      };
      out += lone(m.va, 190, -1) + lone(m.vb, 330, 1);
      out += text(260, 290, ok ? "Edelgasregel erfüllt" : "Zähle die Elektronen um jedes Atom: gemeinsame zählen doppelt.", ok ? "lab-text-ok" : "lab-text-small", "middle");
      out += text(260, 318, "gelb: gemeinsame Elektronen · blau: nichtbindende Elektronen", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Valenzstrichformeln ────────────────────────────────────────────────

const SPECIES = [
  { formula: "H₂O", centre: "O", valence: 6, total: 8, bonds: 2, lone: 2, ligands: ["H", "H"], charge: 0 },
  { formula: "NH₃", centre: "N", valence: 5, total: 8, bonds: 3, lone: 1, ligands: ["H", "H", "H"], charge: 0 },
  { formula: "CO₂", centre: "C", valence: 4, total: 16, bonds: 4, lone: 0, ligands: ["O", "O"], charge: 0 },
  { formula: "H₃O⁺", centre: "O", valence: 6, total: 8, bonds: 3, lone: 1, ligands: ["H", "H", "H"], charge: 1 },
  { formula: "NH₄⁺", centre: "N", valence: 5, total: 8, bonds: 4, lone: 0, ligands: ["H", "H", "H", "H"], charge: 1 },
];

export const valenzstrichLab: LabDefinition = {
  kind: "valenzstrich",
  title: "Valenzstrichformeln über die Gesamtvalenzelektronen",
  intro: "Zähle die Valenzelektronen aller Atome (bei Ionen Ladung berücksichtigen). Stelle dann ein, wie viele Bindungsstriche vom Zentralatom ausgehen, bis jedes Atom die Edelgasregel erfüllt.",
  params: [
    choice("species", "Teilchen", SPECIES.map((s) => s.formula)),
    range("bonds", "Bindungsstriche am Zentralatom", 1, 4, 1, 1),
  ],
  readouts: [
    read("total", "Gesamtvalenzelektronen", (v) => SPECIES[v.species].total, "", 0),
    read("pairs", "Elektronenpaare (Striche)", (v) => SPECIES[v.species].total / 2, "", 0),
    read("centre", "Elektronen um das Zentralatom", (v) => 2 * v.bonds + 2 * SPECIES[v.species].lone, "", 0),
    read("charge", "Formalladung am Zentralatom", (v) => {
      const s = SPECIES[v.species];
      if (v.bonds !== s.bonds) return "erst bei richtiger Formel bestimmbar";
      const fc = s.valence - 2 * s.lone - s.bonds;
      return fc === 0 ? "0" : `+${fc}`;
    }),
  ],
  goals: [
    goal("g-co2", "Zeichne Kohlenstoffdioxid mit zwei Doppelbindungen", (v) => v.species === 2 && v.bonds === 4),
    goal("g-h3o", "Zeichne das Oxonium-Ion und finde die Formalladung", (v) => v.species === 3 && v.bonds === 3),
    goal("g-nh3", "Zeichne Ammoniak mit seinem freien Elektronenpaar", (v) => v.species === 1 && v.bonds === 3),
  ],
  view: {
    render: (v) => {
      const s = SPECIES[v.species];
      const right = v.bonds === s.bonds;
      const cx = 200;
      const cy = 180;
      // Fixed directions per species so the formula looks like the familiar one.
      const angles: Record<string, number[]> = {
        "H₂O": [150, 30], "NH₃": [160, 20, 90], "CO₂": [180, 0], "H₃O⁺": [160, 20, 90], "NH₄⁺": [180, 0, 90, 270],
      };
      const dirs = angles[s.formula];
      const pairBar = (x: number, y: number, deg: number) => {
        const r = (deg * Math.PI) / 180;
        const dx = 8 * Math.sin(r);
        const dy = -8 * Math.cos(r);
        return line(x - dx, y - dy, x + dx, y + dy, "lab-bond");
      };
      let out = open(`Valenzstrichformel ${s.formula}`);
      out += text(cx, cy + 9, s.centre, "lab-text-big", "middle");
      s.ligands.forEach((ligand, i) => {
        const r = (dirs[i] * Math.PI) / 180;
        const x = cx + 84 * Math.cos(r);
        const y = cy + 84 * Math.sin(r);
        const lines = s.centre === "C" ? (i === 0 ? Math.ceil(v.bonds / 2) : Math.floor(v.bonds / 2)) : i < v.bonds ? 1 : 0;
        for (let k = 0; k < lines; k++) {
          const off = (k - (lines - 1) / 2) * 8;
          const nx = -Math.sin(r) * off;
          const ny = Math.cos(r) * off;
          out += line(cx + 22 * Math.cos(r) + nx, cy + 22 * Math.sin(r) + ny, x - 18 * Math.cos(r) + nx, y - 18 * Math.sin(r) + ny, "lab-bond");
        }
        out += text(x, y + 8, ligand, "lab-text-big", "middle");
        if (ligand === "O") {
          // An O atom with a double bond keeps two free pairs, otherwise three.
          const freePairs = lines >= 2 ? 2 : 3;
          const outward = dirs[i];
          for (let k = 0; k < freePairs; k++) {
            const d = outward + (k - (freePairs - 1) / 2) * 70;
            const rr = (d * Math.PI) / 180;
            out += pairBar(x + 22 * Math.cos(rr), y + 22 * Math.sin(rr) - 2, d + 90);
          }
        }
      });
      for (let k = 0; k < s.lone; k++) {
        const d = s.lone === 1 ? 270 : 240 + k * 60;
        const r = (d * Math.PI) / 180;
        out += pairBar(cx + 24 * Math.cos(r), cy + 24 * Math.sin(r), d + 90);
      }
      if (right && s.charge) out += circle(cx + 22, cy - 26, 11, "lab-fill-b-strong") + text(cx + 22, cy - 21, "+", "lab-text", "middle");
      out += infoBox(340, 70, [
        [`${s.total} Valenzelektronen`, "lab-text"],
        [`= ${s.total / 2} Elektronenpaare`, "lab-text"],
        [right ? "Edelgasregel erfüllt" : "noch nicht stimmig", right ? "lab-text-ok" : "lab-text-bad"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Anorganische Moleküle benennen ─────────────────────────────────────

const FIRST = [
  { symbol: "C", name: "Kohlenstoff" },
  { symbol: "N", name: "Stickstoff" },
  { symbol: "S", name: "Schwefel" },
  { symbol: "P", name: "Phosphor" },
];
const SECOND = [
  { symbol: "O", stem: "oxid" },
  { symbol: "Cl", stem: "chlorid" },
];
const NUMBERS = ["", "mono", "di", "tri", "tetra", "penta"];
const KNOWN = new Set(["C1O1", "C1O2", "N1O1", "N1O2", "N2O1", "N2O4", "N2O5", "S1O2", "S1O3", "P1Cl3", "P1Cl5", "C1Cl4", "S1Cl2"]);

export function inorganicName(a: number, countA: number, b: number, countB: number): string {
  const first = (countA > 1 ? NUMBERS[countA] : "") + (countA > 1 ? FIRST[a].name.toLowerCase() : FIRST[a].name);
  const name = first + NUMBERS[countB] + SECOND[b].stem;
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export const nomenklaturLab: LabDefinition = {
  kind: "nomenklatur-anorganisch",
  title: "Anorganische Moleküle benennen",
  intro: "Baue ein Molekül aus zwei Nichtmetallen. Griechische Zahlwörter geben die Anzahl an; beim ersten Element entfällt „mono“.",
  params: [
    choice("a", "Erstes Element", FIRST.map((f) => f.name)),
    range("countA", "Anzahl", 1, 2, 1, 1),
    choice("b", "Zweites Element", ["Sauerstoff (…oxid)", "Chlor (…chlorid)"]),
    range("countB", "Anzahl", 1, 5, 1, 1),
  ],
  readouts: [
    read("formula", "Formel", (v) => `${FIRST[v.a].symbol}${sub(v.countA)}${SECOND[v.b].symbol}${sub(v.countB)}`),
    read("name", "Systematischer Name", (v) => inorganicName(v.a, v.countA, v.b, v.countB)),
    read("known", "Bekanntes Molekül?", (v) =>
      KNOWN.has(`${FIRST[v.a].symbol}${v.countA}${SECOND[v.b].symbol}${v.countB}`) ? "ja" : "Im Unterricht kommt dieses Molekül nicht vor."),
  ],
  goals: [
    goal("g-n2o", "Baue Distickstoffmonooxid (Lachgas)", (v) => v.a === 1 && v.countA === 2 && v.b === 0 && v.countB === 1),
    goal("g-so3", "Baue Schwefeltrioxid", (v) => v.a === 2 && v.countA === 1 && v.b === 0 && v.countB === 3),
    goal("g-pcl5", "Baue Phosphorpentachlorid", (v) => v.a === 3 && v.countA === 1 && v.b === 1 && v.countB === 5),
  ],
  view: {
    render: (v) => {
      let out = open(`Molekül ${inorganicName(v.a, v.countA, v.b, v.countB)}`);
      const cls = (s: string) => `lab-atom-${s.toLowerCase()}`;
      const centres = Array.from({ length: v.countA }, (_, i) => ({ x: v.countA === 1 ? 260 : 220 + i * 80, y: 180 }));
      if (v.countA === 2) out += line(centres[0].x, 180, centres[1].x, 180, "lab-bond");
      for (let i = 0; i < v.countB; i++) {
        const c = centres[i % v.countA];
        const share = Math.ceil(v.countB / v.countA);
        const k = Math.floor(i / v.countA);
        const base = v.countA === 1 ? -90 : i % 2 === 0 ? 180 : 0;
        const spread = v.countA === 1 ? 360 / v.countB : 70;
        const deg = v.countA === 1 ? base + k * spread : base + (k - (share - 1) / 2) * spread;
        const r = (deg * Math.PI) / 180;
        const x = c.x + 70 * Math.cos(r);
        const y = c.y + 70 * Math.sin(r);
        out += line(c.x, c.y, x, y, "lab-bond") + circle(x, y, 20, cls(SECOND[v.b].symbol)) + text(x, y + 5, SECOND[v.b].symbol, "lab-atom-label", "middle");
      }
      for (const c of centres) out += circle(c.x, c.y, 24, cls(FIRST[v.a].symbol)) + text(c.x, c.y + 5, FIRST[v.a].symbol, "lab-atom-label", "middle");
      out += text(260, 60, inorganicName(v.a, v.countA, v.b, v.countB), "lab-text-big", "middle");
      out += text(260, 300, "Zahlwörter: mono 1 · di 2 · tri 3 · tetra 4 · penta 5", "lab-text-small", "middle");
      out += text(260, 322, "Verknüpfung schematisch", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Kohlenwasserstoffe benennen ────────────────────────────────────────

const BOND_TYPES = ["nur Einfachbindungen (Alkan)", "eine C=C-Doppelbindung (Alken)", "eine C≡C-Dreifachbindung (Alkin)"];

export const kwLab: LabDefinition = {
  kind: "kw-baukasten",
  title: "Alkane, Alkene und Alkine nach IUPAC",
  intro: "Verlängere die Kette und setze eine Mehrfachbindung. Die Kette wird so nummeriert, dass die Mehrfachbindung den kleinsten Lokanten bekommt.",
  params: [
    range("n", "C-Atome in der Kette", 1, 8, 1, 1),
    choice("bond", "Bindungsart", BOND_TYPES),
    { ...range("pos", "Mehrfachbindung beginnt an C", 1, 7, 1, 1), showIf: (v) => v.bond > 0 },
  ],
  readouts: [
    read("name", "Name", (v) => hydrocarbonName(v.n, (v.bond + 1) as 1 | 2 | 3, v.pos).name),
    read("formula", "Summenformel", (v) => hydrocarbonName(v.n, (v.bond + 1) as 1 | 2 | 3, v.pos).formula),
    read("general", "Allgemeine Formel", (v) => ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂"][v.bond]),
  ],
  goals: [
    goal("g-hexan", "Baue Hexan", (v) => v.n === 6 && v.bond === 0),
    goal("g-but2en", "Baue But-2-en", (v) => v.n === 4 && v.bond === 1 && v.pos === 2),
    goal("g-propin", "Baue Propin", (v) => v.n === 3 && v.bond === 2 && v.pos <= 2),
  ],
  view: {
    render: (v) => {
      const result = hydrocarbonName(v.n, (v.bond + 1) as 1 | 2 | 3, v.pos);
      const points = Array.from({ length: v.n }, (_, i) => ({ x: 260 - ((v.n - 1) * 50) / 2 + i * 50, y: i % 2 === 0 ? 180 : 140 }));
      let out = open(`Kohlenstoffkette: ${result.name}`);
      out += polyline(points, "lab-bond");
      if (v.bond > 0 && result.valid) {
        const a = points[v.pos - 1];
        const b = points[v.pos];
        for (let k = 1; k <= v.bond; k++) {
          const off = k * 6;
          out += line(a.x, a.y + off, b.x, b.y + off, "lab-side-a");
        }
      }
      points.forEach((p, i) => {
        out += circle(p.x, p.y, 13, "lab-atom-c") + text(p.x, p.y + 4, String(i + 1), "lab-atom-label", "middle");
      });
      out += text(260, 60, result.name, result.valid ? "lab-text-big" : "lab-text-bad", "middle");
      out += text(260, 90, result.formula, "lab-text", "middle");
      out += text(260, 300, "Ziffern: Nummern der C-Atome · H-Atome sind weggelassen", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Alkohole ───────────────────────────────────────────────────────────

function condensed(n: number, pos: number): string {
  if (n === 1) return "CH₃OH";
  return Array.from({ length: n }, (_, i) => {
    const c = i + 1;
    const terminal = c === 1 || c === n;
    const h = terminal ? 3 : 2;
    if (c !== pos) return `CH${sub(h)}`;
    return terminal ? `CH${sub(h - 1)}OH` : "CH(OH)";
  }).join("–");
}

export const alkoholLab: LabDefinition = {
  kind: "alkohol-baukasten",
  title: "Alkohole: Hydroxygruppe und Name",
  intro: "Wähle die Kettenlänge und die Position der Hydroxygruppe. Die Endung -ol zeigt die funktionelle Gruppe, die Zahl davor ihre Position.",
  params: [range("n", "C-Atome", 1, 6, 1, 1), range("pos", "Hydroxygruppe an C", 1, 6, 1, 1)],
  readouts: [
    read("name", "Name", (v) => (v.pos > v.n ? "Position außerhalb der Kette" : alcoholName(v.n, v.pos))),
    read("condensed", "Halbstrukturformel", (v) => (v.pos > v.n ? "–" : condensed(v.n, v.pos))),
    read("formula", "Summenformel", (v) => `C${sub(v.n)}H${sub(2 * v.n + 2)}O`),
  ],
  goals: [
    goal("g-ethanol", "Baue Ethanol (Trinkalkohol)", (v) => v.n === 2 && v.pos <= 2),
    goal("g-propan2ol", "Baue Propan-2-ol (Isopropanol, Desinfektionsmittel)", (v) => v.n === 3 && v.pos === 2),
    goal("g-butan1ol", "Baue Butan-1-ol", (v) => v.n === 4 && (v.pos === 1 || v.pos === 4)),
  ],
  view: {
    render: (v) => {
      const valid = v.pos <= v.n;
      const points = Array.from({ length: v.n }, (_, i) => ({ x: 260 - ((v.n - 1) * 56) / 2 + i * 56, y: i % 2 === 0 ? 190 : 150 }));
      let out = open(`Alkohol mit ${v.n} C-Atomen`);
      if (v.n > 1) out += polyline(points, "lab-bond");
      if (valid) {
        const p = points[v.pos - 1];
        const up = p.y < 170 ? -1 : 1;
        out += line(p.x, p.y, p.x, p.y + up * 50, "lab-bond");
        out += circle(p.x, p.y + up * 62, 15, "lab-atom-o") + text(p.x, p.y + up * 62 + 5, "OH", "lab-atom-label", "middle");
      }
      points.forEach((p, i) => (out += circle(p.x, p.y, 12, "lab-atom-c") + text(p.x, p.y + 4, String(i + 1), "lab-atom-label", "middle")));
      out += text(260, 50, valid ? alcoholName(v.n, v.pos) : "Position außerhalb der Kette", valid ? "lab-text-big" : "lab-text-bad", "middle");
      out += text(260, 310, valid ? condensed(v.n, v.pos) : "", "lab-text", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Elektronenpaarabstoßungsmodell ─────────────────────────────────────

const EXAMPLES: Record<string, string> = {
  "2:0": "CO₂", "3:0": "SO₃", "4:0": "CH₄", "3:1": "NH₃", "2:2": "H₂O", "2:1": "SO₂",
};

export const epaLab: LabDefinition = {
  kind: "epa",
  title: "Elektronenpaarabstoßungsmodell (EPA)",
  intro: "Stelle ein, wie viele Bindungsrichtungen und nichtbindende Elektronenpaare das Zentralatom hat. Mehrfachbindungen zählen als eine Richtung. Die Elektronenpaare stoßen sich ab und nehmen den größtmöglichen Abstand ein.",
  params: [
    range("bonded", "Bindungsrichtungen", 2, 4, 2, 1),
    range("lone", "Nichtbindende Elektronenpaare am Zentralatom", 0, 2, 0, 1),
  ],
  readouts: [
    read("shape", "Molekülgestalt", (v) => vseprShape(v.bonded, v.lone)?.name ?? "mehr als vier Elektronenpaare: über die Edelgasregel hinaus"),
    read("angle", "Bindungswinkel", (v) => {
      const s = vseprShape(v.bonded, v.lone);
      return s ? `etwa ${fmt(s.angle, s.angle % 1 ? 1 : 0)}°` : "–";
    }),
    read("example", "Beispiel", (v) => EXAMPLES[`${v.bonded}:${v.lone}`] ?? "–"),
  ],
  goals: [
    goal("g-tetra", "Baue die Gestalt des Methan-Moleküls", (v) => v.bonded === 4 && v.lone === 0),
    goal("g-pyramid", "Baue die Gestalt des Ammoniak-Moleküls", (v) => v.bonded === 3 && v.lone === 1),
    goal("g-bent", "Baue die Gestalt des Wasser-Moleküls", (v) => v.bonded === 2 && v.lone === 2),
  ],
  view: {
    render: (v) => {
      const shape = vseprShape(v.bonded, v.lone);
      const cx = 220;
      const cy = 180;
      let out = open(`EPA-Modell: ${shape?.name ?? "nicht zulässig"}`);
      const total = v.bonded + v.lone;
      // Directions in the drawing plane: lone pairs on top, bonds spread below.
      const spread = shape ? shape.angle : 109.5;
      const bondAngles: number[] = [];
      if (v.lone === 0 && v.bonded === 2) bondAngles.push(180, 0);
      else if (v.lone === 0 && v.bonded === 3) bondAngles.push(90, 210, 330);
      else if (v.lone === 0 && v.bonded === 4) bondAngles.push(90, 200, 340, 270);
      else {
        for (let i = 0; i < v.bonded; i++) bondAngles.push(90 + (i - (v.bonded - 1) / 2) * (v.bonded === 3 ? 60 : spread));
      }
      bondAngles.forEach((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = cx + 92 * Math.cos(rad);
        const y = cy + 92 * Math.sin(rad);
        const wedge = v.lone === 0 && v.bonded === 4 && i === 2;
        const hashed = v.lone === 0 && v.bonded === 4 && i === 3;
        if (wedge) out += polygon([{ x: cx, y: cy }, { x: x - 6, y: y - 4 }, { x: x + 6, y: y + 4 }], "lab-axis-fill");
        else if (hashed) out += line(cx, cy, x, y, "lab-dashed");
        else out += line(cx, cy, x, y, "lab-bond");
        out += circle(x, y, 14, "lab-atom-h") + text(x, y + 4, "X", "lab-atom-label", "middle");
      });
      for (let k = 0; k < v.lone; k++) {
        const deg = 270 + (k - (v.lone - 1) / 2) * 50;
        const rad = (deg * Math.PI) / 180;
        out += `<ellipse cx="${cx + 48 * Math.cos(rad)}" cy="${cy + 48 * Math.sin(rad)}" rx="16" ry="26" transform="rotate(${deg + 90} ${cx + 48 * Math.cos(rad)} ${cy + 48 * Math.sin(rad)})" class="lab-orbital"/>`;
      }
      out += circle(cx, cy, 20, "lab-atom-n") + text(cx, cy + 5, "Z", "lab-atom-label", "middle");
      out += infoBox(336, 90, [
        [shape ? shape.name : "nicht zulässig", shape ? "lab-text-big" : "lab-text-bad"],
        [shape ? `Winkel ≈ ${fmt(shape.angle, shape.angle % 1 ? 1 : 0)}°` : `${total} Elektronenpaare`, "lab-text"],
        [`Beispiel: ${EXAMPLES[`${v.bonded}:${v.lone}`] ?? "–"}`, "lab-text-small"],
      ]);
      out += text(260, 322, "Z Zentralatom · X Bindungspartner · Ellipse: nichtbindendes Elektronenpaar", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Wasserstrahl und Dipolmoleküle ─────────────────────────────────────

const LIQUIDS = [
  { name: "Wasser", bond: ["O", "H"], shape: "gewinkelt", dipole: true },
  { name: "Ethanol", bond: ["O", "H"], shape: "gewinkelt an der OH-Gruppe", dipole: true },
  { name: "Heptan", bond: ["C", "H"], shape: "Kette aus Tetraedern", dipole: false },
];

export const dipolLab: LabDefinition = {
  kind: "dipol-wasserstrahl",
  title: "Ablenkung eines Flüssigkeitsstrahls",
  intro: "Lass eine Flüssigkeit aus der Bürette laufen und nähere einen elektrisch geladenen Kunststoffstab an. Nur Dipolmoleküle richten sich im Feld aus und werden angezogen.",
  params: [choice("liquid", "Flüssigkeit", LIQUIDS.map((l) => l.name)), state("observed")],
  actions: [{ id: "rod", label: "Geladenen Stab annähern", apply: (v) => ({ ...v, observed: 1 }) }],
  readouts: [
    read("bond", "Bindungspolarität", (v) => {
      const l = LIQUIDS[v.liquid];
      const d = deltaEN(l.bond[0], l.bond[1]);
      return `${l.bond[0]}–${l.bond[1]}: ΔEN = ${fmt(d, 1)} (${d < 0.5 ? "praktisch unpolar" : "polar"})`;
    }),
    read("molecule", "Molekülbau", (v) => LIQUIDS[v.liquid].shape),
    read("stream", "Beobachtung", (v) =>
      v.observed ? (LIQUIDS[v.liquid].dipole ? "Der Strahl wird zum Stab hin abgelenkt." : "Der Strahl fällt gerade nach unten.") : "Stab noch nicht angenähert"),
  ],
  goals: [
    goal("g-water", "Lenke einen Wasserstrahl ab", (v) => v.liquid === 0 && v.observed === 1),
    goal("g-heptane", "Zeige, dass Heptan nicht abgelenkt wird", (v) => v.liquid === 2 && v.observed === 1),
    goal("g-ethanol", "Prüfe Ethanol mit dem Stab", (v) => v.liquid === 1 && v.observed === 1),
  ],
  view: {
    render: (v) => {
      const l = LIQUIDS[v.liquid];
      const bend = v.observed && l.dipole ? (v.liquid === 0 ? 70 : 45) : 0;
      let out = open(`${l.name}-Strahl am geladenen Stab`);
      out += rect(150, 20, 28, 120, "lab-glass") + rect(152, 40, 24, 98, v.liquid === 0 ? "lab-sol-clear" : "lab-sol-yellow");
      out += path(`M164 140 Q164 ${200} ${164 + bend} 310`, "lab-side-a");
      if (v.observed) {
        out += rect(300, 160, 150, 26, "lab-rod-plastic", 'rx="8"');
        for (let i = 0; i < 6; i++) out += text(312 + i * 24, 179, "−", "lab-text", "middle");
      }
      out += infoBox(300, 70, [
        [l.name, "lab-text-big"],
        [l.dipole ? "Dipolmolekül" : "unpolares Molekül", l.dipole ? "lab-text-a" : "lab-text-small"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Siedetemperaturen ──────────────────────────────────────────────────

const BOIL_PLOT = new Plot(0.4, 8.6, -180, 220, { x: 60, y: 30, w: 290, h: 270 });

function seriesName(series: number, n: number): string {
  return series === 0 ? ALKANE_NAMES[n - 1] : n <= 2 ? `${STEMS[n - 1]}anol` : `${STEMS[n - 1]}an-1-ol`;
}

export const siedeLab: LabDefinition = {
  kind: "siedetemperatur",
  title: "Siedetemperaturen und zwischenmolekulare Wechselwirkungen",
  intro: "Vergleiche Alkane und Alkohole mit gleicher Zahl an C-Atomen. Längere Ketten verstärken die London-Wechselwirkungen, die Hydroxygruppe bildet zusätzlich Wasserstoffbrücken.",
  params: [choice("series", "Stoffklasse", ["Alkane", "Alkan-1-ole (Alkohole)"]), range("n", "C-Atome", 1, 8, 1, 1)],
  readouts: [
    read("name", "Stoff", (v) => seriesName(v.series, v.n)),
    read("boil", "Siedetemperatur", (v) => (v.series === 0 ? ALKANE_BOILING : ALCOHOL_BOILING)[v.n - 1], "°C", 0),
    read("mass", "Molare Masse", (v) => (v.series === 0 ? alkaneMass(v.n) : alcoholMass(v.n)), "g/mol", 1),
    read("state", "Bei 20 °C", (v) => ((v.series === 0 ? ALKANE_BOILING : ALCOHOL_BOILING)[v.n - 1] > 20 ? "flüssig" : "gasförmig")),
    read("forces", "Wechselwirkungen", (v) => (v.series === 0 ? "London-Wechselwirkungen" : "London-Wechselwirkungen, Dipol-Dipol-Wechselwirkungen und Wasserstoffbrücken")),
  ],
  goals: [
    goal("g-pentane", "Finde das erste Alkan, das bei 20 °C flüssig ist", (v) => v.series === 0 && v.n === 5),
    goal("g-methanol", "Finde einen Stoff mit nur einem C-Atom, der bei 20 °C flüssig ist", (v) => v.series === 1 && v.n === 1),
    goal("g-above-water", "Finde den ersten Alkohol, der höher siedet als Wasser", (v) => v.series === 1 && v.n === 4),
  ],
  view: {
    render: (v) => {
      let out = open("Siedetemperaturen im Vergleich") + BOIL_PLOT.grid(1, 1, "C-Atome", "ϑ in °C", 50, 50);
      for (let n = 1; n <= 8; n++) {
        const x = BOIL_PLOT.X(n);
        const zero = BOIL_PLOT.Y(0);
        const a = BOIL_PLOT.Y(ALKANE_BOILING[n - 1]);
        const b = BOIL_PLOT.Y(ALCOHOL_BOILING[n - 1]);
        out += rect(x - 13, Math.min(zero, a), 12, Math.abs(zero - a), "lab-bar-a");
        out += rect(x + 1, Math.min(zero, b), 12, Math.abs(zero - b), "lab-bar-b");
        if (n === v.n) {
          const top = v.series === 0 ? a : b;
          out += rect(v.series === 0 ? x - 16 : x - 2, Math.min(zero, top) - 3, 18, Math.abs(zero - top) + 6, "lab-select");
        }
      }
      out += line(BOIL_PLOT.X(0.4), BOIL_PLOT.Y(20), BOIL_PLOT.X(8.6), BOIL_PLOT.Y(20), "lab-curve-dashed");
      out += line(BOIL_PLOT.X(0.4), BOIL_PLOT.Y(100), BOIL_PLOT.X(8.6), BOIL_PLOT.Y(100), "lab-guide");
      out += text(BOIL_PLOT.X(0.5), BOIL_PLOT.Y(20) - 4, "20 °C", "lab-text-small");
      out += text(BOIL_PLOT.X(0.5), BOIL_PLOT.Y(100) - 4, "100 °C (Wasser)", "lab-text-small");
      out += infoBox(390, 70, [
        [seriesName(v.series, v.n), "lab-text"],
        [`${fmt((v.series === 0 ? ALKANE_BOILING : ALCOHOL_BOILING)[v.n - 1], 0)} °C`, "lab-text-big"],
        ["blau: Alkane", "lab-text-a"],
        ["orange: Alkohole", "lab-text-b"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Löslichkeit ────────────────────────────────────────────────────────

function heptaneText(n: number): string {
  return n === 1 ? "begrenzt mischbar: zwei Phasen" : "in jedem Verhältnis mischbar";
}

function mixes(v: LabValues): boolean {
  return v.solvent === 0 ? v.n <= 3 : v.n >= 2;
}

export const loeslichkeitLab: LabDefinition = {
  kind: "loeslichkeit",
  title: "Wechselseitige Löslichkeit von Alkoholen",
  intro: "Gib einen Alkohol zu Wasser oder zu Heptan. Die Hydroxygruppe ist hydrophil, die Alkylkette lipophil; ihr Verhältnis entscheidet über die Löslichkeit.",
  params: [choice("solvent", "Lösungsmittel", ["Wasser (polar)", "Heptan (unpolar)"]), range("n", "C-Atome des Alkan-1-ols", 1, 8, 1, 1)],
  readouts: [
    read("name", "Alkohol", (v) => seriesName(1, v.n)),
    read("solubility", "Löslichkeit bei 20 °C", (v) => (v.solvent === 0 ? alcoholSolubilityText(v.n) : heptaneText(v.n))),
    read("why", "Begründung", (v) =>
      v.solvent === 0
        ? v.n <= 3 ? "Die OH-Gruppe bildet Wasserstoffbrücken zum Wasser; die kurze Kette stört kaum." : "Die lange lipophile Kette überwiegt; Wasserstoffbrücken zum Wasser reichen nicht mehr."
        : v.n === 1 ? "Methanol ist so polar, dass es sich mit dem unpolaren Heptan nur begrenzt mischt." : "Die Alkylkette tritt über London-Wechselwirkungen mit Heptan in Kontakt."),
  ],
  goals: [
    goal("g-butanol", "Finde den ersten Alkohol, der sich nicht mehr in jedem Verhältnis mit Wasser mischt", (v) => v.solvent === 0 && v.n === 4),
    goal("g-octanol", "Zeige einen Alkohol, der in Wasser fast unlöslich ist", (v) => v.solvent === 0 && v.n === 8),
    goal("g-methanol", "Zeige zwei Phasen mit Methanol und Heptan", (v) => v.solvent === 1 && v.n === 1),
  ],
  view: {
    render: (v) => {
      const mix = mixes(v);
      let out = open(`${seriesName(1, v.n)} in ${v.solvent === 0 ? "Wasser" : "Heptan"}`);
      out += path("M200 40 L200 280 Q200 312 232 312 L288 312 Q320 312 320 280 L320 40", "lab-glass");
      if (mix) {
        out += rect(202, 110, 116, 170, v.solvent === 0 ? "lab-sol-clear" : "lab-sol-yellow") + path("M202 280 Q202 310 232 310 L288 310 Q318 310 318 280 Z", v.solvent === 0 ? "lab-sol-clear" : "lab-sol-yellow");
        out += text(260, 200, "eine Phase", "lab-text", "middle");
      } else {
        const alcoholOnTop = v.solvent === 0;
        out += rect(202, 110, 116, 80, alcoholOnTop ? "lab-sol-yellow" : "lab-sol-clear") + rect(202, 190, 116, 90, alcoholOnTop ? "lab-sol-clear" : "lab-sol-yellow");
        out += path("M202 280 Q202 310 232 310 L288 310 Q318 310 318 280 Z", alcoholOnTop ? "lab-sol-clear" : "lab-sol-yellow");
        out += line(202, 190, 318, 190, "lab-side-b") + text(260, 160, "zwei Phasen", "lab-text", "middle");
      }
      // A schematic alcohol molecule: polar head, chain length proportional to n.
      out += circle(400, 90, 12, "lab-atom-o") + text(400, 94, "OH", "lab-atom-label", "middle");
      out += polyline(Array.from({ length: v.n }, (_, i) => ({ x: 400 + (i % 2 ? 12 : -12), y: 112 + i * 22 })), "lab-bond");
      out += text(440, 86, "hydrophil", "lab-text-small", "start") + text(440, 300, "lipophil", "lab-text-small", "middle");
      out += arrow(70, 200, 190, 200, "lab-side-a") + text(70, 186, v.solvent === 0 ? "Wasser" : "Heptan", "lab-text-small", "start");
      return out + "</svg>";
    },
  },
};
