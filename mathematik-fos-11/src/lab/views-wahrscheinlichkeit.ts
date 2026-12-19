import { fmt } from "../exercises/format";
import type { LabValues, Stage6Kind } from "../model/types";
import {
  circle,
  close,
  handle,
  infoBox,
  line,
  open,
  rect,
  text,
  type LabView,
  type Pt,
} from "./svg";

/**
 * Die Laborzeichnungen der Etappe 6 (Grundlagen der Wahrscheinlichkeitsrechnung)
 * und die reinen Modellfunktionen, die die Lektionen, ihre Aufgaben und die
 * Zeichnungen gemeinsam nutzen.
 */

// ─── Modell: Ergebnisraum ───────────────────────────────────────────────────

/** Ein Zufallsexperiment mit roten und blauen Kugeln, ein- oder mehrstufig. */
export interface SampleSpace {
  /** Die Anzahl der Ziehungen. */
  stufen: number;
  /** Die roten und blauen Kugeln in der Urne. */
  rot: number;
  blau: number;
  /** Alle möglichen Farbfolgen, jede Folge von links nach rechts. */
  folgen: string[][];
  /** Die Folgen mit mindestens einer roten Kugel: das Ereignis A. */
  inA: string[][];
}

/**
 * Alle Farbfolgen, die bei `stufen` Ziehungen aus `rot` roten und `blau`
 * blauen Kugeln möglich sind. Eine Folge ist nur möglich, wenn genug Kugeln
 * ihrer Farbe da sind: Aus 1 roten und 2 blauen Kugeln kann (rot; blau; blau)
 * nicht entstehen.
 */
export function sampleSpace(values: LabValues): SampleSpace {
  const stufen = Math.min(3, Math.max(1, Math.round(values.stufen ?? 1)));
  const rot = Math.max(0, Math.round(values.rot ?? 0));
  const blau = Math.max(0, Math.round(values.blau ?? 0));
  const folgen: string[][] = [];
  for (let mask = 0; mask < 2 ** stufen; mask++) {
    const folge: string[] = [];
    let rote = 0;
    let blaue = 0;
    for (let i = 0; i < stufen; i++) {
      if (Math.floor(mask / 2 ** i) % 2 === 0) {
        rote += 1;
        folge.push("r");
      } else {
        blaue += 1;
        folge.push("b");
      }
    }
    if (rote <= rot && blaue <= blau) folgen.push(folge);
  }
  return { stufen, rot, blau, folgen, inA: folgen.filter((folge) => folge.includes("r")) };
}

/** "Ω = {(rot; blau); (rot; rot); …}" — der Ergebnisraum als Text. */
export function omegaText(folgen: string[][]): string {
  if (folgen.length === 0) return "Ω = { }";
  return `Ω = {${folgen.map((folge) => `(${folge.join("; ")})`).join("; ")}}`;
}

/** "A = {(rot; rot); (rot; blau)}" — das Ereignis als Teilmenge. */
export function eventText(folgen: string[][]): string {
  if (folgen.length === 0) return "A = { }";
  return `A = {${folgen.map((folge) => `(${folge.join("; ")})`).join("; ")}}`;
}

/** Die Kürzel der Folge als Text, z. B. "(r; b)". */
function folgeText(folge: string[]): string {
  return `(${folge.join("; ")})`;
}

// ─── Modell: Venn-Diagramm ──────────────────────────────────────────────────

/** Das Ergebnisfeld: ein Rechteck mit 100 gleich wahrscheinlichen Feldern. */
export const VENN_FELD = { x: 16, y: 24, w: 488, h: 292 };

/** Der Mittelpunkt von Kreis A; Kreis B liegt um `abstand` weiter rechts. */
export const VENN_MITTE = { x: 160, y: 170 };

/** Ein Feld des Ergebnisfelds mit seiner Zugehörigkeit zu A und B. */
export interface VennFeld {
  x: number;
  y: number;
  inA: boolean;
  inB: boolean;
}

/** Alles, was das Venn-Labor zeigt. */
export interface VennModel {
  felder: VennFeld[];
  anzahlA: number;
  anzahlB: number;
  anzahlAB: number;
  anzahlVereinigung: number;
  pA: number;
  pB: number;
  pAB: number;
  pVereinigung: number;
  pNichtA: number;
  /** Das Verhältnis der beiden Ereignisse zueinander. */
  relation: string;
}

