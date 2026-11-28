import {
  ALKANE_NAMES,
  alkaneCombustion,
  alkaneFormula,
  alkaneMolarMass,
  ANIONS,
  AVOGADRO_E23,
  BALANCES,
  binaryMoleculeFormula,
  binaryNonmetalName,
  BOND_REACTIONS,
  C_WATER,
  CALORIMETER_SETUPS,
  calorimeterDeltaT,
  CATIONS,
  co2ForEnergy,
  CONTENT_SAMPLES,
  detectedSpecies,
  displayMass,
  EQUATION_REACTIONS,
  ETHANOL_HEAT_KJ_PER_G,
  FUELS,
  fmtSigned,
  fmtTemp,
  GAS_REACTIONS,
  gasReactionResult,
  heatingCurveTemp,
  INDICATOR_SAMPLES,
  indicatorGroup,
  ION_REAGENTS,
  ION_SAMPLES,
  ION_TABLE,
  ionLabel,
  lindeFractionation,
  MASS_SPEC_SAMPLES,
  massFractionPercent,
  mixtureKind,
  molarMassFromParticleMassE24,
  NONMETAL_PAIRS,
  PARTICLE_SPECIES,
  PHASE_SUBSTANCES,
  PHASES,
  PSE,
  saltFormula,
  saltFormulaCounts,
  saltName,
  saltRatio,
  SEPARATION_METHODS,
  SEPARATION_MIXTURES,
  STOICH_REACTIONS,
  SUBSTANCES,
  stateOfMatter,
  VM_NORM,
  WEIGH_GASES,
  weighedGasMass,
  weighedRatio,
} from "../chemistry/model";
import { fmt, round } from "../exercises/format";
import type {
  ChoiceParam,
  LabDefinition,
  LabGoal,
  LabKind,
  LabParam,
  LabReadout,
  RangeParam,
} from "../model/types";

const choice = (key: string, label: string, labels: readonly string[], value = 0): ChoiceParam => ({
  type: "choice",
  key,
  label,
  options: labels.map((text, index) => ({ value: index, label: text })),
  value,
});

const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  value: number,
  step = 1,
  unit = "",
): RangeParam => ({
  type: "range",
  key,
  label,
  min,
  max,
  value,
  step,
  unit,
  digits: step < 1 ? (step < 0.1 ? 2 : 1) : 0,
});

const read = (
  key: string,
  label: string,
  compute: LabReadout["compute"],
  unit = "",
  digits = 2,
): LabReadout => ({ key, label, compute, unit, digits, emphasis: true });

const goal = (id: string, text: string, check: LabGoal["check"]): LabGoal => ({ id, text, check });

const lab = (
  kind: LabKind,
  title: string,
  intro: string,
  params: LabParam[],
  readouts: LabReadout[],
  goals: LabGoal[],
  actions?: LabDefinition["actions"],
): LabDefinition => ({ kind, title, intro, params, readouts, goals, actions });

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

/** The observation is revealed only after the learner makes a prediction and runs the model. */
export const EXPERIMENTS: Partial<Record<LabKind, Experiment>> = {
  ghs: {
    title: "Gefahrstoffe sicher handhaben",
    options: [
      "Schutzbrille und Schutzhandschuhe tragen, Spritzer vermeiden",
      "Nur im Abzug arbeiten, Dämpfe niemals einatmen",
      "Von offenen Flammen, Funken und heißen Flächen fernhalten",
      "Nicht in den Ausguss: getrennt im Sammelbehälter entsorgen",
    ],
    cases: [
      {
        name: "Brennspiritus (Ethanol) mit Piktogramm Flamme (GHS02)",
        observation:
          "GHS02 kennzeichnet entzündbare Flüssigkeiten und Dämpfe. Brenner in der Nähe ausschalten, Gefäß verschlossen halten.",
        answer: 2,
      },
      {
        name: "Rohrreiniger (Natriumhydroxid) mit Piktogramm Ätzwirkung (GHS05)",
        observation:
          "GHS05 warnt vor schweren Verätzungen von Haut und Augen. Schutzbrille und Handschuhe sind Pflicht.",
        answer: 0,
      },
      {
        name: "Giftiges Gas mit Piktogramm Totenkopf (GHS06)",
        observation:
          "GHS06 kennzeichnet akut giftige Stoffe. Solche Versuche führt nur die Lehrkraft im eingeschalteten Abzug durch.",
        answer: 1,
      },
      {
        name: "Kupfer(II)-sulfat-Lösung mit Piktogramm Umwelt (GHS09)",
        observation:
          "GHS09 warnt vor Gewässergefährdung. Reste gehören in den Sammelbehälter für Schwermetallsalze, nie in den Ausguss.",
        answer: 3,
      },
    ],
  },
  erkenntnisweg: {
    title: "Naturwissenschaftlicher Erkenntnisweg",
    options: [
      "Prüfbare Hypothese",
      "Variablenkontrolle: eine Größe ändern, die anderen konstant halten",
      "Blindprobe als Vergleich",
      "Beobachtung (beschreibend)",
      "Deutung (erklärend)",
      "Mit chemischen Methoden nicht zu beantworten",
    ],
    cases: [
      {
        name: "„Wenn das Wasser wärmer ist, löst sich Zucker schneller.“",
        observation:
          "Eine prüfbare Hypothese: eine begründete Wenn-dann-Vermutung, die ein Experiment bestätigen oder widerlegen kann.",
        answer: 0,
      },
      {
        name: "Beide Gläser: 100 ml Wasser, 5 g Zucker, gleiches Rühren – nur die Temperatur ist verschieden.",
        observation:
          "Variablenkontrolle: Die Temperatur ist die unabhängige Variable, die Lösezeit die abhängige; alles andere bleibt gleich.",
        answer: 1,
      },
      {
        name: "Kalkwasser wird zusätzlich mit gewöhnlicher Raumluft statt mit Atemluft geprüft.",
        observation:
          "Negative Blindprobe: Sie zeigt, wie das Kalkwasser ohne viel Kohlenstoffdioxid aussieht, und sichert das Ergebnis ab.",
        answer: 2,
      },
      {
        name: "„Das Kalkwasser trübt sich nach 20 s weiß.“",
        observation:
          "Beobachtung: Sie beschreibt nur, was man sieht oder misst, ohne Erklärung.",
        answer: 3,
      },
      {
        name: "„Die Ausatemluft enthält mehr Kohlenstoffdioxid als die Raumluft.“",
        observation:
          "Deutung: Sie erklärt die Beobachtung mit Fachwissen und beantwortet die Fragestellung.",
        answer: 4,
      },
      {
        name: "„Ist Gold schöner als Silber?“",
        observation:
          "Eine Geschmacksfrage: Schönheit lässt sich nicht messen. Messbar wären Dichte, Glanz oder Schmelztemperatur.",
        answer: 5,
      },
    ],
  },
  quellencheck: {
    title: "Quellen auswerten und bewerten",
    options: [
      "Verlässliche Fachquelle: Aussage übernehmen und Quelle angeben",
      "Darstellung beeinflusst die Meinung: Achsen und Ausschnitt prüfen",
      "Fachlich falsche Werbeaussage: Begriffe prüfen",
      "Bewertungsfrage: Pro und Kontra nach Kriterien abwägen",
    ],
    cases: [
      {
        name: "Tabelle im Schulbuch: Ethanol siedet bei 78 °C, Wasser bei 100 °C.",
        observation:
          "Ein geprüftes Schulbuch ist eine verlässliche Quelle für Kenneigenschaften. Du übernimmst die Werte und nennst die Quelle.",
        answer: 0,
      },
      {
        name: "Säulendiagramm einer Werbung: Die y-Achse beginnt erst bei 95 %.",
        observation:
          "Der abgeschnittene Achsenbeginn lässt kleine Unterschiede riesig aussehen. Lies die Zahlenwerte, nicht die Säulenhöhe.",
        answer: 1,
      },
      {
        name: "Etikett: „Unser Shampoo ist völlig chemiefrei.“",
        observation:
          "Jeder Stoff ist eine Chemikalie, auch Wasser. Die Aussage ist fachlich falsch und soll nur ein gutes Gefühl erzeugen.",
        answer: 2,
      },
      {
        name: "Diskussion: Sollen Autos mehr Bioethanol statt Benzin tanken?",
        observation:
          "Hier gibt es keine reine Faktenantwort. Du vergleichst Argumente nach ökologischen, ökonomischen und sozialen Kriterien.",
        answer: 3,
      },
    ],
  },
  nachweise: {
    title: "Gasnachweise im Labor",
    options: [
      "Sauerstoff (Glimmspanprobe positiv)",
      "Wasserstoff (Knallgasprobe positiv)",
      "Kohlenstoffdioxid (Kalkwasserprobe positiv)",
      "Keines der drei Gase nachgewiesen",
    ],
    cases: [
      {
        name: "Ein glimmender Holzspan leuchtet im Reagenzglas sofort hell auf.",
        observation:
          "Positive Glimmspanprobe: Sauerstoff fördert die Verbrennung, der glimmende Span flammt auf.",
        answer: 0,
      },
      {
        name: "Das aufgefangene Gas verbrennt an der Flamme mit pfeifendem Geräusch.",
        observation:
          "Positive Knallgasprobe: Wasserstoff reagiert mit dem Sauerstoff der Luft schlagartig zu Wasser.",
        answer: 1,
      },
      {
        name: "Beim Einleiten des Gases trübt sich klares Kalkwasser milchig weiß.",
        observation:
          "Positive Kalkwasserprobe: Kohlenstoffdioxid bildet mit Kalkwasser einen weißen Niederschlag.",
        answer: 2,
      },
      {
        name: "Der glimmende Span erlischt, Kalkwasser bleibt klar, kein Geräusch an der Flamme.",
        observation:
          "Alle drei Proben sind negativ. Das Gas könnte zum Beispiel Stickstoff sein; für ihn kennst du keinen einfachen Nachweis.",
        answer: 3,
      },
    ],
  },
  reaktionsmerkmale: {
    title: "Chemische Reaktion oder physikalischer Vorgang?",
    options: [
      "Physikalischer Vorgang: dieselben Stoffe in anderer Form",
      "Chemische Reaktion, Energie wird an die Umgebung abgegeben (exotherm)",
      "Chemische Reaktion, Energie wird aus der Umgebung aufgenommen (endotherm)",
    ],
    cases: [
      {
        name: "Kerzenwachs schmilzt in einer warmen Schale.",
        observation:
          "Physikalischer Vorgang: Das flüssige Wachs erstarrt beim Abkühlen wieder zum selben Stoff.",
        answer: 0,
      },
      {
        name: "Ein Magnesiumband verbrennt mit grellweißem Licht zu weißem Pulver.",
        observation:
          "Chemische Reaktion: Magnesium und Sauerstoff verschwinden, Magnesiumoxid entsteht; Licht und Wärme werden frei.",
        answer: 1,
      },
      {
        name: "Natron und Zitronensäure schäumen in Wasser auf, das Glas fühlt sich kalt an.",
        observation:
          "Chemische Reaktion: Ein neues Gas (Kohlenstoffdioxid) entsteht, die Mischung nimmt Wärme aus der Umgebung auf.",
        answer: 2,
      },
      {
        name: "Zucker löst sich in Tee und ist danach nicht mehr zu sehen.",
        observation:
          "Physikalischer Vorgang: Der Zucker ist noch da (der Tee schmeckt süß); beim Eindampfen bleibt er zurück.",
        answer: 0,
      },
      {
        name: "Kupfer und Schwefel glühen nach dem Zünden weiter; es entsteht ein schwarzer, spröder Stoff.",
        observation:
          "Chemische Reaktion: Kupfersulfid hat ganz andere Eigenschaften als die Ausgangsstoffe; das Weiterglühen zeigt Energieabgabe.",
        answer: 1,
      },
    ],
  },
};

