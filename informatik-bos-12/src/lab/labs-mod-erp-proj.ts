import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";
import { computeProjectSchedule, erpInvoiceGross, mrpNetRequirement, simulateSeries } from "./computing";
import { arrow, cardBox, circle, hBar, line, open, polyline, rect, text, umlClassBox } from "./svg";

// ─── Lab 23 · Wirkungsplan & Kausaldiagramm (Modellbildung) ─────────────────

export const labWirkungsplan: LabDefinition = {
  kind: "mod-wirkungsplan",
  title: "Wirkungsplan- und Rückkopplungs-Baukasten",
  intro: "Untersuche kausale Wirkungsketten und Rückkopplungsschleifen in realen Systemen aus Ökonomie, Ökologie und Technik.",
  params: [
    {
      type: "choice",
      key: "system",
      label: "Systemmodell",
      value: 0,
      options: [
        { value: 0, label: "Kapitalverzinsung (positiv verstärkend)" },
        { value: 1, label: "Marktsättigung / Thermostat (negativ ausgleichend)" },
        { value: 2, label: "Räuber-Beute-Ökosystem (gekoppelte Schleifen)" },
      ],
    },
    {
      type: "choice",
      key: "darstellung",
      label: "Modellierungsstufe",
      value: 0,
      options: [
        { value: 0, label: "Wortmodell & Kausaldiagramm (+ / −)" },
        { value: 1, label: "Flussdiagramm (Zustands- & Flussgrößen)" },
      ],
    },
  ],
  readouts: [
    {
      key: "kopplung",
      label: "Rückkopplungstyp",
      emphasis: true,
      compute: (v) =>
        v.system === 0
          ? "Positive Rückkopplung (+): Selbstverstärkung → exponentielles Wachstum."
          : v.system === 1
            ? "Negative Rückkopplung (−): Selbstregulierung → Annäherung an Gleichgewicht."
            : "Gekoppelte Rückkopplung (+ und −): Phasenverschobene Schwingung.",
    },
    {
      key: "elemente",
      label: "Modellbausteine",
      compute: (v) =>
        v.darstellung === 0
          ? "Einflussgrößen und gerichtete Wirkpfeile (+ gleichsinnig, − gegensinnig)"
          : "Zustandsgröße (Bestand), Flussgröße (Änderungsrate) und Parameter",
    },
  ],
  goals: [
    {
      id: "neg-rueckkopplung",
      text: "Analysiere eine negative (ausgleichende) Rückkopplung",
      check: (v) => v.system === 1,
    },
    {
      id: "raeuber-beute",
      text: "Untersuche die gekoppelten Schleifen im Räuber-Beute-Modell",
      check: (v) => v.system === 2,
    },
    {
      id: "flussdiagramm",
      text: "Konkretisiere das Kausaldiagramm als Flussdiagramm (Bestand & Fluss)",
      check: (v) => v.darstellung === 1,
    },
  ],
  witnesses: {
    "neg-rueckkopplung": { system: 1, darstellung: 0 },
    "raeuber-beute": { system: 2, darstellung: 0 },
    flussdiagramm: { system: 0, darstellung: 1 },
  },
  view: {
    render(v) {
      let out = open("Kausaldiagramm und Flussdiagramm für Rückkopplungen in der Modellbildung");
      const titles = ["Kapital & Zinsgutschrift", "Bestand & Sättigungsgrenze", "Beute & Räuber"];
      out += text(20, 24, `${v.darstellung === 0 ? "Kausaldiagramm" : "Flussdiagramm"}: ${titles[v.system]}`, "lab-text-small lab-text-strong");

      if (v.darstellung === 0) {
        if (v.system === 0) {
          out += rect(46, 56, 152, 54, "lab-fill-ok", 'rx="10"');
          out += text(122, 88, "Kapital K(t)", "lab-text-small lab-text-strong", "middle");
          out += rect(322, 56, 152, 54, "lab-fill-a", 'rx="10"');
          out += text(398, 88, "Zinsen pro Jahr", "lab-text-small lab-text-strong", "middle");
          out += arrow(198, 70, 322, 70, "lab-axis");
          out += text(260, 62, "+ (gleichsinnig)", "lab-text-small lab-text-strong", "middle");
          out += arrow(322, 96, 198, 96, "lab-axis");
          out += text(260, 114, "+ (gleichsinnig)", "lab-text-small lab-text-strong", "middle");
          out += cardBox(46, 154, 428, 138, "Wortmodell (positive Rückkopplung)", [
            "Je höher das Kapital, desto höher die jährlichen Zinsen (+).",
            "Je höher die Zinsen, desto stärker wächst das Kapital (+).",
            "Produkt der Vorzeichen: (+) · (+) = (+) → Selbstverstärkung!",
          ], "lab-fill-c");
        } else if (v.system === 1) {
          out += rect(46, 56, 152, 54, "lab-fill-ok", 'rx="10"');
          out += text(122, 88, "Bestand B(t)", "lab-text-small lab-text-strong", "middle");
          out += rect(322, 56, 152, 54, "lab-fill-a", 'rx="10"');
          out += text(398, 88, "Zuwachs k·(S − B)", "lab-text-small lab-text-strong", "middle");
          out += arrow(198, 70, 322, 70, "lab-axis");
          out += text(260, 62, "− (weniger Restplatz)", "lab-text-small lab-text-strong", "middle");
          out += arrow(322, 96, 198, 96, "lab-axis");
          out += text(260, 114, "+ (speist Bestand)", "lab-text-small lab-text-strong", "middle");
          out += cardBox(46, 154, 428, 138, "Wortmodell (negative Rückkopplung)", [
            "Je näher der Bestand an der Grenze S liegt, desto kleiner der Zuwachs (−).",
            "Der Zuwachs füllt den Bestand weiter auf (+).",
            "Produkt: (−) · (+) = (−) → bremst sich selbst, stabil bei S!",
          ], "lab-fill-c");
        } else {
          out += rect(46, 56, 152, 54, "lab-fill-ok", 'rx="10"');
          out += text(122, 88, "Beutepopulation", "lab-text-small lab-text-strong", "middle");
          out += rect(322, 56, 152, 54, "lab-fill-c", 'rx="10"');
          out += text(398, 88, "Räuberpopulation", "lab-text-small lab-text-strong", "middle");
          out += arrow(198, 70, 322, 70, "lab-axis");
          out += text(260, 62, "+ (mehr Nahrung)", "lab-text-small lab-text-strong", "middle");
          out += arrow(322, 96, 198, 96, "lab-axis");
          out += text(260, 114, "− (mehr Fraß)", "lab-text-small lab-text-strong", "middle");
          out += cardBox(46, 154, 428, 138, "Wortmodell (gekoppeltes Ökosystem)", [
            "Mehr Beute → Räuber finden mehr Nahrung und vermehren sich (+).",
            "Mehr Räuber → Beute wird stärker dezimiert (−).",
            "Ergebnis: Zeitversetzte Schwingungen beider Populationen!",
          ], "lab-fill-a");
        }
      } else {
        // Stock & Flow diagram
        out += rect(30, 82, 110, 48, "lab-fill-a", 'rx="20"');
        out += text(85, 110, "Quelle / Zufluss", "lab-text-small", "middle");
        out += arrow(140, 106, 212, 106, "lab-axis", 3);
        out += rect(214, 70, 140, 72, "lab-fill-ok", 'rx="4"');
        out += text(284, 100, v.system === 0 ? "Zustand: Kapital" : v.system === 1 ? "Zustand: Bestand" : "Zustand: Beute", "lab-text-small lab-text-strong", "middle");
        out += text(284, 120, "(Bestandsgröße)", "lab-text-small", "middle");
        out += arrow(354, 106, 420, 106, "lab-axis", 3);
        out += rect(422, 82, 82, 48, "lab-fill-a", 'rx="20"');
        out += text(463, 110, "Abfluss", "lab-text-small", "middle");

        out += circle(176, 186, 24, "lab-fill-c");
        out += text(176, 190, "Param.", "lab-text-small lab-text-strong", "middle");
        out += arrow(176, 162, 176, 118, "lab-axis");
        out += cardBox(30, 224, 460, 96, "Übergang zur Simulationsgleichung", [
          v.system === 0
            ? "K(t + Δt) = K(t) + (p / 100) · K(t) · Δt"
            : v.system === 1
              ? "B(t + Δt) = B(t) + k · (S − B(t)) · Δt"
              : "Beute(t + Δt) = Beute + (α·Beute − β·Beute·Räuber)·Δt",
          "Jede Zustandsgröße (Rechteck) ändert sich über Zu- und Abflüsse (Ventile).",
        ], "lab-fill-a");
      }
      return out + "</svg>";
    },
  },
};

