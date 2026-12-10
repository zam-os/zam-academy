import {
  COMPLEX_EXAMPLES,
  ELEMENTS_1_TO_30,
  HYBRID_DATA,
  balmerWavelengthNm,
  complexValenceElectrons,
  diatomicMoState,
  edtaHardness,
  electronConfig,
  lambertBeerExtinction,
  manganometryConcentration,
  maxElectronsInShell,
  maxElectronsInSubshell,
  photonEnergyEv,
  rfValue,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabKind } from "../model/types";
import {
  Plot,
  arrow,
  circle,
  clipped,
  handle,
  infoBox,
  line,
  open,
  path,
  polygon,
  rect,
  text,
} from "./svg";

const SUBSHELL_LABELS = ["s (l = 0)", "p (l = 1)", "d (l = 2)", "f (l = 3)"];

const ION_CASES = [
  { label: "Na₂CO₃-Lösung (Carbonat)", formula: "CO₃²⁻", rightReagent: 0, effect: "Farbloses Gas (CO₂) schäumt auf, Kalkwasser trübt sich.", cls: "lab-sol-clear", ppt: false, gas: true },
  { label: "NaCl-Lösung (Chlorid)", formula: "Cl⁻", rightReagent: 1, effect: "Weißer, käsiger Niederschlag (AgCl), löslich in NH₃.", cls: "lab-sol-clear", ppt: "lab-ppt-white", gas: false },
  { label: "KBr-Lösung (Bromid)", formula: "Br⁻", rightReagent: 1, effect: "Blassgelber Niederschlag (AgBr) fällt sofort aus.", cls: "lab-sol-clear", ppt: "lab-ppt-cream", gas: false },
  { label: "NH₄Cl-Lösung (Ammonium)", formula: "NH₄⁺", rightReagent: 2, effect: "Stechend riechendes NH₃-Gas bläut feuchtes Indikatorpapier.", cls: "lab-sol-clear", ppt: false, gas: true },
] as const;

const ORG_TESTS = [
  { name: "Bromwasser-Probe", target: "C=C-Doppelbindung", passIdx: 0, posText: "Oranges Bromwasser entfärbt sich sofort (A_E).", color: "lab-sol-clear", baseColor: "lab-sol-orange" },
  { name: "Cer(IV)-ammoniumnitrat (CAN)", target: "OH-Gruppe (Alkohol)", passIdx: 1, posText: "Gelbe CAN-Lösung schlägt nach Tiefrot um.", color: "lab-sol-bloodred", baseColor: "lab-sol-yellow" },
  { name: "Dinitrophenylhydrazin (DNPH)", target: "Carbonylgruppe (C=O)", passIdx: 2, posText: "Orangefarbener Hydrazon-Niederschlag fällt aus.", color: "lab-sol-orange", baseColor: "lab-sol-yellow" },
  { name: "Fehling-Probe (I + II)", target: "Aldehydgruppe (CHO)", passIdx: 3, posText: "Ziegelroter Cu₂O-Niederschlag entsteht beim Erwärmen.", color: "lab-ppt-brown", baseColor: "lab-sol-deepblue" },
  { name: "Tollens-Probe (Silberspiegel)", target: "Aldehydgruppe (CHO)", passIdx: 3, posText: "Elementares Silber scheidet sich als Spiegel an der Wand ab.", color: "lab-sol-silver", baseColor: "lab-sol-clear" },
  { name: "Schiffsche Probe", target: "Aldehydgruppe (CHO)", passIdx: 3, posText: "Farblose Lösung färbt sich intensiv violett-magenta.", color: "lab-sol-purple", baseColor: "lab-sol-clear" },
  { name: "Bromthymolblau-Test (BTB)", target: "Carboxygruppe (COOH)", passIdx: 4, posText: "Blauer/grüner Indikator schlägt nach Gelb um (H₃O⁺).", color: "lab-sol-yellow", baseColor: "lab-sol-blue" },
  { name: "Rojahn-Test (NH₂OH + NaOH)", target: "Estergruppe (COOR)", passIdx: 5, posText: "Rote Phenolphthalein-Lösung entfärbt sich durch Esterverseifung.", color: "lab-sol-clear", baseColor: "lab-sol-pink" },
] as const;

const ORG_SAMPLES = [
  { name: "Cyclohexen (Alken)", cat: 0 },
  { name: "Ethanol (Alkohol)", cat: 1 },
  { name: "Propanal (Aldehyd)", cat: 3 },
  { name: "Propanon (Keton)", cat: 2 },
  { name: "Essigsäure (Carbonsäure)", cat: 4 },
  { name: "Essigsäureethylester (Ester)", cat: 5 },
] as const;

const METALS_LB2 = [
  { z: 22, sym: "Ti", name: "Titan" },
  { z: 24, sym: "Cr", name: "Chrom" },
  { z: 25, sym: "Mn", name: "Mangan" },
  { z: 26, sym: "Fe", name: "Eisen" },
  { z: 29, sym: "Cu", name: "Kupfer" },
  { z: 30, sym: "Zn", name: "Zink" },
];

const SUBSTANCES_LB4 = [
  { name: "Kupfer (Metall)", className: "Metallbindung (Elektronengas)", mp: 1085, solidCond: true, meltCond: true },
  { name: "Natriumchlorid (Salz)", className: "Ionenbindung (Ionengitter)", mp: 801, solidCond: false, meltCond: true },
  { name: "Wasser (Molekular, polar)", className: "H-Brücken (zwischenmolekular)", mp: 0, bp: 100, solidCond: false, meltCond: false },
  { name: "Methan (Molekular, unpolar)", className: "London-Dispersion", mp: -182, bp: -162, solidCond: false, meltCond: false },
];

const SCATTER_PLOT = new Plot(0, 10, 0, 10, { x: 46, y: 18, w: 444, h: 274 });
const SPEC_PLOT = new Plot(420, 680, 0, 1.3, { x: 258, y: 22, w: 238, h: 120 });
const CAL_PLOT = new Plot(0, 0.55, 0, 1.4, { x: 258, y: 170, w: 238, h: 118 });
const LCAO_PLOT = new Plot(40, 220, -480, 220, { x: 48, y: 20, w: 446, h: 196 });

function drawOrbitalBox(x: number, y: number, w: number, h: number, electrons: number, highlightOk = false): string {
  const cls = highlightOk ? "lab-fill-ok" : electrons > 0 ? "lab-fill-a" : "lab-box";
  let s = rect(x, y, w, h, cls, 'rx="4"');
  const cx = x + w / 2;
  const cy = y + h / 2;
  if (electrons >= 1) {
    const ux = electrons === 2 ? cx - 4 : cx;
    s += line(ux, cy + 7, ux, cy - 7, "lab-ink") + line(ux, cy - 7, ux - 3, cy - 3, "lab-ink");
  }
  if (electrons >= 2) {
    const dx = cx + 4;
    s += line(dx, cy - 7, dx, cy + 7, "lab-ink") + line(dx, cy + 7, dx + 3, cy + 3, "lab-ink");
  }
  return s;
}

