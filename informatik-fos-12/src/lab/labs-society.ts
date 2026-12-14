import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";
import { badge, bars, lines } from "./draw";
import { open, rect, text } from "./svg";

/*
 * Workshops with a model of their own for Gesellschaft und Informatik and
 * Gestaltung von IT-Anwendungen: how long a brute-force attack on a password
 * takes, and the contrast ratio of text and background after WCAG 2.
 */

// ─── Passwortstärke ──────────────────────────────────────────────────────

export const ZEICHENVORRAT = [
  { value: 10, label: "Ziffern (10 Zeichen)" },
  { value: 26, label: "Kleinbuchstaben (26)" },
  { value: 62, label: "Buchstaben und Ziffern (62)" },
  { value: 94, label: "alle druckbaren Zeichen (94)" },
];

export const ANGRIFF = [
  { value: 0, label: "1 000 Versuche pro Sekunde (Online-Anmeldung)" },
  { value: 1, label: "10 Milliarden Versuche pro Sekunde (offline, Grafikkarte)" },
];

const RATE = [1e3, 1e10];
const JAHR = 365.25 * 24 * 3600;

/** Number of passwords of length `laenge` over `vorrat` characters. */
export function kombinationen(vorrat: number, laenge: number): number {
  return vorrat ** laenge;
}

/** Seconds to try every password at the chosen attack rate. */
export function dauerSekunden(vorrat: number, laenge: number, angriff: number): number {
  return kombinationen(vorrat, laenge) / RATE[angriff];
}

/** A large number as German school notation, e.g. "2,09 · 10^11" or "17 576". */
export function gross(value: number): string {
  if (value < 1e6) return fmt(value, 0);
  const exponent = Math.floor(Math.log10(value));
  return `${fmt(value / 10 ** exponent, 2)} · 10^${exponent}`;
}

/** A duration in the largest fitting unit. */
export function dauerText(seconds: number): string {
  if (seconds < 1) return "unter 1 Sekunde";
  if (seconds < 120) return `${fmt(seconds, 0)} Sekunden`;
  if (seconds < 7200) return `${fmt(seconds / 60, 0)} Minuten`;
  if (seconds < 172800) return `${fmt(seconds / 3600, 0)} Stunden`;
  if (seconds < JAHR * 2) return `${fmt(seconds / 86400, 0)} Tage`;
  return `${gross(seconds / JAHR)} Jahre`;
}

