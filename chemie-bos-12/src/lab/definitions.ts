import {
  ELAIDIC_ACID,
  FATTY_ACIDS,
  energyKj,
  energyShare,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabKind, LabValues } from "../model/types";
import { choice, goal, near, range, read } from "./kit";
import { atomkernLab, ausgleichenLab, elektrolyseLab, elektronenuebergangLab, ionengitterLab, ionenladungLab, kaestchenLab, salzformelLab, schalenLab } from "./labs-atoms";
import { alkoholLab, bindungLab, darstellungLab, dipolLab, epaLab, kwLab, loeslichkeitLab, nomenklaturLab, siedeLab, valenzstrichLab } from "./labs-molecules";
import { destillationLab, indikatorLab, neutralisationLab, springbrunnenLab } from "./labs-quant";
import { erdoelLab, esterhydrolyseLab, esterkondensationLab, funktionsgruppenLab, loesungsmittelOrganikLab, organikNomenklaturLab, peptidbindungLab } from "./labs-organik";
import { gleichgewichtLab, mwgLab, phRechnungLab, reaktionsgeschwindigkeitLab, saeureBasenKonstantenLab, stoffmengeKonzentrationLab, stosstheorieLab } from "./labs-gleichgewicht";
import { Plot, circle, infoBox, line, open, polyline, rect, text } from "./svg";

export interface ExperimentCase {
  name: string;
  observation: string;
  answer: number;
}

export interface Experiment {
  title: string;
  options: string[];
  cases: ExperimentCase[];
}

