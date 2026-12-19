import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";
import { badge, lines, plot, table, wrapLines } from "./draw";
import { circle, line, open, rect, text } from "./svg";

/*
 * Workshops with a model of their own for Visualisierung von Daten and
 * Modellbildung und Simulation: cleaning a survey, a histogram with class
 * width and axis, growth models, and a predator–prey simulation.
 */

// ─── Umfrage aufbereiten ─────────────────────────────────────────────────

export interface Antwort { name: string; klasse: string; minuten: number | null; duplikat?: boolean }

export const UMFRAGE: Antwort[] = [
  { name: "Ali", klasse: "12a", minuten: 15 },
  { name: "Bea", klasse: "12a", minuten: 25 },
  { name: "Cem", klasse: "12b", minuten: 10 },
  { name: "Dana", klasse: "12b", minuten: 40 },
  { name: "Ali", klasse: "12a", minuten: 15, duplikat: true },
  { name: "Emil", klasse: "12a", minuten: null },
  { name: "Fiona", klasse: "12b", minuten: 999 },
  { name: "Gül", klasse: "12b", minuten: 20 },
  { name: "Hanna", klasse: "12a", minuten: 30 },
  { name: "Ivo", klasse: "12b", minuten: 35 },
];

export const BEREINIGUNG = ["nicht bereinigt", "Duplikate entfernt", "Duplikate und ungültige Werte entfernt"];
export const FILTER = ["alle Klassen", "nur 12a", "nur 12b"];
export const KENNZAHL = ["Anzahl", "Mittelwert", "Median"];

/** A value is valid when it exists and lies in a plausible range for a way to school. */
export function gueltig(a: Antwort): boolean {
  return a.minuten !== null && a.minuten >= 0 && a.minuten <= 180;
}

/** The rows that remain after cleaning and filtering, flagged as kept or removed. */
export function aufbereiten(bereinigung: number, filter: number): Array<Antwort & { bleibt: boolean; grund: string }> {
  return UMFRAGE.map((a) => {
    if (filter === 1 && a.klasse !== "12a") return { ...a, bleibt: false, grund: "gefiltert" };
    if (filter === 2 && a.klasse !== "12b") return { ...a, bleibt: false, grund: "gefiltert" };
    if (bereinigung >= 1 && a.duplikat) return { ...a, bleibt: false, grund: "Duplikat" };
    if (bereinigung >= 2 && !gueltig(a)) return { ...a, bleibt: false, grund: a.minuten === null ? "fehlt" : "ungültig" };
    return { ...a, bleibt: true, grund: "" };
  });
}

/** The numbers an aggregate sees: kept rows with a value (missing values are skipped, as AVG does). */
export function werte(bereinigung: number, filter: number): number[] {
  return aufbereiten(bereinigung, filter).filter((a) => a.bleibt && a.minuten !== null).map((a) => a.minuten as number);
}