function experimentLab(kind: LabKind): LabDefinition {
  const exp = EXPERIMENTS[kind];
  if (!exp) throw new Error(`Unknown experiment ${kind}`);
  return lab(
    kind,
    exp.title,
    "Wähle einen Fall, stelle zuerst deine Vermutung auf und starte dann den Modellversuch.",
    [
      choice(
        "case",
        "Versuchsfall",
        exp.cases.map((c, i) => `Fall ${i + 1}: ${c.name.length > 46 ? `${c.name.slice(0, 44)}…` : c.name}`),
      ),
      choice("prediction", "Deine Vermutung", ["— zuerst Vermutung wählen —", ...exp.options], 0),
      { type: "state", key: "observed", value: 0, resetOnChange: true },
    ],
    [
      read("caseText", "Untersuchter Fall", (v) => exp.cases[v.case].name),
      read("status", "Auswertung", (v) => {
        if (!v.observed) return "Vermutung wählen und auf „Modellversuch starten“ klicken";
        const ok = v.prediction - 1 === exp.cases[v.case].answer;
        return `${ok ? "Bestätigt" : "Überprüfen"}: ${exp.cases[v.case].observation}`;
      }),
    ],
    exp.cases.map((c, idx) =>
      goal(
        `case-${idx}`,
        `Fall ${idx + 1} richtig vorhersagen und im Modellversuch prüfen`,
        (v) => v.case === idx && v.observed === 1 && v.prediction - 1 === c.answer,
      ),
    ),
    [
      {
        id: "run",
        label: "▶ Modellversuch starten",
        apply: (v) => (v.prediction > 0 ? { ...v, observed: 1 } : v),
      },
    ],
  );
}

/** Test helper returning the exact state after predicting and running case `index`. */
export function experimentWitness(kind: LabKind, index: number) {
  const exp = EXPERIMENTS[kind];
  if (!exp) throw new Error(`Not an experiment lab: ${kind}`);
  return { case: index, prediction: exp.cases[index].answer + 1, observed: 1 };
}

/** Phenomena and models of the model test bench; `fits[p]` lists the models that explain phenomenon p. */
export const MODEL_BENCH = {
  phenomena: [
    "Duft verteilt sich von selbst im Zimmer",
    "Bei einer Reaktion im geschlossenen Gefäß bleibt die Masse gleich",
    "Ein Kupferdraht leitet elektrischen Strom und lässt sich biegen",
    "Fast alle α-Teilchen durchdringen eine dünne Goldfolie",
  ],
  models: [
    "Teilchenmodell (gleiche Kugeln in Bewegung)",
    "Daltonsches Atommodell (verschiedene Atomarten)",
    "Elektronengasmodell (Atomrümpfe und frei bewegliche Elektronen)",
    "Kern-Hülle-Modell (Kern mit Protonen und Neutronen, Hülle mit Elektronen)",
  ],
  fits: [
    [0, 1, 2, 3],
    [1, 2, 3],
    [2, 3],
    [3],
  ] as number[][],
  limits: [
    "Ohne Teilchen in Eigenbewegung bliebe die Ausbreitung des Dufts unerklärt.",
    "Gleiche Kugeln ohne Atomarten erklären nicht, warum aus Stoffen neue Stoffe werden.",
    "Daltons ungeladene, massive Kugeln erklären keine beweglichen Ladungsträger im Metall.",
    "Massive Kugeln würden alle α-Teilchen aufhalten – Atome müssen fast leer sein.",
  ],
};