/** Die Beobachtung erscheint erst, nachdem der Lernende eine Vermutung gewählt und gestartet hat. */
export const EXPERIMENTS: Partial<Record<LabKind, Experiment>> = {
  "gefahrstoffe-bos": {
    title: "Gefahrstoffkennzeichnung auswerten und sicher handeln",
    options: [
      "Zündquellen fernhalten, Reste in den Sammelbehälter für organische Lösemittel",
      "Schutzbrille und Schutzhandschuhe, Haut- und Augenkontakt vermeiden",
      "Nie in den Ausguss: Sammelbehälter für schwermetallhaltige Abfälle",
      "Ohne Kennzeichnung trotzdem Schutzbrille, Reste nach Anweisung der Lehrkraft",
    ],
    cases: [
      {
        name: "Ethanol für die Destillation (GHS02, GHS07)",
        observation: "GHS02 warnt vor entzündbaren Flüssigkeiten und Dämpfen. Brenner bleiben aus; Reste kommen in den Sammelbehälter für organische Lösemittel.",
        answer: 0,
      },
      {
        name: "Natronlauge mit w = 10 % (GHS05)",
        observation: "GHS05 warnt vor schweren Verätzungen von Haut und Augen. Schutzbrille und Handschuhe sind Pflicht; Reste werden nach Anweisung neutralisiert.",
        answer: 1,
      },
      {
        name: "Kupfer(II)-sulfat für eine Nachweislösung (GHS07, GHS09)",
        observation: "Kupfer-Ionen sind sehr giftig für Wasserorganismen (GHS09). Reste und Lösungen kommen in den Sammelbehälter für Schwermetalle.",
        answer: 2,
      },
      {
        name: "Kochsalzlösung ohne Gefahrstoffkennzeichnung",
        observation: "Ohne Piktogramm ist die Lösung kein Gefahrstoff. Im Labor gilt trotzdem die Schutzbrille, und nichts wird probiert.",
        answer: 3,
      },
    ],
  },
  "energie-reaktion": {
    title: "Chemische Reaktion oder physikalischer Vorgang?",
    options: [
      "exotherme chemische Reaktion: neuer Stoff, Energie wird abgegeben",
      "endotherme chemische Reaktion: neuer Stoff, Energie muss ständig zugeführt werden",
      "physikalischer Vorgang: kein neuer Stoff",
    ],
    cases: [
      {
        name: "Ein Magnesiumband verbrennt mit greller Flamme zu weißem Pulver.",
        observation: "Es entsteht Magnesiumoxid, ein Stoff mit neuen Eigenschaften. Licht und Wärme werden frei: Die Reaktion ist exotherm.",
        answer: 0,
      },
      {
        name: "Grünes basisches Kupfercarbonat wird erhitzt; es entstehen schwarzes Kupferoxid und Kohlenstoffdioxid. Ohne Brenner stoppt die Zersetzung.",
        observation: "Neue Stoffe entstehen, aber nur solange Wärme zugeführt wird: Die Reaktion ist endotherm.",
        answer: 1,
      },
      {
        name: "Eis schmilzt in der Hand zu Wasser.",
        observation: "Eis und Wasser sind derselbe Stoff; nur der Aggregatzustand ändert sich. Energie wird aufgenommen, ein neuer Stoff entsteht nicht.",
        answer: 2,
      },
      {
        name: "Ein Gemisch aus Eisen und Schwefel glüht nach kurzem Zünden von selbst weiter; es entsteht ein grauschwarzer, nicht magnetischer Stoff.",
        observation: "Es entsteht Eisen(II)-sulfid, das nicht mehr magnetisch ist. Das Weiterglühen zeigt: Die Reaktion gibt Energie ab.",
        answer: 0,
      },
    ],
  },
  "schmier-loesemittel": {
    title: "Den passenden Stoff für eine Aufgabe auswählen",
    options: [
      "Schmiermittel: Teilchen gleiten leicht aneinander vorbei",
      "Lösungsmittel für Salze und polare Stoffe: Dipolmoleküle, Wasserstoffbrücken",
      "Lösungsmittel für Fette und Öle: unpolare Moleküle, London-Wechselwirkungen",
    ],
    cases: [
      {
        name: "Grafitpulver für ein klemmendes Türschloss",
        observation: "Grafit besteht aus Schichten von Kohlenstoff-Atomen. Zwischen den Schichten wirken nur schwache Kräfte; die Schichten gleiten aufeinander.",
        answer: 0,
      },
      {
        name: "Wasser zum Lösen eines Düngersalzes",
        observation: "Wasser-Moleküle sind Dipole. Sie lagern sich um die Ionen an und lösen sie aus dem Gitter.",
        answer: 1,
      },
      {
        name: "Waschbenzin (kurzkettige Alkane) gegen einen Fettfleck",
        observation: "Fette und Alkane sind unpolar; zwischen ihren Molekülen wirken London-Wechselwirkungen. Gleiches löst sich in Gleichem.",
        answer: 2,
      },
      {
        name: "Paraffinöl (langkettige Alkane) für eine Fahrradkette",
        observation: "Lange Alkanketten haften über viele London-Wechselwirkungen aneinander. Das Öl ist zähflüssig und bildet einen Schmierfilm, der nicht von Wasser abgewaschen wird.",
        answer: 0,
      },
    ],
  },
  "eigenschaften-loesungen": {
    title: "Saure und basische Lösungen an ihren Eigenschaften erkennen",
    options: ["saure Lösung", "basische Lösung", "neutrale Lösung mit sehr wenigen Ionen"],
    cases: [
      {
        name: "Ein Magnesiumband löst sich in verdünnter Salzsäure unter Gasentwicklung; das Gas gibt die Knallgasprobe.",
        observation: "Saure Lösungen reagieren mit unedlen Metallen; dabei entsteht Wasserstoff.",
        answer: 0,
      },
      {
        name: "Rotkohlsaft färbt sich in Seifenlauge grün.",
        observation: "Grün zeigt beim Rotkohlsaft eine basische Lösung an. Seifenlauge enthält Hydroxid-Ionen.",
        answer: 1,
      },
      {
        name: "Ein Leitfähigkeitsprüfer zeigt in destilliertem Wasser kaum Stromfluss.",
        observation: "Destilliertes Wasser enthält nur sehr wenige Ionen; es leitet kaum und ist neutral.",
        answer: 2,
      },
      {
        name: "Haushaltsessig löst Kalkflecken unter Aufschäumen.",
        observation: "Saure Lösungen lösen Kalk (Calciumcarbonat); das Gas ist Kohlenstoffdioxid.",
        answer: 0,
      },
    ],
  },
  "saeure-base-teilchen": {
    title: "Ist das Teilchen eine Säure, eine Base oder beides?",
    options: [
      "Säure (Protonendonator): polar gebundenes H-Atom",
      "Base (Protonenakzeptor): freies Elektronenpaar",
      "Ampholyt: kann Protonen abgeben und aufnehmen",
      "weder Säure noch Base",
    ],
    cases: [
      {
        name: "Chlorwasserstoff-Molekül HCl",
        observation: "Die H–Cl-Bindung ist stark polar. HCl gibt in Wasser ein Proton ab; es entstehen Oxonium- und Chlorid-Ionen.",
        answer: 0,
      },
      {
        name: "Ammoniak-Molekül NH₃",
        observation: "Das freie Elektronenpaar am Stickstoff-Atom nimmt ein Proton auf; es entsteht das Ammonium-Ion NH₄⁺.",
        answer: 1,
      },
      {
        name: "Methan-Molekül CH₄",
        observation: "Die C–H-Bindungen sind kaum polar, und es gibt kein freies Elektronenpaar: CH₄ gibt kein Proton ab und nimmt keines auf.",
        answer: 3,
      },
      {
        name: "Wasser-Molekül H₂O",
        observation: "Wasser hat polare O–H-Bindungen und zwei freie Elektronenpaare: Mit HCl ist es Base, mit NH₃ Säure.",
        answer: 2,
      },
    ],
  },
  "kohlenhydrate": {
    title: "Kohlenhydrate in Lebensmitteln einteilen",
    options: ["Monosaccharid (Einfachzucker)", "Disaccharid (Zweifachzucker)", "Polysaccharid (Vielfachzucker)"],
    cases: [
      { name: "Traubenzucker (Glucose)", observation: "Glucose ist ein Einfachzucker mit der Summenformel C₆H₁₂O₆.", answer: 0 },
      { name: "Haushaltszucker (Saccharose) aus Zuckerrüben", observation: "Saccharose ist aus Glucose und Fructose über eine glykosidische Bindung aufgebaut.", answer: 1 },
      { name: "Stärke in Kartoffeln und Nudeln", observation: "Stärke besteht aus sehr vielen Glucose-Bausteinen.", answer: 2 },
      { name: "Malzzucker (Maltose) aus keimendem Getreide", observation: "Maltose besteht aus zwei Glucose-Bausteinen.", answer: 1 },
    ],
  },
};