/** Die 100 Felder des Ergebnisfelds als Gitter. */
export function vennFelder(): Array<{ x: number; y: number }> {
  const felder: Array<{ x: number; y: number }> = [];
  for (let spalte = 0; spalte < 10; spalte++) {
    for (let zeile = 0; zeile < 10; zeile++) {
      felder.push({
        x: VENN_FELD.x + (VENN_FELD.w * (spalte + 0.5)) / 10,
        y: VENN_FELD.y + (VENN_FELD.h * (zeile + 0.5)) / 10,
      });
    }
  }
  return felder;
}

/**
 * Die Wahrscheinlichkeiten des Venn-Labors. Jedes der 100 Felder des
 * Ergebnisfelds ist ein gleich wahrscheinliches Ergebnis; ein Ereignis
 * besteht aus den Feldern, die in seinem Kreis liegen.
 */
export function vennModel(values: LabValues): VennModel {
  const rA = Math.max(0, values.rA ?? 0);
  const rB = Math.max(0, values.rB ?? 0);
  const abstand = Math.max(0, values.abstand ?? 0);
  const mx = VENN_MITTE.x;
  const my = VENN_MITTE.y;
  const bx = mx + abstand;
  const felder: VennFeld[] = vennFelder().map((feld) => ({
    ...feld,
    inA: (feld.x - mx) ** 2 + (feld.y - my) ** 2 <= rA ** 2,
    inB: (feld.x - bx) ** 2 + (feld.y - my) ** 2 <= rB ** 2,
  }));
  const anzahlA = felder.filter((feld) => feld.inA).length;
  const anzahlB = felder.filter((feld) => feld.inB).length;
  const anzahlAB = felder.filter((feld) => feld.inA && feld.inB).length;
  const anzahlVereinigung = felder.filter((feld) => feld.inA || feld.inB).length;
  const relation =
    anzahlA === 0 && anzahlB === 0
      ? "A und B enthalten kein Feld: beide Ereignisse sind unmöglich."
      : anzahlAB === 0
        ? "A und B sind disjunkt: sie haben kein Feld gemeinsam."
        : anzahlAB === anzahlA
          ? "A liegt vollständig in B."
          : anzahlAB === anzahlB
            ? "B liegt vollständig in A."
            : "A und B überschneiden sich.";
  return {
    felder,
    anzahlA,
    anzahlB,
    anzahlAB,
    anzahlVereinigung,
    pA: anzahlA / 100,
    pB: anzahlB / 100,
    pAB: anzahlAB / 100,
    pVereinigung: anzahlVereinigung / 100,
    pNichtA: 1 - anzahlA / 100,
    relation,
  };
}

// ─── Modell: Häufigkeiten ───────────────────────────────────────────────────

/** Die Ereignisse, die die Simulation zählt, mit ihrer theoretischen Wahrscheinlichkeit. */
export const EREIGNISSE = [
  { value: 1, label: "Sechs gewürfelt", p: 1 / 6 },
  { value: 2, label: "ungerade Zahl", p: 1 / 2 },
  { value: 3, label: "Zahl größer als 4", p: 2 / 6 },
];

/** Die theoretische Wahrscheinlichkeit des gewählten Ereignisses. */
export function ereignisP(ereignis: number): number {
  const gefunden = EREIGNISSE.find((e) => e.value === ereignis);
  return gefunden ? gefunden.p : 1 / 2;
}

/** Trägt ein Wurf zum Ereignis bei? */
export function trifftEreignis(wurf: number, ereignis: number): boolean {
  if (ereignis === 1) return wurf === 6;
  if (ereignis === 3) return wurf > 4;
  return wurf % 2 === 1;
}

// ─── Modell: Laplace-Experiment ─────────────────────────────────────────────

/** Alles, was das Laplace-Labor zeigt. */
export interface LaplaceModel {
  /** Die Anzahl der Ergebnisse des Experiments. */
  omega: number;
  /** Die Anzahl der günstigen Ergebnisse. */
  a: number;
  /** Die Wahrscheinlichkeit von A. */
  p: number;
  /** True, wenn alle Ergebnisse gleich wahrscheinlich sind. */
  laplace: boolean;
  /** Die Anzahl der Kugeln insgesamt. */
  n: number;
}

/**
 * Das Urnenmodell des Laplace-Labors. Bei `modell` 0 sind alle Kugeln gleich
 * wahrscheinlich (Laplace-Experiment), bei `modell` 1 ist eine rote Kugel
 * doppelt so wahrscheinlich wie die übrigen: dann gilt die Laplace-Formel
 * nicht mehr.
 */
