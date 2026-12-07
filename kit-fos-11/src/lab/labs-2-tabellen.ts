import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues, Pt } from "../model/types";
import { clamp, handle, infoBox, line, open, polyline, rect, sectorPath, text } from "./svg";

/*
 * Workshops of Lernbereich 2: how a table is built from a task (Eingabe,
 * Verarbeitung, Ausgabe), how cell references behave when a formula is
 * copied, how functions and conditions decide a result and which diagram
 * makes a data set readable.
 */

/** A number the German way: thousands separated by a space, decimal comma. */
function de(value: number, digits = 2): string {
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

// ─── 1 · Aufgabenanalyse mit dem EVA-Prinzip ────────────────────────────

const MATERIALKOSTEN = 14;
const BEARBEITUNGSKOSTEN = 6.5;
const VERKAUFSPREIS = 45;

const BEREICH_OPTIONEN = [
  { value: 1, label: "noch nicht zugeordnet" },
  { value: 2, label: "Eingabebereich" },
  { value: 3, label: "Verarbeitungsbereich" },
  { value: 4, label: "Ausgabebereich" },
];

/** What belongs into each area of the table. */
const AREA_INHALT: Record<number, string[]> = {
  2: [
    "Stückzahl",
    "Materialkosten je Stück",
    "Bearbeitungskosten je Stück",
    "Verkaufspreis je Stück",
  ],
  3: [
    "Stückpreis = Material + Bearbeitung",
    "Gesamtkosten = Stückpreis · Anzahl",
    "Umsatz = Verkaufspreis · Anzahl",
    "Gewinn = Umsatz − Gesamtkosten",
  ],
  4: ["Gewinn", "Umsatz", "Gesamtkosten"],
};

/** The hint that names the content of the chosen area. */
export function evaHinweis(v: LabValues): string {
  if (v.bereich === 1) return "Wähle einen Bereich: Eingabe, Verarbeitung oder Ausgabe.";
  if (v.bereich === 2)
    return "Eingabe: Stückzahl, Material-, Bearbeitungs- und Verkaufskosten — diese Werte gibst du ein.";
  if (v.bereich === 3)
    return "Verarbeitung: Stückpreis, Gesamtkosten, Umsatz und Gewinn — das sind die Formeln.";
  return "Ausgabe: Gewinn, Umsatz und Gesamtkosten — das sind die Ergebnisse der Rechnung.";
}

/** The feedback after the learner confirmed the assignment. */
export function evaRueckmeldung(v: LabValues): string {
  const hinweis = evaHinweis(v);
  if (v.geprueft !== 1) return hinweis;
  return `Zuordnung bestätigt. ${hinweis}`;
}

export function evaLab(): LabDefinition {
  const stueckpreis = MATERIALKOSTEN + BEARBEITUNGSKOSTEN;
  return {
    kind: "tabellen-eva",
    title: "Aufgabenanalyse: Eingabe, Verarbeitung, Ausgabe",
    intro:
      "Analysiere die Aufgabe: Welche Werte werden eingegeben, was wird daraus berechnet und was ist das Ergebnis? Ordne die Bereiche zu und beobachte die Rechnung.",
    params: [
      {
        key: "menge",
        type: "range",
        label: "Stückzahl",
        unit: "Stück",
        min: 0,
        max: 120,
        step: 10,
        value: 60,
      },
      {
        key: "bereich",
        type: "choice",
        label: "Bereich der Tabelle",
        options: BEREICH_OPTIONEN,
        value: 1,
      },
      { key: "geprueft", type: "state", value: 0, resetOnChange: true },
    ],
    readouts: [
      {
        key: "auftrag",
        label: "Aufgabe",
        compute: () =>
          `Material ${de(MATERIALKOSTEN)} €, Bearbeitung ${de(BEARBEITUNGSKOSTEN)} €, Verkauf ${de(VERKAUFSPREIS)} € je Stück`,
      },
      {
        key: "stueckpreis",
        label: "Stückpreis",
        unit: "€",
        digits: 2,
        compute: () => stueckpreis,
      },
      {
        key: "gesamt",
        label: "Gesamtkosten",
        unit: "€",
        digits: 2,
        compute: (v) => stueckpreis * v.menge,
      },
      {
        key: "gewinn",
        label: "Gewinn",
        unit: "€",
        digits: 2,
        emphasis: true,
        compute: (v) => (VERKAUFSPREIS - stueckpreis) * v.menge,
      },
      { key: "hinweis", label: "Hinweis", compute: (v) => evaRueckmeldung(v) },
    ],
    goals: [
      {
        id: "eingabe",
        text: "Ordne die eingegebenen Werte dem Eingabebereich zu und bestätige deine Zuordnung.",
        check: (v) => v.bereich === 2 && v.geprueft === 1,
      },
      {
        id: "verarbeitung",
        text: "Ordne die Formeln dem Verarbeitungsbereich zu und bestätige deine Zuordnung.",
        check: (v) => v.bereich === 3 && v.geprueft === 1,
      },
      {
        id: "ausgabe",
        text:
          "Stelle 80 Stück ein und ordne das Ergebnis dem Ausgabebereich zu.",
        check: (v) => v.bereich === 4 && v.geprueft === 1 && v.menge === 80,
      },
    ],
    actions: [{ id: "bestaetigen", label: "Zuordnung bestätigen", apply: () => ({ geprueft: 1 }) }],
    witnesses: {
      eingabe: { menge: 60, bereich: 2, geprueft: 1 },
      verarbeitung: { menge: 60, bereich: 3, geprueft: 1 },
      ausgabe: { menge: 80, bereich: 4, geprueft: 1 },
    },
    view: {
      render(v) {
        let svg = open(
          "Aufgabenanalyse mit den drei Bereichen einer Tabelle: Eingabe, Verarbeitung und Ausgabe",
        );
        svg += text(20, 26, "Bauteile herstellen und verkaufen", "lab-text lab-text-strong");
        svg += text(
          20,
          44,
          `je Stück ${de(MATERIALKOSTEN)} € Material, ${de(BEARBEITUNGSKOSTEN)} € Bearbeitung, Verkauf ${de(VERKAUFSPREIS)} €`,
          "lab-text-small",
        );
        const bereiche: Array<[number, string]> = [
          [2, "Eingabebereich"],
          [3, "Verarbeitungsbereich"],
          [4, "Ausgabebereich"],
        ];
        bereiche.forEach(([wert, titel], i) => {
          const x = 20 + i * 165;
          const aktiv = v.bereich === wert;
          svg += rect(x, 58, 155, 166, aktiv ? "lab-fill-a" : "lab-panel", 'rx="8"');
          svg += text(x + 10, 78, titel, aktiv ? "lab-text-small lab-text-strong" : "lab-text-small");
          const inhalt = AREA_INHALT[wert];
          let y = 98;
          inhalt.forEach((zeile) => {
            wrap(zeile, 23).forEach((teil) => {
              svg += text(x + 10, y, teil, "lab-text-small");
              y += 16;
            });
            y += 2;
          });
        });
        svg += text(
          20,
          248,
          `Stückzahl ${de(v.menge, 0)} · Gesamtkosten ${de(stueckpreis * v.menge)} € · Gewinn ${de((VERKAUFSPREIS - stueckpreis) * v.menge)} €`,
          "lab-text lab-text-strong",
        );
        svg += text(
          20,
          268,
          `Zugeordnet: ${BEREICH_OPTIONEN[v.bereich - 1].label}`,
          "lab-text-small",
        );
        svg += infoBox(
          20,
          306,
          wrap(evaRueckmeldung(v), 58).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 2 · Relative und absolute Bezüge ────────────────────────────────────

const BLATT_SPALTEN = ["A", "B", "C", "D", "E", "F", "G"];
const SPALTEN_X = 56;
const SPALTEN_BREITE = 60;
const ZEILEN_Y = 60;
const ZEILEN_HOEHE = 38;

/** The measured values in the data block (rows 2 to 5, columns A and B). */
function messwert(zeile: number, spalte: number): number {
  return 100 + 20 * (zeile - 2) + 40 * (spalte - 1);
}

/** The relative part of the copied formula: it wanders with the target cell. */
function relBezug(v: LabValues): { spalte: number; zeile: number } {
  return { spalte: v.zielSpalte - 3, zeile: v.zielZeile };
}

/** The formula in the target cell, e.g. "=A4*$G$1". */
export function bezugFormel(v: LabValues): string {
  const rel = relBezug(v);
  return `=${BLATT_SPALTEN[rel.spalte - 1]}${rel.zeile}*$G$1`;
}

/** The value the formula returns in the target cell. */
export function bezugWert(v: LabValues): number {
  const rel = relBezug(v);
  return messwert(rel.zeile, rel.spalte) * v.faktor;
}

/** The classification of the reference kind the learner chose. */
export function bezugHinweis(v: LabValues): string {
  if (v.bezug === 1) return "Stufe den Bezug ein: Welche Teile der Formel wandern beim Kopieren mit, welche bleiben stehen?";
  if (v.bezug === 2)
    return "Nur relativ ist sie nicht: der Verweis auf $G$1 ist absolut adressiert.";
  if (v.bezug === 3)
    return "Nur absolut ist sie nicht: der Bezug auf den Messwert wandert mit.";
  return "Richtig: der Messwert-Bezug ist relativ, $G$1 bleibt beim Kopieren stehen.";
}

export function bezugRueckmeldung(v: LabValues): string {
  const hinweis = bezugHinweis(v);
  if (v.geprueft !== 1) return hinweis;
  return `Einschätzung bestätigt. ${hinweis}`;
}

export function bezuegeLab(): LabDefinition {
  return {
    kind: "tabellen-bezuege",
    title: "Bezüge: relativ, absolut, gemischt",
    intro:
      "Kopiere die Formel aus D2 an eine andere Stelle: Der relative Bezug wandert mit, der absolute bleibt stehen. Ziehe den Kopierpunkt und beobachte die Formel.",
    params: [
      {
        key: "zielZeile",
        type: "range",
        label: "Zeile der Formel",
        unit: "",
        min: 2,
        max: 5,
        step: 1,
        value: 3,
      },
      {
        key: "zielSpalte",
        type: "range",
        label: "Spalte der Formel",
        unit: "",
        min: 4,
        max: 5,
        step: 1,
        value: 4,
      },
      {
        key: "faktor",
        type: "range",
        label: "Faktor in G1",
        unit: "",
        min: 1,
        max: 9,
        step: 1,
        value: 3,
      },
      {
        key: "bezug",
        type: "choice",
        label: "Art des Bezugs",
        options: [
          { value: 1, label: "noch nicht eingestuft" },
          { value: 2, label: "relativ" },
          { value: 3, label: "absolut" },
          { value: 4, label: "gemischt" },
        ],
        value: 1,
      },
      { key: "geprueft", type: "state", value: 0, resetOnChange: true },
    ],
    readouts: [
      {
        key: "formel",
        label: "Formel in der Zielzelle",
        compute: (v) => bezugFormel(v),
      },
      {
        key: "wert",
        label: "Ergebniswert",
        unit: "",
        digits: 0,
        emphasis: true,
        compute: (v) => bezugWert(v),
      },
      {
        key: "relativ",
        label: "Relativer Teil",
        compute: (v) => `${BLATT_SPALTEN[relBezug(v).spalte - 1]}${relBezug(v).zeile} wandert mit`,
      },
      {
        key: "absolut",
        label: "Absoluter Teil",
        compute: () => "$G$1 bleibt stehen",
      },
      { key: "hinweis", label: "Hinweis", compute: (v) => bezugRueckmeldung(v) },
    ],
    goals: [
      {
        id: "relativ",
        text: "Verschiebe den Kopierpunkt so, dass der relative Bezug auf A4 zeigt.",
        check: (v) => v.zielZeile === 4 && v.zielSpalte === 4,
      },
      {
        id: "gemischt",
        text:
          "Stufe den Bezug richtig ein und bestätige deine Einschätzung: die Formel mischt relative und absolute Teile.",
        check: (v) => v.bezug === 4 && v.geprueft === 1,
      },
      {
        id: "wert",
        text: "Erreiche den Ergebniswert 600 (Messwert 200, Faktor 3).",
        check: (v) => v.zielZeile === 5 && v.zielSpalte === 5 && v.faktor === 3,
      },
    ],
    actions: [{ id: "bestaetigen", label: "Einschätzung bestätigen", apply: () => ({ geprueft: 1 }) }],
    witnesses: {
      relativ: { zielZeile: 4, zielSpalte: 4, faktor: 3, bezug: 1, geprueft: 0 },
      gemischt: { zielZeile: 3, zielSpalte: 4, faktor: 3, bezug: 4, geprueft: 1 },
      wert: { zielZeile: 5, zielSpalte: 5, faktor: 3, bezug: 1, geprueft: 0 },
    },
    view: {
      render(v) {
        let svg = open(
          "Tabellenblatt mit Datenblock, Faktorzelle G1, Ausgangsformel in D2 und verschiebbarer Kopierpunkt",
        );
        svg += text(20, 24, "Blatt mit Datenblock und Formel", "lab-text lab-text-strong");
        svg += text(20, 42, "Ausgangsformel in D2: =A2*$G$1", "lab-text-small");
        BLATT_SPALTEN.forEach((name, i) => {
          const x = SPALTEN_X + i * SPALTEN_BREITE;
          svg += text(x + SPALTEN_BREITE / 2, 54, name, "lab-text-tick", "middle");
        });
        for (let zeile = 1; zeile <= 5; zeile++) {
          const y = ZEILEN_Y + (zeile - 1) * ZEILEN_HOEHE;
          svg += text(SPALTEN_X - 8, y + 27, String(zeile), "lab-text-tick", "end");
          for (let spalte = 1; spalte <= 7; spalte++) {
            const x = SPALTEN_X + (spalte - 1) * SPALTEN_BREITE;
            svg += rect(x, y, SPALTEN_BREITE, ZEILEN_HOEHE, "lab-shape", 'rx="4"');
          }
        }
        for (let zeile = 2; zeile <= 5; zeile++) {
          for (let spalte = 1; spalte <= 2; spalte++) {
            const x = SPALTEN_X + (spalte - 1) * SPALTEN_BREITE;
            const y = ZEILEN_Y + (zeile - 1) * ZEILEN_HOEHE;
            svg += text(
              x + SPALTEN_BREITE / 2,
              y + 27,
              String(messwert(zeile, spalte)),
              "lab-text-small",
              "middle",
            );
          }
        }
        const faktorX = SPALTEN_X + 6 * SPALTEN_BREITE;
        svg += rect(faktorX, ZEILEN_Y, SPALTEN_BREITE, ZEILEN_HOEHE, "lab-fill-b", 'rx="4"');
        svg += text(faktorX + SPALTEN_BREITE / 2, ZEILEN_Y + 27, String(v.faktor), "lab-text-small", "middle");
        const rel = relBezug(v);
        const relX = SPALTEN_X + (rel.spalte - 1) * SPALTEN_BREITE;
        const relY = ZEILEN_Y + (rel.zeile - 1) * ZEILEN_HOEHE;
        svg += rect(relX + 3, relY + 3, SPALTEN_BREITE - 6, ZEILEN_HOEHE - 6, "lab-fill-a", 'rx="4"');
        svg += text(relX + SPALTEN_BREITE / 2, relY + 27, String(messwert(rel.zeile, rel.spalte)), "lab-text-small", "middle");
        const zielX = SPALTEN_X + (v.zielSpalte - 1) * SPALTEN_BREITE;
        const zielY = ZEILEN_Y + (v.zielZeile - 1) * ZEILEN_HOEHE;
        svg += rect(zielX + 3, zielY + 3, SPALTEN_BREITE - 6, ZEILEN_HOEHE - 6, "lab-fill-ok", 'rx="4"');
        svg += text(zielX + SPALTEN_BREITE / 2, zielY + 27, bezugFormel(v), "lab-text-small", "middle");
        svg += handle(
          "kopierpunkt",
          zielX + SPALTEN_BREITE / 2,
          zielY + ZEILEN_HOEHE / 2,
          "Kopierpunkt auf eine andere Zelle ziehen",
        );
        svg += text(20, 272, `Formel: ${bezugFormel(v)} = ${de(bezugWert(v), 0)}`, "lab-text lab-text-strong");
        svg += infoBox(
          20,
          298,
          wrap(bezugRueckmeldung(v), 70).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
      handles: {
        kopierpunkt: {
          x: "zielSpalte",
          y: "zielZeile",
          drag: (p: Pt) => {
            const spaltenIndex = Math.round((p.x - SPALTEN_X - SPALTEN_BREITE / 2) / SPALTEN_BREITE) + 1;
            const zeilenIndex = Math.round((p.y - ZEILEN_Y - ZEILEN_HOEHE / 2) / ZEILEN_HOEHE) + 1;
            return {
              zielSpalte: clamp(spaltenIndex, 4, 5),
              zielZeile: clamp(zeilenIndex, 2, 5),
            };
          },
        },
      },
    },
  };
}

// ─── 3 · WENN, UND, ODER und NICHT ───────────────────────────────────────

const NOTEN_OPTIONEN = [
  { value: 1, label: "1 (sehr gut)" },
  { value: 2, label: "2 (gut)" },
  { value: 3, label: "3 (befriedigend)" },
  { value: 4, label: "4 (mangelhaft)" },
];

const OPERATOR_OPTIONEN = [
  { value: 1, label: "noch nicht eingestuft" },
  { value: 2, label: "UND" },
  { value: 3, label: "ODER" },
  { value: 4, label: "NICHT" },
];

/** A note of 3 or 4 is too bad. */
function noteSchlecht(v: LabValues): boolean {
  return v.note >= 3;
}

/** The work took longer than allowed. */
function zeitLang(v: LabValues): boolean {
  return v.zeit > v.grenze;
}

/** The result of the chosen logical link. */
export function wennErgebnis(v: LabValues): string {
  if (v.operator === 1) return "nicht ausgewertet";
  if (v.operator === 2) return noteSchlecht(v) && zeitLang(v) ? "nicht bestanden" : "bestanden";
  if (v.operator === 3) return noteSchlecht(v) || zeitLang(v) ? "nicht bestanden" : "bestanden";
  return !noteSchlecht(v) && !zeitLang(v) ? "nicht bestanden" : "bestanden";
}

/** The two conditions as they are checked. */
export function wennBedingungen(v: LabValues): string {
  const note = noteSchlecht(v) ? "schlecht" : "gut";
  const zeit = zeitLang(v) ? "zu lang" : "in Ordnung";
  return `Note ${v.note} (${note}), Zeit ${de(v.zeit, 0)} min (${zeit})`;
}

/** The rule of the task with the chosen link. */
export function wennRegel(v: LabValues): string {
  if (v.operator === 1) return "Wähle die Verknüpfung: UND, ODER oder NICHT.";
  const operator = OPERATOR_OPTIONEN[v.operator - 1].label;
  if (v.operator === 4)
    return `nicht bestanden, wenn NICHT (die Note schlechter als 2 ist ODER die Zeit über ${de(v.grenze, 0)} min liegt)`;
  return `nicht bestanden, wenn die Note schlechter als 2 ist ${operator} die Zeit über ${de(v.grenze, 0)} min liegt`;
}

export function wennRueckmeldung(v: LabValues): string {
  if (v.operator === 1) return "Wähle die logische Verknüpfung: UND, ODER oder NICHT.";
  if (v.operator === 3)
    return "Die Aufgabe verlangt ODER: eine schlechte Note oder eine zu lange Bearbeitungszeit führen zum Durchfallen.";
  if (v.operator === 2)
    return "Mit UND müssen beide Bedingungen zutreffen. Das ist strenger als ODER und ändert das Ergebnis.";
  return "Mit NICHT fällt das Werkstück nur durch, wenn keine der beiden Bedingungen zutrifft.";
}

export function wennLab(): LabDefinition {
  return {
    kind: "tabellen-wenn",
    title: "WENN-Funktion und logische Verknüpfungen",
    intro:
      "Ein Werkstück gilt als nicht bestanden, wenn die Note schlecht ist oder die Bearbeitungszeit über der Zeitgrenze liegt. Probiere die Verknüpfungen UND, ODER und NICHT aus.",
    params: [
      { key: "note", type: "choice", label: "Note", options: NOTEN_OPTIONEN, value: 3 },
      {
        key: "zeit",
        type: "range",
        label: "Bearbeitungszeit",
        unit: "min",
        min: 5,
        max: 60,
        step: 5,
        value: 40,
      },
      {
        key: "grenze",
        type: "range",
        label: "Zeitgrenze",
        unit: "min",
        min: 10,
        max: 50,
        step: 5,
        value: 25,
      },
      {
        key: "operator",
        type: "choice",
        label: "Verknüpfung",
        options: OPERATOR_OPTIONEN,
        value: 1,
      },
    ],
    readouts: [
      { key: "bedingungen", label: "Bedingungen", compute: (v) => wennBedingungen(v) },
      { key: "regel", label: "Regel", compute: (v) => wennRegel(v) },
      {
        key: "ergebnis",
        label: "Ergebnis",
        emphasis: true,
        compute: (v) => wennErgebnis(v),
      },
      { key: "hinweis", label: "Hinweis", compute: (v) => wennRueckmeldung(v) },
    ],
    goals: [
      {
        id: "und",
        text:
          "Mit UND bleibt ein Werkstück mit schlechter Note, aber kurzer Bearbeitungszeit bestanden.",
        check: (v) => v.operator === 2 && v.note === 4 && v.zeit <= v.grenze && wennErgebnis(v) === "bestanden",
      },
      {
        id: "oder",
        text: "Mit ODER fällt dasselbe Werkstück durch.",
        check: (v) => v.operator === 3 && v.note === 4 && v.zeit <= v.grenze && wennErgebnis(v) === "nicht bestanden",
      },
      {
        id: "nicht",
        text:
          "Mit NICHT dreht sich die Regel um: Ein Werkstück, das in beiden Punkten passt, gilt dann als nicht bestanden.",
        check: (v) => v.operator === 4 && v.note <= 2 && v.zeit <= v.grenze && wennErgebnis(v) === "nicht bestanden",
      },
    ],
    witnesses: {
      und: { note: 4, zeit: 20, grenze: 25, operator: 2 },
      oder: { note: 4, zeit: 20, grenze: 25, operator: 3 },
      nicht: { note: 2, zeit: 20, grenze: 25, operator: 4 },
    },
    view: {
      render(v) {
        let svg = open(
          "Prüftabelle für ein Werkstück mit Note, Bearbeitungszeit und dem Ergebnis der logischen Verknüpfung",
        );
        svg += text(20, 26, "Werkstück bewerten", "lab-text lab-text-strong");
        wrap(wennRegel(v), 60).forEach((zeile, i) => {
          svg += text(20, 46 + i * 16, zeile, "lab-text-small");
        });
        const spalten = [
          { titel: "Note", inhalt: `${v.note} (${noteSchlecht(v) ? "schlecht" : "gut"})` },
          {
            titel: "Bearbeitungszeit",
            inhalt: `${de(v.zeit, 0)} min`,
            zweit: `Grenze ${de(v.grenze, 0)} min (${zeitLang(v) ? "zu lang" : "in Ordnung"})`,
          },
          {
            titel: "Ergebnis",
            inhalt: wennErgebnis(v),
            zweit: `Verknüpfung: ${OPERATOR_OPTIONEN[v.operator - 1].label}`,
          },
        ];
        spalten.forEach((spalte, i) => {
          const x = 20 + i * 165;
          svg += rect(x, 100, 155, 100, "lab-panel", 'rx="8"');
          svg += text(x + 10, 120, spalte.titel, "lab-text-small");
          svg += text(x + 10, 146, spalte.inhalt, "lab-text-small lab-text-strong");
          if (spalte.zweit) {
            wrap(spalte.zweit, 24).forEach((zeile, index) => {
              svg += text(x + 10, 168 + index * 16, zeile, "lab-text-small");
            });
          }
        });
        svg += text(20, 216, `Bedingungen: ${wennBedingungen(v)}`, "lab-text-small");
        svg += text(20, 236, `Ergebnis: ${wennErgebnis(v)}`, "lab-text lab-text-strong");
        svg += infoBox(
          20,
          274,
          wrap(wennRueckmeldung(v), 58).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 4 · Diagramm wählen und beurteilen ──────────────────────────────────

const MONATSWERTE = [82, 76, 68, 60, 55, 51, 49, 52, 58, 66, 74, 88];
const MONATE = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const STUNDENWERTE = [4, 3, 3, 4, 6, 9, 13, 16, 18, 17, 13, 8];
const STUNDEN = ["0", "2", "4", "6", "8", "10", "12", "14", "16", "18", "20", "22"];
const ANTEILE = [38, 27, 21, 14];
const ANTEIL_NAMEN = ["Wohnen", "Ernährung", "Mobilität", "Sonstiges"];
const DIAGRAMM_FARBEN = ["lab-fill-a", "lab-fill-b", "lab-fill-c", "lab-shape-2"];

const DATENSAETZE = [
  { value: 1, label: "Energieverbrauch eines Gebäudes über 12 Monate" },
  { value: 2, label: "Temperaturverlauf eines Tages (stündlich)" },
  { value: 3, label: "Budgetanteile eines Haushalts" },
];

const DIAGRAMM_OPTIONEN = [
  { value: 1, label: "noch nicht gewählt" },
  { value: 2, label: "Säulendiagramm" },
  { value: 3, label: "Liniendiagramm" },
  { value: 4, label: "Kreisdiagramm" },
];

const GESTALTUNG_OPTIONEN = [
  { value: 1, label: "noch nicht gewählt" },
  { value: 2, label: "nur Titel" },
  { value: 3, label: "Titel, Achsen und Einheit" },
];

/** The name of a diagram type, found by its option value. */
function diagrammName(wert: number): string {
  return DIAGRAMM_OPTIONEN.find((option) => option.value === wert)?.label ?? "keine Form";
}

/** The diagram type that suits the data set. */
export function empfehlung(v: LabValues): number {
  if (v.datensatz === 1) return 2;
  if (v.datensatz === 2) return 3;
  return 4;
}

/** What the chosen diagram shows. */
export function diagrammAussage(v: LabValues): string {
  if (v.diagramm === 1) return "noch kein Diagramm gewählt";
  if (v.diagramm === 2) return "Säulendiagramm: Größen werden als Balken verglichen.";
  if (v.diagramm === 3) return "Liniendiagramm: ein Verlauf über die Zeit wird sichtbar.";
  return "Kreisdiagramm: Anteile eines Ganzen werden verglichen.";
}

/** How well the chosen diagram fits data set and labelling. */
export function diagrammGuete(v: LabValues): string {
  if (v.diagramm !== empfehlung(v)) return "ungeeignet";
  return v.gestaltung === 3 ? "geeignet" : "teilweise geeignet";
}

export function diagrammRueckmeldung(v: LabValues): string {
  const passend = diagrammName(empfehlung(v));
  if (v.diagramm === 1) return "Wähle eine Diagrammform: Säule, Linie oder Kreis.";
  if (v.gestaltung === 1) return "Sorge auch für die Beschriftung: Titel, Achsen und Einheit.";
  if (v.diagramm !== empfehlung(v))
    return `Für diese Daten passt das Diagramm nicht: ${passend} ist hier geeigneter.`;
  if (v.gestaltung !== 3)
    return `Die Form passt, aber es fehlt die vollständige Beschriftung: Titel, Achsen und Einheit.`;
  return `Passt: ${passend} mit Titel, Achsenbeschriftung und Einheit.`;
}

/** The data of the chosen set. */
function werte(v: LabValues): number[] {
  if (v.datensatz === 1) return MONATSWERTE;
  if (v.datensatz === 2) return STUNDENWERTE;
  return ANTEILE;
}

/** The unit of the chosen set. */
function einheit(v: LabValues): string {
  if (v.datensatz === 1) return "kWh";
  if (v.datensatz === 2) return "°C";
  return "%";
}

/** The largest value of the chosen set, used as the scale. */
function skalaMax(v: LabValues): number {
  if (v.datensatz === 2) return 20;
  return 100;
}

/** Bars over a range, with labels below them. */
function balken(
  x0: number,
  breite: number,
  yBasis: number,
  yOben: number,
  daten: number[],
  max: number,
  beschriftung: string[],
): string {
  const slot = breite / daten.length;
  let out = line(x0, yBasis, x0 + breite, yBasis, "lab-axis");
  daten.forEach((wert, i) => {
    const hoehe = (wert / max) * (yBasis - yOben);
    const x = x0 + i * slot + slot * 0.16;
    const breiteBalken = slot * 0.68;
    out += rect(x, yBasis - hoehe, breiteBalken, hoehe, "lab-fill-a", 'rx="3"');
    out += text(x + breiteBalken / 2, yBasis - hoehe - 5, String(wert), "lab-text-tick", "middle");
    if (beschriftung[i]) {
      out += text(x + breiteBalken / 2, yBasis + 14, beschriftung[i], "lab-text-tick", "middle");
    }
  });
  return out;
}

/** A line through the values, with dots at every point. */
function verlauf(
  x0: number,
  breite: number,
  yBasis: number,
  yOben: number,
  daten: number[],
  max: number,
  beschriftung: string[],
): string {
  const slot = breite / daten.length;
  const punkte = daten.map((wert, i) => ({
    x: x0 + i * slot + slot / 2,
    y: yBasis - (wert / max) * (yBasis - yOben),
  }));
  let out = line(x0, yBasis, x0 + breite, yBasis, "lab-axis");
  out += polyline(punkte, "lab-curve");
  punkte.forEach((punkt, i) => {
    out += `<circle cx="${punkt.x.toFixed(1)}" cy="${punkt.y.toFixed(1)}" r="3" class="lab-dot-fn" />`;
    if (beschriftung[i]) {
      out += text(punkt.x, yBasis + 14, beschriftung[i], "lab-text-tick", "middle");
    }
  });
  return out;
}

/** A pie chart of the shares, with a legend. */
function kreisdiagramm(cx: number, cy: number, radius: number, daten: number[]): string {
  let winkel = 90;
  let out = "";
  daten.forEach((wert, i) => {
    const ende = winkel - (wert / 100) * 360;
    out += `<path d="${sectorPath(cx, cy, radius, winkel, ende)}" class="${DIAGRAMM_FARBEN[i]}" />`;
    winkel = ende;
  });
  return out;
}

/** The legend beside a chart. */
function legende(x: number, y: number, namen: string[], werte: number[], einheitText: string): string {
  let out = "";
  namen.forEach((name, i) => {
    const yy = y + i * 26;
    out += rect(x, yy - 12, 16, 14, DIAGRAMM_FARBEN[i], 'rx="3"');
    out += text(x + 24, yy, `${name}: ${werte[i]} ${einheitText}`, "lab-text-small");
  });
  return out;
}

/** The whole drawing of the chosen data set with the chosen diagram type. */
function chart(v: LabValues): string {
  const daten = werte(v);
  const max = skalaMax(v);
  const beschriftung = v.datensatz === 1 ? MONATE : v.datensatz === 2 ? STUNDEN : [];
  let out = "";
  if (v.datensatz === 3) {
    if (v.diagramm === 4) {
      out += kreisdiagramm(140, 170, 88, daten);
      out += legende(260, 120, ANTEIL_NAMEN, daten, "%");
    } else {
      out += balken(60, 220, 250, 100, daten, max, []);
      out += legende(300, 140, ANTEIL_NAMEN, daten, "%");
    }
    return out;
  }
  if (v.diagramm === 3) {
    out += verlauf(60, 440, 250, 100, daten, max, beschriftung);
  } else if (v.diagramm === 2) {
    out += balken(60, 440, 250, 100, daten, max, beschriftung);
  } else {
    out += text(80, 170, "Für diese Daten ist kein Diagramm gewählt.", "lab-text-small");
  }
  return out;
}

export function diagrammLab(): LabDefinition {
  return {
    kind: "tabellen-diagramm",
    title: "Diagramm wählen und beurteilen",
    intro:
      "Welche Diagrammform macht die Daten lesbar? Wähle die Form, die zur Aufgabe passt, und sorge für Titel, Achsenbeschriftung und Einheit.",
    params: [
      { key: "datensatz", type: "choice", label: "Datensatz", options: DATENSAETZE, value: 1 },
      { key: "diagramm", type: "choice", label: "Diagrammform", options: DIAGRAMM_OPTIONEN, value: 1 },
      { key: "gestaltung", type: "choice", label: "Beschriftung", options: GESTALTUNG_OPTIONEN, value: 1 },
    ],
    readouts: [
      {
        key: "daten",
        label: "Datensatz",
        compute: (v) => DATENSAETZE[v.datensatz - 1].label,
      },
      {
        key: "empfehlung",
        label: "Passende Form",
        compute: (v) => diagrammName(empfehlung(v)),
      },
      { key: "aussage", label: "Aussage", compute: (v) => diagrammAussage(v) },
      {
        key: "guete",
        label: "Aussagekraft",
        emphasis: true,
        compute: (v) => diagrammGuete(v),
      },
      { key: "hinweis", label: "Hinweis", compute: (v) => diagrammRueckmeldung(v) },
    ],
    goals: [
      {
        id: "saeule",
        text:
          "Wähle für die Monatswerte das Säulendiagramm und beschrifte Titel, Achsen und Einheit.",
        check: (v) => v.datensatz === 1 && v.diagramm === 2 && v.gestaltung === 3,
      },
      {
        id: "linie",
        text: "Wähle für den Tagesverlauf das Liniendiagramm und beschrifte es vollständig.",
        check: (v) => v.datensatz === 2 && v.diagramm === 3 && v.gestaltung === 3,
      },
      {
        id: "kreis",
        text:
          "Wähle für die Budgetanteile das Kreisdiagramm und beschrifte Titel, Achsen und Einheit.",
        check: (v) => v.datensatz === 3 && v.diagramm === 4 && v.gestaltung === 3,
      },
    ],
    view: {
      render(v) {
        let svg = open(
          "Diagramm eines Datensatzes mit Balken, Linie oder Kreis und Angaben zur Aussagekraft",
        );
        svg += text(20, 26, DATENSAETZE[v.datensatz - 1].label, "lab-text lab-text-strong");
        svg += text(20, 44, `Werte in ${einheit(v)} · ${diagrammAussage(v)}`, "lab-text-small");
        svg += chart(v);
        svg += text(20, 280, `Form: ${DIAGRAMM_OPTIONEN[v.diagramm - 1].label}`, "lab-text lab-text-strong");
        svg += text(20, 296, `Aussagekraft: ${diagrammGuete(v)}`, "lab-text-small");
        wrap(diagrammRueckmeldung(v), 76).forEach((zeile, index) => {
          svg += text(20, 314 + index * 16, zeile, "lab-text-small");
        });
        return `${svg}</svg>`;
      },
    },
  };
}