export function passwortLab(): LabDefinition {
  return {
    kind: "fi12-datenschutz",
    title: "Werkstatt: Wie lange hält ein Passwort?",
    intro: "Ein Angreifer probiert alle Passwörter durch (Brute Force). Stelle Länge, Zeichenvorrat und Angriff ein. Anzahl = Zeichenvorrat hoch Länge.",
    params: [
      { type: "range", key: "laenge", label: "Länge", unit: "Zeichen", min: 4, max: 16, step: 1, value: 8 },
      { type: "choice", key: "vorrat", label: "Zeichenvorrat", value: 26, options: ZEICHENVORRAT },
      { type: "choice", key: "angriff", label: "Angriff", value: 0, options: ANGRIFF },
    ],
    readouts: [
      { key: "anzahl", label: "Mögliche Passwörter", compute: (v) => gross(kombinationen(v.vorrat, v.laenge)) },
      { key: "result", label: "Zeit für alle Versuche", emphasis: true, compute: (v) => dauerText(dauerSekunden(v.vorrat, v.laenge, v.angriff)) },
    ],
    goals: [
      {
        id: "pin",
        text: "Zeige, dass eine sechsstellige Ziffern-PIN offline in unter einer Sekunde durchprobiert ist.",
        check: (v) => v.vorrat === 10 && v.laenge === 6 && v.angriff === 1,
      },
      {
        id: "klein",
        text: "Finde die kürzeste Länge, mit der ein Passwort aus Kleinbuchstaben offline mindestens ein Jahr hält.",
        check: (v) => v.vorrat === 26 && v.angriff === 1 && dauerSekunden(26, v.laenge, 1) >= JAHR && dauerSekunden(26, v.laenge - 1, 1) < JAHR,
      },
      {
        id: "tausend",
        text: "Erreiche mit höchstens 12 Zeichen offline mehr als 1 000 Jahre.",
        check: (v) => v.angriff === 1 && v.laenge <= 12 && dauerSekunden(v.vorrat, v.laenge, 1) > 1000 * JAHR,
      },
    ],
    witnesses: {
      pin: { vorrat: 10, laenge: 6, angriff: 1 },
      klein: { vorrat: 26, laenge: 13, angriff: 1 },
      tausend: { vorrat: 94, laenge: 11, angriff: 1 },
    },
    view: {
      render(v) {
        const seconds = dauerSekunden(v.vorrat, v.laenge, v.angriff);
        let svg = open(`Passwort mit ${v.laenge} Zeichen aus ${v.vorrat} möglichen: ${gross(kombinationen(v.vorrat, v.laenge))} Möglichkeiten, ${dauerText(seconds)}.`);
        const sample = "aZ7#kP2q!mX4rT9e".slice(0, v.laenge);
        const shown = v.vorrat === 10 ? "3947150628371946".slice(0, v.laenge) : v.vorrat === 26 ? "hzkqmtrewupaynbx".slice(0, v.laenge) : v.vorrat === 62 ? "aZ7kP2qmX4rT9eB5".slice(0, v.laenge) : sample;
        [...shown].forEach((c, i) => {
          svg += rect(16 + i * 30, 14, 26, 32, "lab-fill-a", 'rx="4"') + text(29 + i * 30, 36, c, "lab-text lab-code", "middle");
        });
        svg += text(16, 70, `${v.vorrat} Möglichkeiten je Stelle, ${v.laenge} Stellen: ${v.vorrat}^${v.laenge} = ${gross(kombinationen(v.vorrat, v.laenge))}`, "lab-text-small");
        const exps = [1, 60, 3600, 86400, JAHR, 1000 * JAHR];
        const labels = ["1 s", "1 min", "1 h", "1 Tag", "1 Jahr", "1000 J."];
        const logMax = Math.log10(1e6 * JAHR);
        const pos = (s: number) => 16 + (Math.min(Math.max(Math.log10(Math.max(s, 1e-3)), -3), logMax) + 3) / (logMax + 3) * 488;
        svg += rect(16, 110, 488, 18, "lab-shape", 'rx="9"');
        svg += rect(16, 110, Math.max(6, pos(seconds) - 16), 18, seconds >= 1000 * JAHR ? "lab-bar-ok" : seconds >= JAHR ? "lab-bar-a" : "lab-bar-bad", 'rx="9"');
        exps.forEach((s, i) => {
          svg += rect(pos(s) - 1, 104, 2, 30, "lab-axis") + text(pos(s), 150, labels[i], "lab-text-small", "middle");
        });
        svg += text(16, 184, `Zeit für alle Versuche: ${dauerText(seconds)}`, "lab-text lab-text-strong");
        svg += badge(16, 200, seconds >= 1000 * JAHR ? "sehr stark" : seconds >= JAHR ? "hält offline" : "zu schwach", seconds >= JAHR);
        svg += lines(140, 215, ["Längere Passwörter wirken stärker als exotische Zeichen:", "Die Länge steht im Exponenten."]);
        return svg + "</svg>";
      },
    },
  };
}

// ─── Kontrastverhältnis ──────────────────────────────────────────────────