export function laplaceModel(values: LabValues): LaplaceModel {
  const rot = Math.max(0, Math.round(values.rot ?? 0));
  const blau = Math.max(0, Math.round(values.blau ?? 0));
  const n = rot + blau;
  const gleich = (values.modell ?? 0) === 0;
  const eineZiehung = (values.ereignis ?? 1) === 1;
  const mitZurueck = (values.zurueck ?? 0) === 1;
  if (eineZiehung) {
    return {
      omega: n,
      a: rot,
      p: gleich ? (n > 0 ? rot / n : 0) : (n + 1 > 0 ? (rot + 1) / (n + 1) : 0),
      laplace: gleich,
      n,
    };
  }
  if (mitZurueck) {
    const gewicht = gleich ? n : n + 1;
    const omega = gewicht * gewicht;
    return {
      omega,
      a: omega - blau * blau,
      p: gewicht > 0 ? 1 - (blau / gewicht) ** 2 : 0,
      laplace: gleich,
      n,
    };
  }
  const gewicht = gleich ? n : n + 1;
  const omega = gewicht * (gewicht - 1);
  return {
    omega,
    a: omega - blau * (blau - 1),
    p: gewicht > 1 ? 1 - (blau * (blau - 1)) / (gewicht * (gewicht - 1)) : 0,
    laplace: gleich,
    n,
  };
}

// ─── Modell: Baumdiagramm ───────────────────────────────────────────────────

