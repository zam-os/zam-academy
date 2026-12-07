import { MINUS, fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { circle, line, open, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 7: a project topic is checked before the start, a
 * plan with milestones is drawn up, statements are assigned to the right
 * document, and a presentation is planned for its audience.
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
    lines.map((zeile, i) => text(x + 12, y + 24 + i * 18, zeile, cls)).join("")
  );
}

/** A whole number with the real minus sign, for values below zero. */
function vorzeichen(value: number): string {
  return value < 0 ? `${MINUS}${fmt(Math.abs(value), 0)}` : fmt(value, 0);
}

/** The label of a chosen option, with a fallback so no readout stays empty. */
function optionLabel(
  options: Array<{ value: number; label: string }>,
  value: number,
): string {
  return options.find((option) => option.value === value)?.label ?? "";
}

// ─── 1 · Themencheck ─────────────────────────────────────────────────────

const THEMEN_OPTIONEN = [
  { value: 1, label: "Temperatur im Computerlabor" },
  { value: 2, label: "Digitalisierung" },
  { value: 3, label: "Stromverbrauch der Computer" },
  { value: 4, label: "Klassenarbeitsgemeinschaft" },
];

const THEMEN_TEXT = [
  "Raumtemperatur im Computerlabor mit einem Sensor messen",
  "Digitalisierung",
  "Stromverbrauch von Schulcomputern mit einer Messreihe bestimmen",
  "Organisation der Klassenarbeitsgemeinschaft",
];

const BEZUG_OPTIONEN = [
  { value: 1, label: "kein Bezug erkennbar" },
  { value: 2, label: "Bezug erkennbar" },
  { value: 3, label: "Bezug klar benannt" },
];

const MACHTBARKEIT_OPTIONEN = [
  { value: 1, label: "nicht machbar" },
  { value: 2, label: "bedingt machbar" },
  { value: 3, label: "gut machbar" },
];

const EINGRENZUNG_OPTIONEN = [
  { value: 1, label: "nicht eingegrenzt" },
  { value: 2, label: "teilweise eingegrenzt" },
  { value: 3, label: "klar eingegrenzt" },
];

/** The three ratings of the chosen topic, summed up. */
export function themenPunkte(v: LabValues): number {
  return v.bezug + v.machbarkeit + v.eingrenzung;
}

/** What the topic itself and the three ratings say about the project. */
export function themenBewertung(v: LabValues): string {
  if (v.thema === 2) {
    return v.eingrenzung === 1
      ? "nicht projktfähig: Das Thema ist zu breit."
      : "Das Thema ist zu breit: Grenze es mit Ort und Verfahren ein.";
  }
  if (v.thema === 4) {
    return v.bezug === 1
      ? "nicht geeignet: Es fehlt der technologische Bezug."
      : "Prüfe den Bezug: Wo käme in diesem Thema Technik zum Einsatz?";
  }
  if (v.bezug === 1) {
    return "Bezug prüfen: Nenne Gegenstand und Verfahren aus einem technischen Gebiet.";
  }
  if (v.machbarkeit === 1) {
    return "Machbarkeit prüfen: Zeige, dass das Ergebnis erreichbar bleibt.";
  }
  if (v.eingrenzung === 1) {
    return "Eingrenzung prüfen: Lege Gegenstand, Verfahren, Ort und Gruppe fest.";
  }
  if (v.bezug === 3 && v.machbarkeit === 3 && v.eingrenzung === 3) {
    return "geeignet: Das Thema ist projktfähig.";
  }
  return "noch nicht projktfähig: Einzelne Merkmale fehlen.";
}

/** The next step the group should take with this topic. */
export function themenVorschlag(v: LabValues): string {
  if (v.thema === 2) {
    return "Engere Fassung: Gegenstand, Verfahren, Ort und Zielgruppe.";
  }
  if (v.thema === 4) {
    return "Bezug suchen: Wo käme in diesem Thema Technik zum Einsatz?";
  }
  if (v.bezug === 3 && v.machbarkeit === 3 && v.eingrenzung === 3) {
    return "Ziel formulieren: Was liegt am Ende vor, für wer und bis wann?";
  }
  return "Prüfe Bezug, Machbarkeit und Eingrenzung einzeln.";
}