// ─── Lab 24 · Simulation, Modelltypen und Bewertung ─────────────────────────

export const labSimulationGraphen: LabDefinition = {
  kind: "mod-simulation-graphen",
  title: "Interaktives Simulations- und Graphen-Labor",
  intro: "Variiere Modelltyp, Parameter und Simulationsdauer und analysiere den charakteristischen Graphenverlauf im Vergleich zur Realität.",
  params: [
    {
      type: "choice",
      key: "modell",
      label: "Modelltyp",
      value: 0,
      options: [
        { value: 0, label: "Exponentiell: Verzinsung (K₀ = 1.000 €)" },
        { value: 1, label: "Begrenzt: Sättigung (S = 1.000)" },
        { value: 2, label: "Oszillierend: Räuber-Beute-Modell" },
        { value: 3, label: "Quadratisch: Freier Fall s = ½·g·t²" },
      ],
    },
    { type: "range", key: "param", label: "Steuerparameter (Zins / Rate / Dynamik / g)", unit: "", min: 2, max: 14, step: 2, value: 6 },
    { type: "range", key: "schritte", label: "Zeitschritte (t)", unit: "", min: 6, max: 16, step: 2, value: 10 },
  ],
  readouts: [
    {
      key: "endwert",
      label: "Endwert nach t Schritten",
      emphasis: true,
      compute: (v) => {
        const modes = ["zins", "begrenzt", "raeuber", "fall"] as const;
        const gByParam: Record<number, number> = { 2: 1.62, 4: 3.72, 6: 6.0, 8: 8.87, 10: 9.81, 12: 11.15, 14: 24.79 };
        const pVal = v.modell === 1 ? v.param * 4 : v.modell === 3 ? (gByParam[v.param] ?? v.param) : v.param;
        const sim = simulateSeries(modes[v.modell], pVal, v.schritte);
        const last = sim.points[sim.points.length - 1];
        if (v.modell === 2 && sim.secondary) {
          return `Beute: ${last}, Räuber: ${sim.secondary[sim.secondary.length - 1]}`;
        }
        return `${fmt(last, 1)}${v.modell === 0 ? " €" : v.modell === 3 ? " m" : ""}`;
      },
    },
    {
      key: "grenze",
      label: "Modellkritik (Abweichung zur Realität)",
      compute: (v) =>
        [
          "Vernachlässigt Inflation, Steuern und Gebühren.",
          "Annahme einer konstanten Kapazitätsgrenze S.",
          "Ohne Jahreszeiten, Krankheiten oder dritte Arten.",
          "Ohne Luftwiderstand – real bremst Luftreibung ab!",
        ][v.modell],
    },
  ],
  goals: [
    {
      id: "begrenzt-saettigung",
      text: "Simuliere begrenztes Wachstum über mindestens 14 Zeitschritte",
      check: (v) => v.modell === 1 && v.schritte >= 14,
    },
    {
      id: "raeuber-schwingung",
      text: "Beobachte die phasenverschobenen Maxima im Räuber-Beute-Modell",
      check: (v) => v.modell === 2,
    },
    {
      id: "freier-fall",
      text: "Simuliere den quadratischen Verlauf beim freien Fall auf der Erde (Parameter 10 → g = 9,81 m/s²)",
      check: (v) => v.modell === 3 && v.param === 10,
    },
  ],
  witnesses: {
    "begrenzt-saettigung": { modell: 1, param: 6, schritte: 14 },
    "raeuber-schwingung": { modell: 2, param: 6, schritte: 10 },
    "freier-fall": { modell: 3, param: 10, schritte: 10 },
  },
  view: {
    render(v) {
      const modes = ["zins", "begrenzt", "raeuber", "fall"] as const;
      const gByParam: Record<number, { g: number; body: string }> = {
        2: { g: 1.62, body: "Mond" },
        4: { g: 3.72, body: "Mars" },
        6: { g: 6.0, body: "Planet" },
        8: { g: 8.87, body: "Venus" },
        10: { g: 9.81, body: "Erde" },
        12: { g: 11.15, body: "Neptun" },
        14: { g: 24.79, body: "Jupiter" },
      };
      const fallInfo = gByParam[v.param] ?? { g: v.param, body: "Körper" };
      const pVal = v.modell === 1 ? v.param * 4 : v.modell === 3 ? fallInfo.g : v.param;
      const sim = simulateSeries(modes[v.modell], pVal, v.schritte);
      const allVals = [...sim.points, ...(sim.secondary ?? [])];
      const maxY = Math.max(10, ...allVals) * 1.1;

      const left = 58;
      const right = 486;
      const top = 46;
      const bottom = 248;
      const plotW = right - left;
      const plotH = bottom - top;

      const toPts = (arr: number[]): Array<[number, number]> =>
        arr.map((val, idx) => [
          left + (idx / Math.max(1, arr.length - 1)) * plotW,
          bottom - (val / maxY) * plotH,
        ]);

      let out = open("Simulationsgraph für exponentielles, begrenztes, oszillierendes und quadratisches Wachstum");
      const paramText =
        v.modell === 0
          ? `p = ${pVal} %`
          : v.modell === 1
            ? `k = ${pVal} %`
            : v.modell === 2
              ? `Dynamik ${pVal}`
              : `${fallInfo.body}: g = ${fmt(pVal, 2)} m/s²`;
      out += text(20, 26, `${sim.label} (${paramText}, t = 0..${v.schritte})`, "lab-text-small lab-text-strong");
      out += rect(16, 36, 488, 240, "lab-fill-a", 'rx="10"');

      // Axes & grid
      out += line(left, top, left, bottom, "lab-axis");
      out += line(left, bottom, right, bottom, "lab-axis");
      out += text(left - 8, top + 6, fmt(maxY, 0), "lab-text-small", "end");
      out += text(left - 8, (top + bottom) / 2, fmt(maxY / 2, 0), "lab-text-small", "end");
      out += text(left - 8, bottom, "0", "lab-text-small", "end");
      out += text(left, bottom + 18, "0", "lab-text-small", "middle");
      out += text(right, bottom + 18, `t = ${v.schritte}`, "lab-text-small", "end");

      const pts1 = toPts(sim.points);
      out += polyline(pts1, "lab-curve-primary");
      pts1.forEach(([x, y]) => {
        out += circle(x, y, 3, "lab-fill-ok");
      });

      if (sim.secondary) {
        const pts2 = toPts(sim.secondary);
        out += polyline(pts2, "lab-curve-secondary", 'stroke-dasharray="6 4"');
        out += text(right - 8, top + 14, "— Beute   --- Räuber", "lab-text-small lab-text-strong", "end");
      }

      const critique = [
        "Exponentiell: ungebremstes Wachstum → real meist zeitlich begrenzt.",
        `Begrenzt (k = ${pVal} %): nähert sich asymptotisch der Grenze S = 1.000.`,
        "Räuber-Beute: Räubermaximum folgt zeitversetzt auf Beutemaximum.",
        `Freier Fall (${fallInfo.body}, g = ${fmt(pVal, 2)} m/s²): Parabel s = ½·g·t² ohne Luftreibung.`,
      ][v.modell];
      out += rect(16, 286, 488, 42, "lab-fill-c", 'rx="8"');
      out += text(28, 311, critique, "lab-text-small lab-text-strong");
      return out + "</svg>";
    },
  },
};

