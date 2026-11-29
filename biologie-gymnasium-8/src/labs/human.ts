import { contraception, cycle, cycleHeadings, reflex } from "../figures";
import {
  eyeFocus,
  eyeScene,
  illusion,
  placenta,
  receptors,
  type EyeGlass,
  type EyeShape,
} from "../figures/body";
import { flow, lineChart, table } from "../figures/draw";
import { choice, sceneLab, type LabDef, type LabState } from "./core";

const reflexDescriptions = [
  "Die heiße Fläche ist der auslösende Reiz.",
  "Sinneszellen in der Haut reagieren und ein Signal entsteht.",
  "Afferente Nervenfasern führen zum zentralen Nervensystem.",
  "Der Reflex wird im Rückenmark verschaltet. An chemischen Synapsen wirken Botenstoffe.",
  "Efferente Fasern führen zum Erfolgsorgan.",
  "Der Muskel zieht sich zusammen. Die Hand bewegt sich weg.",
];

export const signal = sceneLab(
  "Ein Signal verfolgen",
  "Wähle die Stationen und unterscheide die beiden Nervenrichtungen.",
  "Station der Reiz-Reaktions-Kette",
  reflex.map(([name], i) => ({
    key: String(i),
    label: name,
    description: reflexDescriptions[i],
    draw: () => flow(reflex, i),
    goal: (
      {
        2: "Zeig das afferente Signal zum Rückenmark.",
        4: "Zeig das efferente Signal zum Erfolgsorgan.",
      } as Record<number, string>
    )[i],
  })),
);

const eyeSettings = (s: LabState) => ({
  shape: s.shape as EyeShape,
  glass: s.glass as EyeGlass,
  near: s.distance === "nah",
  curvature: Number(s.lens),
});

export const optics: LabDef = {
  title: "Strahlen im Modellauge",
  prompt:
    "Stelle einen nahen Gegenstand scharf. Wechsle danach zur Ferne und probiere Korrekturgläser für beide Sehfehler.",
  init: () => ({ shape: "normal", glass: "kein", distance: "fern", lens: 0 }),
  controls: () => [
    choice("distance", "Gegenstand", [
      ["fern", "Fern"],
      ["nah", "Nah"],
    ]),
    {
      type: "range",
      key: "lens",
      label: "Krümmung der Augenlinse",
      min: 0,
      max: 2,
      step: 1,
      format: (value) => ["flach", "mittel", "rund"][value],
    },
    choice("shape", "Augapfel", [
      ["normal", "Normalsichtig"],
      ["kurz", "Kurzsichtig (lang)"],
      ["weit", "Weitsichtig (kurz)"],
    ]),
    choice("glass", "Korrekturglas", [
      ["kein", "Keins"],
      ["zerstreuung", "Zerstreuung"],
      ["sammel", "Sammellinse"],
    ]),
  ],
  goals: (s) => {
    const { shape, glass, near, curvature } = eyeSettings(s);
    return [
      {
        text: "Stell in der Nähe mit der Augenlinse scharf.",
        met: shape === "normal" && near && curvature === 2 && glass === "kein",
      },
      {
        text: "Korrigiere Kurzsichtigkeit für die Ferne.",
        met: shape === "kurz" && !near && curvature === 0 && glass === "zerstreuung",
      },
      {
        text: "Korrigiere Weitsichtigkeit für die Ferne.",
        met: shape === "weit" && !near && curvature === 0 && glass === "sammel",
      },
    ];
  },
  draw: (s) => {
    const { shape, glass, near, curvature } = eyeSettings(s);
    return eyeScene(shape, glass, near, curvature);
  },
  readout: (s) => {
    const { shape, glass, near, curvature } = eyeSettings(s);
    const deviation = eyeFocus(near, curvature, glass, shape);
    return deviation === 0
      ? "Der Brennpunkt liegt auf der Netzhaut. Das Bild ist im Modell scharf."
      : `Der Brennpunkt liegt ${deviation < 0 ? "vor" : "hinter"} der Netzhaut. Das Bild ist im Modell unscharf.`;
  },
};

export const vision = sceneLab(
  "Zwei Strecken, ein Längeneindruck",
  "Vergleiche die Strecken erst mit und dann ohne schräge Enden.",
  "Zeichnung",
  [
    {
      key: "context",
      label: "Mit Enden",
      description: "Wirken die beiden waagerechten Strecken unterschiedlich lang?",
      draw: () => illusion(true),
    },
    {
      key: "plain",
      label: "Enden ausblenden",
      description:
        "Die waagerechten Strecken haben dieselbe Länge. Die schrägen Enden beeinflussen den Eindruck.",
      draw: () => illusion(false),
      goal: "Entferne den Kontext und vergleiche die Strecken direkt.",
    },
  ],
);

