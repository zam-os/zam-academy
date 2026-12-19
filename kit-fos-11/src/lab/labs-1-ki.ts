import type { LabDefinition, LabValues } from "../model/types";
import { infoBox, open, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 1: what Künstliche Intelligenz is and which
 * learning procedures exist, how a prompt is built, where AI systems reach
 * their limits and how chances and risks are weighed.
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

/**
 * A row of three option boxes. Long labels are wrapped so that they stay
 * inside their box, and the chosen option is bold.
 */
function auswahlReihe(
  optionen: Array<{ value: number; label: string }>,
  y: number,
  gewaehlt: number,
  fuellung: string,
): string {
  let out = "";
  optionen.forEach((option, i) => {
    const x = 20 + i * 162;
    const chosen = option.value === gewaehlt;
    out += rect(x, y, 150, 46, chosen ? fuellung : "lab-shape", 'rx="6"');
    const zeilen = wrap(option.label, 22);
    const klasse = chosen ? "lab-text-small lab-text-strong" : "lab-text-small";
    const start = zeilen.length === 1 ? y + 28 : y + 19;
    zeilen.forEach((zeile, index) => {
      out += text(x + 75, start + index * 17, zeile, klasse, "middle");
    });
  });
  return out;
}

// ─── 1 · Lernverfahren zuordnen ───────────────────────────────────────────

export const SZENARIEN = [
  "Ein Spamfilter lernt aus 10 000 E-Mails, die als Spam oder als harmlos markiert sind.",
  "Ein Online-Shop gruppiert 50 000 Kundinnen und Kunden nach ähnlichem Kaufverhalten, ohne vorgegebene Gruppen.",
  "Ein Roboter lernt durch Versuch und Irrtum, ein Labyrinth zu durchqueren; jeder Schritt wird belohnt oder bestraft.",
] as const;

const SZENARIO_OPTIONEN = [
  { value: 1, label: "Spamfilter" },
  { value: 2, label: "Kundengruppen im Online-Shop" },
  { value: 3, label: "Roboter im Labyrinth" },
];

const VERFAHREN_OPTIONEN = [
  { value: 1, label: "bestärkendes Lernen" },
  { value: 2, label: "überwachtes Lernen" },
  { value: 3, label: "unüberwachtes Lernen" },
];

const MERKMAL_OPTIONEN = [
  { value: 1, label: "Zielwerte sind vorgegeben" },
  { value: 2, label: "Muster ohne Zielvorgabe" },
  { value: 3, label: "Belohnung und Bestrafung" },
];

/** Which procedure and which feature belong to which scenario. */
const PASSEND: Record<number, { verfahren: number; merkmal: number }> = {
  1: { verfahren: 2, merkmal: 1 },
  2: { verfahren: 3, merkmal: 2 },
  3: { verfahren: 1, merkmal: 3 },
};

const SZENARIO_GRUND = [
  "Die E-Mails sind markiert. Solche Zielwerte sind das Kennzeichen des überwachten Lernens.",
  "Es gibt keine vorgegebenen Gruppen. Das Verfahren sucht selbst Muster: unüberwachtes Lernen.",
  "Der Roboter lernt aus Belohnung und Bestrafung: bestärkendes Lernen.",
];

export function verfahrenName(v: LabValues): string {
  return VERFAHREN_OPTIONEN.find((o) => o.value === v.verfahren)?.label ?? "";
}

export function merkmalName(v: LabValues): string {
  return MERKMAL_OPTIONEN.find((o) => o.value === v.merkmal)?.label ?? "";
}

export function zuordnungPasst(v: LabValues): boolean {
  const ziel = PASSEND[v.fall];
  return v.verfahren === ziel.verfahren && v.merkmal === ziel.merkmal;
}

export function zuordnungRueckmeldung(v: LabValues): string {
  if (v.geprueft !== 1) return "Wähle Verfahren und Merkmal und prüfe dann.";
  const ziel = PASSEND[v.fall];
  if (zuordnungPasst(v)) return `Richtig: ${SZENARIO_GRUND[v.fall - 1]}`;
  if (v.verfahren !== ziel.verfahren)
    return "Das Verfahren passt noch nicht: Achte darauf, ob Zielwerte vorgegeben sind, ob Muster gesucht werden oder ob belohnt wird.";
  return "Das Merkmal passt noch nicht: Was verrät das Szenario über die Daten oder die Rückmeldung?";
}

export function lernverfahrenLab(): LabDefinition {
  return {
    kind: "lernverfahren",
    title: "Lernverfahren zuordnen",
    intro:
      "Wähle ein Szenario, ordne ihm das Lernverfahren und das entscheidende Merkmal zu und prüfe deine Zuordnung.",
    params: [
      { key: "fall", type: "choice", label: "Szenario", options: SZENARIO_OPTIONEN, value: 1 },
      { key: "verfahren", type: "choice", label: "Lernverfahren", options: VERFAHREN_OPTIONEN, value: 1 },
      { key: "merkmal", type: "choice", label: "Merkmal", options: MERKMAL_OPTIONEN, value: 1 },
      { key: "geprueft", type: "state", value: 0, resetOnChange: true },
    ],
    readouts: [
      { key: "szenario", label: "Szenario", compute: (v) => SZENARIEN[v.fall - 1] },
      { key: "verfahren", label: "Gewähltes Verfahren", compute: (v) => verfahrenName(v) },
      { key: "merkmal", label: "Gewähltes Merkmal", compute: (v) => merkmalName(v) },
      {
        key: "rueckmeldung",
        label: "Rückmeldung",
        emphasis: true,
        compute: (v) => zuordnungRueckmeldung(v),
      },
    ],
    goals: [
      {
        id: "spamfilter",
        text: "Ordne dem Spamfilter das passende Verfahren und das passende Merkmal zu.",
        check: (v) => v.geprueft === 1 && v.fall === 1 && zuordnungPasst(v),
      },
      {
        id: "kundengruppen",
        text: "Ordne den Kundengruppen das passende Verfahren und das passende Merkmal zu.",
        check: (v) => v.geprueft === 1 && v.fall === 2 && zuordnungPasst(v),
      },
      {
        id: "labyrinth",
        text: "Ordne dem Roboter im Labyrinth das passende Verfahren und das passende Merkmal zu.",
        check: (v) => v.geprueft === 1 && v.fall === 3 && zuordnungPasst(v),
      },
    ],
    actions: [{ id: "pruefen", label: "Zuordnung prüfen", apply: () => ({ geprueft: 1 }) }],
    witnesses: {
      spamfilter: { fall: 1, verfahren: 2, merkmal: 1, geprueft: 1 },
      kundengruppen: { fall: 2, verfahren: 3, merkmal: 2, geprueft: 1 },
      labyrinth: { fall: 3, verfahren: 1, merkmal: 3, geprueft: 1 },
    },
    view: {
      render(v) {
        let svg = open("Zuordnung eines Szenarios zu einem Lernverfahren und seinem Merkmal");
        svg += text(20, 24, `Szenario ${v.fall}: ${SZENARIO_OPTIONEN[v.fall - 1].label}`, "lab-text lab-text-strong");
        svg += textPanel(20, 32, 480, wrap(SZENARIEN[v.fall - 1], 52));
        svg += text(20, 122, "Lernverfahren", "lab-text-small");
        svg += auswahlReihe(VERFAHREN_OPTIONEN, 128, v.verfahren, "lab-fill-a");
        svg += text(20, 196, "Merkmal", "lab-text-small");
        svg += auswahlReihe(MERKMAL_OPTIONEN, 202, v.merkmal, "lab-fill-b");
        svg += infoBox(
          20,
          272,
          wrap(zuordnungRueckmeldung(v), 56).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 2 · Prompt-Baukasten ─────────────────────────────────────────────────

const ROLLE_OPTIONEN = [
  { value: 1, label: "keine Rolle" },
  { value: 2, label: "Laie ohne Fachwissen" },
  { value: 3, label: "Fachlehrkraft für Informatik" },
  { value: 4, label: "Prüferin einer Abschlussarbeit" },
];
const AUFGABE_OPTIONEN = [
  { value: 1, label: "keine Aufgabe" },
  { value: 2, label: "Aufgabe genannt" },
  { value: 3, label: "Aufgabe mit Ziel und Umfang" },
];
const KONTEXT_OPTIONEN = [
  { value: 1, label: "kein Kontext" },
  { value: 2, label: "Kontext genannt" },
  { value: 3, label: "Kontext mit Daten" },
];
const FORMAT_OPTIONEN = [
  { value: 1, label: "kein Format" },
  { value: 2, label: "Format genannt" },
  { value: 3, label: "Format mit Längenvorgabe" },
];

const ROLLE_TEXT: Record<number, string> = {
  2: "Du bist Laie ohne Fachwissen.",
  3: "Du bist Fachlehrkraft für Informatik.",
  4: "Du bist Prüferin einer Abschlussarbeit.",
};
const AUFGABE_TEXT: Record<number, string> = {
  2: "Erkläre den Begriff Normalspannung.",
  3: "Erkläre den Begriff Normalspannung in drei Sätzen für die 11. Klasse.",
};
const KONTEXT_TEXT: Record<number, string> = {
  2: "Kontext: Unterricht an einer Fachoberschule.",
  3: "Kontext: Unterricht an einer Fachoberschule; die Schülerinnen kennen Kraft und Fläche.",
};
const FORMAT_TEXT: Record<number, string> = {
  2: "Format: Fließtext.",
  3: "Format: Fließtext mit höchstens 80 Wörtern.",
};

/** Points of a prompt: two per part, at most eight. */
export function promptPunkte(v: LabValues): number {
  const rolle = v.rolle === 1 ? 0 : v.rolle === 2 ? 1 : 2;
  return rolle + (v.aufgabe - 1) + (v.kontext - 1) + (v.format - 1);
}

export function promptText(v: LabValues): string {
  const parts: string[] = [];
  if (ROLLE_TEXT[v.rolle]) parts.push(ROLLE_TEXT[v.rolle]);
  if (AUFGABE_TEXT[v.aufgabe]) parts.push(AUFGABE_TEXT[v.aufgabe]);
  if (KONTEXT_TEXT[v.kontext]) parts.push(KONTEXT_TEXT[v.kontext]);
  if (FORMAT_TEXT[v.format]) parts.push(FORMAT_TEXT[v.format]);
  return parts.length ? parts.join(" ") : "kein Prompt";
}

export function promptBewertung(v: LabValues): string {
  const punkte = promptPunkte(v);
  if (v.aufgabe === 1) return "unbrauchbar: ohne Aufgabe weiß das Modell nicht, was es tun soll";
  if (punkte >= 7) return "vollständig und präzise";
  if (punkte >= 4) return "brauchbar, aber unvollständig";
  return "schwach";
}

export function promptLab(): LabDefinition {
  return {
    kind: "prompt-baukasten",
    title: "Prompt-Baukasten",
    intro:
      "Ein guter Prompt nennt Rolle, Aufgabe, Kontext und Format. Baue einen vollständigen Prompt und erprobe, was ohne Aufgabe oder ohne Kontext passiert.",
    params: [
      { key: "rolle", type: "choice", label: "Rolle", options: ROLLE_OPTIONEN, value: 2 },
      { key: "aufgabe", type: "choice", label: "Aufgabe", options: AUFGABE_OPTIONEN, value: 2 },
      { key: "kontext", type: "choice", label: "Kontext", options: KONTEXT_OPTIONEN, value: 1 },
      { key: "format", type: "choice", label: "Format", options: FORMAT_OPTIONEN, value: 1 },
    ],
    readouts: [
      { key: "punkte", label: "Punkte", compute: (v) => promptPunkte(v) },
      { key: "prompt", label: "Prompt", compute: (v) => promptText(v) },
      { key: "bewertung", label: "Bewertung", emphasis: true, compute: (v) => promptBewertung(v) },
    ],
    goals: [
      {
        id: "vollstaendig",
        text: "Baue einen Prompt mit Rolle, Aufgabe, Kontext und Format in voller Ausprägung.",
        check: (v) => v.rolle >= 3 && v.aufgabe === 3 && v.kontext === 3 && v.format === 3,
      },
      {
        id: "unbrauchbar",
        text: "Zeige, dass ein Prompt ohne Aufgabe unbrauchbar ist.",
        check: (v) => v.aufgabe === 1 && promptPunkte(v) <= 2,
      },
      {
        id: "aufgabe-allein",
        text: "Zeige, dass eine klare Aufgabe allein noch keinen guten Prompt macht.",
        check: (v) => v.aufgabe === 3 && v.rolle === 1 && v.kontext === 1 && v.format === 1,
      },
    ],
    view: {
      render(v) {
        let svg = open("Prompt-Baukasten mit vier Bausteinen: Rolle, Aufgabe, Kontext und Format");
        const rows: Array<[string, number, Record<number, string>]> = [
          ["Rolle", v.rolle, ROLLE_TEXT],
          ["Aufgabe", v.aufgabe, AUFGABE_TEXT],
          ["Kontext", v.kontext, KONTEXT_TEXT],
          ["Format", v.format, FORMAT_TEXT],
        ];
        rows.forEach(([label, value, texts], i) => {
          const y = 24 + i * 46;
          const content = texts[value];
          svg += text(20, y + 24, label, "lab-text lab-text-strong");
          svg += rect(110, y, 390, 36, content ? "lab-fill-ok" : "lab-shape", 'rx="6"');
          svg += text(
            120,
            y + 23,
            content ? wrap(content, 56)[0] : "leer",
            content ? "lab-text-small" : "lab-text-muted",
          );
        });
        const punkte = promptPunkte(v);
        svg += text(20, 226, `Punkte: ${punkte} von 8`, "lab-text lab-text-strong");
        svg += rect(150, 212, 320, 18, "lab-shape", 'rx="4"');
        svg += rect(150, 212, (320 * punkte) / 8, 18, "lab-fill-a", 'rx="4"');
        svg += infoBox(
          20,
          268,
          wrap(promptBewertung(v), 56).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 3 · Grenzen-Check ────────────────────────────────────────────────────

export const FAELLE = [
  "Eine KI nennt drei Studien zur Wirkung eines Medikaments, ohne Quellen zu nennen.",
  "Eine KI erklärt die Funktionsweise eines Motors und verweist auf ein Lehrbuch von 1998.",
  "Eine KI beantwortet eine Frage zu einem Gesetz, das sich vor zwei Monaten geändert hat.",
] as const;

const FALL_OPTIONEN = [
  { value: 1, label: "Studien ohne Quellen" },
  { value: 2, label: "Lehrbuch von 1998" },
  { value: 3, label: "Geändertes Gesetz" },
];
const QUELLE_OPTIONEN = [
  { value: 1, label: "keine Quelle" },
  { value: 2, label: "Quelle genannt" },
  { value: 3, label: "Quelle überprüft" },
];
const AKTUALITAET_OPTIONEN = [
  { value: 1, label: "aktuell" },
  { value: 2, label: "veraltet" },
  { value: 3, label: "unbekannt" },
];

/** Risk points of an AI output: at most six, the lower the better. */
export function risikoPunkte(v: LabValues): number {
  const quelle = v.quelle === 1 ? 2 : v.quelle === 2 ? 1 : 0;
  const aktualitaet = v.aktualitaet === 1 ? 0 : v.aktualitaet === 2 ? 1 : 2;
  const stichprobe = v.stichprobe >= 5 ? 0 : v.stichprobe >= 1 ? 1 : 2;
  return quelle + aktualitaet + stichprobe;
}

export function risikoStufe(v: LabValues): string {
  const punkte = risikoPunkte(v);
  return punkte <= 1 ? "niedrig" : punkte <= 3 ? "mittel" : "hoch";
}

export function risikoBegruendung(v: LabValues): string {
  const teile: string[] = [];
  if (v.quelle === 1) teile.push("keine Quelle");
  else if (v.quelle === 2) teile.push("Quelle nur genannt");
  if (v.aktualitaet === 2) teile.push("Stand veraltet");
  else if (v.aktualitaet === 3) teile.push("Stand unbekannt");
  if (v.stichprobe === 0) teile.push("keine Aussage geprüft");
  else if (v.stichprobe < 5) teile.push("nur wenige Aussagen geprüft");
  return teile.length
    ? `Risiko durch: ${teile.join(", ")}.`
    : "Alle drei Faktoren sprechen für eine verlässliche Ausgabe.";
}

export function grenzenLab(): LabDefinition {
  return {
    kind: "grenzen-check",
    title: "Grenzen-Check einer KI-Ausgabe",
    intro:
      "Wie verlässlich ist eine KI-Ausgabe? Beurteile Quelle, Stand der Trainingsdaten und wie viele Aussagen du selbst geprüft hast.",
    params: [
      { key: "fall", type: "choice", label: "Ausgabe", options: FALL_OPTIONEN, value: 1 },
      { key: "quelle", type: "choice", label: "Quelle", options: QUELLE_OPTIONEN, value: 2 },
      { key: "aktualitaet", type: "choice", label: "Stand", options: AKTUALITAET_OPTIONEN, value: 2 },
      {
        key: "stichprobe",
        type: "range",
        label: "Geprüfte Aussagen",
        unit: "",
        min: 0,
        max: 10,
        step: 1,
        value: 0,
      },
    ],
    readouts: [
      { key: "ausgabe", label: "Ausgabe", compute: (v) => FAELLE[v.fall - 1] },
      { key: "punkte", label: "Risikopunkte", compute: (v) => risikoPunkte(v) },
      { key: "risiko", label: "Risiko", emphasis: true, compute: (v) => risikoStufe(v) },
      { key: "begruendung", label: "Begründung", compute: (v) => risikoBegruendung(v) },
    ],
    goals: [
      {
        id: "halluzination",
        text: "Zeige, dass eine Ausgabe ohne Quelle und ohne bekannten Stand ein hohes Risiko hat.",
        check: (v) => v.quelle === 1 && v.aktualitaet === 3 && v.stichprobe === 0 && risikoStufe(v) === "hoch",
      },
      {
        id: "geprueft",
        text: "Erreiche ein niedriges Risiko: überprüfte Quelle, aktueller Stand und mindestens fünf geprüfte Aussagen.",
        check: (v) => v.quelle === 3 && v.aktualitaet === 1 && v.stichprobe >= 5 && risikoStufe(v) === "niedrig",
      },
      {
        id: "veraltet",
        text: "Zeige, dass eine nur genannte Quelle mit veraltetem Stand ein mittleres Risiko bleibt.",
        check: (v) => v.quelle === 2 && v.aktualitaet === 2 && risikoStufe(v) === "mittel",
      },
    ],
    view: {
      render(v) {
        let svg = open("Risikobewertung einer KI-Ausgabe nach Quelle, Stand und geprüften Aussagen");
        svg += textPanel(20, 16, 480, wrap(FAELLE[v.fall - 1], 52));
        const zeilen: Array<[string, string]> = [
          ["Quelle", QUELLE_OPTIONEN[v.quelle - 1].label],
          ["Stand", AKTUALITAET_OPTIONEN[v.aktualitaet - 1].label],
          ["Geprüfte Aussagen", `${v.stichprobe} von 10`],
        ];
        zeilen.forEach(([label, wert], i) => {
          const y = 104 + i * 34;
          svg += text(20, y + 20, label, "lab-text lab-text-strong");
          svg += rect(190, y, 310, 28, "lab-shape", 'rx="6"');
          svg += text(202, y + 19, wert, "lab-text-small");
        });
        const stufen = ["niedrig", "mittel", "hoch"];
        const aktiv = stufen.indexOf(risikoStufe(v));
        svg += text(20, 232, "Risiko", "lab-text lab-text-strong");
        stufen.forEach((stufe, i) => {
          const x = 190 + i * 104;
          svg += rect(x, 216, 98, 26, i === aktiv ? "lab-fill-a" : "lab-shape", 'rx="6"');
          svg += text(x + 49, 234, stufe, i === aktiv ? "lab-text-small lab-text-strong" : "lab-text-small", "middle");
        });
        svg += infoBox(
          20,
          282,
          wrap(risikoBegruendung(v), 58).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 4 · Bewertungsraster ─────────────────────────────────────────────────

const EINSATZ_OPTIONEN = [
  { value: 1, label: "Lernhilfe im Unterricht" },
  { value: 2, label: "Bewerbungs-Vorauswahl" },
  { value: 3, label: "Sprachassistent im Haushalt" },
];

const EINSATZ_HINWEIS = [
  "Bei einer Lernhilfe zählt, ob die Ausgabe zuverlässig und überprüfbar ist.",
  "Bei einer Entscheidung über Menschen wiegen Fairness und Transparenz besonders schwer.",
  "Bei einem Gerät im Haushalt zählt, welche Daten es sammelt und wie transparent das ist.",
];

const KRITERIEN: Array<{ key: string; label: string }> = [
  { key: "zuverlaessigkeit", label: "Zuverlässigkeit" },
  { key: "transparenz", label: "Transparenz" },
  { key: "fairness", label: "Fairness" },
  { key: "personalisierung", label: "Personalisierung" },
];

/** The technical verdict: the mean of reliability and transparency. */
export function fachUrteil(v: LabValues): number {
  return (v.zuverlaessigkeit + v.transparenz) / 2;
}

/** The societal verdict: what the values and norms say about the use. */
export function gesellschaftUrteil(v: LabValues): string {
  if (v.personalisierung >= 8 && v.transparenz <= 3) return "Starker Eingriff in die Privatsphäre";
  if (v.fairness <= 3)
    return v.zuverlaessigkeit >= 7 ? "technisch stark, aber unfair" : "unzuverlässig und unfair";
  if (v.transparenz <= 3) return "Intransparente Entscheidungen";
  if (v.fairness >= 7 && v.transparenz >= 7 && v.personalisierung <= 4)
    return "fair, transparent und datensparsam";
  return "gemischt: Stärken und Schwächen halten sich die Waage";
}

export function gesamtUrteil(v: LabValues): string {
  const gesellschaft = gesellschaftUrteil(v);
  if (gesellschaft === "fair, transparent und datensparsam") return "empfehlenswert";
  if (gesellschaft.startsWith("gemischt")) return "nur mit Auflagen";
  return "nicht empfehlenswert";
}

export function bewertungsLab(): LabDefinition {
  return {
    kind: "bewertungsraster",
    title: "Bewertungsraster für einen KI-Einsatz",
    intro:
      "Beurteile einen KI-Einsatz mit fachlichen Kriterien und bewerte ihn mit Blick auf Werte und Normen. Verschiebe die vier Kriterien und beobachte, wie das Urteil kippt.",
    params: [
      { key: "einsatz", type: "choice", label: "Einsatz", options: EINSATZ_OPTIONEN, value: 1 },
      {
        key: "zuverlaessigkeit",
        type: "range",
        label: "Zuverlässigkeit",
        unit: "",
        min: 0,
        max: 10,
        step: 1,
        value: 5,
      },
      { key: "transparenz", type: "range", label: "Transparenz", unit: "", min: 0, max: 10, step: 1, value: 5 },
      { key: "fairness", type: "range", label: "Fairness", unit: "", min: 0, max: 10, step: 1, value: 5 },
      {
        key: "personalisierung",
        type: "range",
        label: "Personalisierung",
        unit: "",
        min: 0,
        max: 10,
        step: 1,
        value: 5,
      },
    ],
    readouts: [
      { key: "hinweis", label: "Hinweis zum Einsatz", compute: (v) => EINSATZ_HINWEIS[v.einsatz - 1] },
      {
        key: "fachurteil",
        label: "Fachliches Urteil",
        unit: "von 10",
        digits: 1,
        compute: (v) => fachUrteil(v),
      },
      {
        key: "gesellschaft",
        label: "Gesellschaftliche Bewertung",
        emphasis: true,
        compute: (v) => gesellschaftUrteil(v),
      },
      { key: "gesamt", label: "Gesamturteil", compute: (v) => gesamtUrteil(v) },
    ],
    goals: [
      {
        id: "ausgewogen",
        text: "Erreiche ein Gesamturteil „empfehlenswert“.",
        check: (v) => gesamtUrteil(v) === "empfehlenswert",
      },
      {
        id: "privatsphaere",
        text: "Zeige einen starken Eingriff in die Privatsphäre: hohe Personalisierung, geringe Transparenz.",
        check: (v) => gesellschaftUrteil(v) === "Starker Eingriff in die Privatsphäre",
      },
      {
        id: "bewerbung",
        text: "Bewerte die Bewerbungs-Vorauswahl mit hoher Zuverlässigkeit, Fairness und Transparenz.",
        check: (v) => v.einsatz === 2 && v.zuverlaessigkeit >= 7 && v.fairness >= 7 && v.transparenz >= 7,
      },
    ],
    witnesses: {
      ausgewogen: { einsatz: 1, zuverlaessigkeit: 8, transparenz: 8, fairness: 8, personalisierung: 2 },
      privatsphaere: { einsatz: 3, zuverlaessigkeit: 5, transparenz: 2, fairness: 5, personalisierung: 9 },
      bewerbung: { einsatz: 2, zuverlaessigkeit: 8, transparenz: 8, fairness: 8, personalisierung: 5 },
    },
    view: {
      render(v) {
        let svg = open("Bewertungsraster eines KI-Einsatzes mit vier Kriterien und Gesamturteil");
        svg += text(20, 24, `Einsatz: ${EINSATZ_OPTIONEN[v.einsatz - 1].label}`, "lab-text lab-text-strong");
        KRITERIEN.forEach((kriterium, i) => {
          const y = 44 + i * 40;
          const wert = v[kriterium.key];
          svg += text(20, y + 20, kriterium.label, "lab-text-small");
          svg += rect(150, y, 300, 24, "lab-shape", 'rx="4"');
          svg += rect(150, y, 30 * wert, 24, "lab-fill-a", 'rx="4"');
          svg += text(462, y + 18, String(wert), "lab-text lab-text-strong", "middle");
        });
        svg += infoBox(
          20,
          232,
          wrap(`Fachliches Urteil: ${fachUrteil(v).toFixed(1).replace(".", ",")} von 10`, 56).map(
            (line) => [line, "lab-text-small"] as [string, string],
          ),
        );
        svg += infoBox(
          20,
          278,
          wrap(gesellschaftUrteil(v), 56).map((line) => [line, "lab-text lab-text-strong"] as [string, string]),
        );
        svg += text(20, 322, `Gesamturteil: ${gesamtUrteil(v)}`, "lab-text lab-text-strong");
        return `${svg}</svg>`;
      },
    },
  };
}