// ─── Lab 25 · Objektorientierte Analyse (UML-Perspektiven) ──────────────────

export const labOoaUml: LabDefinition = {
  kind: "ooa-uml-perspektiven",
  title: "UML-Perspektiven-Umschalter (Use-Case, Klasse, Aktivität)",
  intro: "Betrachte dasselbe Fachproblem (Fahrradverleih) aus drei UML-Sichten und prüfe, wie Anforderungen, Struktur und dynamischer Ablauf zusammenhängen.",
  params: [
    {
      type: "choice",
      key: "sicht",
      label: "UML-Diagrammart",
      value: 0,
      options: [
        { value: 0, label: "Use-Case-Diagramm (Akteure & Anwendungsfälle)" },
        { value: 1, label: "Klassendiagramm (Objekte, Attribute, Assoziationen)" },
        { value: 2, label: "Aktivitätsdiagramm (dynamischer Ablauf)" },
      ],
    },
    {
      type: "choice",
      key: "detail",
      label: "Analysefokus",
      value: 0,
      options: [
        { value: 0, label: "Standardablauf (Ausleihe)" },
        { value: 1, label: "Erweiterung (Prüfung: Fahrrad defekt / Zahlung)" },
      ],
    },
  ],
  readouts: [
    {
      key: "zweck",
      label: "Aussage dieser UML-Sicht",
      emphasis: true,
      compute: (v) =>
        [
          "Zeigt WER (Akteure) WAS (Anwendungsfälle) vom System erwartet (Systemgrenze).",
          "Zeigt statische Fachklassen, Attribute, Methoden und Assoziationen (1 : n).",
          "Zeigt dynamische Schrittfolgen, Verzweigungen und Zuständigkeiten im Ablauf.",
        ][v.sicht],
    },
    {
      key: "art",
      label: "Modellkategorie",
      compute: (v) =>
        v.sicht === 0
          ? "Funktionales Anforderungsmodell (Akteure & Anwendungsfälle)"
          : v.sicht === 1
            ? "Statisches Strukturmodell"
            : "Dynamisches Verhaltensmodell",
    },
  ],
  goals: [
    {
      id: "klassensicht",
      text: "Wechsle ins Klassendiagramm mit Assoziationen und Kardinalitäten",
      check: (v) => v.sicht === 1,
    },
    {
      id: "aktivitaet",
      text: "Untersuche den dynamischen Ablauf im Aktivitätsdiagramm",
      check: (v) => v.sicht === 2,
    },
    {
      id: "erweiterung",
      text: "Aktiviere den Analysefokus ‚Erweiterung‘ (Verzweigung / include-Beziehung)",
      check: (v) => v.detail === 1,
    },
  ],
  witnesses: {
    klassensicht: { sicht: 1, detail: 0 },
    aktivitaet: { sicht: 2, detail: 0 },
    erweiterung: { sicht: 0, detail: 1 },
  },
  view: {
    render(v) {
      let out = open("Objektorientierte Analyse eines Fahrradverleihs in Use-Case-, Klassen- und Aktivitätsdiagramm");
      if (v.sicht === 0) {
        // Use-Case diagram
        out += text(20, 24, "Use-Case-Diagramm: System „Fahrradverleih“", "lab-text-small lab-text-strong");
        out += rect(148, 36, 344, 246, "lab-fill-a", 'rx="10"');
        out += text(164, 58, "Systemgrenze: Fahrradverleih-App", "lab-text-small lab-text-strong");
        // Stick figure actor
        out += circle(64, 118, 12, "lab-fill-ok");
        out += line(64, 130, 64, 168, "lab-axis");
        out += line(46, 144, 82, 144, "lab-axis");
        out += line(64, 168, 48, 194, "lab-axis");
        out += line(64, 168, 80, 194, "lab-axis");
        out += text(64, 212, "Kunde (Akteur)", "lab-text-small lab-text-strong", "middle");
        // Use case ovals
        out += `<ellipse cx="268" cy="112" rx="84" ry="28" class="lab-fill-ok" />`;
        out += text(268, 116, "Fahrrad ausleihen", "lab-text-small lab-text-strong", "middle");
        out += `<ellipse cx="268" cy="212" rx="84" ry="28" class="lab-fill-a" />`;
        out += text(268, 216, "Fahrrad zurückgeben", "lab-text-small lab-text-strong", "middle");
        out += line(84, 144, 184, 112, "lab-axis");
        out += line(84, 152, 184, 212, "lab-axis");
        if (v.detail === 1) {
          out += `<ellipse cx="424" cy="158" rx="58" ry="26" class="lab-fill-c" />`;
          out += text(424, 162, "Bezahlen", "lab-text-small lab-text-strong", "middle");
          out += arrow(346, 122, 378, 144, "lab-axis");
          out += text(404, 118, "«include»", "lab-text-small", "middle");
        }
      } else if (v.sicht === 1) {
        out += text(20, 24, "Klassendiagramm mit Assoziationen (statische Struktur)", "lab-text-small lab-text-strong");
        out += umlClassBox(18, 52, 146, "Kunde", ["- kNr : int", "- name : String"], ["+ ausleihen()"], "lab-fill-a");
        out += umlClassBox(190, 52, 146, "Ausleihe", ["- start : Datum", "- dauer : int"], ["+ preis() : double"], "lab-fill-ok");
        out += umlClassBox(362, 52, 140, "Fahrrad", ["- radNr : int", "- frei : boolean"], ["+ sperren()"], "lab-fill-a");
        out += line(164, 116, 190, 116, "lab-axis");
        out += text(172, 108, "1", "lab-text-small", "middle");
        out += text(184, 130, "0..*", "lab-text-small", "middle");
        out += line(336, 116, 362, 116, "lab-axis");
        out += text(344, 108, "0..*", "lab-text-small", "middle");
        out += text(356, 130, "1", "lab-text-small", "middle");
        out += cardBox(18, 214, 484, 96, "Ableitung aus der Fachbeschreibung", [
          "Substantive → Klassen (Kunde, Ausleihe, Fahrrad) & Attribute.",
          "Verben → Methoden (ausleihen, preis, sperren) & Assoziationen.",
          v.detail === 1 ? "Erweiterung: Ausleihe prüft frei und ruft sperren() bzw. preis() auf." : "Multiplizitäten sichern die logischen Beziehungen ab.",
        ], "lab-fill-c");
      } else {
        out += text(20, 24, "Aktivitätsdiagramm: Ablauf „Fahrrad ausleihen“ (dynamisch)", "lab-text-small lab-text-strong");
        out += circle(260, 48, 9, "lab-fill-ok");
        out += arrow(260, 57, 260, 82, "lab-axis");
        out += rect(150, 82, 220, 34, "lab-fill-a", 'rx="12"');
        out += text(260, 103, "1. QR-Code am Fahrrad scannen", "lab-text-small lab-text-strong", "middle");
        out += arrow(260, 116, 260, 142, "lab-axis");
        out += `<polygon points="260,142 330,168 260,194 190,168" class="lab-fill-c" />`;
        out += text(260, 172, "Rad frei & ok?", "lab-text-small lab-text-strong", "middle");
        out += arrow(190, 168, 112, 168, "lab-axis");
        out += arrow(112, 168, 112, 214, "lab-axis");
        out += rect(22, 214, 180, 40, "lab-fill-ok", 'rx="12"');
        out += text(112, 238, "[ja] Schloss öffnen & starten", "lab-text-small lab-text-strong", "middle");
        out += arrow(330, 168, 408, 168, "lab-axis");
        out += arrow(408, 168, 408, 214, "lab-axis");
        out += rect(316, 214, 184, 40, v.detail === 1 ? "lab-fill-c" : "lab-fill-a", 'rx="12"');
        out += text(408, 238, v.detail === 1 ? "[nein] Defekt melden" : "[nein] Hinweis anzeigen", "lab-text-small lab-text-strong", "middle");
        out += circle(260, 294, 11, "lab-fill-a");
        out += circle(260, 294, 6, "lab-fill-ok");
        out += arrow(112, 254, 250, 290, "lab-axis");
        out += arrow(408, 254, 270, 290, "lab-axis");
      }
      return out + "</svg>";
    },
  },
};

