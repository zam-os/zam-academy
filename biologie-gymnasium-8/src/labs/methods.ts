import { pollinatorChart } from "../figures";
import { bars, flow, table } from "../figures/draw";
import { choice, sceneLab, type LabDef } from "./core";

export const trial: LabDef = {
  title: "Versuchsplan im Vergleich",
  prompt:
    "Ändere die Feuchtigkeit und prüfe, wie ein zusätzlicher Lichtunterschied deine Deutung beeinflusst.",
  init: () => ({ moisture: "gleich", light: "gleich" }),
  controls: () => [
    choice("moisture", "Feuchtigkeit", [
      ["gleich", "Beide gleich"],
      ["verschieden", "Eine Seite feucht"],
    ]),
    choice("light", "Helligkeit", [
      ["gleich", "Beide gleich"],
      ["verschieden", "Versuchsseite dunkler"],
    ]),
  ],
  goals: (s) => [
    {
      text: "Stell einen fairen Vergleich der Feuchtigkeit ein.",
      met: s.moisture === "verschieden" && s.light === "gleich",
    },
    {
      text: "Finde einen Aufbau, in dem die Beleuchtung den Schluss stört.",
      met: s.moisture === "verschieden" && s.light === "verschieden",
    },
  ],
  draw: (s) => {
    const wet = s.moisture === "verschieden";
    const dark = s.light === "verschieden";
    return table(
      "Zwei Seiten im Versuchsplan",
      ["Bedingung", "Versuchsseite", "Vergleichsseite"],
      [
        ["Unterlage", "Papier", "Papier"],
        ["Feuchtigkeit", wet ? "Feucht" : "Trocken", "Trocken"],
        ["Licht", dark ? "Dunkler" : "Hell", "Hell"],
        ["Temperatur", "Gleich", "Gleich"],
      ],
    );
  },
  readout: (s) =>
    s.moisture === "gleich"
      ? "Beide Seiten sind trocken. Der Einfluss von Feuchtigkeit lässt sich so nicht vergleichen."
      : s.light === "gleich"
        ? "Nur die Feuchtigkeit ist verschieden. Unterschiedliche Fundzahlen ließen sich mit der Feuchtigkeit in Beziehung setzen."
        : "Feuchtigkeit und Licht ändern sich zusammen. Beide könnten eine unterschiedliche Verteilung erklären.",
};

export const key = sceneLab(
  "Uferfunde zuordnen",
  "Wähle die Merkmalskombination eines Fundes. Verfolge die Schritte bis zur passenden Gruppe.",
  "Erkennbares Merkmal",
  [
    {
      key: "start",
      label: "Übersicht",
      description: "Zähle zuerst die Beine, dann prüfe Bewegungsweise oder Körperbau.",
      draw: () =>
        flow([
          ["Fund", "Beobachte ein Tier"],
          ["Beine zählen", "Sechs oder keine sichtbaren Beine?"],
          ["Weiter prüfen", "Bewegung oder Gehäuse?"],
        ]),
    },
    {
      key: "lauf",
      label: "Sechs Beine · läuft",
      description:
        "Lange Beine und Laufen auf der Wasseroberfläche stützen die Zuordnung zum Wasserläufer.",
      draw: () =>
        flow(
          [
            ["Sechs Beine", "Insekt"],
            ["Oberfläche", "Läuft auf dem Wasser"],
            ["Gruppe", "Wasserläufer"],
          ],
          2,
        ),
      goal: "Bestimme den Fund, der auf der Wasseroberfläche läuft.",
    },
    {
      key: "schwimm",
      label: "Sechs Beine · schwimmt auf dem Rücken",
      description: "In diesem vereinfachten Schlüssel führt die Rückenlage zum Rückenschwimmer.",
      draw: () =>
        flow(
          [
            ["Sechs Beine", "Insekt"],
            ["Rückenlage", "Schwimmt unter der Oberfläche"],
            ["Gruppe", "Rückenschwimmer"],
          ],
          2,
        ),
      goal: "Unterscheide das schwimmende Insekt vom Wasserläufer.",
    },
    {
      key: "gehaeuse",
      label: "Weicher Fuß · Gehäuse",
      description:
        "Ein weicher Kriechfuß und ein Gehäuse führen hier zur Gruppe der Wasserschnecken.",
      draw: () =>
        flow(
          [
            ["Keine Beine", "Kriecht auf einem weichen Fuß"],
            ["Gehäuse", "Hartes, spiraliges Gehäuse"],
            ["Gruppe", "Wasserschnecke"],
          ],
          2,
        ),
      goal: "Finde das Tier mit Kriechfuß und Gehäuse.",
    },
  ],
);

export const charts = sceneLab(
  "Daten umzeichnen",
  "Wechsle bei denselben Zählungen die Darstellungsform. Vergleiche, was jeweils gut erkennbar ist.",
  "Darstellung",
  [
    {
      key: "dots",
      label: "Punkte",
      description: "Jeder Punkt zeigt eine einzelne Zählung am zugehörigen Tag.",
      draw: () => pollinatorChart("dots"),
    },
    {
      key: "line",
      label: "Linie",
      description:
        "Die Linie verbindet die Zähltage. Erst ein Anstieg von 4 auf 7, dann ein Rückgang auf 6.",
      draw: () => pollinatorChart("line"),
      goal: "Lass dir den Verlauf zwischen den Tagen anzeigen.",
    },
    {
      key: "bars",
      label: "Säulen",
      description:
        "Die Höhen der Säulen lassen sich vergleichen. Der zweite Tag hat mit sieben Besuchen den höchsten Wert.",
      draw: () => pollinatorChart("bars"),
      goal: "Vergleiche die drei Tageswerte als Säulen.",
    },
  ],
);

export const sound: LabDef = {
  title: "Lautstärke und Hörzeit",
  prompt:
    "Erkunde, warum dieselbe Lautstärke je nach Hörzeit anders ins Gewicht fällt. Die Skala ist eine qualitative Illustration.",
  init: () => ({ loud: "leiser", duration: "kurz" }),
  controls: () => [
    choice("loud", "Lautstärke", [
      ["leiser", "Leiser"],
      ["lauter", "Lauter"],
    ]),
    choice("duration", "Hörzeit", [
      ["kurz", "Kurz"],
      ["lang", "Länger"],
    ]),
  ],
  goals: (s) => [
    {
      text: "Erhöhe bei kurzer Hörzeit nur die Lautstärke.",
      met: s.loud === "lauter" && s.duration === "kurz",
    },
    {
      text: "Vergleiche danach dieselbe Lautstärke bei längerer Hörzeit.",
      met: s.loud === "lauter" && s.duration === "lang",
    },
  ],
  draw: (s) => {
    const level = s.loud === "lauter" ? 3 : 1;
    const time = s.duration === "lang" ? 3 : 1;
    return bars(
      "Illustrative Skala · mehr bedeutet stärkere Belastung",
      [
        ["Leiser und kurz zum Vergleich", 1],
        ["Gewählte Kombination", level * time],
      ],
      9,
    );
  },
  readout: (s) =>
    `Deine Einstellung: ${s.loud === "lauter" ? "lauter" : "leiser"} und ${s.duration === "lang" ? "länger" : "kurz"}. Leiseres Hören und Pausen können die Belastung senken. Die Balken geben keine Grenzwerte an.`,
};