/** Alles, was das Baum-Labor zeigt. */
export interface TreeModel {
  p1: number;
  p2: number;
  q2: number;
  /** Die vier Pfadwahrscheinlichkeiten: A∧B, A∧¬B, ¬A∧B, ¬A∧¬B. */
  pfade: number[];
  /** Die Summe der vier Pfadwahrscheinlichkeiten. */
  summe: number;
  /** Die Wahrscheinlichkeit des gewählten Ereignisses. */
  ereignisP: number;
  /** Die Nummern der Pfade, die zum Ereignis gehören. */
  pfadeImEreignis: number[];
  /** True, wenn die zweite Stufe nicht von der ersten abhängt. */
  regelmaessig: boolean;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

/**
 * Der Baum mit zwei Stufen. Die erste Stufe ist A mit der Wahrscheinlichkeit
 * p1; danach ist B mit p2 möglich, wenn A eingetreten ist, und mit q2, wenn
 * nicht A eingetreten ist.
 */
export function treeModel(values: LabValues): TreeModel {
  const p1 = clamp01(values.p1 ?? 0);
  const p2 = clamp01(values.p2 ?? 0);
  const q2 = clamp01(values.q2 ?? 0);
  const pfade = [p1 * p2, p1 * (1 - p2), (1 - p1) * q2, (1 - p1) * (1 - q2)];
  const pfadeImEreignis = (values.ereignis ?? 1) === 2 ? [0, 1, 2] : [0, 2];
  return {
    p1,
    p2,
    q2,
    pfade,
    summe: pfade.reduce((summe, wert) => summe + wert, 0),
    ereignisP: pfadeImEreignis.reduce((summe, index) => summe + pfade[index], 0),
    pfadeImEreignis,
    regelmaessig: Math.abs(p2 - q2) < 1e-9,
  };
}

// ─── Modell: Vierfeldertafel ────────────────────────────────────────────────

/** Alles, was das Vierfelder-Labor zeigt. */
export interface VierfelderModel {
  /** Die Anzahl der durchgeführten Versuche. */
  n: number;
  /** Die vier Anteile der Tafel in Prozent. */
  ab: number;
  an: number;
  nb: number;
  nn: number;
  /** Die Summe der vier Anteile in Prozent. */
  summe: number;
  /** True, wenn die Tafel 100 % ergibt. */
  vollstaendig: boolean;
  /** Die absolute Häufigkeit von A ∩ B. */
  haAB: number;
  /** Die absolute Häufigkeit von A. */
  haA: number;
  pA: number;
  pB: number;
  pAB: number;
  pVereinigung: number;
  pNichtA: number;
  pNichtB: number;
}

/** Die Vierfeldertafel aus ihren Reglern: vier Anteile und die Zahl der Versuche. */
export function vierfelderModel(values: LabValues): VierfelderModel {
  const n = Math.max(0, Math.round(values.n ?? 0));
  const ab = Math.max(0, values.ab ?? 0);
  const an = Math.max(0, values.an ?? 0);
  const nb = Math.max(0, values.nb ?? 0);
  const nn = Math.max(0, values.nn ?? 0);
  const summe = ab + an + nb + nn;
  return {
    n,
    ab,
    an,
    nb,
    nn,
    summe,
    vollstaendig: Math.abs(summe - 100) < 1e-9,
    haAB: (n * ab) / 100,
    haA: (n * (ab + an)) / 100,
    pA: (ab + an) / 100,
    pB: (ab + nb) / 100,
    pAB: ab / 100,
    pVereinigung: (ab + an + nb) / 100,
    pNichtA: (nb + nn) / 100,
    pNichtB: (an + nn) / 100,
  };
}

// ─── Zeichnung: Ergebnisraum ────────────────────────────────────────────────

/** Die Kugeln der Urne und die Felder des Ergebnisraums. */
function sampleSpaceView(values: LabValues): string {
  const raum = sampleSpace(values);
  const kugelX = 48;
  const kugelAbstand = 13;
  let out = open("Eine Urne mit roten und blauen Kugeln und der Ergebnisraum des Experiments");
  // Die Urne
  out += rect(16, 100, 152, 122, "lab-fill-c", 'rx="14"');
  out += text(24, 118, "Urne", "lab-text lab-text-small");
  out += text(24, 146, "rot", "lab-text-small");
  out += text(24, 186, "blau", "lab-text-small");
  for (let i = 0; i < raum.rot; i++) {
    out += circle(kugelX + kugelAbstand * i, 142, 6, "lab-ball-red");
  }
  for (let i = 0; i < raum.blau; i++) {
    out += circle(kugelX + kugelAbstand * i, 182, 6, "lab-ball-blue");
  }
  out += text(24, 240, "r = rot, b = blau", "lab-text lab-text-small");
  // Der Ergebnisraum als Kasten mit den Ergebnissen
  out += rect(184, 40, 320, 250, "lab-panel", 'rx="10"');
  out += text(196, 62, "Ω", "lab-text lab-text-big");
  const anzahl = raum.folgen.length;
  const spalten = Math.min(4, Math.max(1, anzahl));
  raum.folgen.forEach((folge, index) => {
    const spalte = index % spalten;
    const zeile = Math.floor(index / spalten);
    const x = 196 + spalte * 76;
    const y = 78 + zeile * 58;
    const inA = raum.inA.some((kandidat) => kandidat.join() === folge.join());
    out += rect(x, y, 68, 46, inA ? "lab-fill-ok" : "lab-fill-c", 'rx="8"');
    const mitte = x + 34;
    folge.forEach((farbe, k) => {
      out += circle(mitte - ((folge.length - 1) * 9) / 2 + 9 * k, y + 17, 5.5, farbe === "r" ? "lab-ball-red" : "lab-ball-blue");
    });
    out += text(mitte, y + 38, folgeText(folge), "lab-text lab-text-small", "middle");
  });
  // Die Legende: Das Ereignis A
  out += rect(196, 214, 14, 14, "lab-fill-ok", 'rx="3"');
  out += text(216, 226, "A: mindestens eine rote Kugel", "lab-text-small");
  out += text(196, 262, `|Ω| = ${anzahl}`, "lab-text lab-text-big");
  out += text(196, 280, `|A| = ${raum.inA.length}`, "lab-text");
  if (anzahl === 0) {
    out += text(200, 100, "Zu wenige Kugeln: der Ergebnisraum ist leer.", "lab-text lab-text-bad");
  }
  out += handle("rot", kugelX + kugelAbstand * raum.rot, 142, "Zahl der roten Kugeln");
  out += handle("blau", kugelX + kugelAbstand * raum.blau, 182, "Zahl der blauen Kugeln");
  out += close();
  return out;
}

// ─── Zeichnung: Venn-Diagramm ───────────────────────────────────────────────

function vennView(values: LabValues): string {
  const model = vennModel(values);
  const rA = Math.max(0, values.rA ?? 0);
  const rB = Math.max(0, values.rB ?? 0);
  const abstand = Math.max(0, values.abstand ?? 0);
  const mx = VENN_MITTE.x;
  const my = VENN_MITTE.y;
  const bx = mx + abstand;
  let out = open("Zwei Ereignisse A und B in einem Ergebnisfeld mit 100 gleich wahrscheinlichen Feldern");
  out += rect(VENN_FELD.x, VENN_FELD.y, VENN_FELD.w, VENN_FELD.h, "lab-panel", 'rx="10"');
  // Die Kreise hinter den Feldern
  out += circle(mx, my, rA, "lab-fill-a");
  out += circle(bx, my, rB, "lab-fill-b");
  for (const feld of model.felder) {
    out += circle(feld.x, feld.y, 2.4, "lab-dot-small");
  }
  out += text(VENN_FELD.x + 8, VENN_FELD.y + 22, "Ω", "lab-text lab-text-big");
  out += text(mx - rA + 16, my + 5, "A", "lab-text lab-text-a");
  out += text(bx + rB - 16, my + 5, "B", "lab-text lab-text-b", "end");
  out += infoBox(38, 78, [
    [`P(A) = ${fmt(model.pA)}`, "lab-text lab-text-a"],
    [`P(B) = ${fmt(model.pB)}`, "lab-text lab-text-b"],
    [`P(A ∩ B) = ${fmt(model.pAB)}`, "lab-text"],
    [`P(A ∪ B) = ${fmt(model.pVereinigung)}`, "lab-text lab-text-big"],
  ]);
  out += text(VENN_FELD.x + 8, VENN_FELD.y + VENN_FELD.h + 18, "Jedes Feld ist ein gleich wahrscheinliches Ergebnis.", "lab-text lab-text-small");
  out += handle("rA", mx - rA, my, "Radius von A");
  out += handle("rB", bx + rB, my, "Radius von B");
  out += close();
  return out;
}

// ─── Zeichnung: Häufigkeiten ────────────────────────────────────────────────

function frequencyView(values: LabValues): string {
  const gesamt = Math.max(0, Math.round(values.wuerfe_gesamt ?? 0));
  const treffer = Math.max(0, Math.round(values.treffer ?? 0));
  const h = gesamt > 0 ? treffer / gesamt : 0;
  const p = ereignisP(Math.round(values.ereignis ?? 2));
  const von = 120;
  const bis = 480;
  const linie = 212;
  const x = (wert: number) => von + (bis - von) * Math.min(1, Math.max(0, wert));
  let out = open("Die relative Häufigkeit der Treffer nähert sich der Wahrscheinlichkeit des Ereignisses");
  // Ein Würfel
  out += rect(34, 250, 62, 62, "lab-fill-c", 'rx="10"');
  const pipX = [50, 80];
  const pipY = [266, 296];
  for (const px of pipX) {
    for (const py of pipY) {
      out += circle(px, py, 4.5, "lab-dot-small");
    }
  }
  out += circle(65, 281, 4.5, "lab-dot-small");
  // Die Zahlengerade
  out += line(von, linie, bis, linie, "lab-axis");
  out += rect(x(p - 0.05), linie - 17, x(p + 0.05) - x(p - 0.05), 34, "lab-fill-ok");
  for (const tick of [0, 0.25, 0.5, 0.75, 1]) {
    out += line(x(tick), linie - 6, x(tick), linie + 6, "lab-axis");
    out += text(x(tick), linie + 22, fmt(tick, 2), "lab-text lab-text-tick", "middle");
  }
  out += line(x(p), linie - 34, x(p), linie + 34, "lab-dashed");
  out += text(x(p), linie - 42, `P(A) = ${fmt(p)}`, "lab-text lab-text-ok", "middle");
  if (gesamt > 0) {
    out += line(x(h), linie - 18, x(h), linie + 18, "lab-side-a");
    out += circle(x(h), linie, 8, "lab-point-a");
    out += text(x(h), linie + 44, `h = ${fmt(h)}`, "lab-text lab-text-a", "middle");
  }
  out += infoBox(70, 60, [
    [`Würfe: ${gesamt}`, "lab-text lab-text-big"],
    [`Treffer: ${treffer}`, "lab-text"],
    [`h = ${gesamt > 0 ? fmt(h) : "–"}`, "lab-text lab-text-a"],
  ]);
  out += text(34, 236, "h = relative Häufigkeit", "lab-text lab-text-small");
  out += close();
  return out;
}

// ─── Zeichnung: Laplace-Experiment ──────────────────────────────────────────

function laplaceView(values: LabValues): string {
  const model = laplaceModel(values);
  const rot = Math.max(0, Math.round(values.rot ?? 0));
  const blau = Math.max(0, Math.round(values.blau ?? 0));
  const kugelX = 62;
  const kugelAbstand = 14;
  let out = open("Eine Urne mit roten und blauen Kugeln und die Wahrscheinlichkeit des Ereignisses A");
  out += rect(20, 80, 190, 150, "lab-fill-c", 'rx="14"');
  out += text(28, 100, "Urne", "lab-text lab-text-small");
  out += text(28, 128, "rot", "lab-text-small");
  out += text(28, 168, "blau", "lab-text-small");
  out += text(28, 208, `${rot} rot, ${blau} blau`, "lab-text lab-text-small");
  for (let i = 0; i < rot; i++) {
    out += circle(kugelX + kugelAbstand * i, 124, 6, "lab-ball-red");
  }
  for (let i = 0; i < blau; i++) {
    out += circle(kugelX + kugelAbstand * i, 164, 6, "lab-ball-blue");
  }
  out += handle("rot", kugelX + kugelAbstand * rot, 124, "Zahl der roten Kugeln");
  out += handle("blau", kugelX + kugelAbstand * blau, 164, "Zahl der blauen Kugeln");
  out += infoBox(250, 76, [
    ["Ziehen und Ereignis", "lab-text lab-text-big"],
    [
      model.n > 0 && (values.ereignis ?? 1) === 1
        ? "eine Ziehung, A: die Kugel ist rot"
        : model.n > 0
          ? "zwei Ziehungen, A: mindestens eine Kugel ist rot"
          : "die Urne ist leer",
      "lab-text lab-text-small",
    ],
    [`|Ω| = ${model.omega}`, "lab-text"],
    [`|A| = ${model.a}`, "lab-text"],
    [`P(A) = ${fmt(model.p)}`, "lab-text lab-text-big"],
  ]);
  out += text(250, 250, model.laplace ? "Laplace-Experiment:" : "Kein Laplace-Experiment:", "lab-text lab-text-a");
  out += text(250, 268, model.laplace ? "alle Ergebnisse gleich wahrscheinlich" : "eine Kugel ist doppelt so wahrscheinlich", "lab-text lab-text-small");
  out += close();
  return out;
}

// ─── Zeichnung: Baumdiagramm ────────────────────────────────────────────────

/** Die Punkte des Baums: Wurzel, die beiden Äste und die vier Blätter. */
const BAUM = {
  wurzel: { x: 260, y: 24 },
  a: { x: 115, y: 110 },
  nichtA: { x: 405, y: 110 },
  blatt: [
    { x: 40, y: 190 },
    { x: 185, y: 190 },
    { x: 330, y: 190 },
    { x: 475, y: 190 },
  ],
};

function treeView(values: LabValues): string {
  const model = treeModel(values);
  const pfadNamen = ["A und B", "A und ¬B", "¬A und B", "¬A und ¬B"];
  let out = open("Ein Baumdiagramm mit zwei Stufen und den Wahrscheinlichkeiten der vier Pfade");
  // Die vier Pfade
  const kanten: Array<[Pt, Pt, number]> = [
    [BAUM.wurzel, BAUM.a, 0],
    [BAUM.wurzel, BAUM.nichtA, 1],
    [BAUM.a, BAUM.blatt[0], 0],
    [BAUM.a, BAUM.blatt[1], 1],
    [BAUM.nichtA, BAUM.blatt[2], 2],
    [BAUM.nichtA, BAUM.blatt[3], 3],
  ];
  for (const [von, nach, pfad] of kanten) {
    const gehoert = model.pfadeImEreignis.includes(pfad);
    out += line(von.x, von.y, nach.x, nach.y, gehoert ? "lab-side-a" : "lab-thin");
  }
  out += circle(BAUM.wurzel.x, BAUM.wurzel.y, 5, "lab-dot-small");
  out += text(BAUM.wurzel.x + 10, BAUM.wurzel.y - 6, "Start", "lab-text lab-text-small");
  // Die Astwahrscheinlichkeiten der ersten Stufe
  out += text(118, 52, `P(A) = ${fmt(model.p1)}`, "lab-text lab-text-a");
  out += text(348, 52, `P(Ā) = ${fmt(1 - model.p1)}`, "lab-text lab-text-b");
  // Die Blätter mit Astwahrscheinlichkeit, Pfadname und Pfadwahrscheinlichkeit
  const pfadZweite = [
    `P(B | A) = ${fmt(model.p2)}`,
    `P(¬B | A) = ${fmt(1 - model.p2)}`,
    `P(B | Ā) = ${fmt(model.q2)}`,
    `P(¬B | Ā) = ${fmt(1 - model.q2)}`,
  ];
  BAUM.blatt.forEach((blatt, index) => {
    const gehoert = model.pfadeImEreignis.includes(index);
    out += circle(blatt.x, blatt.y, 5, "lab-dot-small");
    out += text(blatt.x, blatt.y + 24, pfadZweite[index], "lab-text lab-text-small", "middle");
    out += text(blatt.x, blatt.y + 42, pfadNamen[index], "lab-text lab-text-small", "middle");
    out += text(blatt.x, blatt.y + 60, `P = ${fmt(model.pfade[index])}`, gehoert ? "lab-text lab-text-a" : "lab-text", "middle");
  });
  out += infoBox(150, 288, [
    [`P(Ereignis) = ${fmt(model.ereignisP)}`, "lab-text lab-text-big"],
    [`Summe der vier Pfade = ${fmt(model.summe)}`, "lab-text"],
    [
      model.regelmaessig ? "die zweite Stufe hängt nicht an der ersten" : "die zweite Stufe hängt an der ersten",
      "lab-text lab-text-small",
    ],
  ]);
  out += handle("p1", BAUM.wurzel.x + model.p1 * (BAUM.a.x - BAUM.wurzel.x), BAUM.wurzel.y + model.p1 * (BAUM.a.y - BAUM.wurzel.y), "P(A) auf dem ersten Ast");
  out += handle("p2", BAUM.a.x + model.p2 * (BAUM.blatt[0].x - BAUM.a.x), BAUM.a.y + model.p2 * (BAUM.blatt[0].y - BAUM.a.y), "P(B | A) auf dem zweiten Ast");
  out += handle("q2", BAUM.nichtA.x + model.q2 * (BAUM.blatt[2].x - BAUM.nichtA.x), BAUM.nichtA.y + model.q2 * (BAUM.blatt[2].y - BAUM.nichtA.y), "P(B | Ā) auf dem zweiten Ast");
  out += close();
  return out;
}

// ─── Zeichnung: Vierfeldertafel ─────────────────────────────────────────────

function fourFieldView(values: LabValues): string {
  const model = vierfelderModel(values);
  const x0 = 24;
  const y0 = 34;
  const spaltenBreite = 112;
  const zeilenHoehe = 62;
  const kopfHoehe = 42;
  const spalten = [x0 + 96, x0 + 96 + spaltenBreite, x0 + 96 + 2 * spaltenBreite, x0 + 96 + 3 * spaltenBreite];
  const zeilen = [y0 + kopfHoehe, y0 + kopfHoehe + zeilenHoehe, y0 + kopfHoehe + 2 * zeilenHoehe, y0 + kopfHoehe + 3 * zeilenHoehe];
  let out = open("Eine Vierfeldertafel mit absoluten und relativen Häufigkeiten");
  // Der Kopf
  out += rect(x0, y0, 96, kopfHoehe, "lab-cell-sum");
  out += rect(spalten[0], y0, spaltenBreite, kopfHoehe, "lab-cell-sum");
  out += rect(spalten[1], y0, spaltenBreite, kopfHoehe, "lab-cell-sum");
  out += rect(spalten[2], y0, spaltenBreite, kopfHoehe, "lab-cell-sum");
  out += text(spalten[0] + spaltenBreite / 2, y0 + 27, "B", "lab-text lab-text-b", "middle");
  out += text(spalten[1] + spaltenBreite / 2, y0 + 27, "Ā", "lab-text lab-text-b", "middle");
  out += text(spalten[2] + spaltenBreite / 2, y0 + 27, "Summe", "lab-text", "middle");
  // Die Zeilen
  const beschriftungen = ["A", "Ā", "Summe"];
  for (let zeile = 0; zeile < 3; zeile++) {
    out += rect(x0, zeilen[zeile], 96, zeilenHoehe, "lab-cell-sum");
    out += text(x0 + 48, zeilen[zeile] + 38, beschriftungen[zeile], "lab-text lab-text-a", "middle");
    for (let spalte = 0; spalte < 3; spalte++) {
      out += rect(spalten[spalte], zeilen[zeile], spaltenBreite, zeilenHoehe, "lab-cell");
    }
  }
  // Die Felder
  const felder: Array<[number, number, number]> = [
    [0, 0, model.ab],
    [1, 0, model.an],
    [0, 1, model.nb],
    [1, 1, model.nn],
  ];
  for (const [spalte, zeile, anteil] of felder) {
    const x = spalten[spalte];
    const y = zeilen[zeile];
    const versuche = (model.n * anteil) / 100;
    out += text(x + spaltenBreite / 2, y + 28, `${fmt(anteil, 0)} %`, "lab-text lab-text-big", "middle");
    out += text(x + spaltenBreite / 2, y + 48, `${fmt(versuche, 0)} Versuche`, "lab-text lab-text-small", "middle");
  }
  // Die Ränder
  out += text(spalten[2] + spaltenBreite / 2, zeilen[0] + 38, `${fmt(model.ab + model.an, 0)} %`, "lab-text lab-text-big", "middle");
  out += text(spalten[2] + spaltenBreite / 2, zeilen[1] + 38, `${fmt(model.nb + model.nn, 0)} %`, "lab-text lab-text-big", "middle");
  out += text(spalten[0] + spaltenBreite / 2, zeilen[2] + 38, `${fmt(model.ab + model.nb, 0)} %`, "lab-text lab-text-big", "middle");
  out += text(spalten[1] + spaltenBreite / 2, zeilen[2] + 38, `${fmt(model.an + model.nn, 0)} %`, "lab-text lab-text-big", "middle");
  out += text(spalten[2] + spaltenBreite / 2, zeilen[2] + 38, `${fmt(model.summe, 0)} %`, "lab-text lab-text-big", "middle");
  out += infoBox(70, 300, [
    [`${model.n} Versuche, die Anteile ergeben ${fmt(model.summe, 0)} %`, "lab-text"],
    [
      model.vollstaendig ? "Die Tafel ist vollständig." : "Die Tafel ist unvollständig: sie muss 100 % ergeben.",
      model.vollstaendig ? "lab-text lab-text-ok" : "lab-text lab-text-bad",
    ],
  ]);
  out += close();
  return out;
}

/** Die Laborzeichnungen der Etappe 6, eine je Lektion. */
export const WAHRSCHEINLICHKEIT_VIEWS: Record<Stage6Kind, LabView> = {
  "sample-space": { render: sampleSpaceView, handles: {
    rot: {
      x: "rot",
      drag: (p) => ({ rot: Math.min(6, Math.max(1, Math.round((p.x - 48) / 13))) }),
    },
    blau: {
      x: "blau",
      drag: (p) => ({ blau: Math.min(6, Math.max(1, Math.round((p.x - 48) / 13))) }),
    },
  } },
  "venn-events": { render: vennView, handles: {
    rA: {
      x: "rA",
      drag: (p) => ({ rA: Math.hypot(p.x - VENN_MITTE.x, p.y - VENN_MITTE.y) }),
    },
    rB: {
      x: "rB",
      drag: (p, values) => ({
        rB: Math.hypot(p.x - VENN_MITTE.x - (values.abstand ?? 0), p.y - VENN_MITTE.y),
      }),
    },
  } },
  "frequency-sim": { render: frequencyView },
  laplace: { render: laplaceView, handles: {
    rot: {
      x: "rot",
      drag: (p) => ({ rot: Math.min(10, Math.max(1, Math.round((p.x - 46) / 14))) }),
    },
    blau: {
      x: "blau",
      drag: (p) => ({ blau: Math.min(10, Math.max(1, Math.round((p.x - 46) / 14))) }),
    },
  } },
  "tree-paths": { render: treeView, handles: {
    p1: {
      x: "p1",
      drag: (p) => ({ p1: anteilAufAst(p, BAUM.wurzel, BAUM.a) }),
    },
    p2: {
      x: "p2",
      drag: (p) => ({ p2: anteilAufAst(p, BAUM.a, BAUM.blatt[0]) }),
    },
    q2: {
      x: "q2",
      drag: (p) => ({ q2: anteilAufAst(p, BAUM.nichtA, BAUM.blatt[2]) }),
    },
  } },
  "four-field": { render: fourFieldView },
};

/** Der Anteil, den ein Punkt auf einem Ast von `von` nach `nach` darstellt. */
function anteilAufAst(p: Pt, von: Pt, nach: Pt): number {
  const dx = nach.x - von.x;
  const dy = nach.y - von.y;
  const laenge = dx * dx + dy * dy;
  if (laenge === 0) return 0;
  const t = ((p.x - von.x) * dx + (p.y - von.y) * dy) / laenge;
  return Math.min(1, Math.max(0, t));
}