function makeExperimentLab(kind: LabKind, intro: string): LabDefinition {
  const exp = EXPERIMENTS[kind]!;
  return {
    kind,
    title: exp.title,
    intro,
    params: [
      choice("case", "Fall / Probe", exp.cases.map((c, i) => `Fall ${i + 1}: ${c.name}`)),
      choice("prediction", "Deine Vermutung", ["Noch nicht gewählt", ...exp.options]),
      { type: "state", key: "observed", value: 0, resetOnChange: true },
    ],
    readouts: [
      read("status", "Versuchsstand", (v) =>
        v.observed === 0
          ? "Vermutung wählen, dann „Modellversuch starten“ klicken."
          : exp.cases[v.case].observation,
      ),
      read("verdict", "Auswertung", (v) =>
        v.observed === 0
          ? "noch nicht geprüft"
          : v.prediction - 1 === exp.cases[v.case].answer
            ? "Vermutung bestätigt"
            : "Vermutung passt nicht – Erklärung vergleichen",
      ),
    ],
    goals: [0, 1, 2].map((i) =>
      goal(
        `case-${i}`,
        `Fall ${i + 1} richtig voraussagen und prüfen`,
        (v) => v.case === i && v.observed === 1 && v.prediction - 1 === exp.cases[i].answer,
      ),
    ),
    actions: [
      {
        id: "run",
        label: "Modellversuch starten",
        apply: (v) => (v.prediction === 0 ? v : { ...v, observed: 1 }),
      },
    ],
  };
}

