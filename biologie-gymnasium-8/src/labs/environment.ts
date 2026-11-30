import { addiction, materialFlow } from "../figures";
import { bars, flow } from "../figures/draw";
import { fish, riverScene, successionScene } from "../figures/field";
import { choice, sceneLab, type LabDef } from "./core";

export const decoy: LabDef = {
  title: "Zwei Faktoren im Attrappenversuch",
  prompt:
    "Ändere die Bauchfarbe und die Revierbereitschaft getrennt. Die Annäherungen sind ausgedachte Übungswerte.",
  init: () => ({ color: "grau", readiness: "niedrig" }),
  controls: () => [
    choice("color", "Bauchfarbe", [
      ["grau", "Grau"],
      ["rot", "Rot"],
    ]),
    choice("readiness", "Revierbereitschaft", [
      ["niedrig", "Gering"],
      ["hoch", "Hoch"],
    ]),
  ],
  goals: (s) => [
    {
      text: "Vergleiche die graue Attrappe bei hoher Bereitschaft.",
      met: s.color === "grau" && s.readiness === "hoch",
    },
    {
      text: "Finde die Kombination mit den meisten Annäherungen.",
      met: s.color === "rot" && s.readiness === "hoch",
    },
  ],
  draw: (s) => {
    const red = s.color === "rot";
    const ready = s.readiness === "hoch";
    const count = ready ? (red ? 7 : 2) : red ? 1 : 0;
    return (
      fish(red) +
      bars("Annäherungen in derselben Beobachtungszeit", [["Gewählte Einstellung", count]], 8)
    );
  },
  readout: (s) =>
    s.readiness === "hoch"
      ? "Im Modell wirkt die Bauchfarbe bei hoher Revierbereitschaft stärker."
      : "Bei geringer Revierbereitschaft nähert sich der Stichling beiden Attrappen kaum.",
};

export const conditioning = sceneLab(
  "Kopplung oder Konsequenz?",
  "Vergleiche zwei Lernversuche mit einer Kontrollsituation.",
  "Modellversuch",
  [
    {
      key: "control",
      label: "Unabhängige Signale",
      description:
        "Ton und Futter treten unabhängig auf. Der Ton kündigt Futter kaum verlässlich an.",
      draw: () =>
        flow([
          ["Ton", "Tritt für sich auf"],
          ["Futter", "Tritt unabhängig auf"],
          ["Kontrolle", "Kein verlässliches Ankündigen"],
        ]),
    },
    {
      key: "classic",
      label: "Ton kündigt Futter an",
      description:
        "Nach wiederholter Kopplung kann der Ton allein Speichelfluss auslösen. Zwei Reize wurden verknüpft.",
      draw: () =>
        flow(
          [
            ["Ton", "Kündigt Futter an"],
            ["Futter", "Löst Speichelfluss aus"],
            ["Test", "Ton allein kann Speichelfluss auslösen"],
          ],
          2,
        ),
      goal: "Finde eine gelernte Reaktion auf ein Ankündigungssignal.",
    },
    {
      key: "operant",
      label: "Belohnung nach Hinsetzen",
      description:
        "Die Belohnung folgt nur auf das Hinsetzen. Tritt Hinsetzen später häufiger auf, wurde es verstärkt.",
      draw: () =>
        flow(
          [
            ["Handlung", "Hund setzt sich"],
            ["Folge", "Darauf folgt eine Belohnung"],
            ["Später", "Hinsetzen kann häufiger werden"],
          ],
          2,
        ),
      goal: "Finde eine Folge, die eine Handlung häufiger werden lässt.",
    },
  ],
);

export const loop = sceneLab(
  "Am Suchtkreislauf ansetzen",
  "Die späteren Folgen können zum neuen Auslöser werden. Markiere mögliche Ansatzpunkte in der fiktiven Situation.",
  "Ansatzpunkt",
  [
    {
      key: "start",
      label: "Schleife ansehen",
      description:
        "Die kurzfristige Wirkung kann das Muster verstärken. Neue Belastungen können den nächsten Durchlauf auslösen.",
      draw: () => flow(addiction),
    },
    {
      key: "earlier",
      label: "Vor dem Auslöser",
      description:
        "Mit Rückhalt lassen sich belastende Situationen anders vorbereiten oder ändern.",
      draw: () => flow(addiction, 0),
      goal: "Finde einen Ansatz, bevor das Verlangen entsteht.",
    },
    {
      key: "moment",
      label: "Beim Verlangen",
      description:
        "Eine Pause, ein Gespräch oder ein Ortswechsel kann die nächsten Schritte verändern.",
      draw: () => flow(addiction, 1),
      goal: "Finde einen Ansatz im Moment des Verlangens.",
    },
    {
      key: "support",
      label: "Nach schädlichen Folgen",
      description:
        "Bei wiederholten Problemen kann eine Suchtberatungsstelle helfen, Muster und Behandlungsmöglichkeiten zu klären.",
      draw: () => flow(addiction, 4),
      goal: "Finde einen Ansatz für Unterstützung bei wiederholten Folgen.",
    },
  ],
);