// ─── Lab 26 · ERP-Systeme FiBu: Integrierte Datenhaltung & Stammdaten ───────

export const labErpFibuStammdaten: LabDefinition = {
  kind: "erp-fibu-stammdaten",
  title: "Insellösung vs. Integrierte Unternehmenssoftware (IUS)",
  intro: "Vergleiche getrennte Abteilungs-Inseln mit einer integrierten ERP-Datenbank und verfolge, wie Stammdaten im Mandanten abteilungsübergreifend wirken.",
  params: [
    {
      type: "choice",
      key: "architektur",
      label: "Unternehmens-IT",
      value: 0,
      options: [
        { value: 0, label: "Insellösungen (getrennte Listen pro Abteilung)" },
        { value: 1, label: "Integrierte Unternehmenssoftware (ERP / zentrale DB)" },
      ],
    },
    {
      type: "choice",
      key: "stamm",
      label: "Stammdaten-Objekt im Mandanten",
      value: 0,
      options: [
        { value: 0, label: "Debitor (Kunde mit Zahlungsziel & Konto)" },
        { value: 1, label: "Kreditor (Lieferant mit Bankverbindung)" },
        { value: 2, label: "Artikelstamm (Bestand, Preis, Steuersatz)" },
      ],
    },
  ],
  readouts: [
    {
      key: "nutzen",
      label: "Betriebswirtschaftlicher Befund",
      emphasis: true,
      compute: (v) =>
        v.architektur === 1
          ? "Single Source of Truth: Einmal gepflegte Stammdaten stehen sofort allen Modulen aktuell bereit."
          : "Medienbrüche: Mehrfacheingabe, Übertragungsfehler und veraltete Stände zwischen Verkauf und FiBu!",
    },
    {
      key: "rolle",
      label: "Rolle im Mandanten",
      compute: (v) =>
        [
          "Debitor (Kundenkonto): Basis für Angebote, Ausgangsrechnungen & Mahnwesen.",
          "Kreditor (Lieferantenkonto): Basis für Bestellungen, Eingangsrechnungen & Zahlungslauf.",
          "Artikel: Verbindet Einkauf, Lager, Verkauf und Buchhaltungskonten.",
        ][v.stamm],
    },
  ],
  goals: [
    {
      id: "erp-aktivieren",
      text: "Wechsle von Insellösungen auf die integrierte ERP-Datenhaltung",
      check: (v) => v.architektur === 1,
    },
    {
      id: "kreditor-pruefen",
      text: "Inspiziere den Stammdatensatz eines Kreditors (Lieferanten)",
      check: (v) => v.stamm === 1,
    },
    {
      id: "artikel-erp",
      text: "Prüfe den Artikelstamm in der integrierten ERP-Architektur",
      check: (v) => v.architektur === 1 && v.stamm === 2,
    },
  ],
  witnesses: {
    "erp-aktivieren": { architektur: 1, stamm: 0 },
    "kreditor-pruefen": { architektur: 0, stamm: 1 },
    "artikel-erp": { architektur: 1, stamm: 2 },
  },
  view: {
    render(v) {
      let out = open("Vergleich Insellösungen vs. integrierte ERP-Datenhaltung mit Mandanten-Stammdaten");
      if (v.architektur === 0) {
        out += cardBox(16, 16, 148, 126, "Vertrieb (Insel 1)", ["Eigene Excel-Liste", "Kundenadresse NEU", "keine Verbindung!"], "lab-fill-c");
        out += cardBox(186, 16, 148, 126, "Lager (Insel 2)", ["Eigene Bestandskarte", "Artikelnummer anders", "Übertragungsfehler!"], "lab-fill-c");
        out += cardBox(356, 16, 148, 126, "FiBu (Insel 3)", ["Kundenadresse ALT", "Manuelles Abtippen", "Zeitverlust!"], "lab-fill-c");
      } else {
        out += cardBox(16, 14, 148, 66, "Vertrieb (SD)", ["Nutzt zentrale Daten"], "lab-fill-a");
        out += cardBox(186, 14, 148, 66, "Material (MM)", ["Nutzt zentrale Daten"], "lab-fill-a");
        out += cardBox(356, 14, 148, 66, "FiBu (FI)", ["Bucht automatisch"], "lab-fill-a");
        out += arrow(90, 80, 210, 114, "lab-axis");
        out += arrow(260, 80, 260, 114, "lab-axis");
        out += arrow(430, 80, 310, 114, "lab-axis");
        out += rect(120, 114, 280, 44, "lab-fill-ok", 'rx="10"');
        out += text(260, 141, "Zentrale ERP-Datenbank (Mandant 100)", "lab-text-small lab-text-strong", "middle");
      }

      const stammDetails = [
        { title: "Debitor-Stammsatz (Kunde D-1040)", lines: ["Firma: Berger GmbH · Ort: München · USt-IdNr: DE…", "Zahlungsziel: 30 Tage netto · Abstimmkonto: 2400 Forderungen", "→ Sofort nutzbar in Auftrag, Lieferung, Rechnung & Mahnlauf."] },
        { title: "Kreditor-Stammsatz (Lieferant K-2080)", lines: ["Firma: Franken-Komponenten AG · IBAN: DE…", "Zahlungsziel: 14 Tage 2 % Skonto · Konto: 4400 Verbindlichkeiten", "→ Sofort nutzbar in Einkauf, Wareneingang & Zahlungslauf."] },
        { title: "Artikel-Stammsatz (ART-500)", lines: ["Bezeichnung: Industrie-Switch 24P · Preis: 180,00 € · 19 % USt", "Lagerbestand: 42 Stk. · Meldebestand: 15 Stk. · Erlöskonto: 5000", "→ Einmal angelegt, konsistent in Einkauf, Lager, Verkauf & FiBu."] },
      ][v.stamm];
      out += cardBox(16, 178, 488, 144, stammDetails.title, stammDetails.lines, v.architektur === 1 ? "lab-fill-ok" : "lab-fill-a");
      return out + "</svg>";
    },
  },
};

// ─── Lab 27 · ERP-Systeme FiBu: Geschäftsfall & ausgeglichenes T-Konto ──────