/** Gültige Werte für Tests der Experiment-Labore. */
export function experimentWitness(kind: LabKind, goalIndex: number): Record<string, number> {
  const exp = EXPERIMENTS[kind]!;
  return { case: goalIndex, prediction: exp.cases[goalIndex].answer + 1, observed: 1 };
}

// ─── Lab views for the other models ──────────────────────────────────────

const MEASUREMENT_PATTERN = [0.9, -0.6, 0.3, -1, 0.5, -0.2, 0.8, -0.7];
const TRUE_VOLUME = 10.0;

function seriesValues(v: LabValues): number[] {
  const bias = v.reading === 1 ? 0.3 : 0;
  return MEASUREMENT_PATTERN.slice(0, v.trials).map((p) => TRUE_VOLUME + bias + v.spread * p);
}

function mean(values: number[]): number {
  return values.reduce((s, x) => s + x, 0) / values.length;
}

const SCORES = { a: [5, 2, 4], b: [3, 4, 3] };
const CRITERIA = ["Sicherheit", "Umwelt", "Kosten"];
const matrixScore = (v: LabValues, option: "a" | "b") =>
  SCORES[option][0] * v.wHealth + SCORES[option][1] * v.wEnv + SCORES[option][2] * v.wCost;

function fattyAcid(v: LabValues) {
  if (v.config === 1) {
    return v.bonds === 1
      ? { ...ELAIDIC_ACID, family: "E-Fettsäure (trans)", essential: false }
      : null;
  }
  return FATTY_ACIDS[v.bonds];
}


