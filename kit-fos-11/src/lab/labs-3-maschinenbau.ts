import type { LabDefinition, LabValues } from "../model/types";
import { fmt } from "../exercises/format";
import { Plot, arrow, circle, handle, infoBox, line, open, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 3 (Maschinenbau): how a load becomes a stress in
 * a part, how materials are tested, how a part is dimensioned with table
 * values and how a machine turns energy into work.
 */

/** A number with a space as the thousands separator, as German texts write it. */
function zahl(value: number, digits = 0): string {
  return fmt(value, digits).replace(/\./g, " ");
}

/** Splits a sentence into lines that fit the drawing. */
function wrap(content: string, max = 46): string[] {
  const out: string[] = [];
  let current = "";
  for (const word of content.split(" ")) {
    if (current && `${current} ${word}`.length > max) {
      out.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) out.push(current);
  return out;
}

/** A soft panel with wrapped lines of text. */
function textPanel(
  x: number,
  y: number,
  w: number,
  lines: string[],
  cls = "lab-text-small",
): string {
  return (
    rect(x, y, w, lines.length * 18 + 16, "lab-panel", 'rx="8"') +
    lines.map((line, i) => text(x + 12, y + 24 + i * 18, line, cls)).join("")
  );
}

// ─── 1 · Belastung, Beanspruchung, Spannung ─────────────────────────────

const BELASTUNGSARTEN = [
  { value: 1, label: "Zug" },
  { value: 2, label: "Druck" },
  { value: 3, label: "Scherung" },
];

const KRAFT_MAX = 60000;
const SKALA_X0 = 40;
const SKALA_X1 = 280;

export function belastungArt(v: LabValues): string {
  return v.art === 2 ? "Druck" : v.art === 3 ? "Scherung" : "Zug";
}

export function belastungSpannung(v: LabValues): number {
  return v.kraft / v.querschnitt;
}

export function belastungPressung(v: LabValues): number {
  return v.kraft / v.kontakt;
}

export function belastungDurchmesser(v: LabValues): number {
  return Math.sqrt((4 * v.querschnitt) / Math.PI);
}

export function belastungBeanspruchung(v: LabValues): string {
  if (v.art === 2) return "Druckbeanspruchung: Druckspannung σ = F / A";
  if (v.art === 3) return "Schubbeanspruchung: Schubspannung τ = F / A";
  return "Zugbeanspruchung: Normalspannung σ = F / A";
}

export function belastungHinweis(v: LabValues): string {
  if (v.art === 3) {
    return "Bei Scherung wirkt die Kraft in der Querschnittsebene: gerechnet wird die Schubspannung τ = F / A.";
  }
  return "Die Flächenpressung p = F / A_K wirkt dort, wo die Kraft aufsetzt, zum Beispiel unter einem Schraubenkopf.";
}

export function belastungLab(): LabDefinition {
  return {
    kind: "maschinen-belastung",
    title: "Spannung im belasteten Bauteil",
    intro:
      "Wähle die Belastungsart und stelle Kraft, Querschnitt und Kontaktfläche ein. Beobachte, wie aus Kraft und Fläche die Beanspruchung im Bauteil entsteht.",
    params: [
      { key: "art", type: "choice", label: "Belastungsart", options: BELASTUNGSARTEN, value: 1 },
      {
        key: "kraft",
        type: "range",
        label: "Kraft F",
        unit: "N",
        min: 0,
        max: KRAFT_MAX,
        step: 2000,
        value: 12000,
      },
      {
        key: "querschnitt",
        type: "range",
        label: "Querschnittsfläche A",
        unit: "mm²",
        min: 100,
        max: 6000,
        step: 100,
        value: 1200,
      },
      {
        key: "kontakt",
        type: "range",
        label: "Kontaktfläche A_K",
        unit: "mm²",
        min: 100,
        max: 4000,
        step: 100,
        value: 800,
      },
    ],
    readouts: [
      {
        key: "spannung",
        label: "Spannung im Bauteil",
        unit: "N/mm²",
        digits: 1,
        emphasis: true,
        compute: (v) => belastungSpannung(v),
      },
      { key: "beanspruchung", label: "Beanspruchung", compute: (v) => belastungBeanspruchung(v) },
      {
        key: "pressung",
        label: "Flächenpressung p",
        unit: "N/mm²",
        digits: 1,
        compute: (v) => belastungPressung(v),
      },
      {
        key: "durchmesser",
        label: "Gleichwertiger Durchmesser",
        unit: "mm",
        digits: 1,
        compute: (v) => belastungDurchmesser(v),
      },
      { key: "hinweis", label: "Hinweis", compute: (v) => belastungHinweis(v) },
    ],
    goals: [
      {
        id: "zug-hoch",
        text: "Erreiche bei Zugbelastung eine Spannung von mindestens 100 N/mm².",
        check: (v) => v.art === 1 && belastungSpannung(v) >= 100,
      },
      {
        id: "schonend",
        text: "Finde eine Belastung mit mindestens 20 000 N, bei der die Spannung unter 10 N/mm² bleibt.",
        check: (v) => v.kraft >= 20000 && belastungSpannung(v) < 10,
      },
      {
        id: "pressung",
        text: "Erreiche eine Flächenpressung von mehr als 50 N/mm² bei mindestens 10 000 N.",
        check: (v) => v.kraft >= 10000 && belastungPressung(v) > 50,
      },
    ],
    view: {
      render(v) {
        let svg = open("Bauteil unter Zug-, Druck- oder Scherbelastung mit Kraft, Querschnitt und Kraftskala");
        svg += text(20, 26, "Belastung und Beanspruchung", "lab-text lab-text-strong");
        // Das Bauteil im Schnitt.
        svg += rect(110, 100, 120, 90, "lab-fill-a", 'rx="6"');
        svg += text(170, 150, "Bauteil", "lab-text lab-text-strong", "middle");
        svg += text(170, 212, `A = ${zahl(v.querschnitt)} mm²`, "lab-text-small", "middle");
        // Der Kraftpfeil wächst mit der Kraft.
        const len = 12 + (48 * v.kraft) / KRAFT_MAX;
        if (v.art === 3) {
          svg += arrow(230, 145, 230 + len, 145, "lab-side-a");
          svg += text(230 + len, 132, `F = ${zahl(v.kraft)} N`, "lab-text-small", "end");
        } else if (v.art === 2) {
          svg += arrow(170, 100 - len, 170, 100, "lab-side-a");
          svg += text(182, 100 - len + 4, `F = ${zahl(v.kraft)} N`, "lab-text-small");
        } else {
          svg += arrow(170, 100, 170, 100 - len, "lab-side-a");
          svg += text(182, 100 - len + 4, `F = ${zahl(v.kraft)} N`, "lab-text-small");
        }
        // Die Kraftskala mit dem Ziehpunkt.
        svg += text(40, 276, "Kraft F (am Punkt ziehen)", "lab-text-small");
        svg += line(SKALA_X0, 290, SKALA_X1, 290, "lab-axis");
        [0, 20000, 40000, 60000].forEach((marke) => {
          const x = SKALA_X0 + ((SKALA_X1 - SKALA_X0) * marke) / KRAFT_MAX;
          svg += line(x, 284, x, 296, "lab-axis");
          svg += text(x, 310, zahl(marke), "lab-text-tick", "middle");
        });
        svg += handle("kraft", SKALA_X0 + ((SKALA_X1 - SKALA_X0) * v.kraft) / KRAFT_MAX, 290, "Kraft F");
        // Die Zahlen im Überblick.
        svg += infoBox(
          300,
          60,
          [
            [`Belastung: ${belastungArt(v)}`, "lab-text-small"],
            [`F = ${zahl(v.kraft)} N`, "lab-text-small"],
            [`A = ${zahl(v.querschnitt)} mm²`, "lab-text-small"],
            [`σ = ${zahl(belastungSpannung(v), 1)} N/mm²`, "lab-text lab-text-strong"],
            [`p = ${zahl(belastungPressung(v), 1)} N/mm²`, "lab-text-small"],
            [`d = ${zahl(belastungDurchmesser(v), 1)} mm`, "lab-text-small"],
          ],
        );
        svg += textPanel(
          300,
          200,
          200,
          wrap(`${belastungBeanspruchung(v)}. ${belastungHinweis(v)}`, 28),
        );
        return `${svg}</svg>`;
      },
      handles: {
        kraft: {
          x: "kraft",
          y: "kraft",
          drag: (p) => ({ kraft: ((p.x - SKALA_X0) / (SKALA_X1 - SKALA_X0)) * KRAFT_MAX }),
        },
      },
    },
  };
}

// ─── 2 · Zugversuch ──────────────────────────────────────────────────────

/** Kennwerte der Werkstoffe; Richtwerte aus den üblichen Tabellenwerken. */
export interface Werkstoffangaben {
  name: string;
  /** E-Modul in N/mm². */
  eModul: number;
  /** Streckgrenze Rp0,2 in N/mm². */
  streckgrenze: number;
  /** Zugfestigkeit Rm in N/mm². */
  zugfestigkeit: number;
  /** Bruchdehnung A in %. */
  bruchdehnung: number;
}

export const WERKSTOFFE: Record<number, Werkstoffangaben> = {
  1: {
    name: "Stahl S235JR",
    eModul: 210000,
    streckgrenze: 235,
    zugfestigkeit: 470,
    bruchdehnung: 26,
  },
  2: {
    name: "Aluminium EN AW-6082 T6",
    eModul: 70000,
    streckgrenze: 260,
    zugfestigkeit: 310,
    bruchdehnung: 8,
  },
  3: {
    name: "Kunststoff PA6",
    eModul: 2900,
    streckgrenze: 45,
    zugfestigkeit: 70,
    bruchdehnung: 30,
  },
};

/** Plastischer Anstieg im vereinfachten Modell des Zugversuchs. */
const E_PLASTISCH = 500;

const ZUGVERSUCH_OPTIONEN = [
  { value: 1, label: "Stahl S235JR" },
  { value: 2, label: "Aluminium EN AW-6082 T6" },
  { value: 3, label: "Kunststoff PA6" },
];

export function zugWerkstoff(v: LabValues): Werkstoffangaben {
  return WERKSTOFFE[v.material] ?? WERKSTOFFE[1];
}

export function zugFlaeche(v: LabValues): number {
  return (Math.PI * v.probenDm * v.probenDm) / 4;
}

export function zugSpannung(v: LabValues): number {
  return v.kraft / zugFlaeche(v);
}

/** Die Dehnung in %, gerechnet mit dem elastischen und dem plastischen Anteil. */
export function zugDehnung(v: LabValues): number {
  const w = zugWerkstoff(v);
  const sigma = zugSpannung(v);
  if (sigma <= w.streckgrenze) return (100 * sigma) / w.eModul;
  const epsGrenze = (100 * w.streckgrenze) / w.eModul;
  const plastisch = epsGrenze + (100 * (sigma - w.streckgrenze)) / E_PLASTISCH;
  // Die Probe reißt spätestens bei der Bruchdehnung; darüber wächst die Dehnung nicht weiter.
  return Math.min(plastisch, bruchDehnung(w));
}

export function zugZustand(v: LabValues): string {
  const w = zugWerkstoff(v);
  const sigma = zugSpannung(v);
  if (sigma > w.zugfestigkeit) return "gerissen (Modell)";
  return sigma > w.streckgrenze ? "plastisch verformt" : "elastisch";
}

export function zugKennwerte(v: LabValues): string {
  const w = zugWerkstoff(v);
  return `${w.name}: E = ${zahl(w.eModul)} N/mm², Rp0,2 = ${zahl(w.streckgrenze)} N/mm², Rm = ${zahl(
    w.zugfestigkeit,
  )} N/mm², A = ${zahl(w.bruchdehnung)} % (Tabellenwerte)`;
}

export function zugHinweis(v: LabValues): string {
  const w = zugWerkstoff(v);
  return `Bei ${w.name} liegt der elastische Anteil bis zur Streckgrenze bei ${zahl(
    (100 * w.streckgrenze) / w.eModul,
    2,
  )} % Dehnung. Vereinfachtes Modell, Tabellenwerte.`;
}

/** Die Dehnung, bei der der Werkstoff im Modell bricht. */
function bruchDehnung(w: Werkstoffangaben): number {
  return (100 * w.streckgrenze) / w.eModul + (100 * (w.zugfestigkeit - w.streckgrenze)) / E_PLASTISCH;
}

/** Die Spannung, die zu einer Dehnung gehört. */
function spannungBeiDehnung(w: Werkstoffangaben, dehnung: number): number {
  const epsGrenze = (100 * w.streckgrenze) / w.eModul;
  if (dehnung > bruchDehnung(w)) return Number.NaN;
  if (dehnung <= epsGrenze) return (w.eModul * dehnung) / 100;
  return w.streckgrenze + ((dehnung - epsGrenze) * E_PLASTISCH) / 100;
}

export function zugversuchLab(): LabDefinition {
  return {
    kind: "maschinen-zugversuch",
    title: "Zugversuch am Prüfstand",
    intro:
      "Belaste die Zugprobe und beobachte im Spannungs-Dehnungs-Diagramm, wo der elastische Bereich endet und der Werkstoff sich plastisch verformt.",
    params: [
      { key: "material", type: "choice", label: "Werkstoff", options: ZUGVERSUCH_OPTIONEN, value: 1 },
      {
        key: "probenDm",
        type: "range",
        label: "Probendurchmesser d",
        unit: "mm",
        min: 4,
        max: 30,
        step: 1,
        value: 10,
      },
      {
        key: "kraft",
        type: "range",
        label: "Zugkraft F",
        unit: "N",
        min: 0,
        max: 40000,
        step: 2000,
        value: 0,
      },
    ],
    readouts: [
      {
        key: "flaeche",
        label: "Probenquerschnitt",
        unit: "mm²",
        digits: 1,
        compute: (v) => zugFlaeche(v),
      },
      {
        key: "spannung",
        label: "Spannung σ",
        unit: "N/mm²",
        digits: 1,
        emphasis: true,
        compute: (v) => zugSpannung(v),
      },
      {
        key: "dehnung",
        label: "Dehnung ε",
        unit: "%",
        digits: 2,
        compute: (v) => zugDehnung(v),
      },
      { key: "zustand", label: "Zustand", compute: (v) => zugZustand(v) },
      { key: "kennwerte", label: "Kennwerte", compute: (v) => zugKennwerte(v) },
      { key: "hinweis", label: "Hinweis", compute: (v) => zugHinweis(v) },
    ],
    goals: [
      {
        id: "stahl-streckgrenze",
        text: "Bringe die Stahlprobe bis zur Streckgrenze: mindestens 235 N/mm².",
        check: (v) => v.material === 1 && zugSpannung(v) >= 235,
      },
      {
        id: "alu-streckgrenze",
        text: "Erreiche bei der Aluminiumprobe mindestens 260 N/mm² (Streckgrenze Aluminium).",
        check: (v) => v.material === 2 && zugSpannung(v) >= 260,
      },
      {
        id: "kunststoff-elastisch",
        text: "Belaste die Kunststoffprobe, ohne ihre Streckgrenze von 45 N/mm² zu überschreiten.",
        check: (v) => v.material === 3 && v.kraft > 0 && zugSpannung(v) <= 45,
      },
    ],
    view: {
      render(v) {
        const w = zugWerkstoff(v);
        let svg = open("Zugversuch mit Zugprobe, Kraftpfeilen und Spannungs-Dehnungs-Diagramm");
        svg += text(20, 26, "Zugversuch an der Zugprobe", "lab-text lab-text-strong");
        svg += text(500, 26, w.name, "lab-text lab-text-strong", "end");
        // Prüfmaschine mit Probe.
        const len = 8 + (42 * v.kraft) / 40000;
        svg += rect(50, 62, 30, 54, "lab-shape");
        svg += rect(80, 76, 300, 26, "lab-fill-a", 'rx="3"');
        svg += rect(380, 62, 30, 54, "lab-shape");
        svg += arrow(80, 89, 80 - len, 89, "lab-side-a");
        svg += arrow(380, 89, 380 + len, 89, "lab-side-a");
        svg += text(230, 56, `F = ${zahl(v.kraft)} N`, "lab-text-small", "middle");
        svg += text(
          230,
          118,
          `d = ${zahl(v.probenDm)} mm, A = ${zahl(zugFlaeche(v), 1)} mm²`,
          "lab-text-small",
          "middle",
        );
        // Das Spannungs-Dehnungs-Diagramm.
        const plot = new Plot(0, 25, 0, 700, { x: 60, y: 140, w: 400, h: 150 });
        svg += plot.grid(5, 5, "ε in %", "σ in N/mm²", 100, 100);
        svg += plot.graph((dehnung) => spannungBeiDehnung(w, dehnung), "lab-curve");
        // Die Kurve endet am Bruchpunkt; liegt er hinter der Achse, endet sie am rechten Rand.
        const epsBruch = Math.min(bruchDehnung(w), 25);
        svg += line(plot.X(0), plot.Y(w.streckgrenze), plot.X(epsBruch), plot.Y(w.streckgrenze), "lab-dashed");
        svg += line(plot.X(0), plot.Y(w.zugfestigkeit), plot.X(epsBruch), plot.Y(w.zugfestigkeit), "lab-dashed");
        // Die Kennwerte als Legende: Bei manchen Werkstoffen liegen die beiden Linien nur wenige Pixel auseinander.
        svg += line(plot.X(0) + 8, plot.box.y + 24, plot.X(0) + 28, plot.box.y + 24, "lab-dashed");
        svg += text(plot.X(0) + 34, plot.box.y + 28, `Rp0,2 = ${zahl(w.streckgrenze)} N/mm²`, "lab-text-small");
        svg += line(plot.X(0) + 8, plot.box.y + 40, plot.X(0) + 28, plot.box.y + 40, "lab-dashed");
        svg += text(plot.X(0) + 34, plot.box.y + 44, `Rm = ${zahl(w.zugfestigkeit)} N/mm²`, "lab-text-small");
        // Der Bruchpunkt wird nur gezeichnet, wenn er innerhalb der Achse liegt.
        if (bruchDehnung(w) <= 25) {
          svg += circle(plot.X(epsBruch), plot.Y(w.zugfestigkeit), 4, "lab-dot-small");
        }
        const sigma = zugSpannung(v);
        const dehnung = zugDehnung(v);
        if (sigma <= 700 && dehnung <= 25) {
          svg += circle(plot.X(dehnung), plot.Y(sigma), 5, "lab-dot-small");
          svg += circle(plot.X(dehnung), plot.Y(sigma), 9, "lab-dot-small");
        }
        svg += text(
          60,
          326,
          `Zustand: ${zugZustand(v)} · Dehnung ${zahl(dehnung, 2)} %`,
          "lab-text-small",
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 3 · Dimensionierung ─────────────────────────────────────────────────

/** Werkstoffkennwerte für die Dimensionierung; Richtwerte aus den Tabellen. */
export interface Baustoffangaben {
  name: string;
  /** Maßgebender Festigkeitswert in N/mm². */
  kennwert: number;
  /** Name des Kennwerts, z. B. Rp0,2. */
  kennwertName: string;
  hinweis: string;
}

export const BAUSTOFFE: Record<number, Baustoffangaben> = {
  1: {
    name: "Stahl S235JR",
    kennwert: 235,
    kennwertName: "Rp0,2",
    hinweis: "Stahl ist zäh und kann sich plastisch verformen.",
  },
  2: {
    name: "Aluminium EN AW-6082 T6",
    kennwert: 260,
    kennwertName: "Rp0,2",
    hinweis: "Aluminium ist leicht und gut formbar, aber weicher als Stahl.",
  },
  3: {
    name: "Beton C30/37",
    kennwert: 30,
    kennwertName: "fc,k",
    hinweis: "Beton ist ein Druckbaustoff; seine Zugfestigkeit ist nur etwa ein Zehntel so groß.",
  },
};

export const SICHERHEITSFaktor = 1.5;

const BAUSTOFF_OPTIONEN = [
  { value: 1, label: "Stahl S235JR" },
  { value: 2, label: "Aluminium EN AW-6082 T6" },
  { value: 3, label: "Beton C30/37" },
];

export function baustoff(v: LabValues): Baustoffangaben {
  return BAUSTOFFE[v.werkstoff] ?? BAUSTOFFE[1];
}

export function baustoffFlaeche(v: LabValues): number {
  return v.breite * v.dicke;
}

export function baustoffSpannung(v: LabValues): number {
  return v.kraft / baustoffFlaeche(v);
}

export function baustoffZulaessig(v: LabValues): number {
  return baustoff(v).kennwert / SICHERHEITSFaktor;
}

export function baustoffAuslastung(v: LabValues): number {
  return baustoffSpannung(v) / baustoffZulaessig(v);
}

export function baustoffBewertung(v: LabValues): string {
  const eta = baustoffAuslastung(v);
  if (eta <= 0.8) return "sehr großzügig dimensioniert";
  if (eta <= 1) return "tragfähig dimensioniert";
  if (eta <= 1.5) return "zu schwach dimensioniert";
  return "zu schwach: trägt die Last nicht";
}

export function baustoffKennwert(v: LabValues): string {
  const b = baustoff(v);
  return `${b.name}: ${b.kennwertName} = ${zahl(b.kennwert)} N/mm² (Tabellenwert), S = ${zahl(
    SICHERHEITSFaktor,
    1,
  )}`;
}

const DRUCK_OBEN = 230;
const DRUCK_SPANNE = 120;
const KRAFT_MAX_DIM = 200000;

export function dimensionierungLab(): LabDefinition {
  return {
    kind: "maschinen-dimensionierung",
    title: "Druckstab dimensionieren",
    intro:
      "Wähle den Werkstoff, stelle die Last ein und dimensioniere den Stab so, dass die Auslastung stimmt. Der Sicherheitsfaktor S = 1,5 ist fest eingestellt.",
    params: [
      { key: "werkstoff", type: "choice", label: "Werkstoff", options: BAUSTOFF_OPTIONEN, value: 1 },
      {
        key: "kraft",
        type: "range",
        label: "Last F",
        unit: "N",
        min: 0,
        max: KRAFT_MAX_DIM,
        step: 5000,
        value: 120000,
      },
      {
        key: "breite",
        type: "range",
        label: "Breite b",
        unit: "mm",
        min: 20,
        max: 200,
        step: 10,
        value: 40,
      },
      {
        key: "dicke",
        type: "range",
        label: "Dicke d",
        unit: "mm",
        min: 5,
        max: 60,
        step: 5,
        value: 15,
      },
    ],
    readouts: [
      {
        key: "flaeche",
        label: "Querschnittsfläche",
        unit: "mm²",
        digits: 0,
        compute: (v) => baustoffFlaeche(v),
      },
      {
        key: "spannung",
        label: "Druckspannung σ",
        unit: "N/mm²",
        digits: 1,
        emphasis: true,
        compute: (v) => baustoffSpannung(v),
      },
      {
        key: "zulaessig",
        label: "Zulässige Spannung",
        unit: "N/mm²",
        digits: 1,
        compute: (v) => baustoffZulaessig(v),
      },
      {
        key: "auslastung",
        label: "Auslastung",
        digits: 2,
        compute: (v) => baustoffAuslastung(v),
      },
      { key: "bewertung", label: "Beurteilung", compute: (v) => baustoffBewertung(v) },
      { key: "kennwert", label: "Kennwert", compute: (v) => baustoffKennwert(v) },
    ],
    goals: [
      {
        id: "tragfaehig",
        text: "Dimensioniere den Stab so, dass die Auslastung höchstens 1,00 beträgt.",
        check: (v) => baustoffAuslastung(v) <= 1,
      },
      {
        id: "zu-schwach",
        text: "Zeige eine zu schwache Dimensionierung: Auslastung über 1,50.",
        check: (v) => baustoffAuslastung(v) > 1.5,
      },
      {
        id: "aluminium",
        text: "Wähle Aluminium und dimensioniere so, dass die Auslastung höchstens 0,80 beträgt.",
        check: (v) => v.werkstoff === 2 && baustoffAuslastung(v) <= 0.8,
      },
    ],
    view: {
      render(v) {
        let svg = open("Druckstab unter Last mit Querschnitt, Spannung und Auslastung");
        svg += text(20, 26, "Druckstab: Dimensionierung mit Tabellenwerten", "lab-text lab-text-strong");
        // Der Stab im Schnitt.
        const breitePx = 40 + ((v.breite - 20) / 180) * 160;
        const len = (DRUCK_SPANNE * v.kraft) / KRAFT_MAX_DIM;
        svg += rect(150 - breitePx / 2, DRUCK_OBEN, breitePx, 60, "lab-fill-a", 'rx="4"');
        svg += arrow(150, DRUCK_OBEN - len, 150, DRUCK_OBEN, "lab-side-a");
        svg += handle("kraft", 150, DRUCK_OBEN - len, "Last F");
        svg += text(
          150,
          315,
          `${zahl(v.breite)} mm × ${zahl(v.dicke)} mm · A = ${zahl(baustoffFlaeche(v))} mm²`,
          "lab-text-small",
          "middle",
        );
        // Die Zahlen im Überblick.
        svg += infoBox(
          288,
          60,
          [
            [`Werkstoff: ${baustoff(v).name}`, "lab-text-small"],
            [`${baustoff(v).kennwertName} = ${zahl(baustoff(v).kennwert)} N/mm²`, "lab-text-small"],
            [`σ = ${zahl(baustoffSpannung(v), 1)} N/mm²`, "lab-text lab-text-strong"],
            [`σzul = ${zahl(baustoffZulaessig(v), 1)} N/mm²`, "lab-text-small"],
            [`Auslastung: ${zahl(baustoffAuslastung(v), 2)}`, "lab-text lab-text-strong"],
            [baustoffBewertung(v), "lab-text-small"],
          ],
        );
        // Der Balken der Auslastung: 1,0 ist die Grenze.
        svg += text(288, 230, "Auslastung (Grenze 1,00)", "lab-text-small");
        svg += rect(288, 240, 180, 14, "lab-bar-ghost", 'rx="3"');
        svg += rect(
          288,
          240,
          (180 * Math.min(baustoffAuslastung(v), 1.5)) / 1.5,
          14,
          baustoffAuslastung(v) <= 1 ? "lab-bar-ok" : "lab-bar-bad",
          'rx="3"',
        );
        svg += line(408, 236, 408, 258, "lab-ink");
        svg += textPanel(288, 264, 200, wrap(baustoff(v).hinweis, 30));
        return `${svg}</svg>`;
      },
      handles: {
        kraft: {
          x: "kraft",
          y: "kraft",
          drag: (p) => ({
            kraft: ((DRUCK_OBEN - p.y) / DRUCK_SPANNE) * KRAFT_MAX_DIM,
          }),
        },
      },
    },
  };
}

// ─── 4 · Aufbau und Funktion einer Maschine ─────────────────────────────

/** Die Stufen der Energiekette, die jede Maschine durchläuft. */
export const STUFEN = [
  "Energiequelle",
  "Bewegungsumformer",
  "Übertragung",
  "Arbeitsmaschine",
];

interface Maschinendaten {
  name: string;
  bauteile: [string, string, string, string];
  funktionen: [string, string, string, string];
}

export const MASCHINEN: Record<number, Maschinendaten> = {
  1: {
    name: "Windrad",
    bauteile: [
      "Wind und Rotorblätter",
      "Nabe und Hauptwelle",
      "Getriebe",
      "Generator und Wechselrichter",
    ],
    funktionen: [
      "Der Wind treibt die Rotorblätter an und liefert die Energiequelle.",
      "Nabe und Hauptwelle nehmen den Wind auf und leiten das Drehmoment weiter.",
      "Das Getriebe reduziert die Drehzahl und erhöht das Drehmoment.",
      "Der Generator wandelt die mechanische Leistung in Strom, der Wechselrichter macht ihn netzfähig.",
    ],
  },
  2: {
    name: "Hafenkran",
    bauteile: [
      "Diesel oder Stromnetz",
      "Motor",
      "Getriebe und Seilwinden",
      "Kranhaken mit Last",
    ],
    funktionen: [
      "Diesel oder Stromnetz liefern die Energie für den Kran.",
      "Der Motor wandelt die Energie in eine Drehung um.",
      "Getriebe und Seilwinden übertragen das Drehmoment auf den Haken.",
      "Der Kranhaken hebt die Last, senkt sie ab und setzt sie ab.",
    ],
  },
  3: {
    name: "Verbrennungsmotor",
    bauteile: [
      "Kraftstoff",
      "Zylinder und Kolben",
      "Kurbelwelle und Getriebe",
      "Räder",
    ],
    funktionen: [
      "Der Kraftstoff liefert die chemische Energie.",
      "Im Zylinder verbrennt der Kraftstoff, der Kolben wandelt den Druck in Bewegung.",
      "Kurbelwelle und Getriebe übertragen die Drehung auf die Räder.",
      "Die Räder treiben das Fahrzeug an und überwinden die Reibung.",
    ],
  },
};

const MASCHINEN_OPTIONEN = [
  { value: 1, label: "Windrad" },
  { value: 2, label: "Hafenkran" },
  { value: 3, label: "Verbrennungsmotor" },
];

const STUFEN_OPTIONEN = STUFEN.map((stufe, index) => ({ value: index + 1, label: stufe }));

export function maschine(v: LabValues): Maschinendaten {
  return MASCHINEN[v.anlage] ?? MASCHINEN[1];
}

export function maschineBauteil(v: LabValues): string {
  return maschine(v).bauteile[v.stufe - 1];
}

export function maschineFunktion(v: LabValues): string {
  return maschine(v).funktionen[v.stufe - 1];
}

export function maschineKette(v: LabValues): string {
  return maschine(v).bauteile.join(" → ");
}

export function maschineNutzleistung(v: LabValues): number {
  return (v.eingang * v.wirkungsgrad) / 100;
}

export function maschineVerlust(v: LabValues): number {
  return v.eingang - maschineNutzleistung(v);
}

export function maschinenfunktionLab(): LabDefinition {
  return {
    kind: "maschinen-funktion",
    title: "Energiekette einer Maschine",
    intro:
      "Wähle die Maschine und die Stufe der Energiekette. Ordne die Baugruppe zu und prüfe, wie viel Leistung am Ende nutzbar ist.",
    params: [
      { key: "anlage", type: "choice", label: "Maschine", options: MASCHINEN_OPTIONEN, value: 1 },
      { key: "stufe", type: "choice", label: "Stufe der Energiekette", options: STUFEN_OPTIONEN, value: 2 },
      {
        key: "eingang",
        type: "range",
        label: "Leistung am Eingang",
        unit: "kW",
        min: 0,
        max: 4000,
        step: 100,
        value: 1200,
      },
      {
        key: "wirkungsgrad",
        type: "range",
        label: "Wirkungsgrad der Anlage",
        unit: "%",
        min: 10,
        max: 70,
        step: 1,
        value: 45,
      },
    ],
    readouts: [
      { key: "bauteil", label: "Baugruppe", emphasis: true, compute: (v) => maschineBauteil(v) },
      { key: "funktion", label: "Funktion", compute: (v) => maschineFunktion(v) },
      { key: "kette", label: "Energiekette", compute: (v) => maschineKette(v) },
      {
        key: "nutzleistung",
        label: "Nutzleistung",
        unit: "kW",
        digits: 0,
        emphasis: true,
        compute: (v) => maschineNutzleistung(v),
      },
      {
        key: "verlust",
        label: "Verlustleistung",
        unit: "kW",
        digits: 0,
        compute: (v) => maschineVerlust(v),
      },
    ],
    goals: [
      {
        id: "nutzleistung",
        text: "Erreiche eine Nutzleistung von mehr als 1000 kW.",
        check: (v) => maschineNutzleistung(v) > 1000,
      },
      {
        id: "energiequelle",
        text: "Wechsle zum Verbrennungsmotor und ordne die Stufe Energiequelle zu.",
        check: (v) => v.anlage === 3 && v.stufe === 1,
      },
      {
        id: "kleiner-wirkungsgrad",
        text: "Erreiche mehr als 1000 kW Nutzleistung, obwohl der Wirkungsgrad unter 40 % bleibt.",
        check: (v) => v.wirkungsgrad < 40 && maschineNutzleistung(v) > 1000,
      },
    ],
    view: {
      render(v) {
        let svg = open("Energiekette einer Maschine mit Quelle, Umformer, Übertragung und Arbeitsmaschine");
        svg += text(20, 26, `Energiekette: ${maschine(v).name}`, "lab-text lab-text-strong");
        // Die vier Stufen der Kette.
        for (let i = 0; i < 4; i += 1) {
          const x = 20 + i * 125;
          const gewaehlt = v.stufe === i + 1;
          svg += rect(x, 60, 110, 80, gewaehlt ? "lab-fill-a" : "lab-shape", 'rx="8"');
          svg += text(x + 55, 82, STUFEN[i], "lab-text-small", "middle");
          const teile = wrap(maschine(v).bauteile[i], 16);
          teile.slice(0, 3).forEach((teil, j) => {
            svg += text(x + 55, 102 + j * 14, teil, "lab-text-small", "middle");
          });
          if (i < 3) svg += arrow(x + 111, 100, x + 123, 100, "lab-side-a");
        }
        // Die Funktion der gewählten Stufe.
        svg += infoBox(
          20,
          170,
          wrap(`${maschineBauteil(v)}: ${maschineFunktion(v)}`, 62).map(
            (zeile) => [zeile, "lab-text-small"] as [string, string],
          ),
        );
        // Die Leistungsbilanz.
        const balken = [
          ["Leistung am Eingang", v.eingang, 4000, "lab-bar-a"],
          ["Nutzleistung", maschineNutzleistung(v), 4000, "lab-bar-ok"],
          ["Verlustleistung", maschineVerlust(v), 4000, "lab-bar-bad"],
        ] as const;
        balken.forEach(([label, wert, max, klasse], i) => {
          const y = 220 + i * 30;
          svg += text(20, y + 12, label, "lab-text-small");
          svg += rect(160, y, 280, 16, "lab-bar-ghost", 'rx="3"');
          svg += rect(160, y, (280 * wert) / max, 16, klasse, 'rx="3"');
          svg += text(450, y + 12, `${zahl(wert)} kW`, "lab-text-small", "end");
        });
        svg += text(
          20,
          322,
          `Wirkungsgrad ${zahl(v.wirkungsgrad)} % · Nutzleistung ${zahl(maschineNutzleistung(v))} kW`,
          "lab-text-small",
        );
        return `${svg}</svg>`;
      },
    },
  };
}