export function makeLab(kind: LabKind): LabDefinition {
  if (EXPERIMENTS[kind]) return experimentLab(kind);

  switch (kind) {
    case "modellgrenzen": {
      const { phenomena, models, fits, limits } = MODEL_BENCH;
      return lab(
        kind,
        "Modellprüfstand: Aussagekraft und Grenzen",
        "Wähle ein Phänomen und ein Modell. Prüfe, ob das Modell das Phänomen erklärt – und welches das einfachste geeignete Modell ist.",
        [choice("phenomenon", "Phänomen", phenomena, 3), choice("model", "Modell", models, 0)],
        [
          read("fit", "Eignung", (v) => {
            const ok = fits[v.phenomenon].includes(v.model);
            if (!ok) return "Grenze erreicht: Dieses Modell erklärt das Phänomen nicht.";
            return v.model === fits[v.phenomenon][0]
              ? "Passt: Das ist das einfachste Modell, das das Phänomen erklärt."
              : "Passt, aber ein einfacheres Modell reicht hier schon aus.";
          }),
          read("limit", "Warum das einfachere Modell scheitert", (v) => limits[v.phenomenon]),
        ],
        [
          goal("mg-1", "Erkläre die Duftausbreitung mit dem einfachsten passenden Modell", (v) => v.phenomenon === 0 && v.model === 0),
          goal("mg-2", "Erkläre die Massenerhaltung mit dem Daltonschen Atommodell", (v) => v.phenomenon === 1 && v.model === 1),
          goal("mg-3", "Finde das einfachste Modell für den biegsamen, leitenden Kupferdraht", (v) => v.phenomenon === 2 && v.model === 2),
          goal("mg-4", "Erkläre den Streuversuch mit dem Kern-Hülle-Modell", (v) => v.phenomenon === 3 && v.model === 3),
        ],
      );
    }

    case "kenngroessen":
      return lab(
        kind,
        "Stoffe an ihren Kenneigenschaften erkennen",
        "Wähle eine Stoffprobe und verändere das Volumen V (auch durch Ziehen im Messzylinder). Die Masse ändert sich, die Kenneigenschaften nicht.",
        [
          choice("sample", "Stoffprobe", SUBSTANCES.map((s) => `${s.name} (${s.formula})`), 0),
          range("vol", "Volumen V", 10, 50, 10, 5, "cm³"),
        ],
        [
          read("mass", "Masse m", (v) => round(SUBSTANCES[v.sample].density * v.vol, 1), "g", 1),
          read("density", "Dichte ρ = m / V", (v) => SUBSTANCES[v.sample].density, "g/cm³", 2),
          read("temps", "Schmelz- / Siedetemperatur", (v) => `${fmtTemp(SUBSTANCES[v.sample].mp)} / ${fmtTemp(SUBSTANCES[v.sample].bp)}`),
          read("more", "Weitere Eigenschaften", (v) => {
            const s = SUBSTANCES[v.sample];
            return `Löslichkeit in Wasser: ${s.solubleInWater} · ${s.magnetic ? "vom Magneten angezogen" : "nicht magnetisch"}`;
          }),
        ],
        [
          goal("kg-1", "Bestimme an Aluminium bei V = 30 cm³ die Masse 81 g (ρ bleibt 2,70 g/cm³)", (v) => v.sample === 0 && v.vol === 30),
          goal("kg-2", "Finde den Stoff, der vom Magneten angezogen wird, bei V ≥ 20 cm³", (v) => v.sample === 1 && v.vol >= 20),
          goal("kg-3", "Unterscheide Ethanol von Wasser über Dichte und Siedetemperatur", (v) => v.sample === 5),
        ],
      );

    case "siedekurve":
      return lab(
        kind,
        "Siedetemperatur messen: Reinstoff oder Gemisch?",
        "Erhitze reines Wasser oder eine Salzlösung und ziehe den Messpunkt entlang der Zeitachse. Ein Reinstoff zeigt einen Haltepunkt.",
        [
          range("salt", "Massenanteil Kochsalz w", 0, 20, 0, 5, "%"),
          range("time", "Erhitzungsdauer t", 0, 12, 0, 1, "min"),
        ],
        [
          read("temp", "Temperatur ϑ", (v) => heatingCurveTemp(v.salt, v.time), "°C", 1),
          read("kind", "Probe", (v) => (v.salt === 0 ? "Reinstoff Wasser" : `Lösung mit w = ${v.salt} % Kochsalz (Gemisch)`)),
          read("boiling", "Verlauf beim Sieden", (v) => {
            if (v.time < 6) return "Erwärmen: Temperatur steigt";
            return v.salt === 0
              ? "Haltepunkt: konstante Siedetemperatur 100 °C"
              : `Siedebereich: Temperatur steigt weiter (${fmt(heatingCurveTemp(v.salt, v.time), 1)} °C)`;
          }),
        ],
        [
          goal("sk-1", "Miss bei reinem Wasser ab Minute 8 die konstante Siedetemperatur 100 °C", (v) => v.salt === 0 && v.time >= 8),
          goal("sk-2", "Zeige bei 10 % Salzlösung ab Minute 7 den Siedebeginn über 100 °C", (v) => v.salt === 10 && v.time >= 7),
          goal("sk-3", "Verfolge bei 20 % Salzlösung bis Minute 12 den steigenden Siedebereich", (v) => v.salt === 20 && v.time === 12),
        ],
      );

    case "teilchenmodell":
      return lab(
        kind,
        "Teilchenmodell und Aggregatzustände",
        "Verändere die Temperatur ϑ am Thermometer und beobachte Anordnung, Abstand und Bewegung der Teilchen.",
        [
          choice("substance", "Stoff", PHASE_SUBSTANCES.map((s) => `${s.name} (${s.formula})`), 0),
          range("temp", "Temperatur ϑ", -100, 140, 20, 20, "°C"),
        ],
        [
          read("state", "Aggregatzustand", (v) => stateOfMatter(PHASE_SUBSTANCES[v.substance], v.temp)),
          read("motion", "Teilchenebene", (v) => {
            const st = stateOfMatter(PHASE_SUBSTANCES[v.substance], v.temp);
            if (st === "fest") return "Feste Plätze, kleiner Abstand, Schwingen am Platz";
            if (st === "flüssig") return "Kleiner Abstand, Teilchen gleiten aneinander vorbei";
            return "Große Abstände, schnelle Bewegung im ganzen Raum";
          }),
          read("transition", "Kenneigenschaften", (v) =>
            PHASE_SUBSTANCES[v.substance].sublimates
              ? `Sublimiert bei Normdruck bei ${fmtTemp(PHASE_SUBSTANCES[v.substance].mp, 1)}`
              : `Schmelztemperatur ${fmtTemp(PHASE_SUBSTANCES[v.substance].mp)}, Siedetemperatur ${fmtTemp(PHASE_SUBSTANCES[v.substance].bp)}`,
          ),
        ],
        [
          goal("tm-1", "Lass Wasser unter 0 °C erstarren und betrachte die feste Anordnung", (v) => v.substance === 0 && v.temp <= -20),
          goal("tm-2", "Verdampfe Wasser über 100 °C: Teilchen bewegen sich frei", (v) => v.substance === 0 && v.temp >= 120),
          goal("tm-3", "Erhitze Iod auf 120 °C: Es geht direkt vom festen in den gasförmigen Zustand über", (v) => v.substance === 2 && v.temp >= 120),
        ],
      );

    case "gemischarten":
      return lab(
        kind,
        "Gemischarten-Baukasten",
        "Stelle ein, welcher Stoff in welchem verteilt ist und ob die Teilchen einheitlich gemischt sind. Das Labor nennt die Gemischart.",
        [
          choice("dispersed", "Verteilter Stoff ist", PHASES, 0),
          choice("medium", "… verteilt in einem Stoff, der ist", PHASES, 0),
          choice("homogeneous", "Erscheinungsbild", ["heterogen: Bestandteile erkennbar", "homogen: einheitlich, auch unter dem Mikroskop"], 0),
        ],
        [
          read("name", "Gemischart", (v) => {
            const kind = mixtureKind(PHASES[v.dispersed], PHASES[v.medium], v.homogeneous === 1);
            if (kind) return `${kind.name} (${kind.homogeneous ? "homogen" : "heterogen"})`;
            if (v.dispersed === 2 && v.medium === 2) return "Gase mischen sich immer homogen – stelle „homogen“ ein";
            return "Diese Kombination hat keinen eigenen Namen im Lehrplan";
          }),
          read("example", "Beispiel aus dem Alltag", (v) => mixtureKind(PHASES[v.dispersed], PHASES[v.medium], v.homogeneous === 1)?.example ?? "–"),
        ],
        [
          goal("ga-1", "Baue eine Emulsion wie Milch", (v) => v.dispersed === 1 && v.medium === 1 && v.homogeneous === 0),
          goal("ga-2", "Baue Rauch: fester Stoff fein verteilt in einem Gas", (v) => v.dispersed === 0 && v.medium === 2 && v.homogeneous === 0),
          goal("ga-3", "Baue eine Legierung wie Messing", (v) => v.dispersed === 0 && v.medium === 0 && v.homogeneous === 1),
          goal("ga-4", "Baue einen Schaum aus Gas in einer Flüssigkeit", (v) => v.dispersed === 2 && v.medium === 1 && v.homogeneous === 0),
        ],
      );

    case "trennwerkstatt":
      return lab(
        kind,
        "Trennwerkstatt: Gemisch und Trennverfahren",
        "Ordne jedem Gemisch das Verfahren zu, das genau den passenden Unterschied der Stoffeigenschaften nutzt.",
        [
          choice("mixture", "Stoffgemisch", SEPARATION_MIXTURES.map((m) => m.name), 0),
          choice("method", "Trennverfahren", SEPARATION_METHODS.map((m) => `${m.name} (${m.principle})`), 2),
        ],
        [
          read("match", "Trennwirkung", (v) =>
            SEPARATION_MIXTURES[v.mixture].method === v.method
              ? `Gelungen: ${SEPARATION_METHODS[v.method].name} nutzt die passende Stoffeigenschaft.`
              : SEPARATION_MIXTURES[v.mixture].wrong,
          ),
          read("fractions", "Ergebnis", (v) =>
            SEPARATION_MIXTURES[v.mixture].method === v.method ? SEPARATION_MIXTURES[v.mixture].fractions : "keine saubere Trennung",
          ),
        ],
        [
          goal("tw-1", "Trenne Ethanol und Wasser durch Destillation", (v) => v.mixture === 2 && v.method === 2),
          goal("tw-2", "Trenne die Farbstoffe der Filzstiftfarbe durch Papierchromatographie", (v) => v.mixture === 3 && v.method === 3),
          goal("tw-3", "Gewinne die Aromastoffe aus Teeblättern durch Extraktion", (v) => v.mixture === 4 && v.method === 4),
        ],
      );

    case "linde":
      return lab(
        kind,
        "Gasverflüssigung nach dem Linde-Verfahren",
        "Verdichte, kühle und entspanne die gereinigte Luft immer wieder. Erst wenn sie flüssig ist, kannst du sie in der Kolonne trennen.",
        [
          choice("preclean", "Vorreinigung", ["Ungereinigt (enthält Wasserdampf und CO₂)", "Getrocknet und CO₂-frei"], 0),
          range("cycles", "Durchläufe: verdichten → kühlen → entspannen", 0, 6, 0, 1, ""),
          { ...range("temp", "Temperatur in der Trennkolonne ϑ", -205, -175, -205, 3, "°C"), showIf: (v) => v.cycles === 6 && v.preclean === 1 },
        ],
        [
          read("air", "Zustand der Luft", (v) => {
            if (v.preclean === 0 && v.cycles >= 2) return "Störung: Eis und festes CO₂ verstopfen die Rohre!";
            if (v.cycles < 6) return `Gas, nach dem Entspannen ${fmtTemp(lindeAirTemp(v.cycles))} (Modellwerte)`;
            return v.preclean === 1 ? "Flüssige Luft unter −194 °C gesammelt" : "Störung: Eis und festes CO₂ verstopfen die Rohre!";
          }),
          read("states", "Trennkolonne N₂ / Ar / O₂", (v) => {
            if (!(v.cycles === 6 && v.preclean === 1)) return "noch keine flüssige Luft";
            const f = lindeFractionation(v.temp);
            return `${f.summary} (N₂ ${fmtTemp(-196)}, Ar ${fmtTemp(-186)}, O₂ ${fmtTemp(-183)})`;
          }),
        ],
        [
          goal("li-1", "Reinige die Luft und verflüssige sie mit 6 Durchläufen", (v) => v.preclean === 1 && v.cycles === 6),
          goal("li-2", "Stelle die Kolonne zwischen −193 °C und −187 °C ein: nur Stickstoff siedet ab", (v) => v.preclean === 1 && v.cycles === 6 && v.temp >= -193 && v.temp <= -187),
          goal("li-3", "Gewinne bei −184 °C flüssigen Sauerstoff im unteren Teil der Kolonne", (v) => v.preclean === 1 && v.cycles === 6 && v.temp === -184),
        ],
      );

    case "gehalt":
      return lab(
        kind,
        "Gehalt bestimmen durch Eindampfen",
        "Wiege eine Probe der Lösung ab, dampfe das Wasser ein und wiege den Rückstand. Die Waage bestimmt, wie zuverlässig dein Ergebnis ist.",
        [
          choice("sample", "Probe", CONTENT_SAMPLES.map((s) => s.name), 0),
          range("mass", "Masse der Probe m(Lösung)", 10, 100, 10, 10, "g"),
          choice("balance", "Waage", BALANCES.map((b) => b.name), 1),
        ],
        [
          read("residue", "Angezeigte Masse des Rückstands", (v) => {
            const s = CONTENT_SAMPLES[v.sample];
            return displayMass((s.wPercent / 100) * v.mass, BALANCES[v.balance].resolution);
          }, "g", 2),
          read("w", "Berechneter Massenanteil w", (v) => {
            const s = CONTENT_SAMPLES[v.sample];
            const shown = displayMass((s.wPercent / 100) * v.mass, BALANCES[v.balance].resolution);
            return round(massFractionPercent(shown, v.mass), 2);
          }, "%", 2),
          read("error", "Abweichung vom wahren Wert", (v) => {
            const s = CONTENT_SAMPLES[v.sample];
            const shown = displayMass((s.wPercent / 100) * v.mass, BALANCES[v.balance].resolution);
            const dev = massFractionPercent(shown, v.mass) - s.wPercent;
            return `${fmt(Math.abs(dev), 2)} Prozentpunkte (wahrer Wert ${fmt(s.wPercent, 1)} %)`;
          }),
        ],
        [
          goal("ge-1", "Erlebe die Grenze der Küchenwaage: 10 g Meerwasser ergeben scheinbar w = 0 %", (v) => v.sample === 0 && v.mass === 10 && v.balance === 0),
          goal("ge-2", "Bestimme den Salzgehalt von Meerwasser mit der Analysenwaage auf 0,01 Prozentpunkte genau", (v) => v.sample === 0 && v.balance === 2 && v.mass >= 50),
          goal("ge-3", "Bestimme mit der Schulwaage und 100 g Probe den Zuckergehalt der Limonade", (v) => v.sample === 2 && v.balance === 1 && v.mass === 100),
        ],
      );

    case "indikator":
      return lab(
        kind,
        "Rotkohlsaft als Indikator",
        "Gib Rotkohlsaft (Blaukraut) zu einer Lösung. Die Farbe verrät, ob die Lösung sauer, neutral oder basisch ist.",
        [
          choice("sample", "Lösung", INDICATOR_SAMPLES.map((s) => s.name), 2),
          choice("added", "Indikator", ["noch nicht zugegeben", "Rotkohlsaft zugegeben"], 0),
        ],
        [
          read("colour", "Farbe", (v) => (v.added ? INDICATOR_SAMPLES[v.sample].colour : "Lösung ohne Indikator")),
          read("kind", "Einordnung", (v) => {
            if (!v.added) return "Ohne Indikator nicht erkennbar – die meisten Lösungen sind farblos";
            const s = INDICATOR_SAMPLES[v.sample];
            return `${indicatorGroup(s.kind)} (${s.kind})`;
          }),
          read("hazard", "Sicherheit", (v) => INDICATOR_SAMPLES[v.sample].hazard),
        ],
        [
          goal("in-1", "Weise mit Rotkohlsaft nach, dass Zitronensaft sauer ist", (v) => v.sample === 0 && v.added === 1),
          goal("in-2", "Zeige die violette Farbe einer neutralen Lösung", (v) => v.sample === 2 && v.added === 1),
          goal("in-3", "Erkenne die Seifenlösung an der grünen Farbe als basisch", (v) => v.sample === 4 && v.added === 1),
        ],
      );

    case "energiediagramm":
      return lab(
        kind,
        "Energiediagramm: exotherm und endotherm",
        "Verändere die innere Energie der Produkte (auch durch Ziehen im Diagramm) und die Aktivierungsenergie. Schalte einen Katalysator zu.",
        [
          range("ee", "Innere Energie der Edukte Eᵢ(Edukte)", 40, 80, 60, 20, "kJ"),
          range("ep", "Innere Energie der Produkte Eᵢ(Produkte)", 20, 100, 60, 20, "kJ"),
          range("ea", "Aktivierungsenergie E_A ohne Katalysator", 20, 80, 40, 20, "kJ"),
          choice("cat", "Katalysator", ["ohne Katalysator", "mit Katalysator (Modell: E_A halbiert)"], 0),
        ],
        [
          read("deltaE", "Energieänderung ΔEᵢ", (v) => fmtSigned(v.ep - v.ee, 0, "kJ")),
          read("eaEff", "Wirksame Aktivierungsenergie E_A", (v) => (v.cat === 1 ? v.ea / 2 : v.ea), "kJ", 0),
          read("course", "Einordnung", (v) => {
            if (v.ep < v.ee) return "exotherm (ΔEᵢ < 0): Energie wird an die Umgebung abgegeben";
            if (v.ep > v.ee) return "endotherm (ΔEᵢ > 0): Energie wird aus der Umgebung aufgenommen";
            return "ΔEᵢ = 0 kJ: Verändere Eᵢ(Produkte) für einen exothermen oder endothermen Verlauf";
          }),
        ],
        [
          goal("ed-1", "Stelle eine exotherme Reaktion (ΔEᵢ < 0) ohne Katalysator ein", (v) => v.ep < v.ee && v.cat === 0),
          goal("ed-2", "Stelle eine endotherme Reaktion (ΔEᵢ > 0) ein", (v) => v.ep > v.ee),
          goal("ed-3", "Katalysiere eine exotherme Reaktion: E_A sinkt, ΔEᵢ bleibt gleich", (v) => v.ep < v.ee && v.cat === 1),
        ],
      );

    case "katalyse": {
      const reactions = [
        { name: "Wasserstoffperoxid zerfällt zu Wasser und Sauerstoff", cat: "Braunstein (Mangan(IV)-oxid)", ea: 6, eaCat: 2 },
        { name: "Würfelzucker verbrennt an der Luft", cat: "Holzasche", ea: 8, eaCat: 4 },
        { name: "Wasserstoff reagiert mit Sauerstoff", cat: "Platin", ea: 7, eaCat: 1 },
      ];
      return lab(
        kind,
        "Aktivierung und Katalyse",
        "Führe Aktivierungsenergie zu (Modelleinheiten) und schalte den Katalysator zu. Die Reaktion läuft erst, wenn die zugeführte Energie die Aktivierungsenergie erreicht.",
        [
          choice("rx", "Reaktion", reactions.map((r) => r.name), 0),
          range("supply", "Zugeführte Energie (Modelleinheiten)", 0, 8, 0, 1, ""),
          choice("cat", "Katalysator", ["ohne Katalysator", "mit Katalysator"], 0),
        ],
        [
          read("barrier", "Aktivierungsenergie E_A", (v) => {
            const r = reactions[v.rx];
            return `${v.cat ? r.eaCat : r.ea} Modelleinheiten${v.cat ? ` (Katalysator: ${r.cat})` : ""}`;
          }),
          read("runs", "Beobachtung", (v) => {
            const r = reactions[v.rx];
            const ea = v.cat ? r.eaCat : r.ea;
            return v.supply >= ea ? "Die Reaktion läuft ab." : "Keine Reaktion: Die Energie reicht für die Aktivierung nicht.";
          }),
          read("catalyst", "Katalysator nach der Reaktion", (v) =>
            v.cat ? "unverändert und in gleicher Masse zurückgewonnen" : "kein Katalysator im Versuch",
          ),
        ],
        [
          goal("ka-1", "Starte den Zerfall von Wasserstoffperoxid mit Braunstein bei kleiner Energiezufuhr (≤ 2)", (v) => v.rx === 0 && v.cat === 1 && v.supply === 2),
          goal("ka-2", "Bringe Würfelzucker mit Holzasche zum Brennen, ohne Asche aber nicht", (v) => v.rx === 1 && v.cat === 1 && v.supply >= 4 && v.supply < 8),
          goal("ka-3", "Zeige, dass Wasserstoff mit Sauerstoff ohne Katalysator erst bei 7 Einheiten reagiert", (v) => v.rx === 2 && v.cat === 0 && v.supply === 7),
        ],
      );
    }

    case "umgruppierung": {
      const processes = [
        "Kerzenwachs schmilzt",
        "Eisen und Schwefel reagieren zu Eisensulfid",
        "Wasser verdampft",
        "Wasserstoff und Sauerstoff reagieren zu Wasser",
      ];
      return lab(
        kind,
        "Daltons Atome: Umgruppierung bei der Reaktion",
        "Vergleiche Vorgänge vor und nach dem Ablauf im Atommodell nach Dalton. Zähle die Atome jeder Art.",
        [choice("process", "Vorgang", processes, 0), choice("stage", "Zeitpunkt", ["vorher", "nachher"], 0)],
        [
          read("type", "Einordnung", (v) =>
            v.process === 0 || v.process === 2
              ? "physikalischer Vorgang: dieselben Teilchen, nur anders angeordnet"
              : "chemische Reaktion: Atome werden zu neuen Teilchen umgruppiert",
          ),
          read("particles", "Teilchenebene", (v) => {
            if (v.stage === 0)
              return [
                "Wachsteilchen eng und geordnet (fest)",
                "Eisenatome und Schwefelatome getrennt nebeneinander",
                "Wasserteilchen eng beieinander (flüssig)",
                "2 H₂-Moleküle und 1 O₂-Molekül",
              ][v.process];
            return [
              "dieselben Wachsteilchen, beweglich (flüssig)",
              "Eisen- und Schwefelatome im Verhältnis 1 : 1 verbunden",
              "dieselben Wasserteilchen, weit voneinander entfernt",
              "2 H₂O-Moleküle",
            ][v.process];
          }),
          read("count", "Atombilanz", (v) =>
            v.process === 3
              ? "vorher 4 H + 2 O · nachher 4 H + 2 O: Keine Atome gehen verloren"
              : v.process === 1
                ? "vorher n Fe + n S · nachher n Fe + n S: Die Masse bleibt erhalten"
                : "Teilchen bleiben unverändert",
          ),
        ],
        [
          goal("ug-1", "Zeige am Schmelzen von Wachs: Die Teilchen bleiben dieselben", (v) => v.process === 0 && v.stage === 1),
          goal("ug-2", "Verfolge die Umgruppierung von Eisen- und Schwefelatomen", (v) => v.process === 1 && v.stage === 1),
          goal("ug-3", "Zähle bei der Wasserbildung nachher dieselben 4 H- und 2 O-Atome", (v) => v.process === 3 && v.stage === 1),
        ],
      );
    }

    case "massenerhaltung": {
      const experiments = [
        { name: "Stahlwolle verbrennen", start: 105.0, open: 105.6, why: "Eisen verbindet sich mit Sauerstoff aus der Luft – die Masse nimmt zu." },
        { name: "Brausetablette in Wasser", start: 104.2, open: 103.6, why: "Kohlenstoffdioxid entweicht in die Luft – die Masse nimmt ab." },
        { name: "Holzkohle verbrennen", start: 102.0, open: 101.1, why: "Kohlenstoffdioxid entweicht in die Luft – die Masse nimmt ab." },
      ];
      return lab(
        kind,
        "Massenerhaltung: offenes und geschlossenes System",
        "Führe jeden Versuch im offenen Gefäß und im geschlossenen Kolben mit Luftballon durch und lies die Waage vorher und nachher ab (Modellwerte).",
        [
          choice("exp", "Versuch", experiments.map((e) => e.name), 0),
          choice("system", "System", ["offen (Stoffe können entweichen oder hinzukommen)", "geschlossen (Kolben mit Luftballon)"], 0),
          choice("stage", "Zeitpunkt", ["vor der Reaktion", "nach der Reaktion"], 0),
        ],
        [
          read("scale", "Anzeige der Waage", (v) => {
            const e = experiments[v.exp];
            return v.stage === 0 || v.system === 1 ? e.start : e.open;
          }, "g", 1),
          read("explain", "Deutung", (v) => {
            const e = experiments[v.exp];
            if (v.stage === 0) return "Startwert notieren";
            return v.system === 1
              ? "Masse unverändert: Im geschlossenen System bleiben alle Atome im Kolben."
              : e.why;
          }),
        ],
        [
          goal("me-1", "Zeige im offenen System: Verbrannte Stahlwolle wird schwerer", (v) => v.exp === 0 && v.system === 0 && v.stage === 1),
          goal("me-2", "Zeige im geschlossenen System: Die Masse bei der Brausetablette bleibt gleich", (v) => v.exp === 1 && v.system === 1 && v.stage === 1),
          goal("me-3", "Vergleiche bei Holzkohle das offene System nach der Reaktion", (v) => v.exp === 2 && v.system === 0 && v.stage === 1),
        ],
      );
    }

    case "stoffsystematik":
      return lab(
        kind,
        "Element, Verbindung und Gemisch",
        "Vergleiche die Elemente Eisen und Schwefel, ihr Gemenge und die Verbindung Eisensulfid im Teilchenbild und mit dem Magneten.",
        [
          choice("sample", "Probe", ["Eisenpulver", "Schwefelpulver", "Eisen-Schwefel-Gemenge", "Eisensulfid (Reaktionsprodukt)"], 0),
          choice("test", "Untersuchung", ["Teilchenbild", "Stabmagnet annähern"], 0),
        ],
        [
          read("class", "Einordnung", (v) =>
            [
              "Reinstoff · Element (nur Eisenatome)",
              "Reinstoff · Element (nur Schwefelatome)",
              "Gemisch (Gemenge, beliebiges Mischungsverhältnis)",
              "Reinstoff · Verbindung (Eisen und Schwefel fest im Verhältnis 1 : 1)",
            ][v.sample],
          ),
          read("finding", "Befund", (v) => {
            if (v.test === 0)
              return [
                "Eine Atomart: Fe",
                "Eine Atomart: S",
                "Fe- und S-Atome liegen unverbunden nebeneinander",
                "Fe und S abwechselnd verbunden – ein neuer Stoff",
              ][v.sample];
            return [
              "Eisen wird angezogen",
              "Schwefel wird nicht angezogen",
              "Der Magnet zieht die Eisenkörner heraus – das Gemenge ist trennbar",
              "Nicht magnetisch: Eisensulfid hat neue Eigenschaften",
            ][v.sample];
          }),
        ],
        [
          goal("ss-1", "Trenne das Eisen-Schwefel-Gemenge mit dem Magneten", (v) => v.sample === 2 && v.test === 1),
          goal("ss-2", "Zeige, dass die Verbindung Eisensulfid nicht magnetisch ist", (v) => v.sample === 3 && v.test === 1),
          goal("ss-3", "Betrachte das feste Atomverhältnis 1 : 1 in Eisensulfid", (v) => v.sample === 3 && v.test === 0),
        ],
      );

    case "elementklassen":
      return lab(
        kind,
        "Das Periodensystem als Informationsquelle",
        "Wähle ein Element. Das Periodensystem liefert Symbol, Atommasse und Stoffklasse; prüfe Glanz und Leitfähigkeit.",
        [
          choice("element", "Element", PSE.map((e) => `${e.name} (${e.symbol})`), 0),
          choice("test", "Prüfung", ["Angaben im Periodensystem", "Leitfähigkeit und Aussehen prüfen"], 0),
        ],
        [
          read("entry", "Eintrag", (v) => {
            const e = PSE[v.element];
            return `${e.symbol} · ${e.name} · Atommasse ${fmt(e.mass, 1)} u`;
          }),
          read("kind", "Stoffklasse", (v) => PSE[v.element].kind),
          read("check", "Befund", (v) => {
            const e = PSE[v.element];
            if (v.test === 0) return `bei 20 °C ${e.state20}`;
            const cond =
              e.kind === "Metall"
                ? "leitet gut"
                : e.kind === "Halbmetall"
                  ? "leitet schwach, beim Erwärmen besser"
                  : e.symbol === "C"
                    ? "Graphit leitet als Ausnahme"
                    : "leitet nicht";
            return `${e.look} · ${cond}`;
          }),
        ],
        [
          goal("ek-1", "Finde ein Halbmetall und prüfe seine Leitfähigkeit", (v) => PSE[v.element].kind === "Halbmetall" && v.test === 1),
          goal("ek-2", "Lies die Atommasse von Chlor ab: 35,5 u", (v) => PSE[v.element].symbol === "Cl" && v.test === 0),
          goal("ek-3", "Finde das Nichtmetall, das bei 20 °C flüssig ist", (v) => PSE[v.element].symbol === "Br"),
        ],
      );

    case "bindungsbilanz":
      return lab(
        kind,
        "Energie beim Spalten und Bilden von Bindungen",
        "Gehe Schritt für Schritt durch die Reaktion: Erst werden Bindungen gespalten (Energie nötig), dann neue gebildet (Energie frei). Die Pfeillängen sind maßstäblich.",
        [
          choice("rx", "Reaktion", BOND_REACTIONS.map((r) => r.equation), 0),
          range("step", "Schritt", 0, 2, 0, 1, ""),
        ],
        [
          read("phase", "Teilchenebene", (v) => {
            const r = BOND_REACTIONS[v.rx];
            return [
              "Edukt-Moleküle mit ihren Bindungen",
              `Bindungen gespalten (${r.broken}): einzelne Atome, Energie wurde aufgenommen`,
              `Neue Bindungen gebildet (${r.formed}): Energie wurde abgegeben`,
            ][v.step];
          }),
          read("balance", "Energiebilanz", (v) => {
            const r = BOND_REACTIONS[v.rx];
            if (v.step < 2) return "Bilanz erst nach dem Bilden der neuen Bindungen";
            return r.form > r.split
              ? "Beim Bilden wird mehr Energie frei, als das Spalten braucht → exotherm"
              : "Das Spalten braucht mehr Energie, als beim Bilden frei wird → endotherm";
          }),
        ],
        [
          goal("bb-1", "Zeige, dass die Bildung von Chlorwasserstoff exotherm ist", (v) => v.rx === 0 && v.step === 2),
          goal("bb-2", "Begründe, warum die Reaktion von Stickstoff mit Sauerstoff endotherm ist", (v) => v.rx === 2 && v.step === 2),
          goal("bb-3", "Spalte die Bindungen im Wasser für die Zerlegung", (v) => v.rx === 3 && v.step >= 1),
        ],
      );

    case "volumengesetz":
      return lab(
        kind,
        "Volumengesetz und Satz von Avogadro",
        "Mische zwei Gase in Gasspritzen bei gleicher Temperatur und gleichem Druck. Finde das Volumenverhältnis, bei dem nichts übrig bleibt.",
        [
          choice("rx", "Gasreaktion", GAS_REACTIONS.map((r) => r.title), 0),
          range("va", "Volumen Gas A", 10, 60, 10, 10, "ml"),
          range("vb", "Volumen Gas B", 10, 60, 40, 10, "ml"),
        ],
        [
          read("product", "Volumen des Produkts", (v) => {
            const r = GAS_REACTIONS[v.rx];
            return `${fmt(gasReactionResult(r, v.va, v.vb).product, 1)} ml ${r.product}`;
          }),
          read("rest", "Übrig", (v) => {
            const r = GAS_REACTIONS[v.rx];
            const res = gasReactionResult(r, v.va, v.vb);
            if (res.leftA < 0.05 && res.leftB < 0.05) return "nichts – genau das Volumenverhältnis getroffen";
            return res.leftA > res.leftB ? `${fmt(res.leftA, 1)} ml ${r.a}` : `${fmt(res.leftB, 1)} ml ${r.b}`;
          }),
          read("ratio", "Folgerung nach Avogadro", (v) => GAS_REACTIONS[v.rx].note),
        ],
        [
          goal("vg-1", "Setze 20 ml Wasserstoff mit Chlor ohne Rest zu 40 ml Chlorwasserstoff um", (v) => v.rx === 0 && v.va === 20 && v.vb === 20),
          goal("vg-2", "Finde für Wasserstoff und Sauerstoff das Verhältnis 2 : 1 ohne Rest", (v) => v.rx === 1 && v.va === 2 * v.vb),
          goal("vg-3", "Setze Stickstoff und Wasserstoff im Verhältnis 1 : 3 ohne Rest um", (v) => v.rx === 2 && v.vb === 3 * v.va),
        ],
      );

    case "gaswaegung":
      return lab(
        kind,
        "Gaswägung: relative Molekül- und Atommassen",
        "Fülle eine Gaskugel mit dem gewählten Gas (Normbedingungen) und vergleiche mit der gleich großen Wasserstofffüllung. Gleiche Volumen enthalten gleich viele Moleküle.",
        [
          choice("gas", "Gas", WEIGH_GASES.map((g) => `${g.name} (${g.formula})`), 0),
          range("vol", "Volumen der Gaskugel", 100, 500, 100, 100, "ml"),
        ],
        [
          read("mass", "Masse der Gasfüllung", (v) => `${fmt(weighedGasMass(v.vol, WEIGH_GASES[v.gas].M), 5)} g`),
          read("massH2", "Masse gleich viel Wasserstoff", (v) => `${fmt(weighedGasMass(v.vol, 2), 5)} g`),
          read("relative", "Relative Molekülmasse (H-Atom = 1) = 2 · m(Gas) / m(H₂)", (v) => round(2 * weighedRatio(v.vol, WEIGH_GASES[v.gas].M), 1), "", 1),
          read("atom", "Daraus: relative Atommasse", (v) => {
            const g = WEIGH_GASES[v.gas];
            const molecule = round(2 * weighedRatio(v.vol, g.M), 1);
            if (!g.element) return `Verbindung: Molekülmasse ${fmt(molecule, 1)} ist die Summe der Atommassen (12 + 2 · 16 = 44)`;
            return `${g.name}: ${g.atoms === 1 ? "einatomig" : "zweiatomige Moleküle"} → ${g.element} = ${fmt(molecule / g.atoms, 1)} u`;
          }),
        ],
        [
          goal("gw-1", "Wiege 500 ml Sauerstoff: Er ist 16-mal so schwer wie Wasserstoff", (v) => v.gas === 3 && v.vol === 500),
          goal("gw-2", "Bestimme aus der Gaswägung von Chlor die Atommasse 35,5 u", (v) => v.gas === 4),
          goal("gw-3", "Wiege Kohlenstoffdioxid und lies die Molekülmasse 44 ab", (v) => v.gas === 5 && v.vol >= 200),
        ],
      );

    case "massenspektrometer":
      return lab(
        kind,
        "Einfaches Massenspektrometer",
        "Teilchen werden geladen, beschleunigt und im Magnetfeld abgelenkt; leichte stärker als schwere. Stelle die Feldstärke so ein, dass eine Teilchenart den Detektor trifft.",
        [
          choice("sample", "Probe", MASS_SPEC_SAMPLES.map((s) => s.name), 0),
          range("b", "Magnetfeld (Stufe)", 5, 10, 5, 0.5, ""),
        ],
        [
          read("hit", "Detektor", (v) => {
            const sp = detectedSpecies(MASS_SPEC_SAMPLES[v.sample], v.b);
            return sp ? `Treffer: ${sp.formula} mit m = ${sp.mass} u` : "kein Treffer – Feld ändern";
          }),
          read("peaks", "Teilchen in der Probe", (v) =>
            MASS_SPEC_SAMPLES[v.sample].species.map((sp) => `${sp.formula} (${sp.mass} u)`).join(" · "),
          ),
        ],
        [
          goal("ms-1", "Lass Stickstoffmoleküle (28 u) aus Luft den Detektor treffen", (v) => v.sample === 0 && detectedSpecies(MASS_SPEC_SAMPLES[0], v.b)?.mass === 28),
          goal("ms-2", "Finde Kohlenstoffdioxid (44 u) in der Ausatemluft", (v) => v.sample === 1 && detectedSpecies(MASS_SPEC_SAMPLES[1], v.b)?.mass === 44),
          goal("ms-3", "Weise im Erdgas Ethanmoleküle (30 u) nach", (v) => v.sample === 2 && detectedSpecies(MASS_SPEC_SAMPLES[2], v.b)?.mass === 30),
        ],
      );

    case "nomenklatur":
      return lab(
        kind,
        "Molekülformel und Name binärer Moleküle",
        "Stelle die Anzahl der Atome beider Elemente ein. Das Labor schreibt Molekülformel und systematischen Namen mit griechischen Zahlwörtern.",
        [
          choice("pair", "Elemente", NONMETAL_PAIRS.map((p) => `${p.a.name} und ${p.b.name}`), 0),
          range("na", "Atome des ersten Elements", 1, 2, 1, 1, ""),
          range("nb", "Atome des zweiten Elements", 1, 6, 2, 1, ""),
        ],
        [
          read("formula", "Molekülformel", (v) => {
            const p = NONMETAL_PAIRS[v.pair];
            return binaryMoleculeFormula(p.a.symbol, v.na, p.b.symbol, v.nb);
          }),
          read("name", "Systematischer Name", (v) => {
            const p = NONMETAL_PAIRS[v.pair];
            return binaryNonmetalName(p.a.name, v.na, p.b.stem, v.nb);
          }),
        ],
        [
          goal("no-1", "Baue Kohlenstoffmonooxid (CO)", (v) => v.pair === 0 && v.na === 1 && v.nb === 1),
          goal("no-2", "Baue Distickstofftetraoxid (N₂O₄)", (v) => v.pair === 1 && v.na === 2 && v.nb === 4),
          goal("no-3", "Baue Schwefelhexafluorid (SF₆)", (v) => v.pair === 4 && v.na === 1 && v.nb === 6),
        ],
      );

    case "gleichungswaage":
      return lab(
        kind,
        "Reaktionsgleichungen ausgleichen",
        "Verändere nur die Koeffizienten vor den Formeln, bis links und rechts von jeder Atomart gleich viele Atome stehen. Die Formeln selbst bleiben unverändert.",
        [
          choice("rx", "Reaktion", EQUATION_REACTIONS.map((r) => r.title), 0),
          range("a", "Koeffizient a", 1, 5, 1, 1, ""),
          range("b", "Koeffizient b", 1, 5, 1, 1, ""),
          range("c", "Koeffizient c", 1, 4, 1, 1, ""),
        ],
        [
          read("eq", "Gleichung", (v) => {
            const r = EQUATION_REACTIONS[v.rx];
            const fa = v.a === 1 ? "" : `${v.a} `;
            const fb = v.b === 1 ? "" : `${v.b} `;
            const fc = v.c === 1 ? "" : `${v.c} `;
            return r.isDecomposition
              ? `${fc}${r.rightFormula} → ${fa}${r.leftFormulas[0]} + ${fb}${r.leftFormulas[1]}`
              : `${fa}${r.leftFormulas[0]} + ${fb}${r.leftFormulas[1]} → ${fc}${r.rightFormula}`;
          }),
          read("atoms", "Atombilanz", (v) => {
            const r = EQUATION_REACTIONS[v.rx];
            return r.atoms
              .map((at) => {
                const sideAB = v.a * at.counts[0] + v.b * at.counts[1];
                const sideC = v.c * at.counts[2];
                const left = r.isDecomposition ? sideC : sideAB;
                const right = r.isDecomposition ? sideAB : sideC;
                return `${at.symbol}: ${left} = ${right} ${left === right ? "✓" : "✗"}`;
              })
              .join(" · ");
          }),
        ],
        [
          goal("gl-1", "Gleiche die Wasserbildung aus: 2 H₂ + O₂ → 2 H₂O", (v) => v.rx === 0 && v.a === 2 && v.b === 1 && v.c === 2),
          goal("gl-2", "Gleiche die Ammoniaksynthese aus: N₂ + 3 H₂ → 2 NH₃", (v) => v.rx === 1 && v.a === 1 && v.b === 3 && v.c === 2),
          goal("gl-3", "Gleiche die Zerlegung aus: 2 N₂O₅ → 4 NO₂ + O₂", (v) => v.rx === 3 && v.a === 4 && v.b === 1 && v.c === 2),
        ],
      );

    case "molmasse":
      return lab(
        kind,
        "Teilchenmasse, Avogadro-Konstante und molare Masse",
        "Vergleiche die Masse eines einzelnen Teilchens mit der Masse von 1 mol (6,022 · 10²³ Teilchen) auf der Waage.",
        [
          choice("species", "Teilchenart", PARTICLE_SPECIES.map((s) => `${s.name} (${s.formula})`), 0),
          range("moles", "Stoffmenge n", 0.5, 3.0, 1.0, 0.5, "mol"),
        ],
        [
          read("mSingle", "Masse eines Teilchens", (v) => `${fmt(PARTICLE_SPECIES[v.species].massE24g, 2)} · 10⁻²⁴ g (= ${fmt(PARTICLE_SPECIES[v.species].massU, 1)} u)`),
          read("molar", "Molare Masse M = m(Teilchen) · N_A", (v) => molarMassFromParticleMassE24(PARTICLE_SPECIES[v.species].massE24g), "g/mol", 1),
          read("massTotal", "Masse m = n · M", (v) => round(v.moles * PARTICLE_SPECIES[v.species].molarMass, 2), "g", 2),
          read("count", "Teilchenzahl N = n · N_A", (v) => `${fmt(v.moles * AVOGADRO_E23, 2)} · 10²³`),
        ],
        [
          goal("mm-1", "Bestätige am Wassermolekül: 29,89 · 10⁻²⁴ g · N_A = 18 g/mol", (v) => v.species === 4 && v.moles === 1),
          goal("mm-2", "Wiege 2,0 mol Kohlenstoffdioxid ab: m = 88 g", (v) => v.species === 7 && v.moles === 2),
          goal("mm-3", "Bestimme die Masse von 0,5 mol Methan: m = 8 g", (v) => v.species === 5 && v.moles === 0.5),
        ],
      );

    case "quantitaetsgroessen": {
      const gases = [
        { formula: "H₂", name: "Wasserstoff", M: 2 },
        { formula: "O₂", name: "Sauerstoff", M: 32 },
        { formula: "CO₂", name: "Kohlenstoffdioxid", M: 44 },
        { formula: "CH₄", name: "Methan", M: 16 },
      ];
      return lab(
        kind,
        "Gasspritze: Stoffmenge, Volumen und Dichte",
        "Ziehe den Kolben für die Stoffmenge n (Normbedingungen 0 °C, 1013 hPa: Vₘ = 22,4 l/mol). Gleiche Stoffmengen verschiedener Gase nehmen dasselbe Volumen ein.",
        [
          choice("gas", "Gas", gases.map((g) => `${g.name} (${g.formula}, M = ${g.M} g/mol)`), 0),
          range("n", "Stoffmenge n", 0.5, 3.0, 0.5, 0.5, "mol"),
        ],
        [
          read("vol", "Volumen V = n · Vₘ", (v) => round(v.n * VM_NORM, 1), "l", 1),
          read("mass", "Masse m = n · M", (v) => round(v.n * gases[v.gas].M, 1), "g", 1),
          read("density", "Dichte ρ = M / Vₘ", (v) => round(gases[v.gas].M / VM_NORM, 2), "g/l", 2),
          read("particles", "Teilchenzahl N", (v) => `${fmt(v.n * AVOGADRO_E23, 2)} · 10²³`),
        ],
        [
          goal("qg-1", "Stelle n = 1,0 mol ein und lies das molare Volumen 22,4 l ab", (v) => v.n === 1),
          goal("qg-2", "Fülle 2,0 mol Sauerstoff ein: m = 64 g bei V = 44,8 l", (v) => v.gas === 1 && v.n === 2),
          goal("qg-3", "Bestimme für 1,5 mol Kohlenstoffdioxid m = 66 g und V = 33,6 l", (v) => v.gas === 2 && v.n === 1.5),
        ],
      );
    }

    case "stoffumsatz":
      return lab(
        kind,
        "Stoffumsatz bei Molekülreaktionen",
        "Verfolge den Rechenweg m₁ → n₁ → n₂ → m₂ und V₂ anhand der Reaktionsgleichung.",
        [
          choice("rx", "Reaktion", STOICH_REACTIONS.map((r) => r.equation), 0),
          range("mEdukt", "Masse des Ausgangsstoffs m₁", 4, 48, 4, 4, "g"),
        ],
        [
          read("n1", "1. n₁ = m₁ / M₁", (v) => round(v.mEdukt / STOICH_REACTIONS[v.rx].eduktM, 2), "mol", 2),
          read("n2", "2. n₂ aus dem Stoffmengenverhältnis", (v) => {
            const r = STOICH_REACTIONS[v.rx];
            return round((v.mEdukt / r.eduktM) * (r.produktNu / r.eduktNu), 2);
          }, "mol", 2),
          read("m2", "3. m₂ = n₂ · M₂", (v) => {
            const r = STOICH_REACTIONS[v.rx];
            return round((v.mEdukt / r.eduktM) * (r.produktNu / r.eduktNu) * r.produktM, 1);
          }, "g", 1),
          read("v2", "Volumen des Produkts (Normbedingungen)", (v) => {
            const r = STOICH_REACTIONS[v.rx];
            if (!r.produktIsGas) return "Wasser ist bei 0 °C nicht gasförmig";
            return `${fmt(round((v.mEdukt / r.eduktM) * (r.produktNu / r.eduktNu) * VM_NORM, 1), 1)} l`;
          }),
        ],
        [
          goal("su-1", "Setze 8 g Wasserstoff zu 72 g Wasser um", (v) => v.rx === 0 && v.mEdukt === 8),
          goal("su-2", "Setze 28 g Stickstoff zu 34 g Ammoniak um", (v) => v.rx === 1 && v.mEdukt === 28),
          goal("su-3", "Verbrenne 44 g Propan: 132 g Kohlenstoffdioxid entstehen", (v) => v.rx === 3 && v.mEdukt === 44),
        ],
      );

    case "alkanverbrennung":
      return lab(
        kind,
        "Homologe Reihe der Alkane und ihre Verbrennung",
        "Wähle die Zahl n der Kohlenstoffatome (CₙH₂ₙ₊₂) und die Luftzufuhr am Brenner.",
        [
          range("n", "Zahl der Kohlenstoffatome n", 1, 10, 1, 1, ""),
          choice("oxygen", "Luftzufuhr", ["stark gedrosselt", "eingeschränkt", "voll geöffnet"], 2),
        ],
        [
          read("alkane", "Alkan", (v) => `${ALKANE_NAMES[v.n]} (${alkaneFormula(v.n)}, M = ${alkaneMolarMass(v.n)} g/mol)`),
          read("state", "Zustand bei 20 °C", (v) => (v.n <= 4 ? "gasförmig" : "flüssig")),
          read("flame", "Verbrennung", (v) => {
            const c = alkaneCombustion(v.n, v.oxygen);
            return `${c.mode} · ${c.flame}`;
          }),
          read("eq", "Reaktionsgleichung", (v) => alkaneCombustion(v.n, v.oxygen).equation),
        ],
        [
          goal("av-1", "Verbrenne Propan (C₃H₈) vollständig zu CO₂ und H₂O", (v) => v.n === 3 && v.oxygen === 2),
          goal("av-2", "Drossle die Luft: Giftiges Kohlenstoffmonooxid entsteht", (v) => v.oxygen === 1),
          goal("av-3", "Finde das Alkan mit acht Kohlenstoffatomen und verbrenne es vollständig", (v) => v.n === 8 && v.oxygen === 2),
        ],
      );

    case "energietraeger":
      return lab(
        kind,
        "Energieträger: Reaktionswärme und CO₂-Bilanz",
        "Wähle einen Energieträger und den Energiebedarf. Das Labor berechnet die nötige Brennstoffmasse und das entstehende Kohlenstoffdioxid.",
        [
          choice("fuel", "Energieträger", FUELS.map((f) => `${f.name} (${f.formula})`), 4),
          range("energy", "Benötigte Energie E", 50, 500, 100, 50, "MJ"),
        ],
        [
          read("mass", "Nötige Brennstoffmasse m = E / Heizwert", (v) => round(v.energy / FUELS[v.fuel].heat, 2), "kg", 2),
          read("co2", "Entstehendes CO₂", (v) => round(co2ForEnergy(FUELS[v.fuel], v.energy), 2), "kg", 2),
          read("origin", "Herkunft des Kohlenstoffs", (v) => {
            const f = FUELS[v.fuel];
            if (f.origin === "fossil") return "fossil: Kohlenstoff aus Lagerstätten gelangt zusätzlich in die Atmosphäre";
            if (f.origin === "nachwachsend") return "nachwachsend: Die Pflanzen haben dieses CO₂ zuvor aus der Luft gebunden";
            return "kein Kohlenstoff: Es entsteht nur Wasser; entscheidend ist, wie der Strom erzeugt wurde";
          }),
        ],
        [
          goal("et-1", "Vergleiche bei 100 MJ: Kohle setzt etwa 11 kg CO₂ frei", (v) => v.fuel === 0 && v.energy === 100),
          goal("et-2", "Finde den fossilen Energieträger mit dem wenigsten CO₂ je MJ bei 200 MJ oder mehr", (v) => v.fuel === 1 && v.energy >= 200),
          goal("et-3", "Prüfe einen nachwachsenden Energieträger im Kohlenstoffatom-Kreislauf", (v) => v.fuel === 3),
        ],
      );

    case "kalorimeter":
      return lab(
        kind,
        "Kalorimetrie: Verbrennungswärme messen",
        "Verbrenne Ethanol unter einem Gefäß mit Wasser. Aus der Temperaturerhöhung berechnest du die aufgenommene Wärme Q = c · m · ΔT (Modellwerte).",
        [
          choice("setup", "Aufbau", CALORIMETER_SETUPS.map((s) => s.name), 1),
          range("fuel", "Verbranntes Ethanol m(E)", 0.5, 2.0, 0.5, 0.5, "g"),
          range("water", "Wasser m(W)", 100, 300, 200, 50, "g"),
        ],
        [
          read("dT", "Temperaturerhöhung ΔT", (v) => round(calorimeterDeltaT(v.fuel, v.water, CALORIMETER_SETUPS[v.setup].efficiency), 1), "K", 1),
          read("q", "Vom Wasser aufgenommene Wärme Q", (v) => {
            const dT = round(calorimeterDeltaT(v.fuel, v.water, CALORIMETER_SETUPS[v.setup].efficiency), 1);
            return round((C_WATER * v.water * dT) / 1000, 1);
          }, "kJ", 1),
          read("ref", "Tabellenwert der Verbrennungswärme", (v) => round(v.fuel * ETHANOL_HEAT_KJ_PER_G, 1), "kJ", 1),
          read("loss", "Messabweichung", (v) => {
            const e = CALORIMETER_SETUPS[v.setup].efficiency;
            return `${fmt((1 - e) * 100, 0)} % der Wärme gehen an Gefäß und Umgebung verloren`;
          }),
        ],
        [
          goal("ca-1", "Miss im offenen Becherglas: Mehr als zwei Drittel der Wärme gehen verloren", (v) => v.setup === 0),
          goal("ca-2", "Verbrenne 1 g Ethanol im gedämmten Kalorimeter unter 200 g Wasser", (v) => v.setup === 2 && v.fuel === 1 && v.water === 200),
          goal("ca-3", "Erreiche im gedämmten Kalorimeter eine Erwärmung von mehr als 30 K", (v) => v.setup === 2 && calorimeterDeltaT(v.fuel, v.water, 0.85) > 30),
        ],
      );

    case "leitfaehigkeit": {
      const substances = [
        { name: "Kupfer (Metall)", kind: "Metall" },
        { name: "Natriumchlorid (Salz)", kind: "Salz" },
        { name: "Zucker (molekularer Stoff)", kind: "molekular" },
        { name: "Destilliertes Wasser (molekularer Stoff)", kind: "molekular" },
      ];
      const states = ["fest", "Schmelze", "in Wasser gelöst"];
      return lab(
        kind,
        "Leitfähigkeit und Reibungselektrizität",
        "Prüfe Stoffe mit dem Leitfähigkeitsprüfer oder reibe Stäbe und nähere sie einander an.",
        [
          choice("mode", "Versuch", ["Leitfähigkeitsprüfer", "Reibungselektrizität"], 0),
          { ...choice("sub", "Stoff", substances.map((s) => s.name), 2), showIf: (v) => v.mode === 0 },
          { ...choice("state", "Zustand", states, 0), showIf: (v) => v.mode === 0 },
          { ...choice("rods", "Geriebene Stäbe", ["zwei Kunststoffstäbe (mit Wolle gerieben)", "Kunststoffstab und Glasstab"], 0), showIf: (v) => v.mode === 1 },
        ],
        [
          read("result", "Beobachtung", (v) => {
            if (v.mode === 1)
              return v.rods === 0 ? "Die Stäbe stoßen sich ab (gleichartige Ladung)" : "Die Stäbe ziehen sich an (verschiedenartige Ladung)";
            const s = substances[v.sub];
            if (s.kind === "Metall") return v.state === 2 ? "Kupfer löst sich nicht in Wasser" : "Lampe leuchtet";
            if (s.kind === "Salz") return v.state === 0 ? "Lampe bleibt dunkel" : "Lampe leuchtet";
            if (v.sub === 3) return "Lampe bleibt dunkel (reines Wasser leitet praktisch nicht)";
            return v.state === 1 ? "Lampe bleibt dunkel (Zucker zersetzt sich beim Schmelzen leicht)" : "Lampe bleibt dunkel";
          }),
          read("reason", "Deutung", (v) => {
            if (v.mode === 1)
              return "Beim Reiben gehen Elektronen von einem Stoff auf den anderen über: Materie enthält Ladungen.";
            const s = substances[v.sub];
            if (s.kind === "Metall") return v.state === 2 ? "–" : "frei bewegliche Elektronen tragen die Ladung";
            if (s.kind === "Salz")
              return v.state === 0 ? "Ionen sitzen fest im Ionengitter" : "Ionen sind beweglich und tragen die Ladung";
            return "ungeladene Moleküle: keine beweglichen Ladungsträger";
          }),
        ],
        [
          goal("lf-1", "Zeige: Festes Natriumchlorid leitet nicht, die Lösung schon", (v) => v.mode === 0 && v.sub === 1 && v.state === 2),
          goal("lf-2", "Zeige: Eine Zuckerlösung leitet nicht", (v) => v.mode === 0 && v.sub === 2 && v.state === 2),
          goal("lf-3", "Lass zwei geriebene Kunststoffstäbe sich abstoßen", (v) => v.mode === 1 && v.rods === 0),
        ],
      );
    }

    case "elektronengas":
      return lab(
        kind,
        "Elektronengasmodell der Metalle",
        "Untersuche ein Metallgitter: Lege eine Spannung an, verschiebe die Schichten mit dem Hammer (auch durch Ziehen) oder vergleiche mit Daltons Modell.",
        [
          choice("model", "Modell", ["Daltonsches Atommodell (massive Kugeln)", "Elektronengasmodell"], 1),
          choice("test", "Prüfung", ["Spannung anlegen", "Mit dem Hammer verformen", "Licht trifft auf die Oberfläche"], 2),
          range("shift", "Verschiebung der oberen Schicht", 0, 1, 0, 0.5, "Atomabstände"),
        ],
        [
          read("explain", "Erklärung", (v) => {
            if (v.model === 0) return "Grenze: Ungeladene, massive Kugeln erklären weder Stromleitung noch Glanz noch Verformbarkeit.";
            if (v.test === 0) return "Die frei beweglichen Elektronen wandern zum Pluspol – der Strom fließt.";
            if (v.test === 1)
              return v.shift > 0
                ? "Die Atomrümpfe gleiten weiter; das Elektronengas hält sie zusammen – das Metall ist verformbar (duktil)."
                : "Ziehe die obere Schicht oder stelle eine Verschiebung ein.";
            return "Die beweglichen Elektronen werfen das Licht zurück – das Metall glänzt.";
          }),
          read("parts", "Bausteine im Modell", (v) =>
            v.model === 0 ? "gleiche, ungeladene Atomkugeln" : "positiv geladene Atomrümpfe im Elektronengas aus frei beweglichen Elektronen",
          ),
        ],
        [
          goal("eg-1", "Erkenne die Grenze des Daltonschen Atommodells bei der Stromleitung", (v) => v.model === 0 && v.test === 0),
          goal("eg-2", "Erkläre die Stromleitung im Elektronengasmodell", (v) => v.model === 1 && v.test === 0),
          goal("eg-3", "Verforme das Metall um einen ganzen Atomabstand, ohne dass es bricht", (v) => v.model === 1 && v.test === 1 && v.shift === 1),
        ],
      );

    case "teilchenverbaende": {
      const pairs = [
        { name: "Wasserstoff + Chlor", kind: "NM + NM", product: "Chlorwasserstoff", formula: "HCl", molecular: true },
        { name: "Kohlenstoff + Sauerstoff", kind: "NM + NM", product: "Kohlenstoffdioxid", formula: "CO₂", molecular: true },
        { name: "Natrium + Chlor", kind: "M + NM", product: "Natriumchlorid", formula: "NaCl", molecular: false },
        { name: "Magnesium + Sauerstoff", kind: "M + NM", product: "Magnesiumoxid", formula: "MgO", molecular: false },
      ];
      return lab(
        kind,
        "Molekül oder Ionengitter?",
        "Wähle zwei Elemente, die miteinander reagieren. Betrachte das Produkt auf Stoff- oder Teilchenebene.",
        [
          choice("pair", "Ausgangsstoffe", pairs.map((p) => p.name), 0),
          choice("level", "Ebene", ["Stoffebene", "Teilchenebene"], 0),
        ],
        [
          read("class", "Verbindungsklasse", (v) => {
            const p = pairs[v.pair];
            return p.molecular
              ? `Nichtmetall + Nichtmetall → molekulare Verbindung: ${p.product}`
              : `Metall + Nichtmetall → Salz (ionogene Verbindung): ${p.product}`;
          }),
          read("particles", "Bausteine und Anziehung", (v) => {
            const p = pairs[v.pair];
            if (v.level === 0) return p.molecular ? "Stoff aus einzelnen Molekülen" : "kristalliner, spröder Feststoff mit hoher Schmelztemperatur";
            return p.molecular
              ? "ungeladene Atome, gerichtet aneinander gebunden: abgeschlossene Moleküle"
              : "Metall-Kationen und Nichtmetall-Anionen, ungerichtet in alle Richtungen angezogen: Ionengitter";
          }),
          read("formula", "Formel", (v) => {
            const p = pairs[v.pair];
            return p.molecular ? `Molekülformel ${p.formula}: Atome in einem Molekül` : `Verhältnisformel ${p.formula}: Zahlenverhältnis der Ionen im Gitter`;
          }),
        ],
        [
          goal("tv-1", "Betrachte das Ionengitter von Natriumchlorid auf Teilchenebene", (v) => v.pair === 2 && v.level === 1),
          goal("tv-2", "Betrachte das Molekül Chlorwasserstoff auf Teilchenebene", (v) => v.pair === 0 && v.level === 1),
          goal("tv-3", "Ordne Magnesiumoxid als Salz mit Verhältnisformel ein", (v) => v.pair === 3),
        ],
      );
    }

    case "salzformel":
      return lab(
        kind,
        "Ladungswaage: Verhältnisformeln von Salzen",
        "Wähle Kation und Anion und stelle die Anzahlen so ein, dass sich die Ladungen ausgleichen – im kleinsten ganzzahligen Verhältnis.",
        [
          choice("cat", "Kation", CATIONS.map((c) => `${ionLabel(c)} (${c.name})`), 0),
          choice("an", "Anion", ANIONS.map((a) => `${ionLabel(a)} (${a.name})`), 0),
          range("nc", "Anzahl Kationen", 1, 3, 1, 1, ""),
          range("na", "Anzahl Anionen", 1, 4, 2, 1, ""),
        ],
        [
          read("net", "Ladungsbilanz", (v) => {
            const c = CATIONS[v.cat];
            const a = ANIONS[v.an];
            const net = v.nc * c.charge + v.na * a.charge;
            return `${v.nc} · (+${c.charge}) + ${v.na} · (${fmtSigned(a.charge)}) = ${fmtSigned(net)}`;
          }),
          read("salt", "Verhältnisformel und Name", (v) => {
            const c = CATIONS[v.cat];
            const a = ANIONS[v.an];
            const [rc, ra] = saltRatio(c.charge, a.charge);
            if (v.nc * c.charge + v.na * a.charge !== 0) return "noch geladen – kein neutrales Salz";
            if (v.nc !== rc || v.na !== ra) return `neutral, aber kürzbar auf ${rc} : ${ra} (${saltFormula(c, a)})`;
            return `${saltFormulaCounts(c, v.nc, a, v.na)} · ${saltName(c, a)}`;
          }),
        ],
        [
          goal("sf-1", "Stelle Aluminiumoxid (Al₂O₃) auf", (v) => v.cat === 4 && v.an === 2 && v.nc === 2 && v.na === 3),
          goal("sf-2", "Stelle Calciumnitrat mit dem Molekül-Ion NO₃⁻ auf: Ca(NO₃)₂", (v) => v.cat === 3 && v.an === 5 && v.nc === 1 && v.na === 2),
          goal("sf-3", "Stelle Blei(IV)-oxid (PbO₂) auf", (v) => v.cat === 8 && v.an === 2 && v.nc === 1 && v.na === 2),
        ],
      );

    case "salzeigenschaften":
      return lab(
        kind,
        "Eigenschaften von Salzen aus dem Ionengitter",
        "Schlage auf einen Salzkristall (Schicht verschieben, auch durch Ziehen), schmelze ihn oder löse ihn und lege eine Spannung an.",
        [
          choice("salt", "Salz", ["Natriumchlorid", "Kupfer(II)-chlorid (blaue Kupfer-Ionen)"], 0),
          choice("state", "Zustand", ["fester Kristall", "Schmelze", "wässrige Lösung"], 0),
          range("shift", "Verschiebung der oberen Ionenschicht", 0, 1, 0, 0.5, "Ionenabstände"),
        ],
        [
          read("mech", "Mechanisches Verhalten", (v) => {
            if (v.state > 0) return "Die Ionen sind frei beweglich – kein starres Gitter mehr";
            if (v.shift === 0.5) return "Spröde: Gleich geladene Ionen liegen übereinander und stoßen sich ab – der Kristall bricht";
            if (v.shift === 1) return "Nach einem ganzen Abstand passt das Muster wieder – aber der Kristall ist bei halber Verschiebung schon zersprungen";
            return "Kristallin: regelmäßige, ungerichtete Anziehung von Kationen und Anionen";
          }),
          read("cond", "Leitfähigkeit und Ionenwanderung", (v) => {
            if (v.state === 0) return "leitet nicht: Ionen sitzen fest im Gitter";
            return v.salt === 1
              ? "leitet: blaue Kupfer-Ionen wandern zum Minuspol, Chlorid-Ionen zum Pluspol"
              : "leitet: Natrium-Ionen wandern zum Minuspol, Chlorid-Ionen zum Pluspol";
          }),
        ],
        [
          goal("se-1", "Verschiebe die Ionenschicht um einen halben Abstand: Der Kristall bricht", (v) => v.state === 0 && v.shift === 0.5),
          goal("se-2", "Mache die Ionen in der Schmelze von Natriumchlorid beweglich", (v) => v.salt === 0 && v.state === 1),
          goal("se-3", "Beobachte die Wanderung der blauen Kupfer-Ionen in der Lösung", (v) => v.salt === 1 && v.state === 2),
        ],
      );

    case "ionennachweis":
      return lab(
        kind,
        "Ionennachweise: Fällung, Farbreaktion, Flamme",
        "Gib ein Nachweisreagenz zu einer Probelösung oder halte die Probe in die Flamme. Ein positiver Nachweis zeigt, welche Ionen das Salz enthält.",
        [
          choice("sample", "Probelösung", ION_SAMPLES, 0),
          choice("reagent", "Nachweis", ION_REAGENTS, 6),
        ],
        [
          read("obs", "Beobachtung", (v) => ION_TABLE[v.sample][v.reagent].text),
          read("detect", "Nachgewiesen", (v) => ION_TABLE[v.sample][v.reagent].detects ?? "kein positiver Nachweis mit diesem Reagenz"),
        ],
        [
          goal("io-1", "Weise in der Natriumchlorid-Lösung Chlorid-Ionen mit Silbernitrat nach", (v) => v.sample === 0 && v.reagent === 0),
          goal("io-2", "Weise Sulfat-Ionen mit Bariumchlorid-Lösung nach", (v) => (v.sample === 2 || v.sample === 6) && v.reagent === 1),
          goal("io-3", "Weise Kupfer(II)-Ionen mit Ammoniak-Lösung nach", (v) => v.sample === 6 && v.reagent === 6),
          goal("io-4", "Erkenne Lithium-Ionen an der karminroten Flamme", (v) => v.sample === 8 && v.reagent === 8),
        ],
      );

    case "rutherford": {
      const atoms = [
        { name: "Heliumatom", p: 2, n: 2 },
        { name: "Kohlenstoffatom", p: 6, n: 6 },
        { name: "Natriumatom", p: 11, n: 12 },
        { name: "Goldatom (Goldfolie)", p: 79, n: 118 },
      ];
      return lab(
        kind,
        "Rutherfords Streuversuch und das Kern-Hülle-Modell",
        "Verändere den Abstand b, mit dem ein α-Teilchen am Atomkern vorbeifliegt (auch durch Ziehen), und betrachte die Bausteine des Atoms.",
        [
          range("b", "Abstand b zum Atomkern", 0, 80, 80, 10, "pm"),
          choice("atom", "Atom", atoms.map((a) => a.name), 0),
        ],
        [
          read("scatter", "Flugbahn des α-Teilchens", (v) => {
            if (v.b === 0) return "Rückprall: Der winzige Kern ist positiv geladen und trägt fast die ganze Masse";
            if (v.b <= 30) return "starke Ablenkung durch Abstoßung am positiven Kern";
            return "geradliniger Durchflug: Die Atomhülle ist fast leerer Raum";
          }),
          read("particles", "Bausteine des neutralen Atoms", (v) => {
            const a = atoms[v.atom];
            return `Kern: ${a.p} Protonen (p⁺) und ${a.n} Neutronen (n) · Hülle: ${a.p} Elektronen (e⁻)`;
          }),
        ],
        [
          goal("ru-1", "Lenke ein α-Teilchen nahe am Goldkern (b = 20 pm) stark ab", (v) => v.atom === 3 && v.b === 20),
          goal("ru-2", "Erzeuge bei b = 0 pm den seltenen Rückprall", (v) => v.b === 0),
          goal("ru-3", "Zähle beim Natriumatom 11 Protonen und 12 Neutronen im Kern und 11 Elektronen in der Hülle", (v) => v.atom === 2 && v.b >= 40),
        ],
      );
    }

    default:
      throw new Error(`Unknown lab ${kind}`);
  }
}

/** Air temperature after `cycles` Linde cycles (model values, °C). */
export function lindeAirTemp(cycles: number): number {
  return [20, -30, -75, -115, -150, -180, -194][Math.max(0, Math.min(6, cycles))];
}