export const hormone = sceneLab(
  "Wer empfängt das Hormon?",
  "Sende über denselben Blutstrom Hormon A oder B und vergleiche, welche Zielzellen reagieren.",
  "Hormon im Blut",
  [
    {
      key: "start",
      label: "Ohne Signal",
      description: "Die Zellen haben unterschiedlich geformte Rezeptoren.",
      draw: () => receptors(""),
    },
    {
      key: "a",
      label: "Hormon A",
      description: "Zwei Zellen haben den passenden runden Rezeptor. Sie reagieren auf Hormon A.",
      draw: () => receptors("a"),
      goal: "Finde das Hormon, auf das zwei Zellen reagieren.",
    },
    {
      key: "b",
      label: "Hormon B",
      description:
        "Nur die mittlere Zelle hat den passenden eckigen Rezeptor. Sie reagiert auf Hormon B.",
      draw: () => receptors("b"),
      goal: "Finde das Hormon, auf das die mittlere Zelle reagiert.",
    },
  ],
);

const glucoseChart = (values: number[]) =>
  lineChart(
    "Blutzucker im qualitativen Modell",
    "Modellverlauf",
    "Blutzucker · relative Skala",
    ["Start", "Änderung", "Reaktion", "Später"],
    values,
    [0, 2, 4, 6, 8],
  );

export const glucose = sceneLab(
  "Blutzucker und Rückkopplung",
  "Wähle Mahlzeit oder Esspause. Erkläre mit dem Verlauf, in welche Richtung das Hormon wirkt.",
  "Modellsituation",
  [
    {
      key: "start",
      label: "Ausgangslage",
      description:
        "Beginne mit einem ausgeglichenen Modellverlauf. Die Skala zeigt keine medizinischen Messwerte.",
      draw: () => glucoseChart([4, 4, 4, 4]),
    },
    {
      key: "meal",
      label: "Mahlzeit",
      description:
        "Der Blutzucker steigt. Insulin fördert die Aufnahme und Speicherung von Glukose. Der Spiegel sinkt wieder.",
      draw: () => glucoseChart([4, 7, 5, 4]),
      goal: "Finde die Rückkopplung, die einem Anstieg entgegenwirkt.",
    },
    {
      key: "pause",
      label: "Esspause",
      description:
        "Der Blutzucker sinkt. Glukagon fördert die Glukoseabgabe der Leber. Der Spiegel steigt wieder.",
      draw: () => glucoseChart([4, 2, 3, 4]),
      goal: "Finde die Rückkopplung, die einem Absinken entgegenwirkt.",
    },
    {
      key: "resistance",
      label: "Insulinwirkung geringer",
      description:
        "Nach der Mahlzeit bleibt der Modellwert länger erhöht. Die Zielzellen reagieren schwächer auf Insulin.",
      draw: () => glucoseChart([4, 7, 7, 6]),
      goal: "Vergleiche eine schwächere Insulinwirkung mit der Mahlzeit.",
    },
  ],
);

const activation = (values: number[]) =>
  lineChart(
    "Mögliche Aktivierung bei Stress",
    "Zeitlicher Verlauf",
    "Aktivierung · relative Skala",
    ["Davor", "Auslöser", "Danach", "Später"],
    values,
    [0, 2, 4, 6, 8],
  );

export const tension = sceneLab(
  "Aktivierung und Erholung",
  "Vergleiche kurzen Stress mit Erholung und mehrfache Belastung. Die Kurve zeigt ein mögliches Muster.",
  "Verlauf",
  [
    {
      key: "start",
      label: "Ruhe",
      description: "Der Modellwert bleibt niedrig. Die Kurven sind keine Messungen.",
      draw: () => activation([2, 2, 2, 2]),
    },
    {
      key: "short",
      label: "Vortrag mit Pause",
      description:
        "Der Sympathikus und Adrenalin können die Aktivierung schnell erhöhen. Nach dem Vortrag kann sie wieder sinken.",
      draw: () => activation([2, 7, 4, 2]),
      goal: "Finde einen Verlauf mit deutlicher Erholung.",
    },
    {
      key: "long",
      label: "Belastung hält an",
      description:
        "Bei anhaltendem Stress kann die Erholung verzögert sein. Auch Cortisol kann dabei eine Rolle spielen.",
      draw: () => activation([2, 7, 7, 5]),
      goal: "Finde einen Verlauf, bei dem die Aktivierung länger hoch bleibt.",
    },
  ],
);