function makeLabsLb1To4(): Record<LabKind, LabDefinition> {
  return {
    // ── LB 1 ────────────────────────────────────────────────────────────────
    "erkenntnisweg-hypothesen": {
      kind: "erkenntnisweg-hypothesen",
      title: "Variablenkontrolle im Versuchsplan",
      intro: "Wähle eine Fragestellung, stelle konstante Kontrollvariablen ein und starte die Testreihe.",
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
        { type: "range", key: "controls", label: "Konstante Kontrollvariablen", unit: "Stück", min: 0, max: 3, step: 1, value: 0 },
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
        { id: "bad", text: "Unkontrollierten Ansatz (0 oder 1 Variable konstant) starten", check: (v) => v.ran === 1 && v.controls <= 1 },
        { id: "clean", text: "Eindeutiges Experiment mit 3 Kontrollvariablen starten", check: (v) => v.ran === 1 && v.controls === 3 },
        { id: "second", text: "Eine zweite Fragestellung mit voller Kontrolle prüfen", check: (v) => v.ran === 1 && v.case >= 1 && v.controls === 3 },
      ],
      view: {
        render(v) {
          const titles = ["Eisen-Korrosion (Wasser/O₂/Salz)", "CO₂-Löslichkeit (T/Druck/Gefäß)", "Vitamin C (Licht/T/Luftkontakt)"];
          const bars = [1, 2, 3].map((i) => {
            const x = 68 + (i - 1) * 140;
            const controlled = v.controls >= i;
            const errH = controlled ? 12 : 46;
            const valH = 74 + (i - 1) * 28;
            return (
              rect(x - 32, 82, 64, 176, "lab-glass", 'rx="10"') +
              rect(x - 28, 254 - valH, 56, valH, controlled ? "lab-fill-ok" : "lab-fill-b", 'rx="6"') +
              line(x, 254 - valH - errH / 2, x, 254 - valH + errH / 2, "lab-ink") +
              text(x, 280, `Ansatz ${i}`, "lab-text-small", "middle") +
              text(x, 298, controlled ? "konstant ✓" : "variiert !", controlled ? "lab-text-ok" : "lab-text-bad", "middle")
            );
          }).join("");
          return (
            open("Variablenkontrolle") +
            text(260, 30, titles[v.case], "lab-text", "middle") +
            text(260, 52, v.ran ? `Kontrollierte Störgrößen: ${v.controls} von 3` : "Stelle Variablen ein und starte den Versuch", "lab-text-small", "middle") +
            bars +
            text(260, 326, v.controls === 3 && v.ran ? "Hypothese sauber prüfbar (Ceteris-paribus-Bedingung erfüllt)." : "Nur eine Größe gezielt verändern, übrige konstant halten!", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "daten-modelle-simulation": {
      kind: "daten-modelle-simulation",
      title: "Messfehler & Ausgleichsgerade",
      intro: "Untersuche zufällige Streuung, systematische Abweichung (Bias) und den Einfluss eines groben Ausreißers.",
      params: [
        { type: "range", key: "bias", label: "Systematischer Fehler", unit: "", min: -0.4, max: 0.4, step: 0.2, value: 0.2, digits: 1 },
        { type: "range", key: "nTrials", label: "Messungen je Punkt", unit: "", min: 3, max: 9, step: 3, value: 3, digits: 0 },
        { type: "choice", key: "outlier", label: "Grober Ausreißer", value: 1, options: [{ value: 1, label: "ja (Ablesefehler)" }, { value: 0, label: "nein (bereinigt)" }] },
      ],
      readouts: [
        {
          key: "r2",
          label: "Bestimmtheitsmaß R²",
          digits: 3,
          emphasis: true,
          compute: (v) => {
            const base = 0.996 - Math.abs(v.bias) * 0.08 - (9 - v.nTrials) * 0.005 - (v.outlier ? 0.095 : 0);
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
        { id: "no-bias", text: "Systematischen Fehler auf 0 zurückführen", check: (v) => Math.abs(v.bias) < 0.05 },
        { id: "clean-outlier", text: "Grobe Ausreißer ausschalten und mindestens 6 Messungen wählen", check: (v) => v.outlier === 0 && v.nTrials >= 6 },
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
          content += clipped("sc-clip", SCATTER_PLOT.lineThrough(0.85 + (v.outlier ? -0.09 : 0), 0.4 + v.bias * 4 + (v.outlier ? 0.6 : 0), "lab-curve"));
          const spread = 0.55 / Math.sqrt(v.nTrials);
          xs.forEach((x, idx) => {
            const dy = idx % 2 === 0 ? spread : -spread;
            const y = measF(x) + dy;
            content += circle(SCATTER_PLOT.X(x), SCATTER_PLOT.Y(y), 4.5, "lab-point-a");
          });
          if (v.outlier) {
            content += circle(SCATTER_PLOT.X(8.0), SCATTER_PLOT.Y(2.2), 6, "lab-point-bad");
            content += text(SCATTER_PLOT.X(8.0), SCATTER_PLOT.Y(2.2) - 10, "Ausreißer", "lab-text-bad", "middle");
          }
          content += handle("bias", SCATTER_PLOT.X(1.2), SCATTER_PLOT.Y(5 + v.bias * 5), "Systematischen Fehler ziehen");
          content += infoBox(476, 36, [
            [`R² = ${fmt(Number(r.r2), 3)}`, Number(r.r2) >= 0.99 ? "lab-text-ok" : "lab-text-b"],
            [`Bias: ${fmt(v.bias, 1)}`, "lab-text-small"],
          ], "end");
          return open("Messfehler & Ausgleichsgerade") + SCATTER_PLOT.clip("sc-clip") + content + text(260, 326, `Grau: wahre Gerade · Blau: Messgerade (${v.nTrials} Wdh.)`, "lab-text-small", "middle") + "</svg>";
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
        { type: "choice", key: "checkAuthor", label: "Urheberschaft & Interesse", value: 0, options: [{ value: 0, label: "nicht geprüft" }, { value: 1, label: "geprüft (Autor/Finanzierung)" }] },
        { type: "choice", key: "checkData", label: "Daten & Fachbegriffe", value: 0, options: [{ value: 0, label: "nicht geprüft" }, { value: 1, label: "geprüft (Einheiten/Methodik)" }] },
      ],
      readouts: [
        {
          key: "score",
          label: "Vertrauenswürdigkeit",
          emphasis: true,
          compute: (v) => {
            if (!v.checkAuthor && !v.checkData) return "Ungeprüft";
            return v.source === 1 ? "Hoch (belegt, neutral, fachsprachlich)" : "Gering (Interessenkonflikt oder unbelegt)";
          },
        },
      ],
      goals: [
        { id: "blog", text: "Werbeblog durch beide Prüfkriterien entlarven", check: (v) => v.source === 0 && v.checkAuthor === 1 && v.checkData === 1 },
        { id: "uba", text: "Behörden-/Fachquelle vollständig auf Validität prüfen", check: (v) => v.source === 1 && v.checkAuthor === 1 && v.checkData === 1 },
        { id: "clip", text: "Anonyme Grafik ohne Einheiten prüfen", check: (v) => v.source === 2 && v.checkAuthor === 1 && v.checkData === 1 },
      ],
      view: {
        render(v) {
          const score = v.source === 1 ? (v.checkAuthor + v.checkData) * 45 + 10 : Math.max(10, 40 - (v.checkAuthor + v.checkData) * 15);
          const labels = ["Werbeblog (Shop-Link)", "Umweltbundesamt (Fachbericht)", "Anonymer Social-Media-Post"];
          return (
            open("Quellenkritik") +
            rect(32, 30, 456, 86, "lab-box", 'rx="12"') +
            text(52, 60, labels[v.source], "lab-text", "start") +
            text(52, 86, `Urheber: ${v.checkAuthor ? "geprüft ✓" : "offen"}   ·   Daten/Fachsprache: ${v.checkData ? "geprüft ✓" : "offen"}`, "lab-text-small", "start") +
            text(48, 154, "Belastbarkeit (Skala 0 bis 100)", "lab-text-small", "start") +
            rect(48, 166, 424, 34, "lab-chip", 'rx="8"') +
            rect(48, 166, (424 * score) / 100, 34, v.source === 1 ? "lab-bar-ok" : "lab-bar-bad", 'rx="8"') +
            text(260, 188, `${score} %`, "lab-text", "middle") +
            rect(48, 224, 200, 64, v.checkAuthor ? "lab-fill-ok" : "lab-box", 'rx="8"') +
            text(148, 250, "1. Urheber & Absicht", "lab-text-small", "middle") +
            text(148, 270, v.source === 1 ? "Öffentliche Fachstelle" : "Verkauf / unbekannt", "lab-text-small", "middle") +
            rect(272, 224, 200, 64, v.checkData ? "lab-fill-ok" : "lab-box", 'rx="8"') +
            text(372, 250, "2. Methodik & Belege", "lab-text-small", "middle") +
            text(372, 270, v.source === 1 ? "Messwerte & Fehler" : "Pauschale Behauptung", "lab-text-small", "middle") +
            text(260, 322, "Urheberschaft und Belege trennen Fakten von Werbung.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "bewerten-nachhaltigkeit": {
      kind: "bewerten-nachhaltigkeit",
      title: "Nachhaltigkeitsdreieck (BNE)",
      intro: "Vergleiche Synthesewege oder Kältemittel anhand gewichteter ökologischer, ökonomischer und sozialer Kriterien.",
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
        { type: "range", key: "wEco", label: "Gewicht Ökologie", unit: "", min: 1, max: 3, step: 1, value: 1 },
        { type: "range", key: "wCost", label: "Gewicht Ökonomie", unit: "", min: 1, max: 3, step: 1, value: 3 },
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
            return Math.round(((v.wEco * scores.eco + v.wCost * scores.cost + wSoc * scores.soc) / (sumW * 10)) * 100);
          },
        },
      ],
      goals: [
        { id: "eco-priority", text: "Ökologie hoch gewichten (3) und Option B prüfen", check: (v) => v.option === 1 && v.wEco === 3 },
        { id: "compare-c", text: "Option C bewerten und Zielkonflikt ablesen", check: (v) => v.option === 2 && v.wEco >= 2 },
        { id: "best-score", text: "Eine Bewertung über 80 Gesamtpunkte erreichen", check: (_v, r) => Number(r.total) >= 80 },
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
          const lerp = (p: { x: number; y: number }, f: number) => ({ x: cx + (p.x - cx) * (f / 10), y: cy + (p.y - cy) * (f / 10) });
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
            text(260, 322, "Urteile hängen von der Gewichtung der Kriterien ab.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    // ── LB 2 ────────────────────────────────────────────────────────────────
    "spektren-quantenzahlen": {
      kind: "spektren-quantenzahlen",
      title: "Emissionsspektrum & Quantenzahlen",
      intro: "Untersuche die Balmer-Linien von Wasserstoff und die Besetzungskapazität über die Quantenzahlen n und l.",
      params: [
        { type: "range", key: "nUpper", label: "Ausgangsniveau n₂ (→ n₁ = 2)", unit: "", min: 3, max: 6, step: 1, value: 3 },
        { type: "range", key: "l", label: "Nebenquantenzahl l", unit: "", min: 0, max: 3, step: 1, value: 0 },
        { type: "choice", key: "spin", label: "Spinquantenzahl m_s", value: 0, options: [{ value: 0, label: "+½ (↑)" }, { value: 1, label: "−½ (↓)" }] },
      ],
      readouts: [
        { key: "lambda", label: "Balmer-Wellenlänge", unit: "nm", digits: 1, emphasis: true, compute: (v) => balmerWavelengthNm(v.nUpper) },
        { key: "eEv", label: "Photonenenergie", unit: "eV", digits: 2, compute: (v) => photonEnergyEv(balmerWavelengthNm(v.nUpper)) },
        {
          key: "subValid",
          label: "Unterniveau (n₂, l)",
          compute: (v) => (v.l < v.nUpper ? `${v.nUpper}${SUBSHELL_LABELS[v.l][0]} · max. ${maxElectronsInSubshell(v.l)} e⁻ (Schale: ${maxElectronsInShell(v.nUpper)})` : `Unzulässig (l muss kleiner n sein)`),
        },
      ],
      goals: [
        { id: "h-beta", text: "Türkise H-β-Linie (n₂ = 4) im Balmer-Spektrum einstellen", check: (v) => v.nUpper === 4 },
        { id: "d-sub", text: "Ein gültiges d-Unterniveau (l = 2) mit m_s = −½ wählen", check: (v) => v.l === 2 && v.nUpper >= 3 && v.spin === 1 },
        { id: "f-sub", text: "Prüfen, ab welchem n das f-Unterniveau (l = 3) erlaubt ist", check: (v) => v.l === 3 && v.nUpper >= 4 },
      ],
      view: {
        render(v, r) {
          const lines = [
            { n: 6, nm: 410.1, col: "#8b5cf6", lbl: "Hδ 410" },
            { n: 5, nm: 434.0, col: "#3b82f6", lbl: "Hγ 434" },
            { n: 4, nm: 486.1, col: "#06b6d4", lbl: "Hβ 486" },
            { n: 3, nm: 656.3, col: "#ef4444", lbl: "Hα 656" },
          ];
          const mapX = (nm: number) => 48 + ((nm - 390) / (680 - 390)) * 424;
          const spec = lines
            .map((ln) => {
              const x = mapX(ln.nm);
              const active = ln.n === v.nUpper;
              return (
                `<line x1="${x}" y1="42" x2="${x}" y2="108" stroke="${ln.col}" stroke-width="${active ? 5 : 2.5}" opacity="${active ? 1 : 0.65}" />` +
                (active ? circle(x, 36, 4.5, "lab-point-ok") : "") +
                text(x, 126, ln.lbl, active ? "lab-text-ok" : "lab-text-small", "middle")
              );
            })
            .join("");
          const valid = v.l < v.nUpper;
          const orbCount = 2 * v.l + 1;
          const boxW = Math.min(34, 240 / orbCount);
          const startX = 260 - (orbCount * (boxW + 6)) / 2;
          const boxes = Array.from({ length: orbCount }, (_, i) => {
            const x = startX + i * (boxW + 6);
            return drawOrbitalBox(x, 194, boxW, 30, i === 0 && valid ? (v.spin === 0 ? 1 : 2) : 0, valid && i === 0);
          }).join("");
          return (
            open("Emissionsspektrum & Quantenzahlen") +
            text(260, 22, "Wasserstoff-Balmer-Spektrum (sichtbar, n₂ → n₁ = 2)", "lab-text-small", "middle") +
            rect(32, 42, 456, 66, "lab-spectrum-bg", 'rx="8"') +
            spec +
            rect(32, 146, 456, 140, "lab-box", 'rx="10"') +
            text(260, 174, `n = ${v.nUpper}, ${SUBSHELL_LABELS[v.l]} → ${orbCount} m_l-Werte`, "lab-text", "middle") +
            boxes +
            text(260, 260, valid ? `Gültig: ${r.subValid}` : `Unmöglich: Für n = ${v.nUpper} gilt l ≤ ${v.nUpper - 1}!`, valid ? "lab-text-ok" : "lab-text-bad", "middle") +
            text(260, 322, "Pauli: Jeder Satz (n, l, m_l, m_s) ist eindeutig.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "elektronenkonfiguration-pse": {
      kind: "elektronenkonfiguration-pse",
      title: "Orbital-Kästchen-Builder (Z = 1 bis 30)",
      intro: "Verändere die Ordnungszahl Z und beobachte Aufbauprinzip, Hundsche Regel sowie die Anomalien bei Chrom und Kupfer.",
      params: [
        { type: "range", key: "z", label: "Ordnungszahl Z", unit: "", min: 1, max: 30, step: 1, value: 6 },
      ],
      readouts: [
        {
          key: "element",
          label: "Element",
          emphasis: true,
          compute: (v) => {
            const el = ELEMENTS_1_TO_30.find((e) => e.z === v.z)!;
            return `${el.name} (${el.symbol}), Z = ${el.z}`;
          },
        },
        { key: "config", label: "Elektronenkonfiguration", compute: (v) => electronConfig(v.z, 0).shortNotation },
        { key: "ie1", label: "1. Ionisierungsenergie", unit: "kJ/mol", digits: 0, compute: (v) => ELEMENTS_1_TO_30.find((e) => e.z === v.z)!.ie1KjMol },
      ],
      goals: [
        { id: "hund-n", text: "Halbbesetztes p³-Niveau bei Stickstoff (Z = 7) einstellen", check: (v) => v.z === 7 },
        { id: "cr-anom", text: "Aufbau-Anomalie bei Chrom (Z = 24: 3d⁵ 4s¹) finden", check: (v) => v.z === 24 },
        { id: "cu-anom", text: "Vollbesetztes 3d¹⁰ 4s¹ bei Kupfer (Z = 29) prüfen", check: (v) => v.z === 29 },
      ],
      view: {
        render(v, r) {
          const cfg = electronConfig(v.z, 0);
          const layout = [
            { lbl: "1s", x: 36, y: 80, boxes: 1 },
            { lbl: "2s", x: 96, y: 80, boxes: 1 },
            { lbl: "2p", x: 156, y: 80, boxes: 3 },
            { lbl: "3s", x: 280, y: 80, boxes: 1 },
            { lbl: "3p", x: 340, y: 80, boxes: 3 },
            { lbl: "4s", x: 60, y: 174, boxes: 1 },
            { lbl: "3d", x: 140, y: 174, boxes: 5 },
          ];
          const groups = layout.map((grp) => {
            const sub = cfg.subshells.find((s) => s.label === grp.lbl)!;
            let rem = sub.electrons;
            // Hund's rule: first pass put 1 in each box, second pass pair up
            const counts = Array.from({ length: grp.boxes }, () => 0);
            for (let i = 0; i < grp.boxes && rem > 0; i++) { counts[i]++; rem--; }
            for (let i = 0; i < grp.boxes && rem > 0; i++) { counts[i]++; rem--; }
            const isAnom = (v.z === 24 || v.z === 29) && (grp.lbl === "4s" || grp.lbl === "3d");
            const boxes = counts.map((c, idx) => drawOrbitalBox(grp.x + idx * 32, grp.y, 28, 28, c, isAnom)).join("");
            return text(grp.x + (grp.boxes * 30) / 2, grp.y - 8, grp.lbl, "lab-text-small", "middle") + boxes;
          }).join("");
          return (
            open("Orbital-Kästchen-Builder") +
            text(260, 28, `${r.element} · ${r.config}`, "lab-text", "middle") +
            groups +
            rect(32, 232, 456, 62, "lab-panel", 'rx="10"') +
            text(260, 256, v.z === 24 || v.z === 29 ? "Anomalie! Ein 4s-Elektron wechselt ins halb- oder vollbesetzte 3d-Niveau." : `1. Ionisierungsenergie: ${r.ie1} kJ/mol · Block im PSE nach höchstem besetztem Orbital`, "lab-text-small", "middle") +
            text(260, 278, `Ungepaarte 3d-Elektronen: ${cfg.unpairedD} · Gesamt: ${cfg.totalElectrons} e⁻`, "lab-text-small", "middle") +
            text(260, 324, "Energieärmste Niveaus zuerst, gleiche einzeln besetzen.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "nebengruppen-ionen": {
      kind: "nebengruppen-ionen",
      title: "Nebengruppen-Ionen & d-Stabilität",
      intro: "Entferne Valenzelektronen von 3d-Metallen. Beachte, dass 4s-Elektronen immer vor den 3d-Elektronen abgegeben werden.",
      params: [
        { type: "choice", key: "elIdx", label: "Nebengruppenelement", value: 3, options: METALS_LB2.map((m, i) => ({ value: i, label: `${m.name} (${m.sym}, Z = ${m.z})` })) },
        { type: "range", key: "charge", label: "Ionenladungszahl", unit: "+", min: 0, max: 4, step: 1, value: 0 },
      ],
      readouts: [
        {
          key: "ion",
          label: "Teilchen & Konfiguration",
          emphasis: true,
          compute: (v) => {
            const m = METALS_LB2[v.elIdx];
            const q = v.charge === 0 ? "" : v.charge === 1 ? "⁺" : `${v.charge}⁺`;
            return `${m.sym}${q} · ${electronConfig(m.z, v.charge).shortNotation}`;
          },
        },
        {
          key: "stability",
          label: "3d-Besetzung",
          compute: (v) => {
            const cfg = electronConfig(METALS_LB2[v.elIdx].z, v.charge);
            if (cfg.dCount === 5) return "3d⁵ halbbesetzt (energetisch begünstigt)";
            if (cfg.dCount === 10) return "3d¹⁰ vollbesetzt (energetisch begünstigt)";
            if (cfg.dCount === 0) return "3d⁰ Edelgaskonfiguration [Ar]";
            return `3d${cfg.dCount} (${cfg.unpairedD} ungepaart)`;
          },
        },
      ],
      goals: [
        { id: "fe3", text: "Besonders stabiles Fe³⁺ (3d⁵) gegenüber Fe²⁺ erzeugen", check: (v) => v.elIdx === 3 && v.charge === 3 },
        { id: "cu1", text: "Cu⁺ mit vollbesetztem 3d¹⁰-Unterniveau einstellen", check: (v) => v.elIdx === 4 && v.charge === 1 },
        { id: "mn2", text: "Mn²⁺ mit halbbesetztem 3d⁵-Niveau finden", check: (v) => v.elIdx === 2 && v.charge === 2 },
      ],
      view: {
        render(v, r) {
          const m = METALS_LB2[v.elIdx];
          const cfg = electronConfig(m.z, v.charge);
          const s4Box = drawOrbitalBox(80, 128, 42, 42, cfg.s4Count, false);
          let rem = cfg.dCount;
          const dCounts = [0, 0, 0, 0, 0];
          for (let i = 0; i < 5 && rem > 0; i++) { dCounts[i]++; rem--; }
          for (let i = 0; i < 5 && rem > 0; i++) { dCounts[i]++; rem--; }
          const dBoxes = dCounts.map((c, i) => drawOrbitalBox(176 + i * 54, 128, 46, 42, c, cfg.dHalfOrFull || cfg.dCount === 0)).join("");
          return (
            open("Nebengruppen-Ionen") +
            text(260, 34, String(r.ion), "lab-text-big", "middle") +
            text(101, 112, "4s", "lab-text", "middle") +
            text(306, 112, "3d-Orbitale (5 entartete Kästchen)", "lab-text", "middle") +
            s4Box +
            dBoxes +
            rect(44, 206, 432, 74, cfg.dHalfOrFull || cfg.dCount === 0 ? "lab-fill-ok" : "lab-box", 'rx="10"') +
            text(260, 238, String(r.stability), cfg.dHalfOrFull || cfg.dCount === 0 ? "lab-text-ok" : "lab-text", "middle") +
            text(260, 262, `4s-Elektronen: ${cfg.s4Count} · 3d-Elektronen: ${cfg.dCount}`, "lab-text-small", "middle") +
            text(260, 322, "Ionisation gibt 4s- vor 3d-Elektronen ab.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "komplexe-koordinative-bindung": {
      kind: "komplexe-koordinative-bindung",
      title: "Komplexe, 18-e⁻-Regel & Chelateffekt",
      intro: "Untersuche Koordinationspolyeder, die Elektronenbilanz und den Entropiegewinn beim Chelatliganden EDTA.",
      params: [
        { type: "choice", key: "idx", label: "Komplexverbindung", value: 2, options: COMPLEX_EXAMPLES.map((c, i) => ({ value: i, label: `${c.formula} · ${c.name}` })) },
        { type: "choice", key: "chelate", label: "Ligandenvergleich", value: 0, options: [{ value: 0, label: "6 einzähnige Liganden (z. B. NH₃)" }, { value: 1, label: "1 sechszähniges EDTA⁴⁻-Ion" }] },
      ],
      readouts: [
        {
          key: "ve",
          label: "Valenzelektronen am Zentrum",
          digits: 0,
          emphasis: true,
          compute: (v) => {
            const c = COMPLEX_EXAMPLES[v.idx];
            return complexValenceElectrons(c.metalGroup, c.oxState, c.donors);
          },
        },
        { key: "geo", label: "Koordinationspolyeder", compute: (v) => `${COMPLEX_EXAMPLES[v.idx].geometry} (KZ ${COMPLEX_EXAMPLES[v.idx].kz})` },
      ],
      goals: [
        { id: "ve18", text: "Einen stabilen 18-Elektronen-Komplex ([Fe(CN)₆]⁴⁻) auswählen", check: (v, r) => v.idx === 0 && Number(r.ve) === 18 },
        { id: "planar", text: "Den quadratisch-planaren Komplex Cisplatin untersuchen", check: (v) => v.idx === 3 },
        { id: "chelate", text: "Zum EDTA-Chelatliganden wechseln (Entropiegewinn durch Teilchenzunahme)", check: (v) => v.chelate === 1 },
      ],
      view: {
        render(v, r) {
          const c = COMPLEX_EXAMPLES[v.idx];
          const cx = 148;
          const cy = 144;
          const angles = c.kz === 2 ? [0, 180] : c.kz === 4 ? [45, 135, 225, 315] : [0, 60, 120, 180, 240, 300];
          const ligs = angles
            .map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const lx = cx + Math.cos(rad) * 72;
              const ly = cy + Math.sin(rad) * 72;
              return (
                arrow(cx + Math.cos(rad) * 52, cy + Math.sin(rad) * 52, cx + Math.cos(rad) * 26, cy + Math.sin(rad) * 26, "lab-side-a", 2) +
                circle(lx, ly, 14, c.colorClass) +
                text(lx, ly + 4, "L", "lab-atom-label", "middle")
              );
            })
            .join("");
          const chelateBars = v.chelate
            ? text(375, 198, "[M(H₂O)₆] + EDTA⁴⁻ → [M(EDTA)] + 6 H₂O", "lab-text-small", "middle") +
              rect(290, 214, 170, 28, "lab-fill-ok", 'rx="6"') +
              text(375, 232, "2 Teilchen → 7 Teilchen (ΔS ≫ 0)", "lab-text-ok", "middle")
            : text(375, 198, "[M(H₂O)₆] + 6 L → [ML₆] + 6 H₂O", "lab-text-small", "middle") +
              rect(290, 214, 170, 28, "lab-box", 'rx="6"') +
              text(375, 232, "7 Teilchen → 7 Teilchen (ΔS ≈ 0)", "lab-text-small", "middle");
          return (
            open("Komplexverbindung & Chelateffekt") +
            text(260, 26, `${c.formula} · ${c.name}`, "lab-text", "middle") +
            ligs +
            circle(cx, cy, 22, "lab-cation-cu") +
            text(cx, cy + 5, "M", "lab-atom-label", "middle") +
            rect(270, 56, 216, 108, "lab-panel", 'rx="10"') +
            text(378, 84, `Geometrie: ${c.geometry}`, "lab-text-small", "middle") +
            text(378, 108, `Valenzelektronen: ${r.ve}`, Number(r.ve) === 18 ? "lab-text-ok" : "lab-text", "middle") +
            text(378, 134, c.role, "lab-text-small", "middle") +
            chelateBars +
            text(260, 322, "Ligand = Elektronenpaardonator · Zentrum = Akzeptor.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    // ── LB 3 ────────────────────────────────────────────────────────────────
    "ionennachweise-salze": {
      kind: "ionennachweise-salze",
      title: "Qualitative Ionennachweise",
      intro: "Wähle Probe und Nachweisreagenz und prüfe auf Gasentwicklung, Fällung oder Farbreaktion.",
      params: [
        { type: "choice", key: "sample", label: "Salzprobe", value: 0, options: ION_CASES.map((c, i) => ({ value: i, label: c.label })) },
        {
          type: "choice",
          key: "reagent",
          label: "Reagenz",
          value: 3,
          options: [
            { value: 0, label: "Salzsäure HCl(aq)" },
            { value: 1, label: "AgNO₃(aq) mit HNO₃" },
            { value: 2, label: "NaOH(aq) + Indikatorpapier" },
            { value: 3, label: "Destilliertes Wasser (Kontrolle)" },
          ],
        },
        { type: "state", key: "done", value: 0, resetOnChange: true },
      ],
      actions: [{ id: "add", label: "Reagenz zugeben", apply: (v) => ({ ...v, done: 1 }) }],
      readouts: [
        {
          key: "obs",
          label: "Beobachtung",
          emphasis: true,
          compute: (v) => {
            if (!v.done) return "Wähle ein passendes Reagenz und gib es zu.";
            const item = ION_CASES[v.sample];
            return v.reagent === item.rightReagent ? item.effect : "Keine charakteristische Nachweisreaktion.";
          },
        },
      ],
      goals: [
        { id: "co3", text: "Carbonat-Ionen über Gasentwicklung nachweisen", check: (v) => v.done === 1 && v.sample === 0 && v.reagent === 0 },
        { id: "halide", text: "Chlorid oder Bromid mit AgNO₃ fällen", check: (v) => v.done === 1 && (v.sample === 1 || v.sample === 2) && v.reagent === 1 },
        { id: "nh4", text: "Ammonium-Ionen alkalisch als NH₃-Gas nachweisen", check: (v) => v.done === 1 && v.sample === 3 && v.reagent === 2 },
      ],
      view: {
        render(v, r) {
          const item = ION_CASES[v.sample];
          const hit = v.done === 1 && v.reagent === item.rightReagent;
          return (
            open("Ionennachweise") +
            text(260, 30, item.label, "lab-text", "middle") +
            rect(210, 82, 100, 178, "lab-glass", 'rx="22"') +
            rect(214, 152, 92, 104, item.cls, 'rx="14"') +
            (hit && item.ppt ? rect(220, 232, 80, 20, item.ppt, 'rx="6"') : "") +
            (hit && item.gas
              ? circle(242, 134, 6, "lab-bubble") + circle(266, 120, 8, "lab-bubble") + circle(254, 98, 5, "lab-bubble") +
                (v.sample === 3 ? rect(228, 56, 64, 18, "lab-ind-blue", 'rx="4"') : "")
              : "") +
            rect(44, 274, 432, 34, hit ? "lab-fill-ok" : "lab-panel", 'rx="8"') +
            text(260, 296, String(r.obs), hit ? "lab-text-ok" : "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "nachweise-funktionelle-gruppen": {
      kind: "nachweise-funktionelle-gruppen",
      title: "Nachweisreaktionen funktioneller Gruppen",
      intro: "Ordne sechs organischen Stoffklassen die passenden sieben Nachweisreaktionen zu.",
      params: [
        { type: "choice", key: "sample", label: "Organische Probe", value: 0, options: ORG_SAMPLES.map((s, i) => ({ value: i, label: s.name })) },
        { type: "choice", key: "test", label: "Nachweisreaktion", value: 5, options: ORG_TESTS.map((t, i) => ({ value: i, label: t.name })) },
        { type: "state", key: "tested", value: 0, resetOnChange: true },
      ],
      actions: [{ id: "run", label: "Test durchführen", apply: (v) => ({ ...v, tested: 1 }) }],
      readouts: [
        {
          key: "result",
          label: "Testergebnis",
          emphasis: true,
          compute: (v) => {
            if (!v.tested) return "Wähle Testreagenz und starte den Versuch.";
            const sample = ORG_SAMPLES[v.sample];
            const testDef = ORG_TESTS[v.test];
            const positive =
              sample.cat === testDef.passIdx ||
              (v.test === 2 && sample.cat === 3) || // DNPH detects both aldehydes & ketones
              (v.test === 1 && sample.cat === 1);
            return positive ? `Positiv: ${testDef.posText}` : `Negativ: Reagenz bleibt unverändert (${testDef.target} fehlt).`;
          },
        },
      ],
      goals: [
        { id: "alkene", text: "Doppelbindung in Cyclohexen mit Bromwasser nachweisen", check: (v) => v.tested === 1 && v.sample === 0 && v.test === 0 },
        { id: "aldehyde-vs-ketone", text: "Propanal von Propanon mit Fehling, Tollens oder Schiff unterscheiden", check: (v) => v.tested === 1 && v.sample === 2 && v.test >= 3 && v.test <= 5 },
        { id: "ester", text: "Essigsäureethylester mit dem Rojahn-Test identifizieren", check: (v) => v.tested === 1 && v.sample === 5 && v.test === 7 },
      ],
      view: {
        render(v, r) {
          const sample = ORG_SAMPLES[v.sample];
          const t = ORG_TESTS[v.test];
          const positive = v.tested === 1 && (sample.cat === t.passIdx || (v.test === 2 && sample.cat === 3));
          const fillCls = v.tested ? (positive ? t.color : t.baseColor) : t.baseColor;
          return (
            open("Organische Nachweisreaktionen") +
            text(260, 28, `${sample.name} + ${t.name}`, "lab-text", "middle") +
            rect(210, 74, 100, 170, "lab-glass", 'rx="20"') +
            rect(214, 144, 92, 96, fillCls, 'rx="14"') +
            text(260, 62, `Zielgruppe: ${t.target}`, "lab-text-small", "middle") +
            rect(32, 266, 456, 44, positive ? "lab-fill-ok" : "lab-panel", 'rx="8"') +
            text(260, 293, String(r.result), positive ? "lab-text-ok" : "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "validitaet-blindproben": {
      kind: "validitaet-blindproben",
      title: "Blindproben & Hinweis vs. Nachweis",
      intro: "Vergleiche negative Blindprobe, Messprobe und positive Blindprobe in drei Fällen.",
      params: [
        {
          type: "choice",
          key: "case",
          label: "Laborfall",
          value: 0,
          options: [
            { value: 0, label: "Fall 1: Alle 3 Röhrchen (inkl. H₂O) zeigen Reaktion" },
            { value: 1, label: "Fall 2: Selbst die Positivkontrolle bleibt unverändert" },
            { value: 2, label: "Fall 3: Negativ sauber, Probe + Positivkontrolle positiv" },
          ],
        },
        {
          type: "choice",
          key: "verdict",
          label: "Auswertung",
          value: 0,
          options: [
            { value: 0, label: "Bitte auswählen …" },
            { value: 1, label: "Falsch positiv durch Verunreinigung" },
            { value: 2, label: "Falsch negativ (Reagenz unbrauchbar)" },
            { value: 3, label: "Valider Nachweis" },
          ],
        },
        { type: "state", key: "checked", value: 0, resetOnChange: true },
      ],
      actions: [{ id: "check", label: "Validität prüfen", apply: (v) => ({ ...v, checked: 1 }) }],
      readouts: [
        {
          key: "feedback",
          label: "Befund",
          emphasis: true,
          compute: (v) => {
            if (!v.checked) return "Ordne dem Bild den passenden Befund zu.";
            const right = v.verdict === v.case + 1;
            return right ? "Richtig eingeordnet: Kontrollen decken Messfehler sofort auf." : "Noch einmal vergleichen: Was zeigt das negative bzw. positive Kontrollröhrchen?";
          },
        },
      ],
      goals: [
        { id: "fp", text: "Verunreinigte Negativ-Blindprobe (Fall 1) korrekt diagnostizieren", check: (v) => v.checked === 1 && v.case === 0 && v.verdict === 1 },
        { id: "fn", text: "Versagende Positiv-Blindprobe (Fall 2) erkennen", check: (v) => v.checked === 1 && v.case === 1 && v.verdict === 2 },
        { id: "valid", text: "Valides Ergebnis (Fall 3) bestätigen", check: (v) => v.checked === 1 && v.case === 2 && v.verdict === 3 },
      ],
      view: {
        render(v) {
          const states = [
            { neg: true, sample: true, pos: true },
            { neg: false, sample: true, pos: false },
            { neg: false, sample: true, pos: true },
          ][v.case];
          const drawTube = (x: number, lbl: string, active: boolean, badIfActive = false) =>
            rect(x - 28, 76, 56, 148, "lab-glass", 'rx="14"') +
            rect(x - 24, 134, 48, 86, active ? (badIfActive ? "lab-fill-bad" : "lab-fill-ok") : "lab-sol-clear", 'rx="10"') +
            text(x, 246, lbl, "lab-text-small", "middle") +
            text(x, 264, active ? "positiv (+)" : "negativ (−)", active && badIfActive ? "lab-text-bad" : active ? "lab-text-ok" : "lab-text-muted", "middle");
          return (
            open("Blindproben") +
            text(260, 32, "Blindprobe (−) · Messprobe · Blindprobe (+)", "lab-text", "middle") +
            drawTube(110, "Blindprobe (−)", states.neg, true) +
            drawTube(260, "Messprobe", states.sample, false) +
            drawTube(410, "Blindprobe (+)", states.pos, false) +
            text(260, 316, "Valide nur bei negativer (−) und positiver (+) Kontrolle.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "chromatographie-auswertung": {
      kind: "chromatographie-auswertung",
      title: "DC & Gaschromatographie auswerten",
      intro: "Passe die Polarität des Fließmittels an oder schalte auf das GC-Chromatogramm mit Retentionszeiten um.",
      params: [
        { type: "choice", key: "mode", label: "Verfahren", value: 0, options: [{ value: 0, label: "Dünnschichtchromatographie (DC)" }, { value: 1, label: "Gaschromatographie (GC)" }] },
        { type: "range", key: "polarity", label: "Polarität des Fließmittels", unit: "", min: 1, max: 5, step: 1, value: 1 },
        { type: "choice", key: "ref", label: "Co-Chromatographie", value: 0, options: [{ value: 0, label: "nur Probe" }, { value: 1, label: "Probe + Referenz" }] },
      ],
      readouts: [
        { key: "rfA", label: "R_f(Stoff A) / Peak 1", digits: 2, emphasis: true, compute: (v) => (v.mode === 0 ? rfValue(1.1 * v.polarity, 8.0) : 2.4) },
        { key: "rfB", label: "R_f(Stoff B) / Peak 2", digits: 2, compute: (v) => (v.mode === 0 ? rfValue(Math.min(7.8, 1.55 * v.polarity), 8.0) : 5.1) },
      ],
      goals: [
        { id: "separate", text: "Im DC-Modus optimale Fließmittel-Polarität (3) wählen", check: (v) => v.mode === 0 && v.polarity === 3 },
        { id: "co", text: "Referenzsubstanz per Co-Chromatographie auftragen", check: (v) => v.mode === 0 && v.ref === 1 && v.polarity >= 2 },
        { id: "gc", text: "Auf das Gaschromatogramm (Retentionszeiten) umschalten", check: (v) => v.mode === 1 },
      ],
      view: {
        render(v, r) {
          if (v.mode === 1) {
            return (
              open("Gaschromatogramm") +
              text(260, 28, "Gaschromatogramm (Retentionszeit t_R & Peakfläche)", "lab-text", "middle") +
              rect(46, 50, 428, 224, "lab-plot-bg", 'rx="6"') +
              line(66, 250, 456, 250, "lab-axis") +
              path("M 70 250 L 140 250 Q 158 100 176 250 L 290 250 Q 312 150 334 250 L 450 250", "lab-curve") +
              text(158, 92, "Peak 1 (t_R = 2,4 min)", "lab-text-a", "middle") +
              text(312, 142, "Peak 2 (t_R = 5,1 min)", "lab-text-b", "middle") +
              text(260, 316, "Peakfläche ~ Stoffmenge · t_R identifiziert.", "lab-text-small", "middle") +
              "</svg>"
            );
          }
          const rfA = Number(r.rfA);
          const rfB = Number(r.rfB);
          const yStart = 264;
          const yFront = 68;
          const hSpan = yStart - yFront;
          const yA = yStart - rfA * hSpan;
          const yB = yStart - rfB * hSpan;
          return (
            open("Dünnschichtchromatographie") +
            text(260, 28, `DC auf polarem Kieselgel (Front 8,0 cm)`, "lab-text", "middle") +
            rect(150, 48, 220, 240, "lab-paper", 'rx="6"') +
            line(164, yStart, 356, yStart, "lab-thin") +
            line(164, yFront, 356, yFront, "lab-dashed") +
            text(142, yStart + 4, "Start", "lab-text-small", "end") +
            text(142, yFront + 4, "Front", "lab-text-small", "end") +
            circle(220, yA, 9, "lab-dye-red") +
            circle(220, yB, 9, "lab-dye-blue") +
            text(200, yA + 4, "A", "lab-text-bad", "end") +
            text(200, yB + 4, "B", "lab-text-a", "end") +
            (v.ref ? circle(300, yB, 9, "lab-dye-blue") + text(320, yB + 4, "Ref.", "lab-text-ok", "start") : "") +
            text(260, 318, `R_f(A) = ${fmt(rfA, 2)} · R_f(B) = ${fmt(rfB, 2)}`, "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "redox-titration-manganometrie": {
      kind: "redox-titration-manganometrie",
      title: "Manganometrie (Redox-Titration)",
      intro: "Tropfe Kaliumpermanganat-Lösung bis zum ersten bleibenden Rosaton am Äquivalenzpunkt zu.",
      params: [
        { type: "choice", key: "sample", label: "Fe²⁺-Probenkonzentration", value: 0, options: [{ value: 0, label: "Probe 1 (V_Äq = 10 mL)" }, { value: 1, label: "Probe 2 (V_Äq = 16 mL)" }, { value: 2, label: "Probe 3 (V_Äq = 22 mL)" }] },
        { type: "range", key: "vMl", label: "Zugegebenes V(KMnO₄)", unit: "mL", min: 0, max: 30, step: 2, value: 0 },
      ],
      readouts: [
        {
          key: "cFe",
          label: "Berechnetes c(Fe²⁺) am aktuellen Punkt",
          unit: "mol/L",
          digits: 4,
          emphasis: true,
          compute: (v) => manganometryConcentration(0.02, v.vMl, 25, 5),
        },
        {
          key: "colorState",
          label: "Lösungsfarbe",
          compute: (v) => {
            const eq = [10, 16, 22][v.sample];
            if (v.vMl < eq) return "Entfärbt sofort (Fe²⁺ im Überschuss)";
            if (v.vMl === eq) return "Erster bleibender Rosaton: Äquivalenzpunkt!";
            return "Tiefviolett (MnO₄⁻ im Überschuss – übertitriert)";
          },
        },
      ],
      goals: [
        { id: "eq1", text: "Äquivalenzpunkt von Probe 1 (10 mL) exakt treffen", check: (v) => v.sample === 0 && v.vMl === 10 },
        { id: "eq2", text: "Äquivalenzpunkt von Probe 2 (16 mL) exakt treffen", check: (v) => v.sample === 1 && v.vMl === 16 },
        { id: "over", text: "Übertitration mit tiefviolettem Überschuss beobachten", check: (v) => v.vMl > [10, 16, 22][v.sample] },
      ],
      view: {
        render(v, r) {
          const eq = [10, 16, 22][v.sample];
          const fill = v.vMl < eq ? "lab-sol-clear" : v.vMl === eq ? "lab-sol-pink" : "lab-sol-purple";
          const buretFillH = Math.max(8, 120 - v.vMl * 3.5);
          return (
            open("Manganometrie") +
            text(260, 26, `5 Fe²⁺ + MnO₄⁻ + 8 H₃O⁺ → 5 Fe³⁺ + Mn²⁺ + 12 H₂O`, "lab-text-small", "middle") +
            rect(118, 48, 28, 130, "lab-glass", 'rx="4"') +
            rect(121, 178 - buretFillH, 22, buretFillH, "lab-sol-purple", 'rx="2"') +
            text(132, 198, `V = ${v.vMl} mL`, "lab-text-small", "middle") +
            polygon([{ x: 108, y: 214 }, { x: 156, y: 214 }, { x: 184, y: 290 }, { x: 80, y: 290 }], "lab-glass") +
            polygon([{ x: 96, y: 248 }, { x: 168, y: 248 }, { x: 180, y: 286 }, { x: 84, y: 286 }], fill) +
            rect(236, 74, 250, 182, "lab-panel", 'rx="10"') +
            text(361, 108, `V_Äq(Soll) = ${eq} mL`, "lab-text", "middle") +
            text(361, 140, String(r.colorState), v.vMl === eq ? "lab-text-ok" : v.vMl > eq ? "lab-text-bad" : "lab-text-small", "middle") +
            text(361, 178, `c(Fe²⁺) = ${fmt(Number(r.cFe), 4)} mol/L`, "lab-text-a", "middle") +
            text(361, 212, "Eigenindikation: Violettes MnO₄⁻ wird", "lab-text-small", "middle") +
            text(361, 230, "zu nahezu farblosem Mn²⁺ reduziert.", "lab-text-small", "middle") +
            text(260, 322, "Der erste bleibende Rosaton zeigt den Äquivalenzpunkt.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "komplexometrische-titration-edta": {
      kind: "komplexometrische-titration-edta",
      title: "Komplexometrie: Wasserhärte mit EDTA",
      intro: "Titriere Ca²⁺ und Mg²⁺ in 100 mL Wasserprobe mit 0,01 mol/L EDTA-Lösung bis Erio T nach Blau umschlägt.",
      params: [
        { type: "choice", key: "water", label: "Wasserprobe", value: 1, options: [{ value: 0, label: "Weiches Quellwasser (V_Äq = 8 mL)" }, { value: 1, label: "Leitungswasser (V_Äq = 18 mL)" }, { value: 2, label: "Hartes Kalkwasser (V_Äq = 28 mL)" }] },
        { type: "range", key: "vEdta", label: "Zugegebenes V(EDTA)", unit: "mL", min: 0, max: 32, step: 2, value: 0 },
      ],
      readouts: [
        { key: "mmol", label: "c(Ca²⁺ + Mg²⁺)", unit: "mmol/L", digits: 2, emphasis: true, compute: (v) => edtaHardness(0.01, v.vEdta, 100).cMmolL },
        { key: "dh", label: "Deutsche Härte", unit: "°dH", digits: 1, compute: (v) => edtaHardness(0.01, v.vEdta, 100).dH },
      ],
      goals: [
        { id: "soft", text: "Weiches Wasser (V_Äq = 8 mL) bis zum blauen Umschlag titrieren", check: (v) => v.water === 0 && v.vEdta === 8 },
        { id: "tap", text: "Leitungswasser (V_Äq = 18 mL) exakt bis zum Umschlag titrieren", check: (v) => v.water === 1 && v.vEdta === 18 },
        { id: "hard", text: "Hartes Wasser (V_Äq = 28 mL, > 14 °dH) nachweisen", check: (v) => v.water === 2 && v.vEdta === 28 },
      ],
      view: {
        render(v, r) {
          const eq = [8, 18, 28][v.water];
          const switched = v.vEdta >= eq;
          const flaskCls = switched ? "lab-sol-blue" : "lab-fill-bad";
          const dh = Number(r.dh);
          const barW = Math.min(220, (dh / 22) * 220);
          return (
            open("EDTA-Wasserhärte") +
            text(260, 26, "Erio T: [M(Ind)] weinrot → [M(EDTA)]²⁻ + Ind (blau)", "lab-text-small", "middle") +
            polygon([{ x: 108, y: 122 }, { x: 156, y: 122 }, { x: 192, y: 264 }, { x: 72, y: 264 }], "lab-glass") +
            polygon([{ x: 92, y: 184 }, { x: 172, y: 184 }, { x: 188, y: 258 }, { x: 76, y: 258 }], flaskCls) +
            text(132, 286, switched ? "Blau (ÄP erreicht ✓)" : "Weinrot (noch freie Ca²⁺/Mg²⁺)", switched ? "lab-text-ok" : "lab-text-bad", "middle") +
            rect(236, 72, 250, 184, "lab-panel", 'rx="10"') +
            text(361, 106, `c = ${fmt(Number(r.mmol), 2)} mmol/L`, "lab-text", "middle") +
            text(361, 134, `${fmt(dh, 1)} °dH (${edtaHardness(0.01, v.vEdta, 100).band})`, "lab-text-a", "middle") +
            rect(252, 162, 220, 24, "lab-chip", 'rx="6"') +
            rect(252, 162, barW, 24, dh < 8.4 ? "lab-bar-ok" : dh <= 14 ? "lab-bar-a" : "lab-bar-b", 'rx="6"') +
            text(362, 212, `Sollvolumen dieser Probe: ${eq} mL`, "lab-text-small", "middle") +
            text(260, 322, "EDTA bildet einen 1 : 1-Chelatkomplex mit Ca²⁺/Mg²⁺.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "fotometrie-lambert-beer": {
      kind: "fotometrie-lambert-beer",
      title: "Fotometrie & Kalibriergerade",
      intro: "Bestimme das Absorptionsmaximum im Spektrum und untersuche die lineare Kalibriergerade E = ε · c · d.",
      params: [
        { type: "range", key: "wl", label: "Messwellenlänge λ", unit: "nm", min: 420, max: 660, step: 40, value: 460 },
        { type: "range", key: "cMmol", label: "Konzentration c", unit: "mmol/L", min: 0.1, max: 0.5, step: 0.1, value: 0.1, digits: 1 },
        { type: "range", key: "dCm", label: "Schichtdicke d", unit: "cm", min: 1, max: 2, step: 1, value: 1 },
      ],
      readouts: [
        {
          key: "ext",
          label: "Extinktion E",
          digits: 3,
          emphasis: true,
          compute: (v) => {
            const eps = 2400 * Math.exp(-Math.pow((v.wl - 580) / 55, 2));
            return lambertBeerExtinction(eps, v.cMmol / 1000, v.dCm);
          },
        },
        {
          key: "epsNow",
          label: "ε(λ)",
          unit: "L/(mol·cm)",
          digits: 0,
          compute: (v) => 2400 * Math.exp(-Math.pow((v.wl - 580) / 55, 2)),
        },
      ],
      goals: [
        { id: "peak", text: "Messwellenlänge am Absorptionsmaximum (580 nm) einstellen", check: (v) => v.wl === 580 },
        { id: "cal-high", text: "Bei λ = 580 nm höchste Konzentration c = 0,5 mmol/L testen", check: (v) => v.wl === 580 && v.cMmol >= 0.45 },
        { id: "layer2", text: "Schichtdicke d auf 2 cm verdoppeln (Verdopplung von E prüfen)", check: (v) => v.dCm === 2 && v.wl === 580 },
      ],
      view: {
        handles: {
          cMmol: { x: "cMmol", drag: (p) => ({ cMmol: CAL_PLOT.invX(p.x) }) },
        },
        render(v, r) {
          const eps = Number(r.epsNow);
          const ext = Number(r.ext);
          const beamOutOpacity = Math.max(0.12, Math.pow(10, -ext));
          // Left: cuvette schematic; Right top: spectrum; Right bottom: calibration curve
          let left =
            rect(26, 40, 198, 256, "lab-box", 'rx="10"') +
            text(125, 64, "Küvetten-Messung", "lab-text", "middle") +
            arrow(40, 152, 82, 152, "lab-side-b", 3) +
            text(60, 138, "I₀", "lab-text-b", "middle") +
            rect(86, 108, 44 * v.dCm, 88, "lab-sol-blue", 'rx="4"') +
            line(86 + 44 * v.dCm + 6, 152, 206, 152, "lab-side-a") +
            text(192, 138, `I (${fmt(beamOutOpacity * 100, 0)} %)`, "lab-text-a", "end") +
            text(125, 232, `E = ${fmt(ext, 3)}`, "lab-text-big", "middle") +
            text(125, 260, `ε = ${fmt(eps, 0)} L/(mol·cm)`, "lab-text-small", "middle");

          const specGraph =
            SPEC_PLOT.grid(80, 80, "λ", "E", 0.5, 0.5) +
            clipped("sp-c", SPEC_PLOT.graph((x) => lambertBeerExtinction(2400 * Math.exp(-Math.pow((x - 580) / 55, 2)), v.cMmol / 1000, v.dCm), "lab-curve")) +
            circle(SPEC_PLOT.X(v.wl), SPEC_PLOT.Y(ext), 5, "lab-point-ok");

          const calGraph =
            CAL_PLOT.grid(0.2, 0.2, "c", "E", 0.5, 0.5) +
            clipped("cal-c", CAL_PLOT.graph((c) => lambertBeerExtinction(eps, c / 1000, v.dCm), "lab-curve-2")) +
            handle("cMmol", CAL_PLOT.X(v.cMmol), CAL_PLOT.Y(ext), "Konzentration ziehen");

          return (
            open("Fotometrie") +
            SPEC_PLOT.clip("sp-c") +
            CAL_PLOT.clip("cal-c") +
            left +
            specGraph +
            calGraph +
            text(260, 330, "Maximum bei λ = 580 nm gibt steilste Kalibriergerade.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    // ── LB 4 ────────────────────────────────────────────────────────────────
    "welle-teilchen-orbitale": {
      kind: "welle-teilchen-orbitale",
      title: "Doppelspalt & Wellenfunktion |ψ|²",
      intro: "Vergleiche klassische Teilchen mit der Elektroneninterferenz und betrachte die Aufenthaltswahrscheinlichkeit |ψ|².",
      params: [
        {
          type: "choice",
          key: "slit",
          label: "Doppelspaltexperiment",
          value: 0,
          options: [
            { value: 0, label: "1 Spalt offen (kein Interferenzmuster)" },
            { value: 1, label: "2 Spalte offen (Elektronenwelle)" },
            { value: 2, label: "Mit Detektor am Spalt (Ortsmessung)" },
          ],
        },
        { type: "range", key: "nWave", label: "Zustand im Kastenmodell (n)", unit: "", min: 1, max: 3, step: 1, value: 1 },
      ],
      readouts: [
        {
          key: "pattern",
          label: "Schirmbild",
          emphasis: true,
          compute: (v) => (v.slit === 1 ? "Interferenzstreifen durch Überlagerung (Welle)" : "Zwei breite Verteilungen ohne Interferenz"),
        },
        { key: "nodes", label: "Knoten von ψ(x)", digits: 0, compute: (v) => v.nWave - 1 },
      ],
      goals: [
        { id: "interference", text: "Interferenzmuster am Doppelspalt sichtbar machen", check: (v) => v.slit === 1 },
        { id: "detector", text: "Beobachten, wie die Ortsmessung das Interferenzmuster löscht", check: (v) => v.slit === 2 },
        { id: "node2", text: "Stehende Welle mit 2 inneren Knoten (n = 3) einstellen", check: (v) => v.nWave === 3 },
      ],
      view: {
        render(v, r) {
          const pLeft = new Plot(0, 1, -1.2, 1.2, { x: 46, y: 40, w: 210, h: 120 });
          const pProb = new Plot(0, 1, 0, 1.4, { x: 46, y: 176, w: 210, h: 112 });
          const psi = (x: number) => Math.sin(v.nWave * Math.PI * x);
          const prob = (x: number) => Math.sin(v.nWave * Math.PI * x) ** 2;
          const stripes =
            v.slit === 1
              ? [1, 2, 3, 4, 5].map((i) => rect(320 + i * 26, 76, 12, 180, "lab-bar-a", 'rx="3"')).join("")
              : rect(340, 76, 36, 180, "lab-bar-b", 'rx="6"') + rect(412, 76, 36, 180, "lab-bar-b", 'rx="6"');
          return (
            open("Doppelspalt & Wellenfunktion") +
            text(151, 24, "1D-Wellenfunktion ψ(x) & |ψ(x)|²", "lab-text-small", "middle") +
            pLeft.clip("psi-c") +
            pProb.clip("prob-c") +
            pLeft.grid(0.5, 0.5, "x", "ψ", 1, 1, false) +
            clipped("psi-c", pLeft.graph(psi, "lab-curve")) +
            pProb.grid(0.5, 0.5, "x", "|ψ|²", 0.5, 0.5, false) +
            clipped("prob-c", pProb.graph(prob, "lab-curve-2")) +
            rect(288, 40, 206, 248, "lab-box", 'rx="10"') +
            text(391, 64, "Schirmbild am Doppelspalt", "lab-text-small", "middle") +
            stripes +
            text(391, 276, v.slit === 1 ? "Interferenz ✓" : "Keine Interferenz", v.slit === 1 ? "lab-text-ok" : "lab-text-bad", "middle") +
            text(260, 322, `${r.pattern} · Knotenstellen (|ψ|² = 0): ${r.nodes}`, "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "molekuelorbitale-lcao": {
      kind: "molekuelorbitale-lcao",
      title: "LCAO-Modell: σ- und σ*-Molekülorbital",
      intro: "Kombiniere zwei 1s-Atomorbitale phasengleich (bindend) oder gegenphasig (antibindend) und variiere den Kernabstand.",
      params: [
        { type: "choice", key: "phase", label: "Vorzeichen / Symmetrie", value: 1, options: [{ value: 0, label: "phasengleich (+ / +): bindend σ" }, { value: 1, label: "gegenphasig (+ / −): antibindend σ*" }] },
        { type: "range", key: "dist", label: "Kernabstand r", unit: "pm", min: 50, max: 220, step: 10, value: 160 },
      ],
      readouts: [
        {
          key: "energy",
          label: "Rel. Energie ΔE",
          unit: "kJ/mol",
          digits: 0,
          emphasis: true,
          compute: (v) => {
            const x = (v.dist - 74) / 36;
            const morse = 436 * (Math.pow(1 - Math.exp(-x), 2) - 1);
            return v.phase === 0 ? morse : 210 * Math.exp(-x * 0.7) + 40;
          },
        },
        { key: "node", label: "Knotenebene zwischen Kernen", compute: (v) => (v.phase === 0 ? "nein (erhöhte Dichte)" : "ja (Dichte = 0 in der Mitte)") },
      ],
      goals: [
        { id: "bond", text: "Konstruktive Überlagerung (bindendes σ-MO) wählen", check: (v) => v.phase === 0 },
        { id: "min", text: "Bindungsminimum von H₂ bei etwa r = 70 bis 80 pm aufsuchen", check: (v) => v.phase === 0 && v.dist >= 70 && v.dist <= 80 },
        { id: "anti", text: "Antibindende Abstoßung bei engem Abstand r ≤ 90 pm prüfen", check: (v) => v.phase === 1 && v.dist <= 90 },
      ],
      view: {
        handles: { dist: { x: "dist", drag: (p) => ({ dist: LCAO_PLOT.invX(p.x) }) } },
        render(v, r) {
          const eBind = (rVal: number) => 436 * (Math.pow(1 - Math.exp(-(rVal - 74) / 36), 2) - 1);
          const eAnti = (rVal: number) => 210 * Math.exp(-((rVal - 74) / 36) * 0.7) + 40;
          const eNow = Number(r.energy);
          let plot =
            LCAO_PLOT.clip("lcao-c") +
            LCAO_PLOT.grid(40, 40, "r (pm)", "E", 200, 200) +
            clipped("lcao-c", LCAO_PLOT.graph(eBind, "lab-curve")) +
            clipped("lcao-c", LCAO_PLOT.graph(eAnti, "lab-curve-2")) +
            handle("dist", LCAO_PLOT.X(v.dist), LCAO_PLOT.Y(eNow), "Kernabstand ziehen");
          const sep = 24 + ((v.dist - 50) / 170) * 64;
          const lobe =
            v.phase === 0
              ? path(`M ${260 - sep - 26} 276 Q 260 232 ${260 + sep + 26} 276 Q 260 316 ${260 - sep - 26} 276 Z`, "lab-orbital")
              : circle(260 - sep / 2, 276, 22, "lab-orbital") + circle(260 + sep / 2, 276, 22, "lab-orbital-anti") + line(260, 248, 260, 304, "lab-crack");
          return (
            open("LCAO-Überlagerung") +
            plot +
            lobe +
            circle(260 - sep / 2, 276, 4, "lab-dot-small") +
            circle(260 + sep / 2, 276, 4, "lab-dot-small") +
            infoBox(486, 36, [[v.phase === 0 ? "σ bindend" : "σ* antibindend", v.phase === 0 ? "lab-text-ok" : "lab-text-bad"], [`r = ${v.dist} pm`, "lab-text-small"]], "end") +
            text(260, 328, "2 AOs kombinieren zu 1 bindendem und 1 antibindendem MO.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "mo-schemata-zweite-periode": {
      kind: "mo-schemata-zweite-periode",
      title: "MO-Energieschema der 2. Periode",
      intro: "Besetze das MO-Schema mit 2 bis 16 Valenzelektronen und bestimme Bindungsordnung, HOMO/LUMO und Magnetismus.",
      params: [
        { type: "range", key: "ve", label: "Valenzelektronen", unit: "e⁻", min: 2, max: 16, step: 2, value: 8 },
      ],
      readouts: [
        { key: "species", label: "Beispielmolekül", emphasis: true, compute: (v) => diatomicMoState(v.ve).speciesLabel },
        { key: "bo", label: "Bindungsordnung", digits: 1, compute: (v) => diatomicMoState(v.ve).bondOrder },
        { key: "mag", label: "Magnetismus & HOMO/LUMO", compute: (v) => { const s = diatomicMoState(v.ve); return `${s.paramagnetic ? "paramagnetisch" : "diamagnetisch"} · HOMO ${s.homo}, LUMO ${s.lumo}`; } },
      ],
      goals: [
        { id: "n2", text: "Dreifachbindung von N₂ (10 Valenzelektronen, BO = 3) einstellen", check: (v) => v.ve === 10 },
        { id: "o2", text: "Paramagnetisches O₂ (12 Valenzelektronen, 2 ungepaarte e⁻ in π*) finden", check: (v) => v.ve === 12 },
        { id: "ne2", text: "Instabiles Ne₂ mit Bindungsordnung 0 zeigen", check: (v) => v.ve === 16 },
      ],
      view: {
        render(v) {
          const s = diatomicMoState(v.ve);
          const levels =
            v.ve <= 10
              ? [
                  { name: "σ(2s)", y: 266, deg: 1 },
                  { name: "σ*(2s)", y: 228, deg: 1 },
                  { name: "π(2p)", y: 176, deg: 2 },
                  { name: "σ(2p)", y: 138, deg: 1 },
                  { name: "π*(2p)", y: 92, deg: 2 },
                  { name: "σ*(2p)", y: 50, deg: 1 },
                ]
              : [
                  { name: "σ(2s)", y: 266, deg: 1 },
                  { name: "σ*(2s)", y: 228, deg: 1 },
                  { name: "σ(2p)", y: 176, deg: 1 },
                  { name: "π(2p)", y: 138, deg: 2 },
                  { name: "π*(2p)", y: 92, deg: 2 },
                  { name: "σ*(2p)", y: 50, deg: 1 },
                ];
          let rem = v.ve;
          const drawn = levels
            .map((lv) => {
              const cap = lv.deg * 2;
              const put = Math.min(cap, rem);
              rem -= put;
              const counts = Array.from({ length: lv.deg }, () => 0);
              let r2 = put;
              for (let i = 0; i < lv.deg && r2 > 0; i++) { counts[i]++; r2--; }
              for (let i = 0; i < lv.deg && r2 > 0; i++) { counts[i]++; r2--; }
              const isHomo = lv.name === s.homo;
              const boxes = counts.map((c, idx) => drawOrbitalBox(152 + idx * 42 - (lv.deg === 2 ? 20 : 0), lv.y - 14, 34, 24, c, isHomo)).join("");
              return (
                text(118, lv.y + 4, lv.name, isHomo ? "lab-text-ok" : "lab-text-small", "end") +
                boxes +
                (isHomo ? text(248, lv.y + 4, "← HOMO", "lab-text-ok", "start") : lv.name === s.lumo ? text(248, lv.y + 4, "← LUMO", "lab-text-a", "start") : "")
              );
            })
            .join("");
          return (
            open("MO-Schema 2. Periode") +
            text(260, 22, `${s.speciesLabel} · BO = ${fmt(s.bondOrder, 1)}`, "lab-text", "middle") +
            drawn +
            rect(322, 64, 174, 152, "lab-panel", 'rx="10"') +
            text(409, 98, `N_b = ${s.bonding} · N_a = ${s.antibonding}`, "lab-text-small", "middle") +
            text(409, 128, `BO = ${fmt(s.bondOrder, 1)}`, s.exists ? "lab-text-ok" : "lab-text-bad", "middle") +
            text(409, 158, s.paramagnetic ? `paramagnetisch (${s.unpaired} ungep.)` : "diamagnetisch", "lab-text-small", "middle") +
            text(409, 190, s.exists ? "Molekül existiert" : "Existiert nicht (BO = 0)", s.exists ? "lab-text-ok" : "lab-text-bad", "middle") +
            text(260, 322, "Zwei halb besetzte π*(2p)-MOs erklären O₂-Paramagnetismus.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "hybridisierung-molekuelbau": {
      kind: "hybridisierung-molekuelbau",
      title: "Hybridisierung, Geometrie & Bindungslänge",
      intro: "Vergleiche sp³-, sp²- und sp-Hybridorbitale sowie die Auswirkung der Delokalisierung auf Bindungslänge und Winkel.",
      params: [
        { type: "choice", key: "molIdx", label: "Molekül", value: 0, options: HYBRID_DATA.map((m, i) => ({ value: i, label: `${m.molecule} · ${m.hybrid}` })) },
        { type: "choice", key: "compare", label: "Anzeige", value: 0, options: [{ value: 0, label: "Geometrie & σ/π-Bindungen" }, { value: 1, label: "C–C-Bindungslängenvergleich" }] },
      ],
      readouts: [
        { key: "hyb", label: "Hybridisierung & Winkel", emphasis: true, compute: (v) => { const m = HYBRID_DATA[v.molIdx]; return `${m.hybrid} · ${fmt(m.angleDeg, 1)}° (${m.geometry})`; } },
        { key: "len", label: "C–C-Bindungslänge", unit: "pm", digits: 0, compute: (v) => HYBRID_DATA[v.molIdx].bondLengthPm },
      ],
      goals: [
        { id: "sp2", text: "Ethen mit sp²-Hybridisierung (120°, 1 π-Bindung) untersuchen", check: (v) => v.molIdx === 1 },
        { id: "sp", text: "Lineares Ethin (180°, kürzeste C–C-Bindung 120 pm) wählen", check: (v) => v.molIdx === 2 },
        { id: "benzol-len", text: "Im Bindungslängenvergleich Benzol (139 pm zwischen C–C und C=C) prüfen", check: (v) => v.molIdx === 3 && v.compare === 1 },
      ],
      view: {
        render(v) {
          const m = HYBRID_DATA[v.molIdx];
          if (v.compare === 1) {
            const bars = HYBRID_DATA.map((item, i) => {
              const y = 76 + i * 54;
              const w = ((item.bondLengthPm - 100) / 70) * 240;
              return (
                text(178, y + 18, item.molecule, i === v.molIdx ? "lab-text-ok" : "lab-text-small", "end") +
                rect(190, y, w, 24, i === v.molIdx ? "lab-bar-ok" : "lab-bar-a", 'rx="5"') +
                text(196 + w, y + 17, `${item.bondLengthPm} pm`, "lab-text-small", "start")
              );
            }).join("");
            return (
              open("C-C-Bindungslängen") +
              text(260, 32, "C–C-Bindungslängen von Alkan bis Aromat", "lab-text", "middle") +
              bars +
              text(260, 318, "Höhere BO und s-Anteil verkürzen den Kernabstand.", "lab-text-small", "middle") +
              "</svg>"
            );
          }
          const angle = m.angleDeg;
          const rad = ((180 - angle) * Math.PI) / 180;
          const x2 = 260 + Math.cos(rad) * 80;
          const y2 = 152 - Math.sin(rad) * 80;
          return (
            open("Hybridisierung") +
            text(260, 28, `${m.molecule} · ${m.hybrid} (${m.geometry})`, "lab-text", "middle") +
            line(160, 152, 260, 152, "lab-bond") +
            line(260, 152, x2, y2, "lab-bond") +
            (m.piC > 0 ? line(160, 144, 260, 144, "lab-side-b") : "") +
            (m.piC > 1 ? line(160, 160, 260, 160, "lab-side-c") : "") +
            circle(160, 152, 16, "lab-atom-c") +
            circle(260, 152, 16, "lab-atom-c") +
            text(160, 157, "C", "lab-atom-label", "middle") +
            text(260, 157, "C", "lab-atom-label", "middle") +
            rect(50, 224, 420, 60, "lab-panel", 'rx="10"') +
            text(260, 248, `Winkel ≈ ${fmt(angle, 1)}° · C–C = ${m.bondLengthPm} pm`, "lab-text", "middle") +
            text(260, 270, `Im Molekül: ${m.sigmaC} σ-Bindungen und ${m.piC} π-Bindung(en)`, "lab-text-small", "middle") +
            text(260, 322, "Hybridisierung verbindet Winkel und Orbitalmodell.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "stoffklassen-wechselwirkungen": {
      kind: "stoffklassen-wechselwirkungen",
      title: "Stoffklassen & Teilchenmodell",
      intro: "Vergleiche elektrische Leitfähigkeit und Aggregatzustand von Metall, Salz, polarem und unpolarem Molekülstoff.",
      params: [
        { type: "choice", key: "sub", label: "Stoff", value: 0, options: SUBSTANCES_LB4.map((s, i) => ({ value: i, label: s.name })) },
        { type: "range", key: "temp", label: "Temperatur", unit: "°C", min: -200, max: 900, step: 100, value: 0 },
      ],
      readouts: [
        {
          key: "state",
          label: "Zustand & Leitfähigkeit",
          emphasis: true,
          compute: (v) => {
            const s = SUBSTANCES_LB4[v.sub];
            const phase = v.temp < s.mp ? "fest" : s.bp !== undefined && v.temp >= s.bp ? "gasförmig" : "flüssig";
            const cond = phase === "fest" ? s.solidCond : phase === "flüssig" ? s.meltCond : false;
            return `${phase} · ${cond ? "leitet elektrischen Strom" : "Nichtleiter"}`;
          },
        },
        { key: "binding", label: "Dominierende Kraft", compute: (v) => SUBSTANCES_LB4[v.sub].className },
      ],
      goals: [
        { id: "nacl-melt", text: "Kochsalz bei ≥ 900 °C schmelzen und als Ionenleiter prüfen", check: (v) => v.sub === 1 && v.temp >= 900 },
        { id: "water-hbond", text: "Wasser bei 0 °C bis 100 °C mit Methan vergleichen", check: (v) => v.sub === 2 && v.temp === 0 },
        { id: "ch4-gas", text: "Methan bei 0 °C als Gas mit schwachen London-Kräften prüfen", check: (v) => v.sub === 3 && v.temp >= 0 },
      ],
      view: {
        render(v, r) {
          const s = SUBSTANCES_LB4[v.sub];
          const phase = v.temp < s.mp ? "fest" : s.bp !== undefined && v.temp >= s.bp ? "gasförmig" : "flüssig";
          const cond = phase === "fest" ? s.solidCond : phase === "flüssig" ? s.meltCond : false;
          const pts =
            phase === "fest"
              ? [0, 1, 2, 3].flatMap((ix) => [0, 1, 2].map((iy) => ({ x: 96 + ix * 38, y: 120 + iy * 38 })))
              : phase === "flüssig"
                ? [0, 1, 2, 3].flatMap((ix) => [0, 1, 2].map((iy) => ({ x: 96 + ix * 40 + (iy % 2) * 12, y: 146 + iy * 32 })))
                : [{ x: 84, y: 88 }, { x: 186, y: 108 }, { x: 112, y: 164 }, { x: 204, y: 190 }, { x: 148, y: 126 }];
          const particles = pts
            .map((pt, i) => circle(pt.x, pt.y, 12, v.sub === 0 ? "lab-atom-cu" : v.sub === 1 ? (i % 2 === 0 ? "lab-cation" : "lab-anion") : v.sub === 2 ? "lab-atom-o" : "lab-atom-c"))
            .join("");
          return (
            open("Stoffklassen") +
            text(260, 28, `${s.name} bei ${fmt(v.temp, 0)} °C`, "lab-text", "middle") +
            rect(44, 54, 210, 210, "lab-box", 'rx="12"') +
            particles +
            rect(278, 54, 210, 210, "lab-panel", 'rx="12"') +
            circle(383, 122, 26, cond ? "lab-lamp-on" : "lab-lamp-off") +
            text(383, 174, cond ? "Stromfluss ✓" : "Kein Stromfluss", cond ? "lab-text-ok" : "lab-text-bad", "middle") +
            text(383, 204, `Zustand: ${phase}`, "lab-text", "middle") +
            text(383, 232, `T_S = ${fmt(s.mp, 0)} °C`, "lab-text-small", "middle") +
            text(260, 318, String(r.binding), "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },
  };
}

export const LABS_LB1_4 = makeLabsLb1To4();
