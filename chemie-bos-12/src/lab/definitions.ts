import {
  ELAIDIC_ACID,
  FATTY_ACIDS,
  acidConcentration,
  energyKj,
  energyShare,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabKind, LabValues } from "../model/types";
import { choice, goal, near, range, read } from "./kit";
import { atomkernLab, ausgleichenLab, elektrolyseLab, elektronenuebergangLab, ionengitterLab, ionenladungLab, kaestchenLab, salzformelLab, schalenLab } from "./labs-atoms";
import { alkoholLab, bindungLab, darstellungLab, dipolLab, epaLab, kwLab, loeslichkeitLab, nomenklaturLab, siedeLab, valenzstrichLab } from "./labs-molecules";
import { destillationLab, gasvolumenLab, indikatorLab, massloesungLab, neutralisationLab, oelfleckLab, springbrunnenLab, stoechioLab, stoffmengeLab } from "./labs-quant";
import { erdoelLab, esterhydrolyseLab, esterkondensationLab, funktionsgruppenLab, loesungsmittelOrganikLab, organikNomenklaturLab, peptidbindungLab } from "./labs-organik";
import { gleichgewichtLab, mwgLab, phRechnungLab, reaktionsgeschwindigkeitLab, saeureBasenKonstantenLab, stoffmengeKonzentrationLab, stosstheorieLab } from "./labs-gleichgewicht";
import { Plot, circle, infoBox, line, open, path, polyline, rect, text } from "./svg";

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
  "laborgeraete": {
    title: "Das richtige Laborgerät wählen",
    options: ["Messkolben", "Bürette", "Liebigkühler", "Vollpipette"],
    cases: [
      { name: "Du stellst genau 250,0 mL einer Maßlösung her.", observation: "Der Messkolben ist auf ein Volumen bis zur Eichmarke geeicht.", answer: 0 },
      { name: "Du tropfst Natronlauge zu und liest das verbrauchte Volumen ab.", observation: "Die Bürette hat eine feine Skala und einen Hahn zum tropfenweisen Zugeben.", answer: 1 },
      { name: "Die Dämpfe bei einer Destillation sollen wieder flüssig werden.", observation: "Im Liebigkühler fließt kaltes Wasser um das Innenrohr; der Dampf kondensiert.", answer: 2 },
      { name: "Du entnimmst genau 10,00 mL einer Probe für die Titration.", observation: "Die Vollpipette misst ein festes Volumen sehr genau ab.", answer: 3 },
    ],
  },
  "ionennachweis": {
    title: "Ionen in Wasser- und Bodenproben nachweisen",
    options: ["Chlorid-Ionen", "Sulfat-Ionen", "Natrium-Ionen", "Carbonat-Ionen"],
    cases: [
      {
        name: "Wasserprobe, angesäuert mit Salpetersäure, plus Silbernitrat-Lösung: weißer, käsiger Niederschlag.",
        observation: "Ag⁺ + Cl⁻ → AgCl. Silberchlorid ist schwer löslich und fällt aus.",
        answer: 0,
      },
      {
        name: "Wasserprobe plus Bariumchlorid-Lösung: weißer Niederschlag, der sich auch in Salzsäure nicht löst.",
        observation: "Ba²⁺ + SO₄²⁻ → BaSO₄. Bariumsulfat ist schwer löslich, auch in saurer Lösung.",
        answer: 1,
      },
      {
        name: "Salzprobe am Magnesiastäbchen in der Brennerflamme: intensiv gelbe Flamme.",
        observation: "Natrium-Ionen färben die Flamme gelb (Flammenfärbung).",
        answer: 2,
      },
      {
        name: "Bodenprobe plus Salzsäure: Ein Gas entweicht und trübt Kalkwasser.",
        observation: "CO₃²⁻ + 2 H₃O⁺ → CO₂ + 3 H₂O. Kohlenstoffdioxid trübt Kalkwasser.",
        answer: 3,
      },
    ],
  },
  "aciditaet": {
    title: "Acidität von Alkoholen und Carbonsäuren",
    options: [
      "sauer: Die Carboxygruppe gibt Protonen an Wasser ab.",
      "neutral: Die Hydroxygruppe des Alkohols gibt in Wasser praktisch keine Protonen ab.",
      "basisch: Die Hydroxygruppe gibt Hydroxid-Ionen ab.",
    ],
    cases: [
      { name: "Ethansäure-Lösung plus Universalindikator: orange bis rot.", observation: "Ethansäure-Moleküle geben Protonen an Wasser ab; es entstehen Oxonium-Ionen.", answer: 0 },
      { name: "Ethanol-Wasser-Gemisch plus Universalindikator: grün.", observation: "Ethanol ist kein Hydroxid: Die OH-Gruppe ist kovalent gebunden und gibt in Wasser praktisch weder Protonen noch Hydroxid-Ionen ab.", answer: 1 },
      { name: "Ein Ethanol-Wasser-Gemisch leitet den elektrischen Strom praktisch nicht.", observation: "Ohne Ionen keine Leitfähigkeit: Ethanol bildet in Wasser kaum Ionen.", answer: 1 },
      { name: "Magnesium in Ethansäure-Lösung: langsame Gasentwicklung.", observation: "Die Oxonium-Ionen der sauren Lösung reagieren mit dem unedlen Metall zu Wasserstoff.", answer: 0 },
    ],
  },
  "seife": {
    title: "Seifen herstellen und ihre Wirkung erklären",
    options: [
      "Kernseife: Natriumsalze der Fettsäuren, fest",
      "Schmierseife: Kaliumsalze der Fettsäuren, weich",
      "Emulsion: Seifen-Anionen umhüllen Fetttröpfchen",
    ],
    cases: [
      { name: "Kokosfett wird mit Natronlauge erhitzt (basische Esterhydrolyse).", observation: "Es entstehen Glycerin und Natriumsalze der Fettsäuren: feste Kernseife.", answer: 0 },
      { name: "Olivenöl wird mit Kalilauge erhitzt.", observation: "Es entstehen Glycerin und Kaliumsalze der Fettsäuren: weiche Schmierseife.", answer: 1 },
      { name: "Öl und Wasser werden mit etwas Seifenlösung geschüttelt; das Öl verteilt sich fein und setzt sich nicht mehr ab.", observation: "Die lipophilen Ketten der Seifen-Anionen ragen ins Öl, die hydrophilen Carboxylatgruppen ins Wasser: Micellen entstehen.", answer: 2 },
    ],
  },
  "denaturierung": {
    title: "Proteine denaturieren",
    options: [
      "Hitze denaturiert: Die Raumstruktur bricht zusammen.",
      "Säure denaturiert: Ladungen und Wasserstoffbrücken ändern sich.",
      "Schwermetall-Ionen denaturieren.",
      "keine Denaturierung",
    ],
    cases: [
      { name: "Ein Hühnerei wird gekocht; das Eiklar wird weiß und fest.", observation: "Hitze zerstört die Raumstruktur der Proteine; die Peptidbindungen bleiben erhalten. Der Vorgang ist nicht umkehrbar.", answer: 0 },
      { name: "Zitronensaft wird in Milch gegeben; die Milch flockt aus.", observation: "Oxonium-Ionen verändern Ladungen am Protein; Wasserstoffbrücken und Ionenbindungen in der Raumstruktur lösen sich.", answer: 1 },
      { name: "Eiklar-Lösung plus Kupfer(II)-sulfat-Lösung: Es bildet sich ein Niederschlag.", observation: "Schwermetall-Ionen binden an das Protein und zerstören seine Raumstruktur. Deshalb sind Schwermetalle für Lebewesen giftig.", answer: 2 },
      { name: "Eiklar wird bei 5 °C im Kühlschrank aufbewahrt.", observation: "Kälte verlangsamt Vorgänge, zerstört die Raumstruktur aber nicht.", answer: 3 },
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

// ─── Titration ───────────────────────────────────────────────────────────

interface TitrationSample {
  name: string;
  /** Volume at the equivalence point in mL, on the 0,1-mL grid of the slider. */
  equivalence: number;
}

interface TitrationSpec {
  kind: LabKind;
  title: string;
  intro: string;
  titrant: string;
  indicator: string;
  before: string;
  after: string;
  /** CSS class of the solution before and after the colour change. */
  beforeClass: string;
  afterClass: string;
  max: number;
  samples: TitrationSample[];
  result: (sample: number, volume: number) => string;
}

function titrationLab(spec: TitrationSpec): LabDefinition {
  const changed = (v: LabValues) => v.volume >= spec.samples[v.sample].equivalence - 1e-9;
  const atEndpoint = (v: LabValues, i: number) =>
    v.sample === i && v.volume >= spec.samples[i].equivalence - 1e-9 && v.volume <= spec.samples[i].equivalence + 0.1 + 1e-9;
  return {
    kind: spec.kind,
    title: spec.title,
    intro: spec.intro,
    params: [
      choice("sample", "Probe", spec.samples.map((s) => s.name)),
      range("volume", `Zugetropft: ${spec.titrant}`, 0, spec.max, 0, 0.1, "mL"),
    ],
    readouts: [
      read("colour", `Farbe mit ${spec.indicator}`, (v) => (changed(v) ? spec.after : spec.before)),
      read("result", "Auswertung mit diesem Volumen", (v) => spec.result(v.sample, v.volume)),
      read("hint", "Umschlagpunkt", (v) =>
        !changed(v)
          ? "noch nicht erreicht"
          : atEndpoint(v, v.sample)
            ? "erster bleibender Farbumschlag: hier ablesen"
            : "überschritten: der Wert ist zu groß",
      ),
    ],
    goals: spec.samples.map((sample, i) =>
      goal(`endpoint-${i}`, `${sample.name}: Stoppe genau beim ersten bleibenden Farbumschlag`, (v) => atEndpoint(v, i)),
    ),
    view: {
      render: (v) => {
        const filled = Math.min(1, v.volume / spec.max);
        const colourClass = changed(v) ? spec.afterClass : spec.beforeClass;
        return (
          open(spec.title) +
          // Bürette
          rect(116, 20, 26, 200, "lab-glass") +
          rect(118, 22 + 196 * filled, 22, 196 * (1 - filled), "lab-sol-clear") +
          [0, 1, 2, 3, 4, 5].map((i) => line(116, 22 + i * 39, 126, 22 + i * 39, "lab-guide")).join("") +
          path("M122 220 L129 246 L136 220", "lab-glass") +
          text(150, 40, spec.titrant, "lab-text-small", "start") +
          // Kolben
          path("M104 262 L154 262 L196 324 L62 324 Z", colourClass) +
          path("M104 252 L104 262 L62 324 L196 324 L154 262 L154 252", "lab-glass") +
          text(129, 316, spec.indicator, "lab-text-small", "middle") +
          // Skala des Volumens
          rect(236, 70, 250, 22, "lab-box", 'rx="11"') +
          rect(236, 70, 250 * filled, 22, "lab-fill-a", 'rx="11"') +
          text(361, 60, `V = ${fmt(v.volume, 1)} mL`, "lab-text", "middle") +
          infoBox(246, 140, [
            [spec.samples[v.sample].name, "lab-text"],
            [`Farbe: ${changed(v) ? spec.after : spec.before}`, changed(v) ? "lab-text-ok" : "lab-text-small"],
            [spec.result(v.sample, v.volume), "lab-text-small"],
          ]) +
          "</svg>"
        );
      },
    },
  };
}


const TITRATION_SAMPLES = [
  { name: "10,0 mL Salzsäure (c unbekannt)", equivalence: 12.4, protons: 1, volume: 10 },
  { name: "10,0 mL Schwefelsäure (Labor)", equivalence: 9.6, protons: 2, volume: 10 },
  { name: "20,0 mL Abfall (Salzsäure)", equivalence: 15.0, protons: 1, volume: 20 },
];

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

const ELUENTS = [
  { name: "Petroleumbenzin (unpolar)", rf: [0.85, 0.06, 0.04, 0.02] },
  { name: "Petroleumbenzin mit etwas Aceton", rf: [0.93, 0.55, 0.42, 0.25] },
  { name: "Ethanol (polar)", rf: [0.96, 0.93, 0.91, 0.89] },
];
const PIGMENTS = [
  { name: "Carotine", cls: "lab-flame-orange" },
  { name: "Chlorophyll a", cls: "lab-ind-green" },
  { name: "Chlorophyll b", cls: "lab-leaf" },
  { name: "Xanthophylle", cls: "lab-dye-yellow" },
];
const FRONT_SPEED = 0.8;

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
  "schmier-loesemittel": makeExperimentLab("schmier-loesemittel", "Wähle eine Aufgabe, entscheide, welche Teilcheneigenschaft den Stoff dafür geeignet macht, und starte den Check."),

  // ─── Stöchiometrie ─────────────────────────────────────────────────────
  "stoffmenge": stoffmengeLab,
  "gasvolumen": gasvolumenLab,
  "stoechiometrie": stoechioLab,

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

  "seife": makeExperimentLab("seife", "Wähle einen Versuch zur Seife, sage das Ergebnis voraus und starte den Check."),
  "denaturierung": makeExperimentLab("denaturierung", "Wähle einen Versuch mit Eiweiß, sage voraus, ob und wodurch es denaturiert, und starte den Check."),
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

  // ─── Chemisches Praktikum (Hilfslabore) ────────────────────────────────
  "laborgeraete": makeExperimentLab("laborgeraete", "Wähle eine Aufgabe im Labor und das passende Gerät."),
  "oelfleck": oelfleckLab,
  "ionennachweis": makeExperimentLab("ionennachweis", "Wähle eine Probe, sage voraus, welches Ion der Versuch nachweist, und starte den Check."),
  "destillation": destillationLab,
  "blattfarbstoffe": {
    kind: "blattfarbstoffe",
    title: "Dünnschichtchromatografie von Blattfarbstoffen",
    intro:
      "Ein Extrakt aus Spinatblättern (gewonnen mit einem organischen Lösungsmittel) liegt als Fleck auf der Startlinie einer Kieselgel-Platte (polare stationäre Phase). Wähle das Fließmittel und lass die Front wandern.",
    params: [
      choice("eluent", "Fließmittel (mobile Phase)", ELUENTS.map((e) => e.name), 0),
      range("minutes", "Laufzeit", 0, 10, 0, 1, "min"),
    ],
    readouts: [
      read("front", "Laufstrecke der Front", (v) => FRONT_SPEED * v.minutes, "cm", 1),
      read("spots", "Getrennte Flecken", (v) => {
        if (v.minutes === 0) return "noch kein Lauf";
        const rf = ELUENTS[v.eluent].rf;
        const distinct = rf.filter((x, i) => rf.every((y, k) => k === i || Math.abs(x - y) >= 0.1)).length;
        return `${distinct} von 4 deutlich getrennt`;
      }),
      read("order", "Reihenfolge von oben", (v) => (v.minutes === 0 ? "–" : "Carotine (orange), Chlorophyll a (blaugrün), Chlorophyll b (gelbgrün), Xanthophylle (gelb)")),
      read("why", "Erklärung", (v) => {
        const rf = ELUENTS[v.eluent].rf;
        if (FRONT_SPEED * v.minutes < 4) return "Front noch zu kurz für eine Auswertung";
        if (rf[1] < 0.2) return "Fließmittel zu unpolar: Nur die unpolaren Carotine wandern.";
        if (rf[3] > 0.85) return "Fließmittel zu polar: Alle Farbstoffe laufen mit der Front.";
        return "Unpolare Farbstoffe wandern weit, polare haften stärker am Kieselgel.";
      }),
    ],
    goals: [
      goal("g-sep", "Trenne alle vier Farbstoffe: Front mindestens 6 cm, Rf-Abstände mindestens 0,1", (v) => {
        const rf = ELUENTS[v.eluent].rf;
        return FRONT_SPEED * v.minutes >= 6 - 1e-9 && rf.every((x, i) => i === 0 || rf[i - 1] - x >= 0.1);
      }),
      goal("g-polar", "Zeige ein zu polares Fließmittel: Front mindestens 4 cm", (v) => v.eluent === 2 && FRONT_SPEED * v.minutes >= 4 - 1e-9),
      goal("g-unpolar", "Zeige ein zu unpolares Fließmittel: Front mindestens 4 cm", (v) => v.eluent === 0 && FRONT_SPEED * v.minutes >= 4 - 1e-9),
    ],
    view: {
      render: (v) => {
        const start = 290;
        const scale = 28; // px per cm
        const front = FRONT_SPEED * v.minutes;
        const rf = ELUENTS[v.eluent].rf;
        return (
          open("Dünnschichtplatte mit Blattfarbstoffen") +
          rect(170, 40, 140, 280, "lab-paper", 'rx="6"') +
          line(170, start, 310, start, "lab-guide") +
          text(318, start + 4, "Start", "lab-text-small") +
          (front > 0 ? line(170, start - front * scale, 310, start - front * scale, "lab-side-b") + text(318, start - front * scale + 4, `Front ${fmt(front, 1)} cm`, "lab-text-small") : "") +
          PIGMENTS.map((pigment, i) => circle(240, start - rf[i] * front * scale, 9, pigment.cls)).join("") +
          infoBox(20, 60, [["Rf = Fleck ÷ Front", "lab-text"]]) +
          PIGMENTS.map((pigment, i) => circle(28, 92 + i * 24, 7, pigment.cls) + text(42, 97 + i * 24, pigment.name, "lab-text-small")).join("") +
          "</svg>"
        );
      },
    },
  },

  "massloesung": massloesungLab,
  "titration-bos": titrationLab({
    kind: "titration-bos",
    title: "Neutralisationstitration mit Natronlauge",
    intro: "Lass Natronlauge (c = 0,10 mol/L) aus der Bürette zur sauren Probe tropfen. Phenolphthalein schlägt nach dem Äquivalenzpunkt nach Rosa um. Aus dem Verbrauch folgt die Konzentration der Säure.",
    titrant: "NaOH(aq), 0,10 mol/L",
    indicator: "Phenolphthalein",
    before: "farblos",
    after: "rosa",
    beforeClass: "lab-sol-clear",
    afterClass: "lab-ind-pink",
    max: 20,
    samples: TITRATION_SAMPLES,
    result: (sample, volume) => {
      const s = TITRATION_SAMPLES[sample];
      return `c(Säure) = 0,10 · ${fmt(volume, 1)} / (${s.protons} · ${fmt(s.volume, 1)}) = ${fmt(acidConcentration(0.1, volume, s.protons, s.volume), 3)} mol/L`;
    },
  }),
  "aciditaet": makeExperimentLab("aciditaet", "Wähle einen Versuch mit Ethanol oder Ethansäure, sage das Ergebnis voraus und starte den Check."),
};

export function makeLab(kind: LabKind): LabDefinition {
  const lab = LAB_DEFINITIONS[kind];
  if (!lab) throw new Error(`Unbekanntes Labor ${kind}`);
  return lab;
}