export function median(values: number[]): number {
  if (!values.length) return 0;
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export function mittelwert(values: number[]): number {
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
}

export function kennzahl(bereinigung: number, filter: number, art: number): number {
  const v = werte(bereinigung, filter);
  if (art === 0) return aufbereiten(bereinigung, filter).filter((a) => a.bleibt).length;
  return art === 1 ? mittelwert(v) : median(v);
}

export function aufbereitungLab(): LabDefinition {
  return {
    kind: "bi13-datenaufbereitung",
    title: "Werkstatt: Eine Umfrage aufbereiten",
    intro: "Zehn Antworten auf die Frage „Wie viele Minuten brauchst du zur Schule?“. Bereinige, filtere und wähle eine Kennzahl.",
    params: [
      { type: "choice", key: "bereinigung", label: "Bereinigung", value: 0, options: BEREINIGUNG.map((label, value) => ({ value, label })) },
      { type: "choice", key: "filter", label: "Filter", value: 0, options: FILTER.map((label, value) => ({ value, label })) },
      { type: "choice", key: "art", label: "Kennzahl", value: 1, options: KENNZAHL.map((label, value) => ({ value, label })) },
    ],
    readouts: [
      {
        key: "result",
        label: "Ergebnis",
        emphasis: true,
        compute: (v) => {
          const k = kennzahl(v.bereinigung, v.filter, v.art);
          return v.art === 0 ? `${k} Datensätze` : `${KENNZAHL[v.art]}: ${fmt(k, 2)} Minuten`;
        },
      },
    ],
    goals: [
      { id: "sauber", text: "Bereinige vollständig und bestimme den Mittelwert aller Schulwege.", check: (v) => v.bereinigung === 2 && v.filter === 0 && v.art === 1 },
      { id: "median", text: "Zeige ohne vollständige Bereinigung, dass der Median vom Ausreißer 999 kaum beeinflusst wird.", check: (v) => v.bereinigung < 2 && v.filter === 0 && v.art === 2 },
      { id: "zaehlen", text: "Wie viele gültige Antworten hat die 12b?", check: (v) => v.bereinigung === 2 && v.filter === 2 && v.art === 0 },
    ],
    witnesses: { sauber: { bereinigung: 2, filter: 0, art: 1 }, median: { bereinigung: 0, filter: 0, art: 2 }, zaehlen: { bereinigung: 2, filter: 2, art: 0 } },
    view: {
      render(v) {
        const rows = aufbereiten(v.bereinigung, v.filter);
        const k = kennzahl(v.bereinigung, v.filter, v.art);
        let svg = open(`Umfrage, ${BEREINIGUNG[v.bereinigung]}, ${FILTER[v.filter]}. ${KENNZAHL[v.art]}: ${fmt(k, 2)}.`);
        svg += table(16, 8, "Umfrage Schulweg", ["Name", "Klasse", "Minuten", "Status"],
          rows.map((a) => [a.name, a.klasse, a.minuten === null ? "" : String(a.minuten), a.bleibt ? "✓" : a.grund]),
          {
            widths: [70, 60, 70, 90], rowHeight: 18,
            bad: rows.flatMap((a, i) => (!a.bleibt && a.grund !== "gefiltert" ? [[i, 3] as [number, number]] : [])),
            hit: rows.flatMap((a, i) => (a.bleibt ? [i] : [])),
          });
        // Dot plot of the values the aggregate uses.
        const vals = werte(v.bereinigung, v.filter);
        const x = (m: number) => 330 + (Math.min(m, 60) / 60) * 170;
        svg += text(320, 28, "Werte (Minuten)", "lab-text-small lab-text-strong");
        svg += line(330, 150, 500, 150, "lab-axis");
        [0, 20, 40, 60].forEach((t) => { svg += text(x(t), 166, t === 60 ? "≥ 60" : String(t), "lab-text-small", "middle"); });
        vals.forEach((m, i) => { svg += circle(x(m), 140 - (i % 4) * 12, 5, m > 60 ? "lab-point-bad" : "lab-point-a"); });
        const mw = mittelwert(vals);
        const md = median(vals);
        if (vals.length) {
          svg += line(x(mw), 60, x(mw), 150, "lab-bad-stroke") + text(x(mw), 56, "Mittelwert", "lab-text-small", "middle");
          svg += line(x(md), 80, x(md), 150, "lab-ok-stroke") + text(x(md), 76, "Median", "lab-text-small", "middle");
        }
        svg += badge(320, 190, v.art === 0 ? `${k} Datensätze` : `${KENNZAHL[v.art]} ${fmt(k, 2)} min`, v.bereinigung === 2 || v.art === 2);
        svg += lines(320, 236, wrapLines(v.bereinigung === 2 ? "Bereinigt: Duplikat, fehlender und ungültiger Wert sind entfernt." : "Achtung: Ein Duplikat und der Tippfehler 999 sind noch in den Daten.", 30));
        return svg + "</svg>";
      },
    },
  };
}

// ─── Histogramm ──────────────────────────────────────────────────────────

/** Ways to school of 40 learners, in minutes. */
export const SCHULWEGE = [5, 8, 12, 14, 15, 17, 18, 19, 20, 21, 22, 22, 23, 24, 25, 25, 26, 27, 28, 28, 29, 30, 31, 32, 33, 34, 35, 36, 38, 39, 41, 42, 44, 45, 47, 49, 52, 55, 57, 59];

export function klassen(breite: number): Array<{ von: number; bis: number; anzahl: number }> {
  const out: Array<{ von: number; bis: number; anzahl: number }> = [];
  for (let von = 0; von < 60; von += breite) {
    out.push({ von, bis: von + breite, anzahl: SCHULWEGE.filter((w) => w >= von && w < von + breite).length });
  }
  return out;
}

export const DIAGRAMMTYP = ["Histogramm", "Kreisdiagramm"];

export function histogrammLab(): LabDefinition {
  return {
    kind: "bi13-diagramme",
    title: "Werkstatt: Ein Histogramm gestalten",
    intro: "40 Schulwege in Minuten. Wähle die Klassenbreite, den Beginn der Hochachse und den Diagrammtyp.",
    params: [
      { type: "choice", key: "typ", label: "Diagrammtyp", value: 0, options: DIAGRAMMTYP.map((label, value) => ({ value, label })) },
      { type: "choice", key: "breite", label: "Klassenbreite", value: 2, options: [2, 5, 10, 20].map((b) => ({ value: b, label: `${b} Minuten` })) },
      { type: "choice", key: "achse", label: "Hochachse", value: 0, options: [{ value: 0, label: "beginnt bei 0" }, { value: 1, label: "beginnt bei 3 (abgeschnitten)" }], showIf: (v) => v.typ === 0 },
    ],
    readouts: [
      {
        key: "result",
        label: "Klassen",
        emphasis: true,
        compute: (v) => {
          const k = klassen(v.breite);
          const max = k.reduce((a, b) => (b.anzahl > a.anzahl ? b : a));
          return `${k.length} Klassen, die häufigste: ${max.von} bis unter ${max.bis} Minuten (${max.anzahl} Werte)`;
        },
      },
    ],
    goals: [
      { id: "sechs", text: "Erzeuge ein Histogramm mit 6 Klassen und einer Hochachse ab 0.", check: (v) => v.typ === 0 && v.breite === 10 && v.achse === 0 },
      { id: "achse", text: "Zeige, wie eine abgeschnittene Hochachse Unterschiede übertreibt.", check: (v) => v.typ === 0 && v.achse === 1 },
      { id: "kreis", text: "Stelle 12 Klassen als Kreisdiagramm dar und beurteile die Lesbarkeit.", check: (v) => v.typ === 1 && v.breite === 5 },
    ],
    witnesses: { sechs: { typ: 0, breite: 10, achse: 0 }, achse: { typ: 0, breite: 10, achse: 1 }, kreis: { typ: 1, breite: 5 } },
    view: {
      render(v) {
        const k = klassen(v.breite);
        let svg = open(`${DIAGRAMMTYP[v.typ]} der Schulwege mit Klassenbreite ${v.breite} Minuten, ${k.length} Klassen.`);
        svg += text(16, 22, "Schulweg von 40 Lernenden", "lab-text lab-text-strong");
        if (v.typ === 1) {
          const total = SCHULWEGE.length;
          let a0 = -Math.PI / 2;
          const tones = ["lab-fill-a", "lab-fill-b", "lab-fill-c", "lab-fill-ok"];
          k.forEach((c, i) => {
            if (!c.anzahl) return;
            const a1 = a0 + (2 * Math.PI * c.anzahl) / total;
            const large = a1 - a0 > Math.PI ? 1 : 0;
            const p = (a: number) => `${(160 + Math.cos(a) * 110).toFixed(1)} ${(160 + Math.sin(a) * 110).toFixed(1)}`;
            svg += `<path d="M 160 160 L ${p(a0)} A 110 110 0 ${large} 1 ${p(a1)} Z" class="${tones[i % 4]} lab-cell" />`;
            a0 = a1;
          });
          svg += lines(300, 60, wrapLines(`${k.length} Tortenstücke mit ähnlichen Farben: Die Reihenfolge der Klassen und die Form der Verteilung sind kaum zu erkennen. Ein Kreisdiagramm passt für wenige Anteile eines Ganzen.`, 34));
          svg += badge(300, 210, k.length > 6 ? "unübersichtlich" : "Verteilung schwer lesbar", false);
          return svg + "</svg>";
        }
        const ab = v.achse === 1 ? 3 : 0;
        const max = Math.max(...k.map((c) => c.anzahl));
        const x0 = 50;
        const w = 440;
        const h = 190;
        const y0 = 40;
        svg += rect(x0, y0, w, h, "lab-plot-bg");
        const bw = w / k.length;
        k.forEach((c, i) => {
          const val = Math.max(0, c.anzahl - ab);
          const bh = (val / Math.max(1, max - ab)) * (h - 20);
          svg += rect(x0 + i * bw, y0 + h - bh, bw, bh, "lab-bar-a lab-cell");
          if (k.length <= 12) svg += text(x0 + i * bw + bw / 2, y0 + h - bh - 4, String(c.anzahl), "lab-text-small", "middle");
          if (k.length <= 12 || i % 3 === 0) svg += text(x0 + i * bw, y0 + h + 14, String(c.von), "lab-text-small", "middle");
        });
        svg += text(x0 + w, y0 + h + 14, "60", "lab-text-small", "middle");
        svg += line(x0, y0, x0, y0 + h, "lab-axis") + line(x0, y0 + h, x0 + w, y0 + h, "lab-axis");
        svg += text(x0 - 6, y0 + h, String(ab), "lab-text-small", "end") + text(x0 - 6, y0 + 20, String(max), "lab-text-small", "end");
        svg += text(x0 + w, y0 + h + 30, "Minuten", "lab-text-small", "end") + text(x0 + 4, y0 - 6, "Anzahl", "lab-text-small");
        svg += badge(16, 290, v.achse === 1 ? "Achse abgeschnitten: übertreibt" : k.length === 6 ? "6 Klassen: Form gut erkennbar" : k.length > 12 ? "zu viele Klassen: zerfasert" : "Klassenbreite prüfen", v.achse === 0 && k.length === 6);
        return svg + "</svg>";
      },
    },
  };
}

// ─── Wachstumsmodelle ────────────────────────────────────────────────────

export const MODELLE = ["linear", "exponentiell", "beschränkt", "logistisch"];
export const SCHRANKE = 1000;

/** The stock after n steps from 100, with rate p (as a fraction). */
export function bestand(typ: number, p: number, n: number): number {
  let b = 100;
  for (let i = 0; i < n; i++) {
    if (typ === 0) b += 100 * p;
    else if (typ === 1) b += b * p;
    else if (typ === 2) b += p * (SCHRANKE - b);
    else b += p * b * (1 - b / SCHRANKE);
  }
  return b;
}

export const GLEICHUNG = [
  "B(n + 1) = B(n) + d mit d = p · B(0)",
  "B(n + 1) = B(n) + p · B(n)",
  "B(n + 1) = B(n) + p · (S − B(n))",
  "B(n + 1) = B(n) + p · B(n) · (1 − B(n) : S)",
];

export function wachstumLab(): LabDefinition {
  return {
    kind: "bi13-wachstum",
    title: "Werkstatt: Vier Wachstumsmodelle",
    intro: "Start B(0) = 100, Schranke S = 1 000. Wähle das Modell und die Rate p; der Cursor zeigt den Bestand nach n Schritten.",
    params: [
      { type: "choice", key: "typ", label: "Modell", value: 0, options: MODELLE.map((label, value) => ({ value, label })) },
      { type: "range", key: "p", label: "Rate p", unit: "%", min: 1, max: 20, step: 1, value: 5 },
      { type: "range", key: "n", label: "Schritt n", unit: "", min: 0, max: 30, step: 1, value: 0 },
    ],
    readouts: [
      { key: "result", label: "Bestand B(n)", emphasis: true, compute: (v) => `B(${v.n}) = ${fmt(bestand(v.typ, v.p / 100, v.n), 1)}` },
      { key: "gleichung", label: "Modellgleichung", compute: (v) => GLEICHUNG[v.typ] },
    ],
    goals: [
      {
        id: "verdopplung",
        text: "Exponentiell mit 7 %: Setze den Cursor auf den ersten Schritt, an dem sich der Bestand verdoppelt hat.",
        check: (v) => v.typ === 1 && v.p === 7 && bestand(1, 0.07, v.n) >= 200 && bestand(1, 0.07, v.n - 1) < 200,
      },
      {
        id: "schranke",
        text: "Beschränkt mit 10 %: Setze den Cursor auf den ersten Schritt, an dem 90 % der Schranke erreicht sind.",
        check: (v) => v.typ === 2 && v.p === 10 && bestand(2, 0.1, v.n) >= 900 && bestand(2, 0.1, v.n - 1) < 900,
      },
      {
        id: "vergleich",
        text: "Stelle das lineare Modell so ein, dass es nach 10 Schritten bis auf 5 genau denselben Bestand erreicht wie das exponentielle mit 7 %.",
        check: (v) => v.typ === 0 && v.n === 10 && Math.abs(bestand(0, v.p / 100, 10) - bestand(1, 0.07, 10)) <= 5,
      },
    ],
    witnesses: { verdopplung: { typ: 1, p: 7, n: 11 }, schranke: { typ: 2, p: 10, n: 21 }, vergleich: { typ: 0, p: 10, n: 10 } },
    view: {
      render(v) {
        const p = v.p / 100;
        let svg = open(`${MODELLE[v.typ]}es Wachstum mit p = ${v.p} %, B(${v.n}) = ${fmt(bestand(v.typ, p, v.n), 1)}.`);
        const series = MODELLE.map((_, typ) => ({
          points: Array.from({ length: 31 }, (_, n) => [n, bestand(typ, p, n)] as [number, number]),
          cls: typ === v.typ ? "lab-curve" : "lab-ghost",
        }));
        svg += plot(50, 30, 440, 220, [...series.filter((_, t) => t !== v.typ), series[v.typ]], 30, 1200, { x: "Schritt n", y: "Bestand B" });
        const cy = 30 + 220 - (Math.min(bestand(v.typ, p, v.n), 1260) / 1200) * 220;
        svg += circle(50 + (v.n / 30) * 440, cy, 6, "lab-handle-dot");
        svg += line(50, 30 + 220 - (SCHRANKE / 1200) * 220, 490, 30 + 220 - (SCHRANKE / 1200) * 220, "lab-dashed") + text(488, 30 + 220 - (SCHRANKE / 1200) * 220 - 4, "Schranke S", "lab-text-small", "end");
        svg += text(16, 282, `Modell: ${GLEICHUNG[v.typ]}`, "lab-text-small lab-code");
        svg += text(16, 304, "Graue Kurven: die anderen Modelle mit derselben Rate zum Vergleich.", "lab-text-small lab-text-muted");
        return svg + "</svg>";
      },
    },
  };
}

// ─── Räuber-Beute-Simulation ─────────────────────────────────────────────

export const ZEITSCHRITTE = [0.05, 0.2, 1];

/** Euler simulation of the Lotka–Volterra model over 40 time units. */
export function raeuberBeute(a: number, dt: number, r0: number): Array<{ t: number; b: number; r: number }> {
  let b = 60;
  let r = r0;
  const out = [{ t: 0, b, r }];
  const steps = Math.round(40 / dt);
  for (let i = 1; i <= steps; i++) {
    const db = a * b - 0.02 * b * r;
    const dr = 0.01 * b * r - 0.4 * r;
    b += db * dt;
    r += dr * dt;
    out.push({ t: i * dt, b, r });
    if (Math.abs(b) > 1e6 || Math.abs(r) > 1e6) break;
  }
  return out;
}

export function extrema(sim: Array<{ b: number; r: number }>) {
  return {
    minB: Math.min(...sim.map((s) => s.b)),
    maxB: Math.max(...sim.map((s) => s.b)),
    minR: Math.min(...sim.map((s) => s.r)),
    maxR: Math.max(...sim.map((s) => s.r)),
  };
}

export function simulationLab(): LabDefinition {
  return {
    kind: "bi13-simulation",
    title: "Werkstatt: Räuber und Beute simulieren",
    intro: "Beute B: Zuwachs a · B, Verluste 0,02 · B · R. Räuber R: Zuwachs 0,01 · B · R, Sterben 0,4 · R. Start: 60 Beutetiere. Simuliert werden 40 Zeiteinheiten mit dem gewählten Zeitschritt.",
    params: [
      { type: "range", key: "a", label: "Vermehrungsrate a der Beute", unit: "", min: 0.1, max: 1, step: 0.1, value: 0.6, digits: 1 },
      { type: "choice", key: "dt", label: "Zeitschritt Δt", value: 1, options: ZEITSCHRITTE.map((d, value) => ({ value, label: fmt(d, 2) })) },
      { type: "choice", key: "r0", label: "Räuber am Start", value: 10, options: [0, 10, 30].map((r) => ({ value: r, label: String(r) })) },
    ],
    readouts: [
      {
        key: "result",
        label: "Verlauf",
        emphasis: true,
        compute: (v) => {
          const e = extrema(raeuberBeute(v.a, ZEITSCHRITTE[v.dt], v.r0));
          return `Beute ${fmt(e.minB, 0)} bis ${fmt(e.maxB, 0)}, Räuber ${fmt(e.minR, 0)} bis ${fmt(e.maxR, 0)}`;
        },
      },
    ],
    goals: [
      {
        id: "zyklus",
        text: "Mit kleinem Zeitschritt: Finde Einstellungen, bei denen beide Arten schwanken und keine ausstirbt.",
        check: (v) => {
          if (v.dt !== 0 || v.r0 === 0) return false;
          const e = extrema(raeuberBeute(v.a, 0.05, v.r0));
          return e.minB > 1 && e.minR > 1 && e.maxB - e.minB > 10;
        },
      },
      {
        id: "schritt",
        text: "Zeige, dass ein zu großer Zeitschritt unmögliche Werte liefert (negativ oder über 1 000).",
        check: (v) => {
          if (v.dt !== 2) return false;
          const e = extrema(raeuberBeute(v.a, 1, v.r0));
          return e.minB < 0 || e.minR < 0 || e.maxB > 1000;
        },
      },
      {
        id: "ohne",
        text: "Ohne Räuber: Zeige mit kleinem Zeitschritt, dass die Beute unbegrenzt wächst (über 1 000).",
        check: (v) => v.dt === 0 && v.r0 === 0 && extrema(raeuberBeute(v.a, 0.05, 0)).maxB > 1000,
      },
    ],
    witnesses: { zyklus: { a: 0.6, dt: 0, r0: 10 }, schritt: { a: 1, dt: 2, r0: 10 }, ohne: { a: 0.6, dt: 0, r0: 0 } },
    view: {
      render(v) {
        const sim = raeuberBeute(v.a, ZEITSCHRITTE[v.dt], v.r0);
        const e = extrema(sim);
        let svg = open(`Räuber-Beute-Simulation, a = ${fmt(v.a, 1)}, Zeitschritt ${fmt(ZEITSCHRITTE[v.dt], 2)}. Beute ${fmt(e.minB, 0)} bis ${fmt(e.maxB, 0)}, Räuber ${fmt(e.minR, 0)} bis ${fmt(e.maxR, 0)}.`);
        const yMax = Math.min(1000, Math.max(100, e.maxB, e.maxR) * 1.1);
        svg += plot(50, 30, 440, 220, [
          { points: sim.map((s) => [s.t, Math.max(0, s.b)] as [number, number]), cls: "lab-curve" },
          { points: sim.map((s) => [s.t, Math.max(0, s.r)] as [number, number]), cls: "lab-curve-2" },
        ], 40, yMax, { x: "Zeit t", y: "Anzahl" });
        svg += text(46, 44, fmt(yMax, 0), "lab-text-small", "end");
        svg += rect(60, 270, 14, 4, "lab-bar-a") + text(80, 276, "Beute", "lab-text-small");
        svg += rect(150, 270, 14, 4, "lab-bar-b") + text(170, 276, "Räuber", "lab-text-small");
        const kaputt = e.minB < 0 || e.minR < 0 || e.maxB > 1000;
        svg += badge(250, 262, kaputt ? "Modell bricht zusammen" : v.r0 === 0 ? "nur Beute: exponentiell" : "phasenverschobene Schwingung", !kaputt);
        svg += text(16, 304, `Euler-Verfahren: B neu = B + (a · B − 0,02 · B · R) · Δt, ${sim.length - 1} Schritte`, "lab-text-small lab-code");
        return svg + "</svg>";
      },
    },
  };
}
