import { MINUS, fmt, round } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { arrow, clamp, handle, infoBox, line, open, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 6: Daten digitalisieren und Formate vergleichen,
 * zwischen Binär- und Hexadezimalsystem umrechnen, Codes mit Prüfsummen
 * prüfen und Datenübertragung, Speicherplatz und Verarbeitung berechnen.
 */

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

/** A row of boxes, one per character; the digit at "hervorgehoben" is picked out. */
function kasten(
  x: number,
  y: number,
  ziffern: string[],
  hoehe: number,
  hervorgehoben = -1,
): string {
  const breite = Math.floor(480 / ziffern.length) - 3;
  let out = "";
  ziffern.forEach((ziffer, i) => {
    const bx = x + i * (breite + 3);
    const gewaehlt = i === hervorgehoben;
    out += rect(bx, y, breite, hoehe, gewaehlt ? "lab-fill-b" : "lab-shape", 'rx="4"');
    out += text(bx + breite / 2, y + hoehe / 2 + 6, ziffer, "lab-text-small lab-text-strong", "middle");
  });
  return out;
}

// ─── 1 · Format-Dial ─────────────────────────────────────────────────────

const INHALT_OPTIONEN = [
  { value: 1, label: "Textdokument" },
  { value: 2, label: "Foto" },
  { value: 3, label: "Sprachaufnahme" },
];

const FORMAT_OPTIONEN = [
  { value: 1, label: "JPEG" },
  { value: 2, label: "MP3" },
  { value: 3, label: "PDF" },
];

const SCHUTZ_OPTIONEN = [
  { value: 1, label: "ohne Schutz" },
  { value: 2, label: "mit Kennwort" },
];

/** Datenmenge des digitalisierten Inhalts bei Qualitätsstufe 10, in MB. */
const DATENMENGE_MB: Record<number, number> = { 1: 2, 2: 20, 3: 4 };

/** Die Dateigröße in MB: Grundmenge des Inhalts mal der Qualitätsstufe in Zehnteln. */
export function dateiGroesse(v: LabValues): number {
  return round((DATENMENGE_MB[v.inhalt] * v.qualitaet) / 10, 2);
}

/** Passt das gewählte Format zum gewählten Inhalt? */
export function formatPasst(v: LabValues): boolean {
  return (
    (v.inhalt === 1 && v.format === 3) ||
    (v.inhalt === 2 && v.format === 1) ||
    (v.inhalt === 3 && v.format === 2)
  );
}

export function eignungText(v: LabValues): string {
  if (formatPasst(v)) return "Das Format passt zum Inhalt.";
  if (v.format === 1) return "JPEG speichert Bilder, aber keine Texte und keinen Ton.";
  if (v.format === 2) return "MP3 speichert Sprache, aber keine Bilder und keine Seiten.";
  return "PDF hält Seiten fest, aber keine Fotos und keine Tonspuren.";
}

export function zugangText(v: LabValues): string {
  if (v.format === 3) return "PDF: Der Text bleibt durchsuchbar und vorlesbar.";
  if (v.format === 1) return "JPEG: Das Bild ist nicht durchsuchbar, der Text fehlt.";
  return "MP3: Der Ton ist nicht durchsuchbar, Untertitel helfen.";
}

export function schutzText(v: LabValues): string {
  if (v.format === 3) {
    return v.schutz === 2
      ? "PDF mit Kennwort: nur Berechtigte öffnen die Datei."
      : "PDF ohne Kennwort: jeder mit der Datei liest sie mit.";
  }
  return "Ohne Kennwortschutz: die Datei ist für alle lesbar, die sie haben.";
}

export function verlustText(v: LabValues): string {
  if (v.format === 3) return "PDF: Der Text bleibt verlustfrei erhalten.";
  if (v.format === 1) return "JPEG: verlustbehaftet, feine Details gehen verloren.";
  return "MP3: verlustbehaftet, hohe Töne gehen verloren.";
}

export function formatDialLab(): LabDefinition {
  return {
    kind: "iuk-formate",
    title: "Format-Dial für Text, Foto und Sprache",
    intro:
      "Wähle, was du digitalisierst, und das passende Format. Mit der Qualitätsstufe steuerst du die Dateigröße; das Kennwort schützt die Datei.",
    params: [
      { key: "inhalt", type: "choice", label: "Inhalt", options: INHALT_OPTIONEN, value: 1 },
      { key: "format", type: "choice", label: "Format", options: FORMAT_OPTIONEN, value: 1 },
      {
        key: "qualitaet",
        type: "range",
        label: "Qualitätsstufe",
        unit: "",
        min: 1,
        max: 10,
        step: 1,
        value: 5,
      },
      { key: "schutz", type: "choice", label: "Schutz", options: SCHUTZ_OPTIONEN, value: 1 },
    ],
    readouts: [
      {
        key: "groesse",
        label: "Dateigröße",
        unit: "MB",
        digits: 2,
        emphasis: true,
        compute: (v) => dateiGroesse(v),
      },
      { key: "eignung", label: "Eignung", compute: (v) => eignungText(v) },
      { key: "zugang", label: "Zugänglichkeit", compute: (v) => zugangText(v) },
      { key: "schutz", label: "Datenschutz", compute: (v) => schutzText(v) },
      { key: "verlust", label: "Qualität", compute: (v) => verlustText(v) },
    ],
    goals: [
      {
        id: "text-pdf",
        text: "Speichere ein Textdokument als PDF und schütze es mit einem Kennwort.",
        check: (v) => v.inhalt === 1 && v.format === 3 && v.schutz === 2,
      },
      {
        id: "foto-jpeg",
        text: "Speichere ein Foto als JPEG mit hoher Qualität (Stufe 8 oder höher).",
        check: (v) => v.inhalt === 2 && v.format === 1 && v.qualitaet >= 8,
      },
      {
        id: "sprache-klein",
        text: "Speichere eine Sprachaufnahme als MP3 und senke die Qualitätsstufe, bis die Datei höchstens 0,5 MB groß ist.",
        check: (v) =>
          v.inhalt === 3 && v.format === 2 && dateiGroesse(v) <= 0.5,
      },
    ],
    witnesses: {
      "text-pdf": { inhalt: 1, format: 3, schutz: 2 },
      "foto-jpeg": { inhalt: 2, format: 1, qualitaet: 9 },
      "sprache-klein": { inhalt: 3, format: 2, qualitaet: 1 },
    },
    view: {
      render(v) {
        let svg = open(
          "Format-Dial: Inhalt, Dateiformat, Qualitätsstufe und Dateigröße eines digitalen Formats",
        );
        svg += text(
          20,
          24,
          `Du digitalisierst: ${INHALT_OPTIONEN[v.inhalt - 1].label}`,
          "lab-text lab-text-strong",
        );
        INHALT_OPTIONEN.forEach((option, i) => {
          const x = 20 + i * 162;
          const gewaehlt = option.value === v.inhalt;
          svg += rect(x, 34, 150, 34, gewaehlt ? "lab-fill-a" : "lab-shape", 'rx="6"');
          svg += text(
            x + 75,
            56,
            option.label,
            gewaehlt ? "lab-text-small lab-text-strong" : "lab-text-small",
            "middle",
          );
        });
        svg += text(20, 94, "Format", "lab-text-small");
        FORMAT_OPTIONEN.forEach((option, i) => {
          const x = 20 + i * 162;
          const gewaehlt = option.value === v.format;
          svg += rect(x, 100, 150, 34, gewaehlt ? "lab-fill-b" : "lab-shape", 'rx="6"');
          svg += text(
            x + 75,
            122,
            option.label,
            gewaehlt ? "lab-text-small lab-text-strong" : "lab-text-small",
            "middle",
          );
        });
        svg += text(20, 166, `Qualitätsstufe ${v.qualitaet} von 10`, "lab-text lab-text-strong");
        svg += rect(20, 174, 480, 14, "lab-shape", 'rx="4"');
        svg += rect(20, 174, (480 * v.qualitaet) / 10, 14, "lab-fill-c", 'rx="4"');
        svg += text(
          20,
          212,
          `Dateigröße: ${fmt(dateiGroesse(v), 2)} MB`,
          "lab-text lab-text-strong",
        );
        svg += infoBox(
          20,
          240,
          [
            [`Eignung: ${eignungText(v)}`, "lab-text-small"],
            [`Zugang: ${zugangText(v)}`, "lab-text-small"],
            [`Schutz: ${schutzText(v)}`, "lab-text-small"],
          ],
        );
        svg += infoBox(20, 310, [[verlustText(v), "lab-text-small"]]);
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 2 · Zahlensystem ────────────────────────────────────────────────────

/** Die Binärdarstellung einer Zahl ohne führende Nullen. */
export function binaerWert(n: number): string {
  return n.toString(2);
}

/** Die Hexadezimaldarstellung einer Zahl, Großbuchstaben. */
export function hexaWert(n: number): string {
  return n.toString(16).toUpperCase();
}

/** Wie viele Bit braucht die Zahl? */
export function bitAnzahl(n: number): number {
  return n === 0 ? 1 : Math.floor(Math.log2(n)) + 1;
}

/** Wie viele Byte braucht die Zahl? */
export function byteAnzahl(n: number): number {
  return Math.ceil(bitAnzahl(n) / 8);
}

export function zahlensystemLab(): LabDefinition {
  return {
    kind: "iuk-zahlensystem",
    title: "Zahlensystem-Schieberegler",
    intro:
      "Stelle einen Dezimalwert ein und beobachte, wie er im Binär- und im Hexadezimalsystem aussieht. Den Dezimalwert ziehst du mit dem Griff unter der Skala.",
    params: [
      {
        key: "dezimal",
        type: "range",
        label: "Dezimalwert",
        unit: "",
        min: 0,
        max: 255,
        step: 1,
        value: 42,
      },
      {
        key: "system",
        type: "choice",
        label: "Zielsystem",
        options: [
          { value: 1, label: "Binärsystem" },
          { value: 2, label: "Hexadezimalsystem" },
        ],
        value: 1,
      },
    ],
    readouts: [
      { key: "binaer", label: "Binär", compute: (v) => binaerWert(v.dezimal) },
      { key: "hexa", label: "Hexadezimal", compute: (v) => hexaWert(v.dezimal) },
      {
        key: "bits",
        label: "Bit",
        unit: "Bit",
        digits: 0,
        compute: (v) => bitAnzahl(v.dezimal),
      },
      {
        key: "bytes",
        label: "Byte",
        unit: "Byte",
        digits: 0,
        emphasis: true,
        compute: (v) => byteAnzahl(v.dezimal),
      },
    ],
    goals: [
      {
        id: "binaer-37",
        text: "Stelle den Dezimalwert 37 ein und lies die Binärdarstellung 100101 ab.",
        check: (v) => v.dezimal === 37 && binaerWert(v.dezimal) === "100101",
      },
      {
        id: "hexa-ff",
        text: "Stelle 255 ein: im Hexadezimalsystem steht dafür FF.",
        check: (v) => v.dezimal === 255 && hexaWert(v.dezimal) === "FF",
      },
      {
        id: "bit-200",
        text: "Stelle 200 ein: die Zahl braucht 8 Bit und damit genau 1 Byte.",
        check: (v) =>
          v.dezimal === 200 && bitAnzahl(v.dezimal) === 8 && byteAnzahl(v.dezimal) === 1,
      },
    ],
    witnesses: {
      "binaer-37": { dezimal: 37 },
      "hexa-ff": { dezimal: 255 },
      "bit-200": { dezimal: 200 },
    },
    view: {
      render(v) {
        let svg = open(
          "Zahlensystem: Dezimalwert als Binärdarstellung mit acht Bit und als Hexadezimalwert",
        );
        svg += text(
          20,
          24,
          `Dezimalwert: ${v.dezimal} ${v.system === 1 ? "(Binärsystem)" : "(Hexadezimalsystem)"}`,
          "lab-text lab-text-strong",
        );
        const bits: string[] = [];
        for (let i = 7; i >= 0; i--) {
          bits.push(Math.floor(v.dezimal / 2 ** i) % 2 === 1 ? "1" : "0");
        }
        svg += kasten(20, 40, bits, 42);
        const gewichte = ["128", "64", "32", "16", "8", "4", "2", "1"];
        gewichte.forEach((gewicht, i) => {
          svg += text(20 + i * 60 + 28, 96, gewicht, "lab-text-tick", "middle");
        });
        svg += rect(20, 110, 200, 34, "lab-shape", 'rx="6"');
        svg += text(120, 132, hexaWert(v.dezimal), "lab-text lab-text-strong", "middle");
        svg += text(236, 132, "Hexadezimal", "lab-text-small");
        svg += text(
          20,
          172,
          `${bitAnzahl(v.dezimal)} Bit ${MINUS} ${byteAnzahl(v.dezimal)} Byte`,
          "lab-text lab-text-strong",
        );
        svg += line(60, 196, 460, 196, "lab-thin");
        svg += text(60, 220, "0", "lab-text-tick", "middle");
        svg += text(460, 220, "255", "lab-text-tick", "middle");
        svg += text(20, 244, "Griff: Dezimalwert einstellen", "lab-text-muted");
        const griff = 60 + (v.dezimal / 255) * 400;
        svg += handle("wert", griff, 196, "Dezimalwert");
        svg += infoBox(
          20,
          284,
          [
            [`Binär: ${binaerWert(v.dezimal)}`, "lab-text-small"],
            [`Hexadezimal: ${hexaWert(v.dezimal)}`, "lab-text-small"],
            [`Umfang: ${bitAnzahl(v.dezimal)} Bit = ${byteAnzahl(v.dezimal)} Byte`, "lab-text-small"],
          ],
        );
        return `${svg}</svg>`;
      },
      handles: {
        wert: {
          x: "dezimal",
          drag: (p) => ({ dezimal: clamp(Math.round(((p.x - 60) / 400) * 255), 0, 255) }),
        },
      },
    },
  };
}

// ─── 3 · Prüfziffer-Labor ─────────────────────────────────────────────────

const VERFAHREN_OPTIONEN = [
  { value: 1, label: "GTIN-13 (EAN)" },
  { value: 2, label: "ISBN-10" },
  { value: 3, label: "IBAN" },
];

const FALL_OPTIONEN = [
  { value: 1, label: "gültiger Code" },
  { value: 2, label: "fehlerhafter Code" },
];

const WERT_OPTIONEN = Array.from({ length: 10 }, (_, i) => ({
  value: i,
  label: String(i),
}));

const GTIN_CODES = { gueltig: "4006381333931", fehler: "4006381333937" };
const ISBN_CODES = { gueltig: "3598215088", fehler: "3598215083" };
const IBAN_CODES = { gueltig: "DE89370400440532013000", fehler: "DE92370400440532013000" };

/** Die Prüfziffer einer GTIN-13: Gewichte 1, 3, 1, 3, … von links. */
export function gtinPruefziffer(nutz: string): number {
  let summe = 0;
  for (let i = 0; i < 12; i++) summe += Number(nutz[i]) * (i % 2 === 0 ? 1 : 3);
  return (10 - (summe % 10)) % 10;
}

/** Die Prüfziffer einer ISBN-10: Gewichte 10 bis 2, Rest bei 11. */
export function isbn10Pruefziffer(nutz: string): number {
  let summe = 0;
  for (let i = 0; i < 9; i++) summe += Number(nutz[i]) * (10 - i);
  return (11 - (summe % 11)) % 11;
}

/** Der Rest der umgestellten IBAN bei 97; gültig ist er bei 1. */
export function ibanRest(iban: string): number {
  const sauber = iban.replace(/\s+/g, "");
  const gedreht = sauber.slice(4) + sauber.slice(0, 4);
  let rest = 0;
  for (const zeichen of gedreht) {
    const wert = /[A-Z]/.test(zeichen) ? zeichen.charCodeAt(0) - 55 : Number(zeichen);
    // Ein Buchstabe wird zu zwei Ziffern, eine Ziffer bleibt eine.
    rest = wert >= 10 ? (rest * 100 + wert) % 97 : (rest * 10 + wert) % 97;
  }
  return rest;
}

export interface PruefDaten {
  art: "gtin" | "isbn" | "iban";
  code: string;
  nutz: string;
  /** Der Wert, den die Lernenden berechnen. */
  pruefwert: number;
  /** Was im Code selbst steht. */
  imCode: string;
  gueltig: boolean;
  rechnung: string;
  gewichte: string[];
}

export function pruefDaten(v: LabValues): PruefDaten {
  if (v.verfahren === 1) {
    const code = v.fall === 1 ? GTIN_CODES.gueltig : GTIN_CODES.fehler;
    const nutz = code.slice(0, 12);
    const pruefwert = gtinPruefziffer(nutz);
    const imCode = code[12];
    const summe = nutz
      .split("")
      .map((z, i) => Number(z) * (i % 2 === 0 ? 1 : 3))
      .reduce((a, b) => a + b, 0);
    return {
      art: "gtin",
      code,
      nutz,
      pruefwert,
      imCode: `im Code steht ${imCode}`,
      gueltig: Number(imCode) === pruefwert,
      rechnung: `Gewichtete Summe: ${summe}. Die Prüfziffer ergänzt sie auf ein Vielfaches von 10: ${summe} + ${pruefwert} = ${summe + pruefwert}.`,
      gewichte: nutz.split("").map((_, i) => (i % 2 === 0 ? "1" : "3")),
    };
  }
  if (v.verfahren === 2) {
    const code = v.fall === 1 ? ISBN_CODES.gueltig : ISBN_CODES.fehler;
    const nutz = code.slice(0, 9);
    const pruefwert = isbn10Pruefziffer(nutz);
    const imCode = code[9];
    const summe = nutz
      .split("")
      .map((z, i) => Number(z) * (10 - i))
      .reduce((a, b) => a + b, 0);
    return {
      art: "isbn",
      code: `${code.slice(0, 1)}-${code.slice(1, 4)}-${code.slice(4, 9)}-${code.slice(9)}`,
      nutz,
      pruefwert,
      imCode: `im Code steht ${imCode}`,
      gueltig: Number(imCode) === pruefwert,
      rechnung: `Gewichtete Summe (Gewichte 10 bis 2): ${summe}. Der Rest bei 11 ist ${summe % 11}, also ist die Prüfziffer 11 ${MINUS} ${summe % 11} = ${pruefwert}.`,
      gewichte: nutz.split("").map((_, i) => String(10 - i)),
    };
  }
  const code = v.fall === 1 ? IBAN_CODES.gueltig : IBAN_CODES.fehler;
  const pruefwert = ibanRest(code);
  return {
    art: "iban",
    code: `${code.slice(0, 4)} ${code.slice(4, 8)} ${code.slice(8, 12)} ${code.slice(12, 16)} ${code.slice(16, 20)} ${code.slice(20)}`,
    nutz: code.slice(4),
    pruefwert,
    imCode: `der Rest bei 97 ist ${pruefwert}`,
    gueltig: pruefwert === 1,
    rechnung: `Die ersten vier Zeichen werden nach hinten gestellt und die Buchstaben werden zu Zahlen (A = 10, Z = 35). Der Rest dieser Zahl bei 97 muss 1 sein.`,
    gewichte: [],
  };
}

export function pruefUrteil(v: LabValues): string {
  const daten = pruefDaten(v);
  if (daten.art === "iban") {
    return daten.gueltig
      ? "gültig: der Rest bei 97 ist 1."
      : `ungültig: der Rest ist ${daten.pruefwert}, gültig wäre nur 1.`;
  }
  return daten.gueltig
    ? `gültig: die Prüfziffer ${daten.pruefwert} passt zum Code.`
    : `ungültig: berechnet wäre ${daten.pruefwert}, im Code steht ${daten.imCode.replace("im Code steht ", "")}.`;
}

export function pruefzifferLab(): LabDefinition {
  return {
    kind: "iuk-pruefsumme",
    title: "Prüfziffer-Labor",
    intro:
      "Prüfe einen Code mit seiner Prüfsumme: Wähle das Verfahren und den Code und trage den berechneten Prüfwert ein.",
    params: [
      {
        key: "verfahren",
        type: "choice",
        label: "Verfahren",
        options: VERFAHREN_OPTIONEN,
        value: 1,
      },
      { key: "fall", type: "choice", label: "Code", options: FALL_OPTIONEN, value: 1 },
      { key: "wert", type: "choice", label: "Prüfwert", options: WERT_OPTIONEN, value: 0 },
    ],
    readouts: [
      { key: "code", label: "Code", compute: (v) => pruefDaten(v).code },
      {
        key: "pruefwert",
        label: "Prüfwert",
        digits: 0,
        emphasis: true,
        compute: (v) => pruefDaten(v).pruefwert,
      },
      { key: "imcode", label: "Im Code", compute: (v) => pruefDaten(v).imCode },
      { key: "urteil", label: "Urteil", compute: (v) => pruefUrteil(v) },
    ],
    goals: [
      {
        id: "gtin",
        text: "Berechne die Prüfziffer der GTIN-13 4006381333931: sie ist 1.",
        check: (v) => v.verfahren === 1 && v.fall === 1 && v.wert === 1,
      },
      {
        id: "isbn",
        text: "Berechne die Prüfziffer der ISBN 3-598-21508-3: sie ist 8, der Code ist deshalb fehlerhaft.",
        check: (v) => v.verfahren === 2 && v.fall === 2 && v.wert === 8,
      },
      {
        id: "iban",
        text: "Bestimme den Rest der IBAN DE92 3704 0044 0532 0130 00 bei 97: er ist 4, gültig wäre nur 1.",
        check: (v) => v.verfahren === 3 && v.fall === 2 && v.wert === 4,
      },
    ],
    witnesses: {
      gtin: { verfahren: 1, fall: 1, wert: 1 },
      isbn: { verfahren: 2, fall: 2, wert: 8 },
      iban: { verfahren: 3, fall: 2, wert: 4 },
    },
    view: {
      render(v) {
        const daten = pruefDaten(v);
        let svg = open("Prüfziffer-Labor für GTIN-13, ISBN-10 und IBAN mit gewichteter Summe");
        svg += text(
          20,
          24,
          `${VERFAHREN_OPTIONEN[v.verfahren - 1].label}: ${FALL_OPTIONEN[v.fall - 1].label}`,
          "lab-text lab-text-strong",
        );
        const zeichen = daten.code.replace(/[\s-]/g, "").split("");
        const breite = Math.floor(480 / zeichen.length) - 3;
        const letzte = daten.art === "iban" ? 2 : zeichen.length - 1;
        svg += kasten(20, 38, zeichen, 36, letzte);
        if (daten.art === "iban") {
          const von = 20 + 2 * (breite + 3);
          const bis = 20 + 4 * (breite + 3) - 3;
          svg += line(von, 80, bis, 80, "lab-thin");
          svg += text((von + bis) / 2, 94, "Prüfziffer", "lab-text-small", "middle");
        } else {
          daten.gewichte.forEach((gewicht, i) => {
            svg += text(
              20 + i * (breite + 3) + breite / 2,
              90,
              gewicht,
              "lab-text-tick",
              "middle",
            );
          });
        }
        const rechnungszeilen = wrap(daten.rechnung, 58);
        svg += textPanel(20, 100, 480, rechnungszeilen);
        const unten = 100 + rechnungszeilen.length * 18 + 16;
        svg += infoBox(
          20,
          unten + 24,
          [
            [`Prüfwert: ${daten.pruefwert}`, "lab-text lab-text-strong"],
            [daten.imCode, "lab-text-small"],
            [pruefUrteil(v), "lab-text-small"],
          ],
        );
        svg += infoBox(
          20,
          unten + 102,
          [
            [
              daten.art === "iban"
                ? "IBAN: gültig ist der Rest 1 bei 97."
                : daten.art === "isbn"
                  ? "ISBN-10: Gewichte 10 bis 2, Rest bei 11."
                  : "GTIN-13: Gewichte 1, 3, 1, 3, …, Rest bei 10.",
              "lab-text-small",
            ],
            ["Der Prüfwert deckt Fehler beim Ablesen und Übertragen auf.", "lab-text-small"],
          ],
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 4 · Übertragung und Speicher ────────────────────────────────────────

const SYSTEM_OPTIONEN = [
  { value: 1, label: "Rechnernetz (Kabel)" },
  { value: 2, label: "Mobilfunk" },
  { value: 3, label: "WLAN" },
];

/** Die Übertragungsdauer in Sekunden. */
export function uebertragungsDauer(v: LabValues): number {
  return round((v.groesse * 8) / v.rate, 2);
}

/** Wie viele Dateien passen auf den Speicher? */
export function dateiAnzahl(v: LabValues): number {
  return Math.floor((v.speicher * 1024) / v.groesse);
}

export function systemhinweis(v: LabValues): string {
  if (v.system === 1) {
    return "Im lokalen Rechnernetz über Kabel sind hohe Raten möglich; die Leitung bestimmt die Grenze.";
  }
  if (v.system === 2) {
    return "Im Mobilfunk hängt die Rate von Funkstandard, Auslastung und Antennendichte ab.";
  }
  return "Im WLAN teilen sich alle Geräte die Rate; Störungen durch andere Netze bremsen sie.";
}

export function uebertragungLab(): LabDefinition {
  return {
    kind: "iuk-uebertragung",
    title: "Datenübertragung und Speicherplatz",
    intro:
      "Übertrage eine Datei über ein IuK-System und prüfe, wie lange das dauert und wie viele Dateien auf den Speicher passen.",
    params: [
      {
        key: "groesse",
        type: "range",
        label: "Dateigröße",
        unit: "MB",
        min: 1,
        max: 500,
        step: 1,
        value: 50,
      },
      {
        key: "rate",
        type: "range",
        label: "Übertragungsrate",
        unit: "Mbit/s",
        min: 1,
        max: 100,
        step: 1,
        value: 10,
      },
      {
        key: "speicher",
        type: "range",
        label: "Speichergröße",
        unit: "GB",
        min: 1,
        max: 256,
        step: 1,
        value: 16,
      },
      {
        key: "system",
        type: "choice",
        label: "System",
        options: SYSTEM_OPTIONEN,
        value: 1,
      },
    ],
    readouts: [
      {
        key: "datenmenge",
        label: "Datenmenge",
        unit: "Mbit",
        digits: 0,
        compute: (v) => v.groesse * 8,
      },
      {
        key: "dauer",
        label: "Übertragungsdauer",
        unit: "s",
        digits: 2,
        emphasis: true,
        compute: (v) => uebertragungsDauer(v),
      },
      {
        key: "anzahl",
        label: "Dateien auf dem Speicher",
        digits: 0,
        compute: (v) => dateiAnzahl(v),
      },
      { key: "hinweis", label: "System", compute: (v) => systemhinweis(v) },
    ],
    goals: [
      {
        id: "uebertragung",
        text: "Berechne die Übertragungsdauer: 100 MB bei 10 Mbit/s dauern 80 s.",
        check: (v) =>
          v.groesse === 100 && v.rate === 10 && Math.abs(uebertragungsDauer(v) - 80) < 0.05,
      },
      {
        id: "speicher",
        text: "Bestimme, wie viele Dateien à 50 MB auf einen 8-GB-Speicher passen: 163.",
        check: (v) => v.speicher === 8 && v.groesse === 50 && dateiAnzahl(v) === 163,
      },
      {
        id: "mobilfunk",
        text: "Finde die Rate, mit der 50 MB über Mobilfunk in genau 100 s übertragen werden: 4 Mbit/s.",
        check: (v) =>
          v.system === 2 &&
          v.groesse === 50 &&
          v.rate === 4 &&
          Math.abs(uebertragungsDauer(v) - 100) < 0.05,
      },
    ],
    witnesses: {
      uebertragung: { groesse: 100, rate: 10 },
      speicher: { speicher: 8, groesse: 50 },
      mobilfunk: { system: 2, groesse: 50, rate: 4 },
    },
    view: {
      render(v) {
        let svg = open(
          "Datenübertragung einer Datei über ein IuK-System mit Dauer, Datenmenge und Speicherplatz",
        );
        svg += text(
          20,
          24,
          `${SYSTEM_OPTIONEN[v.system - 1].label}: ${fmt(v.groesse, 0)} MB bei ${fmt(v.rate, 0)} Mbit/s`,
          "lab-text lab-text-strong",
        );
        svg += rect(20, 44, 130, 70, "lab-shape", 'rx="8"');
        svg += text(85, 72, "Sender", "lab-text lab-text-strong", "middle");
        svg += text(85, 94, `${fmt(v.groesse, 0)} MB`, "lab-text-small", "middle");
        svg += rect(370, 44, 130, 70, "lab-shape", 'rx="8"');
        svg += text(435, 72, "Empfänger", "lab-text lab-text-strong", "middle");
        svg += text(435, 94, "Datei", "lab-text-small", "middle");
        svg += arrow(160, 79, 360, 79, "lab-ink", 2.5);
        svg += text(260, 66, `${fmt(v.rate, 0)} Mbit/s`, "lab-text-small", "middle");
        svg += text(260, 100, `= ${fmt(v.rate / 8, 2)} MB/s`, "lab-text-small", "middle");
        svg += rect(20, 134, 480, 16, "lab-shape", 'rx="4"');
        const anteil = Math.min(1, v.groesse / 500);
        svg += rect(20, 134, 480 * anteil, 16, "lab-fill-a", 'rx="4"');
        svg += text(20, 170, `Datenmenge: ${fmt(v.groesse * 8, 0)} Mbit`, "lab-text-small");
        svg += text(
          260,
          170,
          `Übertragungsdauer: ${fmt(uebertragungsDauer(v), 2)} s`,
          "lab-text lab-text-strong",
        );
        svg += text(
          20,
          200,
          `Speicher: ${fmt(v.speicher, 0)} GB = ${fmt(v.speicher * 1024, 0)} MB ${MINUS} ${fmt(dateiAnzahl(v), 0)} Dateien à ${fmt(v.groesse, 0)} MB`,
          "lab-text-small",
        );
        svg += infoBox(
          20,
          250,
          wrap(
            `Dauer = Dateigröße in Byte durch Rate in Byte je Sekunde. ${systemhinweis(v)}`,
            58,
          ).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
    },
  };
}