export function themencheckLab(): LabDefinition {
  return {
    kind: "projekt-themencheck",
    title: "Themencheck vor dem Projektstart",
    intro:
      "Wähle ein Thema und bewerte es nach den drei Merkmalen Bezug, Machbarkeit und Eingrenzung. Der Themencheck zeigt dir, ob daraus ein Projekt werden kann.",
    params: [
      { key: "thema", type: "choice", label: "Thema", options: THEMEN_OPTIONEN, value: 1 },
      {
        key: "bezug",
        type: "choice",
        label: "Technologischer Bezug",
        options: BEZUG_OPTIONEN,
        value: 2,
      },
      {
        key: "machbarkeit",
        type: "choice",
        label: "Machbarkeit",
        options: MACHTBARKEIT_OPTIONEN,
        value: 2,
      },
      {
        key: "eingrenzung",
        type: "choice",
        label: "Eingrenzung",
        options: EINGRENZUNG_OPTIONEN,
        value: 2,
      },
    ],
    readouts: [
      { key: "thema", label: "Thema", compute: (v) => THEMEN_TEXT[v.thema - 1] ?? "" },
      { key: "punkte", label: "Punkte", compute: (v) => themenPunkte(v) },
      { key: "bewertung", label: "Bewertung", emphasis: true, compute: (v) => themenBewertung(v) },
      { key: "vorschlag", label: "Zielvorschlag", compute: (v) => themenVorschlag(v) },
    ],
    goals: [
      {
        id: "thema-geeignet",
        text: "Bewerte ein eingegrenztes Thema mit technologischem Bezug als projktfähig.",
        check: (v) =>
          (v.thema === 1 || v.thema === 3) &&
          v.bezug === 3 &&
          v.machbarkeit === 3 &&
          v.eingrenzung === 3,
      },
      {
        id: "thema-zu-breit",
        text: "Zeige, dass ein zu breites Thema ohne Eingrenzung nicht projktfähig ist.",
        check: (v) => v.thema === 2 && v.eingrenzung === 1,
      },
      {
        id: "thema-ohne-bezug",
        text: "Zeige, dass ein Thema ohne technologischen Bezug nicht geeignet ist.",
        check: (v) => v.thema === 4 && v.bezug === 1,
      },
    ],
    view: {
      render(v) {
        let svg = open(
          "Themencheck: vier Themen mit technologischem Bezug, Machbarkeit und Eingrenzung",
        );
        svg += text(20, 20, "Themencheck", "lab-text lab-text-strong");
        THEMEN_TEXT.forEach((thema, index) => {
          const x = index % 2 === 0 ? 20 : 265;
          const y = index < 2 ? 30 : 112;
          const gewaehlt = v.thema === index + 1;
          svg += rect(x, y, 235, 74, gewaehlt ? "lab-fill-a" : "lab-shape", 'rx="8"');
          svg += text(x + 12, y + 20, `Thema ${index + 1}`, "lab-text-muted");
          wrap(thema, 34).forEach((zeile, i) => {
            svg += text(x + 12, y + 42 + i * 18, zeile, "lab-text-small");
          });
        });
        svg += text(
          20,
          204,
          `Technologischer Bezug: ${optionLabel(BEZUG_OPTIONEN, v.bezug)}`,
          "lab-text-small",
        );
        svg += text(
          20,
          222,
          `Machbarkeit: ${optionLabel(MACHTBARKEIT_OPTIONEN, v.machbarkeit)}`,
          "lab-text-small",
        );
        svg += text(
          20,
          240,
          `Eingrenzung: ${optionLabel(EINGRENZUNG_OPTIONEN, v.eingrenzung)}`,
          "lab-text-small",
        );
        const punkte = themenPunkte(v);
        svg += text(20, 258, `Punkte: ${punkte} von 9`, "lab-text lab-text-strong");
        svg += rect(150, 248, 320, 14, "lab-shape", 'rx="4"');
        svg += rect(150, 248, (320 * punkte) / 9, 14, "lab-fill-a", 'rx="4"');
        const hinweis = [...wrap(themenBewertung(v), 73), ...wrap(themenVorschlag(v), 73)];
        svg += textPanel(20, 324 - hinweis.length * 18 - 16, 480, hinweis);
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 2 · Ablaufplan ──────────────────────────────────────────────────────

/** The frame the plan has to fit into, in weeks. */
const ZEITRAHMEN = 12;

const PLAN_X0 = 110;
const PLAN_X1 = 500;
const PLAN_WOCHEN = 18;

const PUFFER_OPTIONEN = [
  { value: 1, label: "kein Puffer" },
  { value: 2, label: "Puffer eingeplant" },
  { value: 3, label: "Puffer großzügig" },
];

const MEILENSTEIN_OPTIONEN = [
  { value: 1, label: "keine Meilensteine" },
  { value: 2, label: "ein Meilenstein je Phase" },
  { value: 3, label: "Meilensteine mit Abnahme" },
];

/** The weeks the plan keeps in reserve: none, one or two. */
const PUFFER_WOCHEN: Record<number, number> = { 1: 0, 2: 1, 3: 2 };

/** The x position of a week on the timeline. */
function wocheX(woche: number): number {
  return PLAN_X0 + (woche * (PLAN_X1 - PLAN_X0)) / PLAN_WOCHEN;
}

/** The whole plan in weeks, reserve included. */
export function planDauer(v: LabValues): number {
  return v.planung + v.durchfuehrung + v.abschluss + (PUFFER_WOCHEN[v.puffer] ?? 0);
}

/** The week in which each phase ends: these weeks carry the milestones. */
export function meilensteinWochen(v: LabValues): number[] {
  const durchfuehrung = v.planung + v.durchfuehrung;
  return [v.planung, durchfuehrung, durchfuehrung + v.abschluss];
}

/** The milestones as a readable list of weeks. */
export function meilensteinText(v: LabValues): string {
  if (v.meilensteine === 1) return "keine Meilensteine festgelegt";
  const liste = meilensteinWochen(v)
    .map((woche) => `Woche ${woche}`)
    .join(", ");
  return v.meilensteine === 3 ? `${liste}, jeweils mit Abnahme` : liste;
}

/** How the plan stands against the frame of 12 weeks. */
export function planBewertung(v: LabValues): string {
  const dauer = planDauer(v);
  if (dauer > ZEITRAHMEN) {
    return `Der Plan sprengt den Zeitrahmen von 12 Wochen um ${dauer - ZEITRAHMEN} Wochen.`;
  }
  if (v.puffer === 1 && v.meilensteine === 1) {
    return "Ohne Zeitpuffer und ohne Meilensteine ist der Plan nicht kontrollierbar.";
  }
  if (v.puffer === 1) {
    return "Der Plan passt, ist ohne Zeitpuffer aber anfällig für Verzug.";
  }
  if (v.meilensteine === 1) {
    return "Der Plan passt, aber ohne Meilensteine fehlt die Kontrolle des Fortschritts.";
  }
  return "Der Plan passt in den Zeitrahmen und ist kontrollierbar.";
}

export function ablaufplanLab(): LabDefinition {
  return {
    kind: "projekt-ablaufplan",
    title: "Ablaufplan mit Meilensteinen",
    intro:
      "Plane die drei Phasen deines Projekts, lege einen Zeitpuffer und die Meilensteine fest. Der Plan wird am Zeitrahmen von 12 Wochen gemessen.",
    params: [
      {
        key: "planung",
        type: "range",
        label: "Planung",
        unit: "Wochen",
        min: 1,
        max: 4,
        step: 1,
        value: 2,
      },
      {
        key: "durchfuehrung",
        type: "range",
        label: "Durchführung",
        unit: "Wochen",
        min: 2,
        max: 8,
        step: 1,
        value: 4,
      },
      {
        key: "abschluss",
        type: "range",
        label: "Abschluss",
        unit: "Wochen",
        min: 1,
        max: 3,
        step: 1,
        value: 2,
      },
      { key: "puffer", type: "choice", label: "Zeitpuffer", options: PUFFER_OPTIONEN, value: 1 },
      {
        key: "meilensteine",
        type: "choice",
        label: "Meilensteine",
        options: MEILENSTEIN_OPTIONEN,
        value: 2,
      },
    ],
    readouts: [
      { key: "dauer", label: "Gesamtdauer", unit: "Wochen", compute: (v) => planDauer(v) },
      {
        key: "reserve",
        label: "Reserve zum Rahmen",
        unit: "Wochen",
        compute: (v) => ZEITRAHMEN - planDauer(v),
      },
      { key: "meilensteine", label: "Meilensteine", compute: (v) => meilensteinText(v) },
      { key: "bewertung", label: "Bewertung", emphasis: true, compute: (v) => planBewertung(v) },
    ],
    goals: [
      {
        id: "plan-passt",
        text: "Plane einen Terminplan, der in 12 Wochen passt, mit Zeitpuffer und Meilensteinen je Phase.",
        check: (v) => planDauer(v) <= ZEITRAHMEN && v.puffer >= 2 && v.meilensteine >= 2,
      },
      {
        id: "plan-unkontrollierbar",
        text: "Zeige, dass ein Plan ohne Zeitpuffer und ohne Meilensteine nicht kontrollierbar ist.",
        check: (v) => v.puffer === 1 && v.meilensteine === 1 && planDauer(v) <= ZEITRAHMEN,
      },
      {
        id: "plan-gesprengt",
        text: "Zeige einen Plan, der den Zeitrahmen von 12 Wochen sprengt.",
        check: (v) => planDauer(v) > ZEITRAHMEN,
      },
    ],
    view: {
      render(v) {
        const planung = v.planung;
        const durchfuehrung = planung + v.durchfuehrung;
        const abschluss = durchfuehrung + v.abschluss;
        const dauer = planDauer(v);
        let svg = open(
          "Ablaufplan mit drei Phasen, Meilensteinen und dem Zeitrahmen von 12 Wochen",
        );
        svg += text(20, 20, "Ablaufplan", "lab-text lab-text-strong");
        svg += line(PLAN_X0, 34, PLAN_X1, 34, "lab-axis");
        [0, 6, 12, 18].forEach((woche) => {
          svg += text(wocheX(woche), 28, String(woche), "lab-text-tick", "middle");
        });
        svg += text(PLAN_X1, 48, "Wochen", "lab-text-small", "end");
        svg += line(wocheX(ZEITRAHMEN), 54, wocheX(ZEITRAHMEN), 190, "lab-dashed");
        const phasen = [
          { name: "Planung", von: 0, bis: planung },
          { name: "Durchführung", von: planung, bis: durchfuehrung },
          { name: "Abschluss", von: durchfuehrung, bis: abschluss },
        ];
        phasen.forEach((phase, index) => {
          const y = 58 + index * 30;
          svg += text(20, y + 15, phase.name, "lab-text-small");
          svg += rect(
            wocheX(phase.von),
            y,
            wocheX(phase.bis) - wocheX(phase.von),
            22,
            "lab-fill-a",
            'rx="4"',
          );
        });
        const pufferWochen = PUFFER_WOCHEN[v.puffer] ?? 0;
        if (pufferWochen > 0) {
          svg += text(20, 163, "Puffer", "lab-text-small");
          svg += rect(
            wocheX(abschluss),
            148,
            wocheX(abschluss + pufferWochen) - wocheX(abschluss),
            22,
            "lab-fill-c",
            'rx="4"',
          );
        } else {
          svg += text(20, 163, "kein Puffer", "lab-text-muted");
          svg += rect(wocheX(abschluss), 148, 24, 22, "lab-ghost", 'rx="4"');
        }
        if (v.meilensteine >= 2) {
          meilensteinWochen(v).forEach((woche) => {
            svg += circle(wocheX(woche), 190, 7, "lab-fill-ok");
            svg += text(wocheX(woche), 194, String(woche), "lab-text-small lab-text-strong", "middle");
          });
          svg += text(20, 194, "Meilensteine", "lab-text-small");
        } else {
          svg += text(20, 194, "keine Meilensteine", "lab-text-muted");
        }
        svg += text(20, 224, `Gesamtdauer: ${dauer} Wochen`, "lab-text lab-text-strong");
        svg += text(
          20,
          242,
          `Reserve zum Rahmen: ${vorzeichen(ZEITRAHMEN - dauer)} Wochen`,
          "lab-text-small",
        );
        const bewertung = wrap(planBewertung(v), 73);
        svg += textPanel(20, 324 - bewertung.length * 18 - 16, 480, bewertung);
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 3 · Dokumentation ───────────────────────────────────────────────────

const AUSSAGE_OPTIONEN = [
  { value: 1, label: "Anforderungen des Auftraggebers" },
  { value: 2, label: "Abnahmekriterien des Auftraggebers" },
  { value: 3, label: "Technische Umsetzung" },
  { value: 4, label: "Aufbau und Schnittstellen" },
  { value: 5, label: "Ergebnisse und Zwischenschritte" },
  { value: 6, label: "Lern- und Arbeitsweg" },
];

const AUSSAGE_TEXT = [
  "Der Auftraggeber beschreibt die Anforderungen aus seiner Sicht, ohne die technische Umsetzung festzulegen.",
  "Im Lastenheft stehen die Anforderungen des Auftraggebers und die Kriterien für die Abnahme.",
  "Im Pflichtenheft steht, wie die Lösung des Auftraggebers technisch umgesetzt wird.",
  "Das Pflichtenheft beschreibt den Aufbau, die Schnittstellen und die geplante Vorgehensweise.",
  "Im Portfolio sind die Ergebnisse, die Zwischenschritte und die Reflexion der Gruppe gesammelt.",
  "Das Portfolio zeigt den Lern- und Arbeitsweg der Gruppe über das ganze Projekt.",
];

/** The document each statement belongs to: 1 Lastenheft, 2 Pflichtenheft, 3 Portfolio. */
const AUSSAGE_ART: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3 };

const DOKUMENT_OPTIONEN = [
  { value: 1, label: "Lastenheft" },
  { value: 2, label: "Pflichtenheft" },
  { value: 3, label: "Portfolio" },
];

const DOKUMENT_NAME: Record<number, string> = {
  1: "Lastenheft",
  2: "Pflichtenheft",
  3: "Portfolio",
};

/** The document a statement belongs to. */
export function aussageDokument(v: LabValues): string {
  return DOKUMENT_NAME[AUSSAGE_ART[v.aussage] ?? 1] ?? "Lastenheft";
}

/** The feedback after the learner chose a document for the statement. */
export function dokumentRueckmeldung(v: LabValues): string {
  const richtig = AUSSAGE_ART[v.aussage] ?? 1;
  const ziel = DOKUMENT_NAME[richtig] ?? "Lastenheft";
  const gewaehlt = DOKUMENT_NAME[v.dokument] ?? "kein Dokument";
  if (v.dokument === richtig) {
    return `Richtig: Die Aussage gehört zum ${ziel}.`;
  }
  return `Noch nicht: Die Aussage gehört zum ${ziel}, nicht zum ${gewaehlt}.`;
}

export function dokumentationLab(): LabDefinition {
  return {
    kind: "projekt-dokumentation",
    title: "Aussage der richtigen Dokumentart zuordnen",
    intro:
      "Wähle eine Aussage und entscheide, in welchem Dokument sie steht: Lastenheft, Pflichtenheft oder Portfolio. Die Zeichnung zeigt dir, wohin die Aussage gehört.",
    params: [
      {
        key: "aussage",
        type: "choice",
        label: "Aussage",
        options: AUSSAGE_OPTIONEN,
        value: 1,
      },
      {
        key: "dokument",
        type: "choice",
        label: "Gewähltes Dokument",
        options: DOKUMENT_OPTIONEN,
        value: 2,
      },
    ],
    readouts: [
      { key: "aussage", label: "Aussage", compute: (v) => AUSSAGE_TEXT[v.aussage - 1] ?? "" },
      {
        key: "gewaehlt",
        label: "Gewähltes Dokument",
        compute: (v) => DOKUMENT_NAME[v.dokument] ?? "",
      },
      { key: "richtig", label: "Richtiges Dokument", compute: (v) => aussageDokument(v) },
      {
        key: "rueckmeldung",
        label: "Rückmeldung",
        emphasis: true,
        compute: (v) => dokumentRueckmeldung(v),
      },
    ],
    goals: [
      {
        id: "treffer-lastenheft",
        text: "Erkenne die Aussage, die zum Lastenheft gehört.",
        check: (v) => v.dokument === 1 && (v.aussage === 1 || v.aussage === 2),
      },
      {
        id: "treffer-pflichtenheft",
        text: "Erkenne die Aussage, die zum Pflichtenheft gehört.",
        check: (v) => v.dokument === 2 && (v.aussage === 3 || v.aussage === 4),
      },
      {
        id: "treffer-portfolio",
        text: "Erkenne die Aussage, die zum Portfolio gehört.",
        check: (v) => v.dokument === 3 && (v.aussage === 5 || v.aussage === 6),
      },
    ],
    view: {
      render(v) {
        const art = AUSSAGE_ART[v.aussage] ?? 1;
        let svg = open(
          "Drei Dokumentarten: Lastenheft, Pflichtenheft und Portfolio mit der gewählten Aussage",
        );
        svg += text(20, 20, "Dokumentation", "lab-text lab-text-strong");
        const bereiche = [
          {
            name: "Lastenheft",
            frage: "Was fordert der Auftraggeber?",
            punkte: ["Anforderungen", "Abnahmekriterien"],
          },
          {
            name: "Pflichtenheft",
            frage: "Wie setzen wir es um?",
            punkte: ["Technischer Aufbau", "Schnittstellen"],
          },
          {
            name: "Portfolio",
            frage: "Was haben wir gelernt?",
            punkte: ["Ergebnisse", "Reflexion"],
          },
        ];
        bereiche.forEach((bereich, index) => {
          const x = 20 + index * 165;
          const gewaehlt = v.dokument === index + 1;
          const richtig = art === index + 1;
          svg += rect(
            x,
            30,
            150,
            124,
            richtig ? "lab-fill-ok" : gewaehlt ? "lab-fill-b" : "lab-shape",
            'rx="8"',
          );
          svg += text(x + 75, 52, bereich.name, "lab-text-small lab-text-strong", "middle");
          wrap(bereich.frage, 22).forEach((zeile, i) => {
            svg += text(x + 12, 72 + i * 18, zeile, "lab-text-muted");
          });
          bereich.punkte.forEach((punkt, i) => {
            svg += text(x + 12, 114 + i * 20, `· ${punkt}`, "lab-text-small");
          });
          if (richtig) svg += text(x + 138, 52, "✓", "lab-text-ok", "end");
        });
        svg += rect(20, 164, 480, 62, "lab-fill-only", 'rx="8"');
        svg += text(32, 184, "Aussage", "lab-text-muted");
        wrap(AUSSAGE_TEXT[v.aussage - 1] ?? "", 70).forEach((zeile, i) => {
          svg += text(32, 202 + i * 18, zeile, "lab-text-small");
        });
        const zeilen = [
          `Richtige Zuordnung: ${aussageDokument(v)}`,
          `Deine Zuordnung: ${DOKUMENT_NAME[v.dokument] ?? "kein Dokument"}${v.dokument === art ? " (richtig)" : " (noch nicht)"}`,
        ];
        svg += textPanel(20, 324 - zeilen.length * 18 - 16, 480, zeilen);
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 4 · Präsentation ────────────────────────────────────────────────────

const FORMAT_OPTIONEN = [
  { value: 1, label: "Projekttag" },
  { value: 2, label: "digitale Ausstellung" },
  { value: 3, label: "Vortragsreihe" },
  { value: 4, label: "wissenschaftliches Plakat" },
];

const ZEIT_OPTIONEN = [
  { value: 1, label: "5 Minuten" },
  { value: 2, label: "15 Minuten" },
  { value: 3, label: "90 Minuten" },
];

const ZIELGRUPPE_OPTIONEN = [
  { value: 1, label: "Mitschülerinnen ohne Vorwissen" },
  { value: 2, label: "Lehrkräfte und Fachpublikum" },
  { value: 3, label: "gemischtes Publikum" },
];

const FORMAT_NAME: Record<number, string> = {
  1: "Projekttag",
  2: "digitale Ausstellung",
  3: "Vortragsreihe",
  4: "wissenschaftliches Plakat",
};

const ZEIT_NAME: Record<number, string> = {
  1: "5 Minuten",
  2: "15 Minuten",
  3: "90 Minuten",
};

const ZIELGRUPPE_NAME: Record<number, string> = {
  1: "Mitschülerinnen ohne Vorwissen",
  2: "Lehrkräfte und Fachpublikum",
  3: "gemischtes Publikum",
};

const AUFBAU: Record<number, string> = {
  1: "Problem, Lösung, Ablauf, Ergebnis und Ausblick; dazu ein Stand mit Materialien.",
  2: "Kurze Texte, Bilder und ein vorbereitetes Beispiel je Station; alles ist auch ohne Vortrag verständlich.",
  3: "Folien mit einer Aussage je Folie, mündlicher Vortrag, Fragen am Ende.",
  4: "Titel, Problem, Methode, Ergebnis, Diskussion und Quellen; große Schrift, wenig Text.",
};

/** Whether the time fits the chosen form of presentation. */
export function praesentationPassung(v: LabValues): string {
  if (v.format === 1) {
    return v.zeit === 3
      ? "sprengt den Rahmen: 90 Minuten sind für einen Projekttag zu lang."
      : "passt: der kurze Vortrag am Stand passt zum Projekttag.";
  }
  if (v.format === 2) {
    return v.zeit === 1
      ? "zu kurz: Besucherinnen brauchen Zeit zum Lesen und Ausprobieren."
      : "passt: die Stationen sind auch ohne dich erklärbar.";
  }
  if (v.format === 3) {
    return v.zeit === 3
      ? "sprengt den Rahmen: 90 Minuten sprengen den Slot einer Vortragsreihe."
      : "passt: der kurze Vortrag passt in den Slot der Vortragsreihe.";
  }
  return v.zeit === 1
    ? "passt: das Plakat wird im Vorbeigehen erfasst."
    : "passt: lange Betrachtungszeit nützt dem Plakat, weil es im Vorbeigehen gelesen wird.";
}

/** The hint for the chosen audience. */
export function praesentationHinweis(v: LabValues): string {
  if (v.zielgruppe === 1) {
    return "Erkläre jeden Fachbegriff kurz und zeige ein Beispiel aus dem Alltag.";
  }
  if (v.zielgruppe === 2) {
    return "Nenne die technischen Grundlagen knapp und begründe die Entscheidungen mit Kriterien.";
  }
  return "Halte den Einstieg verständlich und lege die Fachdetails in Zusatzmaterial.";
}

/** A small sketch of the chosen form of presentation. */
function formSkizze(format: number): string {
  if (format === 1) {
    return (
      rect(404, 36, 80, 34, "lab-shape", 'rx="4"') +
      line(444, 70, 444, 88, "lab-axis") +
      line(424, 88, 464, 88, "lab-axis")
    );
  }
  if (format === 2) {
    return (
      rect(400, 38, 40, 30, "lab-shape", 'rx="4"') +
      rect(444, 38, 40, 30, "lab-shape", 'rx="4"') +
      line(412, 48, 428, 48, "lab-axis") +
      line(456, 48, 472, 48, "lab-axis")
    );
  }
  if (format === 3) {
    return (
      rect(400, 36, 84, 28, "lab-shape", 'rx="4"') +
      line(414, 46, 470, 46, "lab-axis") +
      circle(442, 78, 7, "lab-fill-a")
    );
  }
  return (
    rect(404, 34, 80, 52, "lab-shape", 'rx="4"') +
    line(416, 46, 472, 46, "lab-axis") +
    line(416, 58, 460, 58, "lab-axis")
  );
}

export function praesentationLab(): LabDefinition {
  return {
    kind: "projekt-praesentation",
    title: "Präsentation für die richtige Zielgruppe",
    intro:
      "Wähle die Form der Präsentation, die Zeitvorgabe und die Zielgruppe. Die Werkstatt zeigt den empfohlenen Aufbau und einen konkreten Hinweis für dein Publikum.",
    params: [
      { key: "format", type: "choice", label: "Form", options: FORMAT_OPTIONEN, value: 1 },
      { key: "zeit", type: "choice", label: "Zeitvorgabe", options: ZEIT_OPTIONEN, value: 1 },
      {
        key: "zielgruppe",
        type: "choice",
        label: "Zielgruppe",
        options: ZIELGRUPPE_OPTIONEN,
        value: 1,
      },
    ],
    readouts: [
      { key: "format", label: "Form", compute: (v) => FORMAT_NAME[v.format] ?? "" },
      { key: "zeit", label: "Zeitvorgabe", compute: (v) => ZEIT_NAME[v.zeit] ?? "" },
      {
        key: "zielgruppe",
        label: "Zielgruppe",
        compute: (v) => ZIELGRUPPE_NAME[v.zielgruppe] ?? "",
      },
      { key: "aufbau", label: "Empfohlener Aufbau", compute: (v) => AUFBAU[v.format] ?? "" },
      { key: "passung", label: "Passung", emphasis: true, compute: (v) => praesentationPassung(v) },
      { key: "hinweis", label: "Hinweis", compute: (v) => praesentationHinweis(v) },
    ],
    goals: [
      {
        id: "kurzvortrag",
        text: "Plane einen Kurzvortrag in der Vortragsreihe mit 15 Minuten für eine Zielgruppe ohne Vorwissen.",
        check: (v) => v.format === 3 && v.zeit === 2 && v.zielgruppe === 1,
      },
      {
        id: "plakat",
        text: "Plane ein wissenschaftliches Plakat mit langer Betrachtungszeit für ein Fachpublikum.",
        check: (v) => v.format === 4 && v.zeit === 3 && v.zielgruppe >= 2,
      },
      {
        id: "slot-gesprengt",
        text: "Zeige, dass ein Vortrag von 90 Minuten in der Vortragsreihe den Rahmen sprengt.",
        check: (v) => v.format === 3 && v.zeit === 3,
      },
    ],
    view: {
      render(v) {
        let svg = open(
          "Präsentationsform mit Zeitvorgabe, Zielgruppe und empfohlenem Aufbau",
        );
        svg += text(20, 20, "Präsentation", "lab-text lab-text-strong");
        svg += rect(20, 28, 480, 68, "lab-fill-only", 'rx="8"');
        svg += text(
          32,
          50,
          `Form: ${FORMAT_NAME[v.format] ?? "Projekttag"}`,
          "lab-text lab-text-strong",
        );
        svg += text(32, 70, `Zeit: ${ZEIT_NAME[v.zeit] ?? "5 Minuten"}`, "lab-text-small");
        svg += text(
          32,
          88,
          `Zielgruppe: ${ZIELGRUPPE_NAME[v.zielgruppe] ?? "gemischtes Publikum"}`,
          "lab-text-small",
        );
        svg += formSkizze(v.format);
        svg += text(20, 112, "Empfohlener Aufbau", "lab-text-muted");
        const aufbau = wrap(AUFBAU[v.format] ?? "", 70);
        svg += textPanel(20, 118, 480, aufbau);
        svg += text(20, 188, "Passung zur Zeitvorgabe", "lab-text-muted");
        const passung = wrap(praesentationPassung(v), 70);
        svg += textPanel(20, 194, 480, passung);
        svg += text(20, 264, "Hinweis für die Zielgruppe", "lab-text-muted");
        const hinweis = wrap(praesentationHinweis(v), 70);
        svg += textPanel(20, 270, 480, hinweis);
        return `${svg}</svg>`;
      },
    },
  };
}
