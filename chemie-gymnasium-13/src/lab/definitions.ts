import { fmt } from "../exercises/format";
import type { LabDefinition, LabKind } from "../model/types";
import { Plot, circle, clipped, handle, infoBox, line, open, polygon, rect, text } from "./svg";
const SCATTER_PLOT = new Plot(0, 10, 0, 10, { x: 46, y: 18, w: 444, h: 274 });
function methodLabs(): Record<LabKind, LabDefinition> {
  return {
    // ── LB 1 ────────────────────────────────────────────────────────────────
    "erkenntnisweg-hypothesen": {
      kind: "erkenntnisweg-hypothesen",
      title: "Variablenkontrolle im Versuchsplan",
      intro:
        "Wähle eine Fragestellung, stelle konstante Kontrollvariablen ein und starte die Testreihe.",
      params: [
        {
          type: "choice",
          key: "case",
          label: "Fragestellung",
          value: 0,
          options: [
            { value: 0, label: "Warum rostet Eisen an feuchter Luft schneller?" },
            { value: 1, label: "Warum verliert Sprudel warm schneller CO₂?" },
            { value: 2, label: "Fördert Licht den Vitamin-C-Abbau?" },
          ],
        },
        {
          type: "range",
          key: "controls",
          label: "Konstante Kontrollvariablen",
          unit: "Stück",
          min: 0,
          max: 3,
          step: 1,
          value: 0,
        },
        { type: "state", key: "ran", value: 0, resetOnChange: true },
      ],
      actions: [{ id: "run", label: "Versuchsreihe starten", apply: (v) => ({ ...v, ran: 1 }) }],
      readouts: [
        {
          key: "validity",
          label: "Aussagekraft",
          emphasis: true,
          compute: (v) => {
            if (!v.ran) return "Noch nicht gestartet";
            if (v.controls < 2) return "Mehrdeutig: Störgrößen überlagern den Effekt";
            if (v.controls === 2) return "Eingeschränkt: eine Störgröße noch offen";
            return "Eindeutig: genau eine unabhängige Variable variiert";
          },
        },
      ],
      goals: [
        {
          id: "bad",
          text: "Unkontrollierten Ansatz (0 oder 1 Variable konstant) starten",
          check: (v) => v.ran === 1 && v.controls <= 1,
        },
        {
          id: "clean",
          text: "Eindeutiges Experiment mit 3 Kontrollvariablen starten",
          check: (v) => v.ran === 1 && v.controls === 3,
        },
        {
          id: "second",
          text: "Eine zweite Fragestellung mit voller Kontrolle prüfen",
          check: (v) => v.ran === 1 && v.case >= 1 && v.controls === 3,
        },
      ],
      view: {
        render(v) {
          const titles = [
            "Eisen-Korrosion (Wasser/O₂/Salz)",
            "CO₂-Löslichkeit (T/Druck/Gefäß)",
            "Vitamin C (Licht/T/Luftkontakt)",
          ];
          const bars = [1, 2, 3]
            .map((i) => {
              const x = 68 + (i - 1) * 140;
              const controlled = v.controls >= i;
              const errH = controlled ? 12 : 46;
              const valH = 74 + (i - 1) * 28;
              return (
                rect(x - 32, 82, 64, 176, "lab-glass", 'rx="10"') +
                rect(
                  x - 28,
                  254 - valH,
                  56,
                  valH,
                  controlled ? "lab-fill-ok" : "lab-fill-b",
                  'rx="6"',
                ) +
                line(x, 254 - valH - errH / 2, x, 254 - valH + errH / 2, "lab-ink") +
                text(x, 280, `Ansatz ${i}`, "lab-text-small", "middle") +
                text(
                  x,
                  298,
                  controlled ? "konstant ✓" : "variiert !",
                  controlled ? "lab-text-ok" : "lab-text-bad",
                  "middle",
                )
              );
            })
            .join("");
          return (
            open("Variablenkontrolle") +
            text(260, 30, titles[v.case], "lab-text", "middle") +
            text(
              260,
              52,
              v.ran
                ? `Kontrollierte Störgrößen: ${v.controls} von 3`
                : "Stelle Variablen ein und starte den Versuch",
              "lab-text-small",
              "middle",
            ) +
            bars +
            text(
              260,
              326,
              v.controls === 3 && v.ran
                ? "Hypothese sauber prüfbar (Ceteris-paribus-Bedingung erfüllt)."
                : "Nur eine Größe gezielt verändern, übrige konstant halten!",
              "lab-text-small",
              "middle",
            ) +
            "</svg>"
          );
        },
      },
    },

    "daten-modelle-simulation": {
      kind: "daten-modelle-simulation",
      title: "Messfehler & Ausgleichsgerade",
      intro:
        "Untersuche zufällige Streuung, systematische Abweichung (Bias) und den Einfluss eines groben Ausreißers.",
      params: [
        {
          type: "range",
          key: "bias",
          label: "Systematischer Fehler",
          unit: "",
          min: -0.4,
          max: 0.4,
          step: 0.2,
          value: 0.2,
          digits: 1,
        },
        {
          type: "range",
          key: "nTrials",
          label: "Messungen je Punkt",
          unit: "",
          min: 3,
          max: 9,
          step: 3,
          value: 3,
          digits: 0,
        },
        {
          type: "choice",
          key: "outlier",
          label: "Grober Ausreißer",
          value: 1,
          options: [
            { value: 1, label: "ja (Ablesefehler)" },
            { value: 0, label: "nein (bereinigt)" },
          ],
        },
      ],
      readouts: [
        {
          key: "r2",
          label: "Bestimmtheitsmaß R²",
          digits: 3,
          emphasis: true,
          compute: (v) => {
            const base =
              0.996 - Math.abs(v.bias) * 0.08 - (9 - v.nTrials) * 0.005 - (v.outlier ? 0.095 : 0);
            return Math.max(0.75, Math.min(0.999, base));
          },
        },
        {
          key: "diagnose",
          label: "Bewertung",
          compute: (v) =>
            v.outlier
              ? "Ausreißer verfälscht Steigung"
              : Math.abs(v.bias) > 0.05
                ? "Systematische Nullpunktverschiebung"
                : "Hohe Richtigkeit & Präzision",
        },
      ],
      goals: [
        {
          id: "no-bias",
          text: "Systematischen Fehler auf 0 zurückführen",
          check: (v) => Math.abs(v.bias) < 0.05,
        },
        {
          id: "clean-outlier",
          text: "Grobe Ausreißer ausschalten und mindestens 6 Messungen wählen",
          check: (v) => v.outlier === 0 && v.nTrials >= 6,
        },
        { id: "r2-high", text: "R² ≥ 0,99 erreichen", check: (_v, r) => Number(r.r2) >= 0.99 },
      ],
      view: {
        handles: {
          bias: { y: "bias", drag: (p) => ({ bias: (SCATTER_PLOT.invY(p.y) - 5) / 5 }) },
        },
        render(v, r) {
          let content = SCATTER_PLOT.grid(2, 2, "c", "Signal", 2, 2);
          const xs = [1.5, 3.0, 4.5, 6.0, 7.5, 9.0];
          const measF = (x: number) => 0.85 * x + 0.4 + v.bias * 4;
          content += clipped("sc-clip", SCATTER_PLOT.lineThrough(0.85, 0.4, "lab-ghost"));
          content += clipped(
            "sc-clip",
            SCATTER_PLOT.lineThrough(
              0.85 + (v.outlier ? -0.09 : 0),
              0.4 + v.bias * 4 + (v.outlier ? 0.6 : 0),
              "lab-curve",
            ),
          );
          const spread = 0.55 / Math.sqrt(v.nTrials);
          xs.forEach((x, idx) => {
            const dy = idx % 2 === 0 ? spread : -spread;
            const y = measF(x) + dy;
            content += circle(SCATTER_PLOT.X(x), SCATTER_PLOT.Y(y), 4.5, "lab-point-a");
          });
          if (v.outlier) {
            content += circle(SCATTER_PLOT.X(8.0), SCATTER_PLOT.Y(2.2), 6, "lab-point-bad");
            content += text(
              SCATTER_PLOT.X(8.0),
              SCATTER_PLOT.Y(2.2) - 10,
              "Ausreißer",
              "lab-text-bad",
              "middle",
            );
          }
          content += handle(
            "bias",
            SCATTER_PLOT.X(1.2),
            SCATTER_PLOT.Y(5 + v.bias * 5),
            "Systematischen Fehler ziehen",
          );
          content += infoBox(
            476,
            36,
            [
              [`R² = ${fmt(Number(r.r2), 3)}`, Number(r.r2) >= 0.99 ? "lab-text-ok" : "lab-text-b"],
              [`Bias: ${fmt(v.bias, 1)}`, "lab-text-small"],
            ],
            "end",
          );
          return (
            open("Messfehler & Ausgleichsgerade") +
            SCATTER_PLOT.clip("sc-clip") +
            content +
            text(
              260,
              326,
              `Grau: wahre Gerade · Blau: Messgerade (${v.nTrials} Wdh.)`,
              "lab-text-small",
              "middle",
            ) +
            "</svg>"
          );
        },
      },
    },

    "fachsprache-quellen": {
      kind: "fachsprache-quellen",
      title: "Quellenkritik & Validitätscheck",
      intro: "Prüfe drei typische Informationsquellen nach Urheberschaft, Belegen und Fachsprache.",
      params: [
        {
          type: "choice",
          key: "source",
          label: "Quelle",
          value: 0,
          options: [
            { value: 0, label: "Werbeblog: „Wundermittel entsäuert das Blut!“" },
            { value: 1, label: "Umweltbundesamt: Emissionsdaten (PDF, Methodik)" },
            { value: 2, label: "Viraler Clip ohne Autoren- und Einheitenangabe" },
          ],
        },
        {
          type: "choice",
          key: "checkAuthor",
          label: "Urheberschaft & Interesse",
          value: 0,
          options: [
            { value: 0, label: "nicht geprüft" },
            { value: 1, label: "geprüft (Autor/Finanzierung)" },
          ],
        },
        {
          type: "choice",
          key: "checkData",
          label: "Daten & Fachbegriffe",
          value: 0,
          options: [
            { value: 0, label: "nicht geprüft" },
            { value: 1, label: "geprüft (Einheiten/Methodik)" },
          ],
        },
      ],
      readouts: [
        {
          key: "score",
          label: "Vertrauenswürdigkeit",
          emphasis: true,
          compute: (v) => {
            if (!v.checkAuthor && !v.checkData) return "Ungeprüft";
            return v.source === 1
              ? "Hoch (belegt, neutral, fachsprachlich)"
              : "Gering (Interessenkonflikt oder unbelegt)";
          },
        },
      ],
      goals: [
        {
          id: "blog",
          text: "Werbeblog durch beide Prüfkriterien entlarven",
          check: (v) => v.source === 0 && v.checkAuthor === 1 && v.checkData === 1,
        },
        {
          id: "uba",
          text: "Behörden-/Fachquelle vollständig auf Validität prüfen",
          check: (v) => v.source === 1 && v.checkAuthor === 1 && v.checkData === 1,
        },
        {
          id: "clip",
          text: "Anonyme Grafik ohne Einheiten prüfen",
          check: (v) => v.source === 2 && v.checkAuthor === 1 && v.checkData === 1,
        },
      ],
      view: {
        render(v) {
          const score =
            v.source === 1
              ? (v.checkAuthor + v.checkData) * 45 + 10
              : Math.max(10, 40 - (v.checkAuthor + v.checkData) * 15);
          const labels = [
            "Werbeblog (Shop-Link)",
            "Umweltbundesamt (Fachbericht)",
            "Anonymer Social-Media-Post",
          ];
          return (
            open("Quellenkritik") +
            rect(32, 30, 456, 86, "lab-box", 'rx="12"') +
            text(52, 60, labels[v.source], "lab-text", "start") +
            text(
              52,
              86,
              `Urheber: ${v.checkAuthor ? "geprüft ✓" : "offen"}   ·   Daten/Fachsprache: ${v.checkData ? "geprüft ✓" : "offen"}`,
              "lab-text-small",
              "start",
            ) +
            text(48, 154, "Belastbarkeit (Skala 0 bis 100)", "lab-text-small", "start") +
            rect(48, 166, 424, 34, "lab-chip", 'rx="8"') +
            rect(
              48,
              166,
              (424 * score) / 100,
              34,
              v.source === 1 ? "lab-bar-ok" : "lab-bar-bad",
              'rx="8"',
            ) +
            text(260, 188, `${score} %`, "lab-text", "middle") +
            rect(48, 224, 200, 64, v.checkAuthor ? "lab-fill-ok" : "lab-box", 'rx="8"') +
            text(148, 250, "1. Urheber & Absicht", "lab-text-small", "middle") +
            text(
              148,
              270,
              v.source === 1 ? "Öffentliche Fachstelle" : "Verkauf / unbekannt",
              "lab-text-small",
              "middle",
            ) +
            rect(272, 224, 200, 64, v.checkData ? "lab-fill-ok" : "lab-box", 'rx="8"') +
            text(372, 250, "2. Methodik & Belege", "lab-text-small", "middle") +
            text(
              372,
              270,
              v.source === 1 ? "Messwerte & Fehler" : "Pauschale Behauptung",
              "lab-text-small",
              "middle",
            ) +
            text(
              260,
              322,
              "Urheberschaft und Belege trennen Fakten von Werbung.",
              "lab-text-small",
              "middle",
            ) +
            "</svg>"
          );
        },
      },
    },

    "bewerten-nachhaltigkeit": {
      kind: "bewerten-nachhaltigkeit",
      title: "Nachhaltigkeitsdreieck (BNE)",
      intro:
        "Vergleiche Synthesewege oder Kältemittel anhand gewichteter ökologischer, ökonomischer und sozialer Kriterien.",
      params: [
        {
          type: "choice",
          key: "option",
          label: "Handlungsoption",
          value: 0,
          options: [
            { value: 0, label: "Option A: Fossiles Einweg-Verfahren" },
            { value: 1, label: "Option B: Werkstoffliches Recycling + Katalyse" },
            { value: 2, label: "Option C: Nachwachsend, hoher Flächenbedarf" },
          ],
        },
        {
          type: "range",
          key: "wEco",
          label: "Gewicht Ökologie",
          unit: "",
          min: 1,
          max: 3,
          step: 1,
          value: 1,
        },
        {
          type: "range",
          key: "wCost",
          label: "Gewicht Ökonomie",
          unit: "",
          min: 1,
          max: 3,
          step: 1,
          value: 3,
        },
      ],
      readouts: [
        {
          key: "total",
          label: "Gesamtpunkte (max. 100)",
          digits: 0,
          emphasis: true,
          compute: (v) => {
            const scores = [
              { eco: 2, cost: 9, soc: 5 },
              { eco: 9, cost: 7, soc: 8 },
              { eco: 6, cost: 5, soc: 4 },
            ][v.option];
            const wSoc = 2;
            const sumW = v.wEco + v.wCost + wSoc;
            return Math.round(
              ((v.wEco * scores.eco + v.wCost * scores.cost + wSoc * scores.soc) / (sumW * 10)) *
                100,
            );
          },
        },
      ],
      goals: [
        {
          id: "eco-priority",
          text: "Ökologie hoch gewichten (3) und Option B prüfen",
          check: (v) => v.option === 1 && v.wEco === 3,
        },
        {
          id: "compare-c",
          text: "Option C bewerten und Zielkonflikt ablesen",
          check: (v) => v.option === 2 && v.wEco >= 2,
        },
        {
          id: "best-score",
          text: "Eine Bewertung über 80 Gesamtpunkte erreichen",
          check: (_v, r) => Number(r.total) >= 80,
        },
      ],
      view: {
        render(v, r) {
          const scores = [
            { eco: 2, cost: 9, soc: 5, note: "Günstig kurzfristig, hohe CO₂-/Abfalllast" },
            { eco: 9, cost: 7, soc: 8, note: "Hohe Ressourceneffizienz durch Kreislauf" },
            { eco: 6, cost: 5, soc: 4, note: "Erneuerbar, aber Flächen- und Nutzungskonflikt" },
          ][v.option];
          const pEco = { x: 140, y: 58 };
          const pCost = { x: 56, y: 218 };
          const pSoc = { x: 224, y: 218 };
          const cx = 140;
          const cy = 165;
          const lerp = (p: { x: number; y: number }, f: number) => ({
            x: cx + (p.x - cx) * (f / 10),
            y: cy + (p.y - cy) * (f / 10),
          });
          const poly = [lerp(pEco, scores.eco), lerp(pCost, scores.cost), lerp(pSoc, scores.soc)];
          const bar = (y: number, label: string, val: number, cls: string) =>
            text(266, y + 15, label, "lab-text-small", "start") +
            rect(352, y, 130, 20, "lab-chip", 'rx="5"') +
            rect(352, y, (130 * val) / 10, 20, cls, 'rx="5"') +
            text(490, y + 15, `${val}/10`, "lab-text-small", "start");
          return (
            open("Nachhaltigkeitsdreieck") +
            polygon([pEco, pCost, pSoc], "lab-box") +
            polygon(poly, "lab-fill-ok") +
            text(140, 44, "Ökologie", "lab-text-ok", "middle") +
            text(56, 238, "Ökonomie", "lab-text-a", "middle") +
            text(224, 238, "Soziales", "lab-text-b", "middle") +
            bar(76, "Ökologie", scores.eco, "lab-bar-ok") +
            bar(118, "Ökonomie", scores.cost, "lab-bar-a") +
            bar(160, "Soziales", scores.soc, "lab-bar-b") +
            rect(266, 204, 224, 46, "lab-panel", 'rx="8"') +
            text(378, 233, `Gewichtete Bilanz: ${r.total} / 100`, "lab-text", "middle") +
            text(260, 292, scores.note, "lab-text-small", "middle") +
            text(
              260,
              322,
              "Urteile hängen von der Gewichtung der Kriterien ab.",
              "lab-text-small",
              "middle",
            ) +
            "</svg>"
          );
        },
      },
    },
  };
}
const labs = methodLabs();
export function makeLab(id: string) {
  return labs[id];
}