export const labErpFibuGeschaeftsfaelle: LabDefinition = {
  kind: "erp-fibu-geschaeftsfall",
  title: "ERP-Geschäftsfall- und T-Konten-Simulator",
  intro: "Buche eine Ausgangs- oder Eingangsrechnung im ERP-System und verfolge den Belegfluss sowie das stets ausgeglichene Soll-Haben-T-Konto.",
  params: [
    {
      type: "choice",
      key: "vorgang",
      label: "Geschäftsfall",
      value: 0,
      options: [
        { value: 0, label: "Ausgangsrechnung an Debitor (Verkauf auf Ziel)" },
        { value: 1, label: "Eingangsrechnung von Kreditor (Wareneinkauf auf Ziel)" },
      ],
    },
    { type: "range", key: "netto", label: "Nettobetrag des Belegs", unit: "€", min: 500, max: 3000, step: 500, value: 1000 },
  ],
  readouts: [
    {
      key: "brutto",
      label: "Bruttobetrag (inkl. 19 % USt)",
      emphasis: true,
      compute: (v) => {
        const inv = erpInvoiceGross(v.netto, 19);
        return `${fmt(inv.gross, 2)} € (Netto ${fmt(inv.net, 2)} € + USt ${fmt(inv.vat, 2)} €)`;
      },
    },
    {
      key: "buchung",
      label: "Automatischer Buchungssatz im ERP",
      compute: (v) =>
        v.vorgang === 0
          ? "Forderungen (Soll) an Umsatzerlöse + USt (Haben)"
          : "Aufwendungen f. Rohstoffe + Vorsteuer (Soll) an Verbindlichkeiten (Haben)",
    },
  ],
  goals: [
    {
      id: "eingangsrechnung",
      text: "Wechsle auf die Eingangsrechnung (Kreditor) und prüfe Vorsteuer & Verbindlichkeiten",
      check: (v) => v.vorgang === 1,
    },
    {
      id: "betrag-2500",
      text: "Simuliere eine Ausgangsrechnung über 2.500 € netto (2.975 € brutto)",
      check: (v) => v.vorgang === 0 && v.netto === 2500,
    },
    {
      id: "einkauf-2000",
      text: "Buche eine Eingangsrechnung über mindestens 2.000 € netto",
      check: (v) => v.vorgang === 1 && v.netto >= 2000,
    },
  ],
  witnesses: {
    eingangsrechnung: { vorgang: 1, netto: 1000 },
    "betrag-2500": { vorgang: 0, netto: 2500 },
    "einkauf-2000": { vorgang: 1, netto: 2000 },
  },
  view: {
    render(v) {
      const inv = erpInvoiceGross(v.netto, 19);
      const isSale = v.vorgang === 0;
      let out = open("Ausgeglichenes ERP-Buchungsjournal und T-Konto (Soll gleich Haben)");

      // Top process flow
      out += cardBox(16, 12, 142, 62, isSale ? "1. Kundenauftrag" : "1. Bestellung", [isSale ? "Debitor D-1040" : "Kreditor K-2080"], "lab-fill-a");
      out += arrow(158, 43, 184, 43, "lab-axis");
      out += cardBox(186, 12, 148, 62, isSale ? "2. Ausgangsrechnung" : "2. Eingangsrechnung", [`Netto: ${fmt(inv.net, 2)} €`], "lab-fill-c");
      out += arrow(334, 43, 360, 43, "lab-axis");
      out += cardBox(362, 12, 142, 62, "3. FiBu & OP-Liste", ["Automatisch gebucht"], "lab-fill-ok");

      // Balanced T-Account visualization (Soll = Haben!)
      out += rect(16, 92, 488, 228, "lab-fill-a", 'rx="10"');
      out += text(260, 116, "Buchungsübersicht im Hauptbuch (Soll = Haben stets ausgeglichen)", "lab-text-small lab-text-strong", "middle");
      out += text(136, 140, "SOLL", "lab-text-small lab-text-strong", "middle");
      out += text(384, 140, "HABEN", "lab-text-small lab-text-strong", "middle");
      out += line(32, 148, 488, 148, "lab-axis");
      out += line(260, 130, 260, 286, "lab-axis");

      if (isSale) {
        out += text(38, 174, "2400 Forderungen (D-1040)", "lab-text-small");
        out += text(248, 174, `${fmt(inv.gross, 2)} €`, "lab-text-small lab-text-strong lab-code", "end");
        out += text(272, 174, "5000 Umsatzerlöse", "lab-text-small");
        out += text(484, 174, `${fmt(inv.net, 2)} €`, "lab-text-small lab-code", "end");
        out += text(272, 202, "4800 Umsatzsteuer (19 %)", "lab-text-small");
        out += text(484, 202, `${fmt(inv.vat, 2)} €`, "lab-text-small lab-code", "end");
      } else {
        out += text(38, 174, "6000 Aufw. f. Rohstoffe", "lab-text-small");
        out += text(248, 174, `${fmt(inv.net, 2)} €`, "lab-text-small lab-code", "end");
        out += text(38, 202, "2600 Vorsteuer (19 %)", "lab-text-small");
        out += text(248, 202, `${fmt(inv.vat, 2)} €`, "lab-text-small lab-code", "end");
        out += text(272, 174, "4400 Verbindlichkeiten (K-2080)", "lab-text-small");
        out += text(484, 174, `${fmt(inv.gross, 2)} €`, "lab-text-small lab-text-strong lab-code", "end");
      }

      // Totals line (balanced!)
      out += line(32, 256, 488, 256, "lab-axis");
      out += text(38, 276, "Summe Soll", "lab-text-small lab-text-strong");
      out += text(248, 276, `${fmt(inv.gross, 2)} €`, "lab-text-small lab-text-strong lab-code", "end");
      out += text(272, 276, "Summe Haben", "lab-text-small lab-text-strong");
      out += text(484, 276, `${fmt(inv.gross, 2)} €`, "lab-text-small lab-text-strong lab-code", "end");
      out += text(260, 306, "Auswertung: Offener Posten (OP) & USt-Voranmeldung live aktualisiert ✓", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Lab 28 · ERP MaPro: Stückliste, Ressourcen & FiBu-Vernetzung ───────────

export const labErpMaproVernetzung: LabDefinition = {
  kind: "erp-mapro-vernetzung",
  title: "Stücklisten-, Ressourcen- und Prozess-Explorer",
  intro: "Verfolge, wie Beschaffung, Produktion, Absatz und Finanzbuchhaltung über Stücklisten, Maschinen/Ressourcen und Artikelstammdaten vernetzt sind.",
  params: [
    {
      type: "choice",
      key: "phase",
      label: "Geschäftsprozess im Unternehmen",
      value: 0,
      options: [
        { value: 0, label: "1. Beschaffung (Einkauf → Wareneingang)" },
        { value: 1, label: "2. Produktion (Stückliste + Maschine/Ressource)" },
        { value: 2, label: "3. Absatz (Warenausgang → Rechnung → FiBu)" },
      ],
    },
    { type: "range", key: "losgroesse", label: "Fertigungslos (E-Bikes)", unit: "Stk.", min: 10, max: 50, step: 10, value: 20 },
  ],
  readouts: [
    {
      key: "bedarf",
      label: "Teile- & Maschinenbedarf laut Stückliste",
      emphasis: true,
      compute: (v) => `${v.losgroesse} Rahmen, ${v.losgroesse * 2} Räder, ${v.losgroesse} Akkus · Montagezeit ${v.losgroesse * 0.5} h`,
    },
    {
      key: "fibuLink",
      label: "Vernetzung zur Finanzbuchhaltung",
      compute: (v) =>
        [
          "Wareneingang erhöht Rohstoffbestand & bucht Eingangsrechnung auf Kreditor.",
          "Materialentnahme mindert Rohstoffe; Fertigmeldung erhöht Fertigerzeugnisse.",
          "Warenausgang mindert Bestand; Ausgangsrechnung bucht Erlös & Forderung.",
        ][v.phase],
    },
  ],
  goals: [
    {
      id: "produktion-phase",
      text: "Untersuche die Produktionsphase mit Stückliste und Maschinenressource",
      check: (v) => v.phase === 1,
    },
    {
      id: "absatz-fibu",
      text: "Verfolge die Absatz- und FiBu-Vernetzung in Phase 3",
      check: (v) => v.phase === 2,
    },
    {
      id: "los-40",
      text: "Berechne den Stücklistenbedarf für ein Los von mindestens 40 E-Bikes",
      check: (v) => v.losgroesse >= 40,
    },
  ],
  witnesses: {
    "produktion-phase": { phase: 1, losgroesse: 20 },
    "absatz-fibu": { phase: 2, losgroesse: 20 },
    "los-40": { phase: 1, losgroesse: 40 },
  },
  view: {
    render(v) {
      let out = open("Vernetzte Beschaffungs-, Produktions- und Absatzprozesse mit Stückliste und FiBu");
      const cols = [
        { x: 16, title: "1. Beschaffung", lines: ["Bedarf → Bestellung", "Wareneingang Lager", "→ Kreditor in FiBu"] },
        { x: 184, title: "2. Produktion", lines: ["Stückliste + Arbeitsplan", "Maschine / Ressource", "→ Bestandsänderung"] },
        { x: 352, title: "3. Absatz", lines: ["Kundenauftrag", "Warenausgang Versand", "→ Debitor in FiBu"] },
      ];
      cols.forEach((c, idx) => {
        out += cardBox(c.x, 14, 152, 92, c.title, c.lines, v.phase === idx ? "lab-fill-ok" : "lab-fill-a");
      });
      out += arrow(168, 60, 184, 60, "lab-axis");
      out += arrow(336, 60, 352, 60, "lab-axis");

      // Bill of Materials (Stückliste) + Resource card
      out += cardBox(16, 124, 242, 128, `Stückliste: E-Bike (Los = ${v.losgroesse} Stk.)`, [
        `• 1 × Rahmen  →  ${v.losgroesse} Stk. benötigt`,
        `• 2 × Laufrad →  ${v.losgroesse * 2} Stk. benötigt`,
        `• 1 × Akku    →  ${v.losgroesse} Stk. benötigt`,
        "Verknüpft Artikelstamm mit Bedarf.",
      ], "lab-fill-a");

      out += cardBox(270, 124, 234, 128, "Ressourcen & Arbeitsplan", [
        `Montagelinie M1: 0,5 h / Stk.`,
        `Gesamtdauer: ${fmt(v.losgroesse * 0.5, 1)} Stunden`,
        `Prüfstand P2: 0,1 h / Stk. (${fmt(v.losgroesse * 0.1, 1)} h)`,
        "Kapazitätsabgleich im Mandanten.",
      ], "lab-fill-c");

      out += rect(16, 268, 488, 56, "lab-fill-ok", 'rx="8"');
      out += text(260, 290, "Integrierte Finanzbuchhaltung (FiBu) läuft parallel mit:", "lab-text-small lab-text-strong", "middle");
      out += text(260, 310, "Jede Mengenbewegung (Wareneingang, Verbrauch, Verkauf) erzeugt konsistente Wertbuchungen.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Lab 29 · ERP MaPro: Nettobedarfsrechnung (MRP) ─────────────────────────

export const labErpMrp: LabDefinition = {
  kind: "erp-mapro-mrp",
  title: "MRP-Nettobedarfs- und Bestell-Simulator",
  intro: "Berechne aus Bruttobedarf, Lagerbestand, offenen Bestellungen und Sicherheitsbestand den echten Nettobedarf für die Materialdisposition.",
  params: [
    { type: "range", key: "brutto", label: "Bruttobedarf (aus Kundenauftrag)", unit: "Stk.", min: 40, max: 160, step: 20, value: 100 },
    { type: "range", key: "lager", label: "Verfügbarer Lagerbestand", unit: "Stk.", min: 0, max: 100, step: 10, value: 50 },
    { type: "range", key: "offen", label: "Bereits offene Bestellungen", unit: "Stk.", min: 0, max: 60, step: 10, value: 20 },
    { type: "range", key: "sicherheit", label: "Sicherheitsbestand", unit: "Stk.", min: 0, max: 40, step: 10, value: 10 },
  ],
  readouts: [
    {
      key: "netto",
      label: "Errechneter Nettobedarf (Bestellvorschlag)",
      emphasis: true,
      compute: (v) => `${mrpNetRequirement(v.brutto, v.lager, v.offen, v.sicherheit)} Stk.`,
    },
    {
      key: "aktion",
      label: "ERP-Dispositionsentscheidung",
      compute: (v) => {
        const net = mrpNetRequirement(v.brutto, v.lager, v.offen, v.sicherheit);
        return net > 0 ? `Bestellanforderung über ${net} Stk. auslösen.` : "Kein Nachbestellbedarf – Bestand & Zulauf decken alles ab.";
      },
    },
  ],
  goals: [
    {
      id: "kein-bedarf",
      text: "Stelle eine Situation ein, in der kein Nettobedarf entsteht (0 Stk.)",
      check: (v) => mrpNetRequirement(v.brutto, v.lager, v.offen, v.sicherheit) === 0,
    },
    {
      id: "sicherheit-erhoehen",
      text: "Erhöhe den Sicherheitsbestand auf mindestens 30 Stk. und beobachte den Nettobedarf",
      check: (v) => v.sicherheit >= 30,
    },
    {
      id: "hoher-nettobedarf",
      text: "Erzeuge einen Nettobedarf von mindestens 100 Stk.",
      check: (v) => mrpNetRequirement(v.brutto, v.lager, v.offen, v.sicherheit) >= 100,
    },
  ],
  witnesses: {
    "kein-bedarf": { brutto: 60, lager: 50, offen: 20, sicherheit: 10 },
    "sicherheit-erhoehen": { brutto: 100, lager: 50, offen: 20, sicherheit: 30 },
    "hoher-nettobedarf": { brutto: 140, lager: 30, offen: 10, sicherheit: 20 },
  },
  view: {
    render(v) {
      const gesamtBedarf = v.brutto + v.sicherheit;
      const deckung = v.lager + v.offen;
      const netto = mrpNetRequirement(v.brutto, v.lager, v.offen, v.sicherheit);
      const maxScale = 200;

      const diff = gesamtBedarf - deckung;
      let out = open("Maßstäbliche Balkengrafik zur MRP-Nettobedarfsrechnung im ERP-System");
      out += cardBox(16, 12, 488, 66, "MRP-Formel (Material Requirements Planning)", [
        `Nettobedarf = max(0; Bruttobedarf + Sicherheitsbestand − Lager − offene Bestellungen)`,
        `Rechnung: max(0; ${v.brutto} + ${v.sicherheit} − ${v.lager} − ${v.offen}) = max(0; ${fmt(diff, 0)}) = ${netto} Stk.`,
      ], "lab-fill-c");

      out += rect(16, 92, 488, 232, "lab-fill-a", 'rx="10"');
      out += hBar(28, 124, 464, 22, gesamtBedarf / maxScale, `Gesamtbedarf (Brutto ${v.brutto} + Sicherheit ${v.sicherheit})`, `${gesamtBedarf} Stk.`, "lab-fill-a");
      out += hBar(28, 178, 464, 22, deckung / maxScale, `Verfügbare Deckung (Lager ${v.lager} + offene Best. ${v.offen})`, `${deckung} Stk.`, "lab-fill-ok");
      out += hBar(28, 232, 464, 22, netto / maxScale, "Nettobedarf (neu zu beschaffen / fertigen)", `${netto} Stk.`, netto > 0 ? "lab-fill-c" : "lab-fill-ok");
      out += text(28, 294, netto > 0 ? `→ ERP erzeugt Bestellvorschlag über ${netto} Stk. beim Kreditor.` : "→ Deckung ausreichend: Keine neue Bestellung nötig, Kapitalbindung niedrig.", "lab-text-small lab-text-strong");
      return out + "</svg>";
    },
  },
};

// ─── Lab 30 · IT-Projekt: Gantt-Diagramm & Lasten-/Pflichtenheft ────────────

export const labProjektGantt: LabDefinition = {
  kind: "proj-gantt-planer",
  title: "Gantt-Diagramm- und Kritischer-Pfad-Planer",
  intro: "Stelle die Phasendauern deines IT-Projekts ein und beobachte live Gesamtdauer, kritischen Pfad (rot/betont) und Pufferzeit paralleler Arbeitspakete.",
  params: [
    { type: "range", key: "analyse", label: "Phase 1: Analyse & Lastenheft", unit: "Wo.", min: 1, max: 4, step: 1, value: 2 },
    { type: "range", key: "backend", label: "Phase 3a: Datenbank & Logik (parallel)", unit: "Wo.", min: 2, max: 6, step: 1, value: 4 },
    { type: "range", key: "frontend", label: "Phase 3b: Benutzeroberfläche (parallel)", unit: "Wo.", min: 2, max: 6, step: 1, value: 2 },
    { type: "range", key: "test", label: "Phase 4: Test & Abnahme", unit: "Wo.", min: 1, max: 3, step: 1, value: 2 },
  ],
  readouts: [
    {
      key: "dauer",
      label: "Projektdauer (kritischer Pfad)",
      emphasis: true,
      compute: (v) => `${computeProjectSchedule(v.analyse, 2, v.backend, v.frontend, v.test).totalWeeks} Wochen`,
    },
    {
      key: "puffer",
      label: "Pufferzeit im parallelen Strang",
      compute: (v) => {
        const s = computeProjectSchedule(v.analyse, 2, v.backend, v.frontend, v.test);
        return s.bufferWeeks === 0 ? "0 Wochen (beide Stränge kritisch!)" : `${s.bufferWeeks} Woche(n) Puffer`;
      },
    },
  ],
  goals: [
    {
      id: "puffer-null",
      text: "Bringe beide parallelen Stränge (3a und 3b) auf gleiche Dauer (0 Wochen Puffer)",
      check: (v) => v.backend === v.frontend,
    },
    {
      id: "frontend-kritisch",
      text: "Mache die Oberfläche (3b) länger als Datenbank/Logik (3a), sodass 3b kritisch wird",
      check: (v) => v.frontend > v.backend,
    },
    {
      id: "max-9-wochen",
      text: "Verkürze den Projektplan auf höchstens 9 Wochen Gesamtdauer",
      check: (v) => computeProjectSchedule(v.analyse, 2, v.backend, v.frontend, v.test).totalWeeks <= 9,
    },
  ],
  witnesses: {
    "puffer-null": { analyse: 2, backend: 3, frontend: 3, test: 2 },
    "frontend-kritisch": { analyse: 2, backend: 2, frontend: 4, test: 2 },
    "max-9-wochen": { analyse: 1, backend: 3, frontend: 2, test: 1 },
  },
  view: {
    render(v) {
      const sched = computeProjectSchedule(v.analyse, 2, v.backend, v.frontend, v.test);
      const maxWeeks = 15;
      const chartX = 148;
      const chartW = 342;

      let out = open("Maßstäbliches Gantt-Diagramm eines IT-Projekts mit kritischem Pfad");
      out += text(16, 24, `Gantt-Diagramm · Gesamtdauer: ${sched.totalWeeks} Wochen (Puffer: ${sched.bufferWeeks} Wo.)`, "lab-text-small lab-text-strong");
      out += rect(16, 34, 488, 224, "lab-fill-a", 'rx="10"');

      // Week grid
      for (let w = 0; w <= maxWeeks; w += 3) {
        const gx = chartX + (w / maxWeeks) * chartW;
        out += line(gx, 50, gx, 240, "lab-axis");
        out += text(gx, 252, `W${w}`, "lab-text-small", "middle");
      }

      sched.tasks.forEach((t, idx) => {
        const y = 58 + idx * 36;
        const bx = chartX + (t.start / maxWeeks) * chartW;
        const bw = (t.duration / maxWeeks) * chartW;
        out += text(24, y + 16, t.name, "lab-text-small");
        out += rect(bx, y, bw, 22, t.critical ? "lab-fill-c" : "lab-fill-ok", 'rx="5"');
        out += text(bx + bw / 2, y + 15, `${t.duration} W`, "lab-text-small lab-text-strong", "middle");
      });

      out += rect(16, 268, 488, 56, "lab-fill-a", 'rx="8"');
      out += text(28, 290, "Farbschlüssel: Betonte Balken = Kritischer Pfad (Verzögerung verschiebt Abnahme!)", "lab-text-small lab-text-strong");
      out += text(28, 310, "Dokumente: Lastenheft (WAS der Auftraggeber will) → Pflichtenheft (WIE das Team baut).", "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Lab 31 · Vorgehensmodelle im Vergleich ─────────────────────────────────

export const labVorgehensmodelle: LabDefinition = {
  kind: "proj-vorgehensmodelle",
  title: "Vorgehensmodelle-Vergleicher (Wasserfall, V-Modell, Spiralmodell, Scrum)",
  intro: "Vergleiche die vier klassischen und agilen Vorgehensmodelle nach Änderungsfreundlichkeit, Testintegration und Projektrisiko.",
  params: [
    {
      type: "choice",
      key: "modell",
      label: "Vorgehensmodell",
      value: 0,
      options: [
        { value: 0, label: "Wasserfallmodell (streng sequenziell)" },
        { value: 1, label: "V-Modell (Entwurf ↔ Teststufe gespiegelt)" },
        { value: 2, label: "Spiralmodell (risikoorientiert & iterativ)" },
        { value: 3, label: "Scrum (agil in kurzen Sprints)" },
      ],
    },
    {
      type: "choice",
      key: "aenderung",
      label: "Späte Anforderungsänderung im Projekt",
      value: 0,
      options: [
        { value: 0, label: "Stabile, vorab klare Anforderungen" },
        { value: 1, label: "Häufige Kundenänderungen während des Projekts" },
      ],
    },
  ],
  readouts: [
    {
      key: "passung",
      label: "Eignung für die Projektsituation",
      emphasis: true,
      compute: (v) => {
        if (v.aenderung === 0) {
          return v.modell <= 1 ? "Sehr gut geeignet (klare Phasen, feste Meilensteine)." : "Geeignet, aber ggf. mehr Koordinationsaufwand als nötig.";
        }
        return v.modell >= 2 ? "Gut bis sehr gut geeignet (frühes Feedback & Iterationen)!" : "Riskant: Späte Änderungen im Wasserfall/V-Modell sind teuer!";
      },
    },
    {
      key: "merkmal",
      label: "Kernmerkmal",
      compute: (v) =>
        [
          "Nächste Phase startet erst nach Abschluss der vorherigen.",
          "Jeder Entwicklungsphase steht direkt eine passende Testphase gegenüber.",
          "Jeder Zyklus prüft Risiken und liefert einen verbesserten Prototyp.",
          "Kurze Sprints (1–4 Wochen), Backlog, Daily, Review & Retrospektive.",
        ][v.modell],
    },
  ],
  goals: [
    {
      id: "v-modell",
      text: "Inspiziere das V-Modell mit gespiegelten Teststufen",
      check: (v) => v.modell === 1,
    },
    {
      id: "spiralmodell",
      text: "Analysiere das risikoorientierte Spiralmodell",
      check: (v) => v.modell === 2,
    },
    {
      id: "scrum-aenderung",
      text: "Wähle Scrum für ein Projekt mit häufigen Anforderungsänderungen",
      check: (v) => v.modell === 3 && v.aenderung === 1,
    },
  ],
  witnesses: {
    "v-modell": { modell: 1, aenderung: 0 },
    spiralmodell: { modell: 2, aenderung: 0 },
    "scrum-aenderung": { modell: 3, aenderung: 1 },
  },
  view: {
    render(v) {
      let out = open("Schematischer Vergleich von Wasserfallmodell, V-Modell, Spiralmodell und Scrum");
      out += rect(16, 12, 488, 224, "lab-fill-a", 'rx="10"');

      if (v.modell === 0) {
        out += text(28, 34, "Wasserfallmodell: Stufenweise von oben nach unten", "lab-text-small lab-text-strong");
        ["1. Analyse", "2. Entwurf", "3. Code", "4. Test"].forEach((lbl, i) => {
          const x = 36 + i * 108;
          const y = 52 + i * 40;
          out += rect(x, y, 108, 32, "lab-fill-ok", 'rx="6"');
          out += text(x + 54, y + 20, lbl, "lab-text-small lab-text-strong", "middle");
          if (i < 3) out += arrow(x + 98, y + 32, x + 122, y + 40, "lab-axis");
        });
      } else if (v.modell === 1) {
        out += text(28, 34, "V-Modell: Jede Entwurfsphase hat ihr direktes Test-Gegenstück", "lab-text-small lab-text-strong");
        const leftL = ["Anforderung", "Architektur", "Komponenten"];
        const rightL = ["Abnahmetest", "Integrationstest", "Modultest"];
        leftL.forEach((l, i) => {
          const y = 56 + i * 46;
          out += rect(34 + i * 28, y, 120, 30, "lab-fill-a", 'rx="6"');
          out += text(94 + i * 28, y + 19, l, "lab-text-small lab-text-strong", "middle");
          out += rect(366 - i * 28, y, 120, 30, "lab-fill-ok", 'rx="6"');
          out += text(426 - i * 28, y + 19, rightL[i], "lab-text-small lab-text-strong", "middle");
          out += line(154 + i * 28, y + 15, 366 - i * 28, y + 15, "lab-axis");
        });
        out += rect(200, 194, 120, 30, "lab-fill-c", 'rx="6"');
        out += text(260, 213, "Implementierung", "lab-text-small lab-text-strong", "middle");
      } else if (v.modell === 2) {
        out += text(28, 34, "Spiralmodell: Risikoorientierte Zyklen (4 Quadranten)", "lab-text-small lab-text-strong");
        out += cardBox(36, 52, 212, 74, "1. Ziele & Alternativen", ["Anforderungen klären"], "lab-fill-a");
        out += cardBox(272, 52, 212, 74, "2. Risikoanalyse", ["Prototypen testen Risiken"], "lab-fill-c");
        out += cardBox(272, 142, 212, 74, "3. Entwicklung & Test", ["Nächste Ausbaustufe bauen"], "lab-fill-ok");
        out += cardBox(36, 142, 212, 74, "4. Planung Folgezyklus", ["Review → nächste Windung"], "lab-fill-a");
        out += arrow(248, 88, 272, 88, "lab-axis");
        out += arrow(378, 126, 378, 142, "lab-axis");
        out += arrow(272, 178, 248, 178, "lab-axis");
        out += arrow(142, 142, 142, 126, "lab-axis");
      } else {
        out += text(28, 34, "Scrum: Agile Sprints mit frühem Feedback", "lab-text-small lab-text-strong");
        out += cardBox(28, 62, 118, 134, "Product Backlog", ["Priorisierte", "Anforderungen", "(Product Owner)"], "lab-fill-a");
        out += arrow(146, 128, 176, 128, "lab-axis");
        out += cardBox(178, 62, 162, 134, "Sprint (1–4 Wo.)", ["Sprint Planning", "Daily Standup", "Inkrement bauen"], "lab-fill-ok");
        out += arrow(340, 128, 370, 128, "lab-axis");
        out += cardBox(372, 62, 118, 134, "Review & Retro", ["Produkt zeigen", "Teamprozess", "verbessern"], "lab-fill-c");
      }

      const fit = (v.aenderung === 0 && v.modell <= 1) || (v.aenderung === 1 && v.modell >= 2);
      const advice = fit
        ? "Dieses Modell passt gut zu den Rahmenbedingungen des Projekts."
        : v.aenderung === 0
          ? "Bei stabilen, klaren Vorgaben bieten Wasserfall- oder V-Modell weniger Abstimmungsaufwand."
          : "Bei häufigen Änderungen besser ein iteratives/agiles Modell (Spiralmodell oder Scrum) wählen.";
      out += rect(16, 250, 488, 74, fit ? "lab-fill-ok" : "lab-fill-c", 'rx="8"');
      out += text(28, 276, `Situation: ${v.aenderung === 0 ? "Stabile Anforderungen" : "Häufige Änderungen"} → Passung: ${fit ? "Hoch ✓" : "Gering ⚠"}`, "lab-text-small lab-text-strong");
      out += text(28, 302, advice, "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Lab 32 · Iteration, Evaluation & Präsentation ──────────────────────────

export const labProjektEvaluation: LabDefinition = {
  kind: "proj-evaluation",
  title: "Iterations-, Evaluations- und Review-Labor",
  intro: "Steuere drei Iterationen eines IT-Projekts, bewerte den Soll-Ist-Abgleich am Pflichtenheft und bereite eine fundierte Präsentation mit Reflexion vor.",
  params: [
    { type: "range", key: "iteration", label: "Aktuelle Iteration (Sprint)", unit: "", min: 1, max: 3, step: 1, value: 1 },
    {
      type: "choice",
      key: "doku",
      label: "Dokumentation & Evaluation",
      value: 0,
      options: [
        { value: 0, label: "Erst am letzten Tag rückblickend aufgeschrieben" },
        { value: 1, label: "Laufendes Protokoll + Testabgleich je Iteration" },
      ],
    },
    {
      type: "choice",
      key: "feedback",
      label: "Art der Projektreflexion",
      value: 0,
      options: [
        { value: 0, label: "Schuldzuweisungen ohne Verbesserungsziel" },
        { value: 1, label: "Kritisch, sachlich und wertschätzend (Lessons Learned)" },
      ],
    },
  ],
  readouts: [
    {
      key: "reife",
      label: "Projektfortschritt (Pflichtenheft)",
      emphasis: true,
      compute: (v) => `${[35, 70, 100][v.iteration - 1]} % umgesetzt (${v.doku === 1 ? "dokumentiert & geprüft" : "undokumentiert"})`,
    },
    {
      key: "qualitaet",
      label: "Bewertung der Projektarbeit",
      compute: (v) =>
        v.iteration === 3 && v.doku === 1 && v.feedback === 1
          ? "Abnahmebereit: Lösung, Doku, Live-Demo und Reflexion stimmen."
          : "Noch Ausbaupotenzial bei Iteration, Dokumentation oder Reflexion.",
    },
  ],
  goals: [
    {
      id: "iteration-3",
      text: "Schließe alle drei Iterationen bis zum 100-%-Funktionsumfang ab",
      check: (v) => v.iteration === 3,
    },
    {
      id: "laufende-doku",
      text: "Aktiviere laufende Dokumentation und Evaluation pro Iteration",
      check: (v) => v.doku === 1,
    },
    {
      id: "abnahmebereit",
      text: "Erreiche den abnahmebereiten Gesamtstand inkl. wertschätzender Reflexion",
      check: (v) => v.iteration === 3 && v.doku === 1 && v.feedback === 1,
    },
  ],
  witnesses: {
    "iteration-3": { iteration: 3, doku: 0, feedback: 0 },
    "laufende-doku": { iteration: 1, doku: 1, feedback: 0 },
    abnahmebereit: { iteration: 3, doku: 1, feedback: 1 },
  },
  view: {
    render(v) {
      const pct = [35, 70, 100][v.iteration - 1];
      const milestone = [
        "Iteration 1: Lauffähiger Kern-Prototyp (Datenmodell + Grundfunktion)",
        "Iteration 2: Erweiterungen + Nutzertest + Fehlerkorrekturen",
        "Iteration 3: Feinschliff, Abnahmetest gegen Pflichtenheft & Präsentation",
      ][v.iteration - 1];

      let out = open("Iterativer Projektfortschritt, Dokumentation und Präsentations-Checkliste");
      out += cardBox(16, 12, 488, 72, milestone, [
        v.doku === 1 ? "Doku: Entscheidungslog, Änderungsliste & Testprotokoll aktuell ✓" : "⚠ Fehlende Zwischen-Doku erschwert Nachvollziehbarkeit!",
      ], v.doku === 1 ? "lab-fill-ok" : "lab-fill-c");

      out += rect(16, 98, 488, 92, "lab-fill-a", 'rx="10"');
      out += hBar(28, 134, 464, 24, pct / 100, "Soll-Ist-Abgleich (Pflichtenheft-Anforderungen)", `${pct} % erfüllt`, pct === 100 ? "lab-fill-ok" : "lab-fill-a");
      out += text(28, 178, `Iteration ${v.iteration} von 3 · Ziel: früh testen, gezielt nachsteuern.`, "lab-text-small");

      out += cardBox(16, 204, 488, 118, "Präsentation & kritisch-wertschätzende Reflexion",
        v.feedback === 1
          ? [
              "1. Problemstellung & Ziel klar benennen (Adressaten abholen).",
              "2. Lauffähiges Ergebnis (Demo) + Architektur kurz zeigen.",
              "3. Reflexion: Was lief stark? Wo gab es Engpässe? Konkrete Lehren!",
              "4. Wertschätzendes Feedback im Team (sachlich, Ich-Botschaften).",
            ]
          : [
              "⚠ Unreflektierte Schuldzuweisungen blockieren das Lernen im Team.",
              "→ Besser: Prozess und Ergebnis sachlich anhand der Ziele bewerten",
              "   und konkrete Verbesserungen für das nächste Projekt festhalten.",
            ],
        v.feedback === 1 ? "lab-fill-ok" : "lab-fill-c",
      );
      return out + "</svg>";
    },
  },
};
