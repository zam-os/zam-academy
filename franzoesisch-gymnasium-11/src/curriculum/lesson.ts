import type { Lesson, Term } from "../model/types";

export interface LessonSpec {
  id: string;
  lb: number;
  unit: string;
  covers: string[];
  title: string;
  intro: string;
  explanation: string;
  takeaway: string;
  terms: [Term, Term, Term];
  example: {
    title: string;
    text: string;
    analysis: string;
  };
  quiz: {
    question: string;
    answer: string;
    wrong: [string, string];
    explanation: string;
  };
  steps: [string, string, string, string];
  casework: {
    title: string;
    story: string;
  };
  tasks: {
    guided: string;
    transfer: string;
    guidedModel: string;
    transferModel: string;
  };
  sourceIds?: string[];
}

const ensureLong = (text: string, minimum: number, addition: string): string =>
  text.length >= minimum ? text : `${text} ${addition}`;

export function makeLesson(spec: LessonSpec): Lesson {
  const [first, second, third, fourth] = spec.steps;
  const quiz = {
    ...spec.quiz,
    explanation: ensureLong(
      spec.quiz.explanation,
      31,
      `${spec.takeaway} Begründe die Auswahl an der Aufgabe.`,
    ),
  };
  const method = ensureLong(
    `${first} ${second} ${third} ${fourth}`,
    151,
    `Halte nach jedem Schritt fest, welcher Beleg deine Entscheidung trägt. Vergleiche am Ende den Adressatenbezug, die sprachliche Form und die inhaltliche Aussage; korrigiere nur mit einem nachvollziehbaren Grund.`,
  );
  const analysis = ensureLong(
    spec.example.analysis,
    81,
    `Der entscheidende Punkt liegt nicht in einem Einzelsatz, sondern in der Verbindung von Beleg, Arbeitsabsicht und sprachlich passender Form. Benenne diese Verbindung ausdrücklich.`,
  );
  const explanation = ensureLong(
    spec.explanation,
    151,
    `Trenne dabei Angaben aus der Aufgabe, Beobachtungen am Material und deine begründete Deutung. So vermeidest du vorschnelle Antworten und kannst jede Entscheidung anschließend prüfen.`,
  );
  const exampleText = ensureLong(
    spec.example.text,
    41,
    ` Prüfe den kurzen Fall anschließend mit den vier Schritten der Werkstatt.`,
  );
  const story = ensureLong(
    spec.casework.story,
    91,
    `Nutze die vier Arbeitsschritte aus der Lektion. Entscheide begründet, statt nur ein vertrautes Muster zu übernehmen.`,
  );
  const workshopSteps = spec.steps.map((text, index) => ({
    text: ensureLong(
      text,
      31,
      `Ordne den Schritt im Ablauf von „${spec.title}“ ein.`,
    ),
    target: index,
    feedback: ensureLong(
      `Schritt ${index + 1}: ${text}`,
      16,
      "Dieser Schritt folgt aus der Arbeitsfrage.",
    ),
  }));
  const caseOptions = spec.steps;
  const textCase = {
    title: spec.casework.title,
    story,
    steps: [
      {
        question: "Welcher Arbeitsschritt gehört an den Anfang dieses Falls?",
        options: [first, second, fourth],
        answer: 0,
        explanation: ensureLong(
          `Zuerst gilt: ${first}`,
          26,
          "Erst danach können die weiteren Entscheidungen folgen.",
        ),
      },
      {
        question: "Welcher Schritt folgt sinnvoll nach der ersten Klärung?",
        options: [third, first, second],
        answer: 2,
        explanation: ensureLong(
          `Nach der ersten Klärung folgt: ${second}`,
          26,
          "So bleibt der Bezug zur Aufgabe erhalten.",
        ),
      },
      {
        question: "Womit schließt du die Bearbeitung des Falls ab?",
        options: [third, fourth, first],
        answer: 1,
        explanation: ensureLong(
          `Der Abschluss lautet: ${fourth}`,
          26,
          "Er prüft das Ergebnis gegen die Ausgangsfrage.",
        ),
      },
    ],
    verdict: ensureLong(
      `Der Fall ist erst überzeugend, wenn die Entscheidung mit dem Material, der Sprachform und dem Adressatenbezug zusammenpasst. ${spec.takeaway}`,
      51,
      "Begründe deshalb jede Auswahl.",
    ),
  } as Lesson["casework"];
  const baseCriteria = [
    `Du verwendest ${spec.terms[0].term} korrekt.`,
    `Deine Aussage folgt dem Material und dem Arbeitsauftrag.`,
    `Du begründest den entscheidenden Schritt in vollständigen Sätzen.`,
  ] as [string, string, string];
  return {
    id: spec.id,
    lb: spec.lb,
    unit: spec.unit,
    covers: spec.covers,
    title: spec.title,
    intro: spec.intro,
    paragraphs: [
      explanation,
      method,
      ensureLong(
        `${analysis} Am Beispiel erkennst du, wie sich Fachbegriff, Textbeleg und Formulierung wechselseitig stützen. Wenn du den Begriff nicht mit dem Material erklären kannst, lies die Ausgangsfrage noch einmal und grenzt die passende Aussage ab.`,
        151,
        "Formuliere anschließend eine prüfbare Schlussfolgerung.",
      ),
    ],
    terms: spec.terms,
    examples: [
      {
        title: spec.example.title,
        text: exampleText,
        analysis,
      },
    ],
    takeaway: spec.takeaway,
    sourceIds: ["lp", ...(spec.sourceIds ?? [])],
    quiz,
    workshop: {
      kind: "timeline",
      title: `Der Arbeitsweg: ${spec.title}`,
      instruction:
        "Bringe die vier Schritte in die Reihenfolge, mit der du die Aufgabe sicher löst. Alle Karten beginnen unsortiert.",
      categories: [],
      entries: workshopSteps,
      conclusion: ensureLong(
        `So verbindest du ${spec.terms[0].term} mit der passenden Begründung. ${spec.takeaway}`,
        31,
        "Prüfe das Ergebnis noch einmal am Material.",
      ),
    },
    casework: textCase,
    tasks: {
      1: {
        prompt: spec.tasks.guided,
        hints: [
          `Arbeite mit diesem Begriff: ${spec.terms[0].term}.`,
          `Nutze die Schritte: ${caseOptions[0]} ${caseOptions[1]}`,
        ],
        model: ensureLong(
          `${spec.tasks.guidedModel} ${spec.takeaway} Als Begründung verknüpfe ich den Fachbegriff mit einem konkreten Ausschnitt: ${spec.example.analysis}`,
          161,
          " Die Antwort bleibt damit an der Aufgabe und am Beleg orientiert.",
        ),
        criteria: baseCriteria,
      },
      2: {
        prompt: spec.tasks.transfer,
        hints: [
          `Prüfe Adressat, Situation und sprachliche Form mit ${spec.terms[1].term}.`,
          `Schließe mit einer Begründung ab, die ${spec.terms[2].term} sichtbar macht.`,
        ],
        model: ensureLong(
          `${spec.tasks.transferModel} ${spec.takeaway} Die Übertragung ist überzeugend, weil die Wahl aus dem Material begründet, die Perspektive benannt und die sprachliche Form bewusst angepasst wird.`,
          161,
          " Abschließend prüfe ich, ob keine Behauptung unbelegt bleibt.",
        ),
        criteria: [
          `Du überträgst ${spec.terms[1].term} auf den neuen Fall.`,
          `Dein Text berücksichtigt ${spec.terms[2].term} und den Adressaten.`,
          "Du belegst die Deutung und vermeidest unbegründete Verallgemeinerungen.",
        ],
      },
    },
  };
}
