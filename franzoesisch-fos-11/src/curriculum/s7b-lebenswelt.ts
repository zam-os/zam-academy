import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const common = ["5.1", "5.2"];
const specs: LessonSpec[] = [
  {
      id: "frfos11-vie-jeunes",
      lb: 7,
      unit: "5",
      covers: [...common, "5.3"],
      title: "Lebensstil, Ausbildung, Zukunft und Beziehungen",
      intro: "Gesellschaftliche Themen werden vergleichbar, wenn persönliche Erfahrung und strukturelle Bedingungen getrennt bleiben.",
      explanation:
        "Behandle Lebensstil, Ausbildung und zwischenmenschliche Beziehungen als miteinander verbundene Entscheidungssituationen. Markiere Wahlmöglichkeiten, Voraussetzungen, Rollen und Folgen. Ein Einzelfall zeigt Erfahrung, nicht automatisch ein nationales Muster. Vergleiche nur gleichartige Kategorien und begründe, welche Perspektive für deine Kommunikationsabsicht relevant ist.",
      takeaway:
        "Junges Erwachsenenleben lässt sich über Entscheidungen, Zugänge, Beziehungen und Folgen beschreiben, ohne individuelle Beispiele zu nationalen Regeln zu verallgemeinern.",
      terms: [
        { term: "mode de vie", text: "eine konkrete, historisch und sozial geprägte Weise zu wohnen, zu lernen, zu arbeiten und Beziehungen zu gestalten" },
        { term: "transition", text: "ein Übergang zwischen Ausbildungs-, Lebens- oder Arbeitsphasen mit neuen Rollen und Bedingungen" },
        { term: "perspective d’avenir", text: "die begründete Vorstellung möglicher weiterer Wege und ihrer Voraussetzungen" },
      ],
      example: {
        title: "Zwei Wege nach der Schule",
        text: "Eine Person plant ein Studium, eine andere Ausbildung und Mobilität. Beide nennen Unterstützung, Kosten und Wohnort, ohne dass der verschiedene Weg als richtig oder falsch gilt.",
        analysis:
          "Der Vergleich richtet sich auf Bedingungen und Entscheidung, nicht auf das Prestige einer Kategorie. Beziehungen und Wohnsituation verändern die praktische Umsetzbarkeit.",
      },
      quiz: {
        question: "Welche Frage führt zu einem belastbaren Vergleich zweier Zukunftspläne?",
        answer: "Welche Bedingungen, Rollen und Folgen beeinflussen jede konkrete Entscheidung?",
        wrong: [
          "Welche Antwort klingt allgemein typisch, obwohl konkrete Bedingungen und Rollen fehlen?",
          "Welche Person wirkt erfolgreicher, wenn man Zugang, Beziehungen und Folgen nicht prüft?",
        ],
        explanation:
          "Bedingungen und Folgen machen Entscheidungen untersuchbar. Nationale oder moralische Pauschalurteile überschreiten die Beispiele.",
      },
      steps: [
        "Formuliere die konkrete Lebens- oder Ausbildungsentscheidung.",
        "Trenne persönliche Präferenz, gesellschaftliche Bedingung und institutionelle Regel.",
        "Vergleiche Zugang, Unterstützung, Beziehungskontext und mögliche Folgen.",
        "Benenne begrenzte Schlussfolgerung und eine offene, aktuelle Forschungsfrage.",
      ],
      casework: {
        title: "Ein Zukunftsgespräch",
        story:
          "Zwei Jugendliche nennen verschiedene Wege. Ein Arbeitsblatt fordert « la voie belge »; tatsächlich geht es um Region, Wohnsituation, Familienunterstützung und Zugang zu einer Ausbildung.",
      },
      tasks: {
        guided:
          "Ordne einen Fall zu Lebensstil, Ausbildung, Zukunft und Beziehung und schreibe dazu vier sachlich vergleichbare Fragen.",
        transfer:
          "Plane eine Diskussion oder Mediation über zwei Zukunftswege und begründe, warum keine einzelne Lebensform als allgemeine Norm dargestellt wird.",
        guidedModel:
          "Fragen: Welche Ausbildung passt zum Vorwissen? Welche Bedingungen gelten regional? Wie verändern Wohnen und Beziehungen die Entscheidung? Welche Unterstützung ist verfügbar? Der Fall zeigt mehrere Faktoren, nicht eine typische Person.",
        transferModel:
          "Ich vermittle beide Wege nach denselben Kategorien: Zugang, Dauer, Unterstützung, Mobilität und persönliches Ziel. Die Moderation prüft, ob ein Vorteil objektiv, persönlich oder situationsgebunden ist. Daraus entsteht eine faire Auswahl, keine Rangliste der Lebensmodelle.",
      },
      sourceIds: ["lp"],
    }
];

export const S7B: Lesson[] = specs.map(makeLesson);