/** Relative luminance of a grey value 0–255 after sRGB (WCAG 2). */
export function leuchtdichte(grau: number): number {
  const c = grau / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Contrast ratio (L1 + 0,05) : (L2 + 0,05), lighter over darker; between 1 and 21. */
export function kontrast(a: number, b: number): number {
  const la = leuchtdichte(a);
  const lb = leuchtdichte(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function kontrastLab(): LabDefinition {
  return {
    kind: "fi12-barrierefreiheit",
    title: "Werkstatt: Kontrast von Schrift und Hintergrund",
    intro: "Verändere die Grautöne von Schrift und Hintergrund (0 = schwarz, 255 = weiß). WCAG verlangt für normalen Text mindestens 4,5 : 1, für großen Text 3 : 1.",
    params: [
      { type: "range", key: "schrift", label: "Schrift (Grauwert)", unit: "", min: 0, max: 255, step: 5, value: 150 },
      { type: "range", key: "grund", label: "Hintergrund (Grauwert)", unit: "", min: 0, max: 255, step: 5, value: 255 },
    ],
    readouts: [
      { key: "result", label: "Kontrastverhältnis", emphasis: true, compute: (v) => `${fmt(kontrast(v.schrift, v.grund), 2)} : 1` },
      {
        key: "stufe",
        label: "Bewertung",
        compute: (v) => {
          const r = kontrast(v.schrift, v.grund);
          return r >= 7 ? "AAA: auch für kleine Schrift sehr gut" : r >= 4.5 ? "AA: normaler Text lesbar" : r >= 3 ? "nur für große Schrift" : "zu schwach";
        },
      },
    ],
    goals: [
      {
        id: "hell",
        text: "Hellgrauer Hintergrund (mindestens 200): Wähle eine Schrift, die mindestens 4,5 : 1 erreicht.",
        check: (v) => v.grund >= 200 && kontrast(v.schrift, v.grund) >= 4.5,
      },
      {
        id: "dunkel",
        text: "Dunkler Modus (Hintergrund höchstens 50): Erreiche mindestens 7 : 1 mit heller Schrift.",
        check: (v) => v.grund <= 50 && v.schrift > v.grund && kontrast(v.schrift, v.grund) >= 7,
      },
      {
        id: "gross",
        text: "Finde eine Kombination, die für große Schrift reicht, aber nicht für normalen Text.",
        check: (v) => {
          const r = kontrast(v.schrift, v.grund);
          return r >= 3 && r < 4.5;
        },
      },
    ],
    witnesses: {
      hell: { schrift: 110, grund: 255 },
      dunkel: { schrift: 255, grund: 0 },
      gross: { schrift: 140, grund: 255 },
    },
    view: {
      render(v) {
        const r = kontrast(v.schrift, v.grund);
        const g = (x: number) => `rgb(${x} ${x} ${x})`;
        let svg = open(`Schrift Grauwert ${v.schrift} auf Hintergrund ${v.grund}: Kontrast ${fmt(r, 2)} zu 1.`);
        svg += `<rect x="16" y="12" width="488" height="120" rx="10" style="fill:${g(v.grund)};stroke:var(--lab-axis)" />`;
        svg += `<text x="34" y="58" style="fill:${g(v.schrift)};font-size:26px;font-weight:700">Große Überschrift</text>`;
        svg += `<text x="34" y="92" style="fill:${g(v.schrift)};font-size:15px">Normaler Fließtext in 15 Pixel Größe.</text>`;
        svg += `<text x="34" y="116" style="fill:${g(v.schrift)};font-size:11px">Kleingedrucktes, z. B. eine Fußnote.</text>`;
        svg += text(16, 160, `Kontrastverhältnis: ${fmt(r, 2)} : 1`, "lab-text lab-text-strong");
        svg += bars(16, 176, 300, 60, [Math.round(r * 10) / 10, 3, 4.5, 7], ["jetzt", "groß", "AA", "AAA"], [r >= 4.5 ? "lab-bar-ok" : r >= 3 ? "lab-bar-a" : "lab-bar-bad", "lab-bar-ghost", "lab-bar-ghost", "lab-bar-ghost"], 21);
        svg += badge(340, 196, r >= 4.5 ? "Text lesbar" : r >= 3 ? "nur groß lesbar" : "zu schwach", r >= 4.5);
        return svg + "</svg>";
      },
    },
  };
}