export const LAB_DEFINITIONS: Record<LabKind, LabDefinition> = {
  // ─── LB 1 ───────────────────────────────────────────────────────────────
  "gefahrstoffe-bos": makeExperimentLab(
    "gefahrstoffe-bos",
    "Wähle einen Labor- oder Haushaltsstoff, ordne die passende Maßnahme zu und starte den Check.",
  ),
  "messreihe": {
    kind: "messreihe",
    title: "Messreihe einer Neutralisationstitration",
    intro:
      "Acht Gruppen titrieren dieselbe Salzsäure-Probe mit Natronlauge; der wahre Verbrauch beträgt 10,0 mL. Verändere, wie viele Werte du mittelst, wie stark sie zufällig streuen und wie abgelesen wird.",
    params: [
      choice("reading", "Ablesen an der Bürette", ["auf Augenhöhe", "immer schräg von oben (Parallaxe)"]),
      range("trials", "Anzahl der Messwerte n", 1, 8, 2, 1),
      range("spread", "Zufällige Streuung", 0, 0.4, 0.3, 0.1, "mL"),
    ],
    readouts: [
      read("mean", "Mittelwert", (v) => mean(seriesValues(v)), "mL", 2),
      read("deviation", "Abweichung vom wahren Wert", (v) => mean(seriesValues(v)) - TRUE_VOLUME, "mL", 2),
      read("span", "Spannweite der Messwerte", (v) => {
        const values = seriesValues(v);
        return Math.max(...values) - Math.min(...values);
      }, "mL", 2),
      read("verdict", "Bewertung", (v) =>
        v.reading === 1
          ? "Systematischer Fehler: Alle Werte sind in dieselbe Richtung verschoben."
          : v.trials >= 5 && v.spread <= 0.1
            ? "Valide: Mehrere Werte, kleine Streuung, kein systematischer Fehler."
            : v.trials < 3
              ? "Zu wenige Werte, um Ausreißer zu erkennen."
              : "Zufällige Streuung noch groß: Messung verbessern.",
      ),
    ],
    goals: [
      goal("g-bias", "Zeige, dass Ablesen von oben alle Werte verschiebt: Abweichung mindestens 0,3 mL bei Streuung 0 mL", (v) => v.reading === 1 && v.spread === 0),
      goal("g-valid", "Erzeuge eine valide Messreihe: mindestens 5 Werte, Streuung höchstens 0,1 mL, Augenhöhe", (v) => v.reading === 0 && v.trials >= 5 && v.spread <= 0.1 + 1e-9),
      goal("g-random", "Zeige, dass Mittelwertbildung hilft: n = 8 bei Streuung 0,4 mL und Abweichung des Mittelwerts unter 0,01 mL", (v) => v.reading === 0 && v.trials === 8 && near(v.spread, 0.4) && Math.abs(mean(seriesValues(v)) - TRUE_VOLUME) < 0.01),
    ],
    view: {
      render: (v) => {
        const values = seriesValues(v);
        const plot = new Plot(0, 9, 8.8, 11.2, { x: 60, y: 24, w: 300, h: 250 });
        const points = values.map((value, i) => circle(plot.X(i + 1), plot.Y(value), 6, v.reading === 1 ? "lab-point-bad" : "lab-point-a")).join("");
        return (
          open("Messwerte einer Titrationsreihe") +
          plot.grid(1, 1, "Gruppe", "V in mL", 0.4, 0.4) +
          line(plot.X(0), plot.Y(TRUE_VOLUME), plot.X(9), plot.Y(TRUE_VOLUME), "lab-side-ok") +
          line(plot.X(0), plot.Y(mean(values)), plot.X(9), plot.Y(mean(values)), "lab-curve-dashed") +
          points +
          infoBox(366, 70, [
            ["grün: wahrer Wert 10 mL", "lab-text-small"],
            ["gestrichelt: Mittelwert", "lab-text-small"],
            [`Mittelwert ${fmt(mean(values), 2)} mL`, "lab-text"],
          ]) +
          "</svg>"
        );
      },
    },
  },
  "bewertungsmatrix": {
    kind: "bewertungsmatrix",
    title: "Streusalz oder Splitt? Eine Bewertungsmatrix",
    intro:
      "Eine Gemeinde vergleicht zwei Streumittel mit Punkten von 1 bis 5 (Beispielbewertung): A Streusalz (Natriumchlorid), B Splitt. Gewichte die Kriterien Sicherheit, Umwelt und Kosten und beobachte, wie sich die Entscheidung ändert.",
    params: [
      range("wHealth", "Gewicht Sicherheit", 0, 3, 1, 1),
      range("wEnv", "Gewicht Umwelt", 0, 3, 1, 1),
      range("wCost", "Gewicht Kosten", 0, 3, 1, 1),
    ],
    readouts: [
      read("a", "Summe A (Streusalz)", (v) => matrixScore(v, "a"), "Punkte", 0),
      read("b", "Summe B (Splitt)", (v) => matrixScore(v, "b"), "Punkte", 0),
      read("decision", "Entscheidung", (v) => {
        const d = matrixScore(v, "a") - matrixScore(v, "b");
        return d > 0 ? "A liegt vorne" : d < 0 ? "B liegt vorne" : "Gleichstand";
      }),
    ],
    goals: [
      goal("g-b", "Finde eine Gewichtung, bei der B vorne liegt", (v) => matrixScore(v, "b") > matrixScore(v, "a")),
      goal("g-tie", "Finde eine Gewichtung mit Gleichstand, in der jedes Kriterium zählt", (v) => matrixScore(v, "a") === matrixScore(v, "b") && v.wHealth > 0 && v.wEnv > 0 && v.wCost > 0),
      goal("g-a", "Lass A mit mindestens 8 Punkten Vorsprung gewinnen", (v) => matrixScore(v, "a") - matrixScore(v, "b") >= 8),
    ],
    view: {
      render: (v) => {
        const weights = [v.wHealth, v.wEnv, v.wCost];
        let rows = "";
        CRITERIA.forEach((name, i) => {
          const y = 90 + i * 52;
          rows +=
            text(40, y, name, "lab-text") +
            text(170, y, `× ${weights[i]}`, "lab-text-b") +
            rect(230, y - 22, 26 * SCORES.a[i], 14, "lab-bar-a") +
            rect(230, y - 4, 26 * SCORES.b[i], 14, "lab-bar-b") +
            text(370, y - 11, `A ${SCORES.a[i]}`, "lab-text-small") +
            text(370, y + 7, `B ${SCORES.b[i]}`, "lab-text-small");
        });
        const a = matrixScore(v, "a");
        const b = matrixScore(v, "b");
        return (
          open("Gewichtete Bewertungsmatrix") +
          text(40, 44, "Kriterium", "lab-text-muted") +
          text(170, 44, "Gewicht", "lab-text-muted") +
          text(230, 44, "Punkte (Beispielbewertung)", "lab-text-muted") +
          rows +
          rect(40, 252, 8 * a, 22, "lab-bar-a", 'rx="6"') +
          text(48 + 8 * a, 268, `A: ${a}`, "lab-text", "start") +
          rect(40, 284, 8 * b, 22, "lab-bar-b", 'rx="6"') +
          text(48 + 8 * b, 300, `B: ${b}`, "lab-text", "start") +
          "</svg>"
        );
      },
    },
  },

  "darstellung": darstellungLab,

  // ─── LB 2 ───────────────────────────────────────────────────────────────
  "atomkern": atomkernLab,
  "schalenmodell": schalenLab,
  "kaestchen": kaestchenLab,
  "ionenladung": ionenladungLab,

  // ─── LB 3 ───────────────────────────────────────────────────────────────
  "ausgleichen": ausgleichenLab,
  "energie-reaktion": makeExperimentLab("energie-reaktion", "Wähle einen Vorgang, entscheide, ob ein neuer Stoff entsteht und wie sich die Energie verhält, und starte den Check."),
  "elektronenuebergang": elektronenuebergangLab,
  "salzformel": salzformelLab,
  "ionengitter": ionengitterLab,
  "elektrolyse-zinkiodid": elektrolyseLab,

  // ─── LB 4 ───────────────────────────────────────────────────────────────
  "bindungsbaukasten": bindungLab,
  "valenzstrich": valenzstrichLab,
  "nomenklatur-anorganisch": nomenklaturLab,
  "kw-baukasten": kwLab,
  "alkohol-baukasten": alkoholLab,
  "epa": epaLab,
  "dipol-wasserstrahl": dipolLab,
  "siedetemperatur": siedeLab,
  "loeslichkeit": loeslichkeitLab,
  "destillation": destillationLab,
  "schmier-loesemittel": makeExperimentLab("schmier-loesemittel", "Wähle eine Aufgabe, entscheide, welche Teilcheneigenschaft den Stoff dafür geeignet macht, und starte den Check."),

  // ─── Säure-Base ────────────────────────────────────────────────────────
  "eigenschaften-loesungen": makeExperimentLab("eigenschaften-loesungen", "Wähle eine Beobachtung, ordne die Lösung zu und starte den Check. Lösungen im Labor werden nie probiert."),
  "indikator": indikatorLab,
  "saeure-base-teilchen": makeExperimentLab("saeure-base-teilchen", "Wähle ein Teilchen, analysiere seine Valenzstrichformel und entscheide, ob es Protonen abgeben, aufnehmen oder beides kann."),
  "springbrunnen": springbrunnenLab,
  "neutralisation": neutralisationLab,

  // ─── Biomoleküle (S) ───────────────────────────────────────────────────
  "fettsaeuren": {
    kind: "fettsaeuren",
    title: "Fettsäuren mit 18 C-Atomen vergleichen",
    intro:
      "Verändere die Zahl der C=C-Doppelbindungen und ihre Konfiguration. Beobachte die Kettenform und die Schmelztemperatur.",
    params: [
      range("bonds", "C=C-Doppelbindungen", 0, 3, 0, 1),
      choice("config", "Konfiguration der Doppelbindung", ["Z (cis): Knick in der Kette", "E (trans): gestreckte Kette"]),
    ],
    readouts: [
      read("name", "Fettsäure", (v) => fattyAcid(v)?.name ?? "im Modell nur für eine trans-Doppelbindung"),
      read("notation", "Kurzschreibweise", (v) => fattyAcid(v)?.notation ?? "–"),
      read("melting", "Schmelztemperatur", (v) => {
        const acid = fattyAcid(v);
        return acid ? `${fmt(acid.melting, 0)} °C` : "–";
      }),
      read("state", "Bei 20 °C", (v) => {
        const acid = fattyAcid(v);
        if (!acid) return "–";
        return acid.melting > 20 ? "fest" : "flüssig";
      }),
      read("essential", "Essenziell?", (v) => {
        const acid = fattyAcid(v);
        if (!acid) return "–";
        return acid.essential ? "ja, der Körper kann sie nicht bilden" : "nein";
      }),
    ],
    goals: [
      goal("g-omega6", "Finde die essenzielle ω-6-Fettsäure", (v) => v.config === 0 && v.bonds === 2),
      goal("g-omega3", "Finde die essenzielle ω-3-Fettsäure", (v) => v.config === 0 && v.bonds === 3),
      goal("g-trans", "Zeige eine E-Fettsäure (trans), die bei 20 °C fest ist", (v) => v.config === 1 && v.bonds === 1),
    ],
    view: {
      render: (v) => {
        const acid = fattyAcid(v);
        const kinks = v.config === 0 ? v.bonds : 0;
        const points: Array<{ x: number; y: number }> = [];
        let x = 60;
        let y = 150;
        let dy = 0;
        for (let i = 0; i < 17; i++) {
          points.push({ x, y: y + (i % 2 === 0 ? 0 : -14) + dy });
          x += 24;
          if (kinks > 0 && [8, 11, 14].slice(0, kinks).includes(i)) dy += 22;
        }
        const chain = polyline(points, "lab-side-b");
        const doubles = [8, 11, 14].slice(0, v.bonds).map((i) => {
          const p = points[i];
          const q = points[i + 1];
          return line(p.x, p.y + 6, q.x, q.y + 6, "lab-side-a");
        }).join("");
        return (
          open("Kohlenwasserstoffkette einer Fettsäure") +
          text(40, 154, "HOOC", "lab-text", "end") +
          chain + doubles +
          infoBox(60, 260, [
            [acid ? `${acid.name} · ${acid.notation}` : "Im Modell gibt es nur eine trans-Fettsäure.", "lab-text"],
            [acid ? `Schmelztemperatur ${fmt(acid.melting, 0)} °C` : "Wähle eine Doppelbindung.", "lab-text-small"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "kohlenhydrate": makeExperimentLab("kohlenhydrate", "Wähle ein Lebensmittel und ordne sein Kohlenhydrat zu."),
  "energiebilanz": {
    kind: "energiebilanz",
    title: "Nährwerttabelle: Energie und Energieanteile",
    intro:
      "Stelle die Massen der Makronährstoffe in 100 g eines Lebensmittels ein. Das Modell rechnet mit 17 kJ/g für Kohlenhydrate und Proteine und 37 kJ/g für Fett.",
    params: [
      range("carb", "Kohlenhydrate", 0, 80, 50, 5, "g"),
      range("fat", "Fett", 0, 40, 30, 2, "g"),
      range("protein", "Protein", 0, 30, 6, 2, "g"),
    ],
    readouts: [
      read("energy", "Energie pro 100 g", (v) => energyKj({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }), "kJ", 0),
      read("density", "Energiedichte", (v) => energyKj({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }) / 100, "kJ/g", 2),
      read("fatShare", "Energieanteil Fett", (v) => energyShare({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }, "fat"), "%", 0),
      read("proteinShare", "Energieanteil Protein", (v) => energyShare({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }, "protein"), "%", 0),
    ],
    goals: [
      goal("g-fat", "Senke den Energieanteil des Fetts unter 30 %, bei mindestens 1000 kJ pro 100 g", (v) => {
        const n = { carbohydrate: v.carb, protein: v.protein, fat: v.fat };
        return energyShare(n, "fat") < 30 && energyKj(n) >= 1000;
      }),
      goal("g-light", "Stelle ein Lebensmittel mit einer Energiedichte unter 4 kJ/g ein, das Protein enthält", (v) => v.protein > 0 && energyKj({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }) < 400),
      goal("g-protein", "Erreiche einen Energieanteil des Proteins von mindestens 20 %", (v) => energyShare({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }, "protein") >= 20),
    ],
    view: {
      render: (v) => {
        const n = { carbohydrate: v.carb, protein: v.protein, fat: v.fat };
        const total = energyKj(n);
        const parts = [
          ["Kohlenhydrate", 17 * v.carb, "lab-bar-a"],
          ["Fett", 37 * v.fat, "lab-bar-b"],
          ["Protein", 17 * v.protein, "lab-bar-c"],
        ] as const;
        let x = 40;
        let bar = "";
        for (const [, kj, cls] of parts) {
          const w = total > 0 ? (440 * kj) / total : 0;
          bar += rect(x, 120, w, 46, cls);
          x += w;
        }
        const masses = [v.carb, v.fat, v.protein];
        let massBar = "";
        let mx = 40;
        parts.forEach(([, , cls], i) => {
          const w = 4.4 * masses[i];
          massBar += rect(mx, 214, w, 30, cls);
          mx += w;
        });
        return (
          open("Massenanteile und Energieanteile im Vergleich") +
          text(40, 106, `Energieanteile (gesamt ${fmt(total, 0)} kJ pro 100 g)`, "lab-text") +
          (total > 0 ? bar : text(40, 150, "keine Energie", "lab-text-small")) +
          text(40, 202, "Massenanteile in 100 g (Rest: Wasser, Ballaststoffe, Mineralstoffe)", "lab-text-small") +
          rect(40, 214, 440, 30, "lab-box") + massBar +
          rect(40, 280, 12, 12, "lab-bar-a") + text(58, 291, "Kohlenhydrate", "lab-text-small") +
          rect(170, 280, 12, 12, "lab-bar-b") + text(188, 291, "Fett", "lab-text-small") +
          rect(240, 280, 12, 12, "lab-bar-c") + text(258, 291, "Protein", "lab-text-small") +
          "</svg>"
        );
      },
    },
  },

  // ─── Organische Chemie (LB 6: T, ABU, GH) ──────────────────────────────
  "funktionsgruppen": funktionsgruppenLab,
  "organik-nomenklatur": organikNomenklaturLab,
  "loesungsmittel-organik": loesungsmittelOrganikLab,
  "erdoel-destillation": erdoelLab,
  "esterkondensation": esterkondensationLab,
  "esterhydrolyse": esterhydrolyseLab,
  "peptidbindung": peptidbindungLab,

  // ─── Reaktionsgeschwindigkeit & Gleichgewicht (LB 7: ABU) ──────────────
  "stoffmenge-konzentration": stoffmengeKonzentrationLab,
  "reaktionsgeschwindigkeit": reaktionsgeschwindigkeitLab,
  "stosstheorie": stosstheorieLab,
  "gleichgewicht": gleichgewichtLab,
  "mwg-ester": mwgLab,
  "saeure-basen-konstanten": saeureBasenKonstantenLab,
  "ph-rechnung": phRechnungLab,
};

export function makeLab(kind: LabKind): LabDefinition {
  const lab = LAB_DEFINITIONS[kind];
  if (!lab) throw new Error(`Unbekanntes Labor ${kind}`);
  return lab;
}
