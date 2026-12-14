import type { CaseFile, Lesson, Practice, Term, Workshop } from "../model/types";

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
  /**
   * A hand-made workshop with the lesson's own material (choose the form,
   * mark a text, sort examples). Without it the lesson orders its four steps
   * or matches its three terms.
   */
  workshop?: Workshop;
  /** Rounds of three sentences per level, drawn from a pool. */
  practice?: Practice;
}

function variant(id: string): number {
  return [...id].reduce((hash, char) => hash + char.charCodeAt(0), 0);
}

function workshop(spec: LessonSpec): Workshop {
  if (variant(spec.id) % 2 === 0) {
    return {
      kind: "timeline",
      title: `Arbeitsweg für: ${spec.title}`,
      instruction:
        "Ordne die vier fachlichen Schritte so, dass Material, Entscheidung und Kontrolle im richtigen Zusammenhang stehen.",
      categories: [],
      entries: spec.steps.map((text, target) => ({
        text,
        target,
        feedback: `An Position ${target + 1}: ${text}`,
      })),
      conclusion: `Die Reihenfolge verbindet die Leitfrage von „${spec.title}“ mit einem prüfbaren Ergebnis.`,
    };
  }

  const [first, second, third] = spec.terms;
  const entries = [second, first, third].map((term) => ({
    text: term.text,
    target: spec.terms.indexOf(term),
    feedback: `„${term.text}“ gehört zu „${term.term}“.`,
  }));
  return {
    kind: "classify",
    title: `Begriffe der Lektion: ${spec.title}`,
    instruction:
      "Ordne jede präzise Definition dem Begriff zu, der in der Erklärung und im Textfall dieselbe Funktion hat.",
    categories: spec.terms.map((term) => term.term),
    entries,
    conclusion:
      "Die drei Begriffe sind so voneinander abgegrenzt. Verwende diese Unterscheidung in der eigenen Antwort.",
  };
}

function casework(spec: LessonSpec): CaseFile {
  const term = spec.terms[variant(spec.id) % spec.terms.length];
  const otherTerms = spec.terms.filter((candidate) => candidate !== term);
  const firstSentence = spec.casework.story.split(/(?<=[.!?])\s+/)[0];
  return {
    title: spec.casework.title,
    story: spec.casework.story,
    steps: [
      {
        question: `${firstSentence} Welcher Arbeitsschritt beginnt die Bearbeitung dieses Falls?`,
        options: [spec.steps[0], spec.steps[1], spec.steps[2]],
        answer: 0,
        explanation: spec.steps[0],
      },
      {
        question: `Im Fall „${spec.casework.title}“: Welcher Begriff hilft, die Entscheidung genau zu benennen?`,
        options: [term.term, otherTerms[0].term, otherTerms[1].term],
        answer: 0,
        explanation: `${term.term} passt, weil ${term.text}.`,
      },
      {
        question: `Wie prüfst du im Fall „${spec.casework.title}“ das Ergebnis abschließend?`,
        options: [spec.steps[3], spec.steps[1], spec.steps[2]],
        answer: 0,
        explanation: spec.steps[3],
      },
    ],
    verdict: spec.takeaway,
  };
}

export function makeLesson(spec: LessonSpec): Lesson {
  const criteria = [
    `Du verwendest ${spec.terms[0].term} korrekt.`,
    `Deine Aussage folgt aus dem Material und beantwortet den konkreten Auftrag.`,
    `Du begründest die entscheidende Entscheidung mit einem prüfbaren Beleg.`,
  ] as [string, string, string];
  return {
    id: spec.id,
    tracks: [...new Set(
      spec.covers.map((code) =>
        code.startsWith("ea:")
          ? "eA"
          : code.startsWith("sp:")
            ? "spaet"
            : "gA",
      ),
    )] as Lesson["tracks"],
    lb: spec.lb,
    unit: spec.unit,
    covers: spec.covers,
    title: spec.title,
    intro: spec.intro,
    paragraphs: [
      spec.explanation,
      spec.steps.join(" "),
    ],
    terms: spec.terms,
    examples: [
      {
        title: spec.example.title,
        text: spec.example.text,
        analysis: spec.example.analysis,
      },
    ],
    takeaway: spec.takeaway,
    sourceIds: [
      ...new Set([
        ...(spec.covers.some((code) => code.startsWith("ga:")) ? ["lp"] : []),
        ...(spec.covers.some((code) => code.startsWith("ea:")) ? ["lpea"] : []),
        ...(spec.covers.some((code) => code.startsWith("sp:")) ? ["lpspaet"] : []),
        ...(spec.sourceIds ?? []),
      ]),
    ],
    quiz: spec.quiz,
    workshop: spec.workshop ?? workshop(spec),
    casework: casework(spec),
    ...(spec.practice ? { practice: spec.practice } : {}),
    tasks: {
      1: {
        prompt: spec.tasks.guided,
        hints: [
          `Arbeite mit diesem Begriff: ${spec.terms[0].term}.`,
          `Nutze zuerst die Schritte „${spec.steps[0]}“ und „${spec.steps[1]}“.`,
        ],
        model: spec.tasks.guidedModel,
        criteria,
      },
      2: {
        prompt: spec.tasks.transfer,
        hints: [
          `Prüfe Adressat, Situation und sprachliche Form mit ${spec.terms[1].term}.`,
          `Zeige die Schlussfolgerung mit ${spec.terms[2].term} am neuen Fall.`,
        ],
        model: spec.tasks.transferModel,
        criteria: [
          `Du überträgst ${spec.terms[1].term} auf den neuen Fall.`,
          `Dein Text berücksichtigt ${spec.terms[2].term} und den Adressaten.`,
          "Du belegst die Deutung und vermeidest unbegründete Verallgemeinerungen.",
        ],
      },
    },
  };
}