export const phases = sceneLab(
  "Zyklus in zwei Spuren",
  "Wechsle die Phase und lies Hormonsignal und Körpervorgang nebeneinander. Das Modell gibt keine festen Zyklustage vor.",
  "Abschnitt",
  cycle.map(([label], i) => ({
    key: String(i),
    label,
    description: [
      "Mit der Blutung beginnt ein neuer Zyklus. FSH unterstützt die Follikelreifung.",
      "Östrogene aus dem wachsenden Follikel fördern den Aufbau der Schleimhaut.",
      "Ein starker LH-Anstieg löst den Eisprung aus.",
      "Der Gelbkörper bildet Progesteron. Die Gebärmutterschleimhaut bleibt vorbereitet.",
      "Wenn sich keine Schwangerschaft entwickelt, bildet sich der Gelbkörper zurück. Die Hormonspiegel sinken.",
    ][i],
    draw: () => table("Zyklusabschnitte", cycleHeadings, cycle, i),
    goal: (
      {
        2: "Zeig die Phase mit starkem LH-Anstieg.",
        3: "Zeig die Phase, in der der Gelbkörper Progesteron bildet.",
        4: "Zeig, was ohne Schwangerschaft zur nächsten Blutung führt.",
      } as Record<number, string>
    )[i],
  })),
);

export const exchange = sceneLab(
  "Welche Richtung nimmt der Stoff?",
  "Wähle einen Stoff und folge dem Pfeil über die Austauschfläche.",
  "Stoff",
  [
    {
      key: "start",
      label: "Übersicht",
      description: "Die Gefäße bleiben getrennt. Stoffe können die Austauschfläche überqueren.",
      draw: () => placenta(),
    },
    {
      key: "sauerstoff",
      label: "Sauerstoff",
      description: "Sauerstoff gelangt aus dem mütterlichen Blut in die kindlichen Gefäße.",
      draw: () => placenta("sauerstoff"),
      goal: "Verfolge Sauerstoff zum Kind.",
    },
    {
      key: "co2",
      label: "Kohlenstoffdioxid",
      description:
        "Kohlenstoffdioxid gelangt aus den kindlichen Gefäßen zum mütterlichen Kreislauf.",
      draw: () => placenta("co2"),
      goal: "Verfolge ein Stoffwechselprodukt in der Gegenrichtung.",
    },
    {
      key: "alkohol",
      label: "Alkohol",
      description:
        "Auch Alkohol kann die Austauschfläche passieren und die Entwicklung des Kindes schädigen.",
      draw: () => placenta("alkohol"),
      goal: "Finde ein Beispiel für einen Stoff, den die Plazenta nicht zuverlässig zurückhält.",
    },
  ],
);

const compareMethods = (i: number) =>
  table(
    "Vergleich der Verhütungsmethoden",
    ["Methode", "Wirkung", "STI-Schutz", "Anwendung"],
    contraception,
    i,
  );
export const methods = sceneLab(
  "Was passt zum Kriterium?",
  "Wähle ein Kriterium und sieh, welches Beispiel im Vergleich hervorgehoben wird.",
  "Gesuchte Eigenschaft",
  [
    {
      key: "start",
      label: "Alle Methoden",
      description:
        "Die Methoden haben unterschiedliche Wirkungsweisen. Eine fachliche Beratung hilft, Vor- und Nachteile einzuordnen.",
      draw: () => compareMethods(-1),
    },
    {
      key: "barrier",
      label: "Barriere mit STI-Schutz",
      description:
        "Das Kondom hält Spermien zurück und senkt bei korrekter Anwendung das Risiko vieler STI.",
      draw: () => compareMethods(0),
      goal: "Finde die Barriere mit zusätzlichem STI-Schutz.",
    },
    {
      key: "ovulation",
      label: "Eisprung hemmen",
      description: "Viele Pillen hemmen den Eisprung und verändern den Schleim am Gebärmutterhals.",
      draw: () => compareMethods(1),
      goal: "Finde das hormonelle Beispiel.",
    },
    {
      key: "copper",
      label: "Hormonfrei und langfristig",
      description:
        "Die Kupferspirale wirkt über freigesetztes Kupfer langfristig und ist hormonfrei.",
      draw: () => compareMethods(2),
      goal: "Finde eine längerfristige hormonfreie Methode.",
    },
  ],
);