export const succession = sceneLab(
  "Eine Kiesbank im Wandel",
  "Wechsle zwischen Zuständen und prüfe, wie erneutes Hochwasser eine Entwicklung verändern kann.",
  "Zustand am Fluss",
  [
    {
      key: "bare",
      label: "Frischer Kies",
      description: "Auf neu abgelagertem Kies sind noch wenige Pflanzen sichtbar.",
      draw: () => successionScene("kies"),
    },
    {
      key: "young",
      label: "Pionierbewuchs",
      description: "Einige Pflanzen können sich auf dem jungen Standort ansiedeln.",
      draw: () => successionScene("pioniere"),
      goal: "Zeig den ersten sichtbaren Bewuchs.",
    },
    {
      key: "mature",
      label: "Späterer Bewuchs",
      description: "Wo Samen, Feuchtigkeit und Boden passen, können junge Weiden hinzukommen.",
      draw: () => successionScene("weiden"),
      goal: "Zeig einen Zustand mit mehreren Wuchsformen.",
    },
    {
      key: "flood",
      label: "Erneutes Hochwasser",
      description:
        "Wasser kann Bewuchs abtragen und neuen Kies ablagern. Sukzession kann auf Teilflächen neu einsetzen.",
      draw: () => successionScene("pioniere", true),
      goal: "Zeig einen natürlichen Vorgang, der Bewuchs verändern kann.",
    },
  ],
);

export const floodplain: LabDef = {
  title: "Wie viel Raum hat der Fluss?",
  prompt:
    "Stelle Hochwasser ein und vergleiche den eng eingefassten Fluss mit einer angeschlossenen Aue. Die Karte bleibt schematisch.",
  init: () => ({ bank: "eng", water: "normal" }),
  controls: () => [
    choice("bank", "Entwurf", [
      ["eng", "Eng eingefasst"],
      ["aue", "Aue anschließen"],
    ]),
    choice("water", "Wasserstand", [
      ["normal", "Normal"],
      ["hoch", "Hochwasser"],
    ]),
  ],
  goals: (s) => [
    {
      text: "Beobachte Hochwasser im eng eingefassten Fluss.",
      met: s.bank === "eng" && s.water === "hoch",
    },
    {
      text: "Gib der Aue bei Hochwasser Raum für Überflutung.",
      met: s.bank === "aue" && s.water === "hoch",
    },
  ],
  draw: (s) => riverScene(s.bank === "aue" ? "aue" : "eng", s.water === "hoch"),
  readout: (s) =>
    s.water !== "hoch"
      ? "Bei normalem Wasserstand ist vor allem das Flussbett gefüllt."
      : s.bank === "eng"
        ? "Nahe Deiche begrenzen die seitliche Ausbreitung. Das Wasser bleibt auf engem Raum."
        : "Die Aue kann zeitweise Wasser aufnehmen. Gelände und Abfluss bestimmen, wie stark der Effekt am echten Ort ausfällt.",
};

export const materials = sceneLab(
  "Stoffstrom beeinflussen",
  "Erkunde, an welcher Station verschiedene Entscheidungen wirken.",
  "Handlung",
  [
    {
      key: "start",
      label: "Stoffweg ansehen",
      description:
        "Die Kette reicht von der Rohstoffgewinnung bis zur Rücknahme. Materialien können teilweise zurück in die Produktion gelangen.",
      draw: () => flow(materialFlow),
    },
    {
      key: "repair",
      label: "Gerät reparieren",
      description:
        "Bei der Nutzung wird ein Ersatz hinausgeschoben. Das kann Material für ein neues Gerät sparen.",
      draw: () => flow(materialFlow, 3),
      goal: "Finde eine persönliche Möglichkeit, die Nutzung zu verlängern.",
    },
    {
      key: "policy",
      label: "Reparierbarkeit vorschreiben",
      description:
        "Vorgaben können schon die Gerätegestaltung verändern, etwa bei Ersatzteilen und austauschbaren Bauteilen.",
      draw: () => flow(materialFlow, 1),
      goal: "Finde einen politischen Hebel, der bei der Herstellung ansetzt.",
    },
    {
      key: "collect",
      label: "Altgerät abgeben",
      description:
        "Bei der Rücknahme können Geräte zur Wiederverwendung geprüft und einzelne Stoffe zurückgewonnen werden.",
      draw: () => flow(materialFlow, 4),
      goal: "Finde einen Hebel am Ende der Nutzung.",
    },
  ],
);
