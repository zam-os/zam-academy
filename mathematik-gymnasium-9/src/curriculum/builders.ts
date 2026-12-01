import { fmt, MINUS } from "../exercises/format";
import type {
  AnswerField,
  DifficultyLevel,
  ExerciseTask,
  QuizQuestion,
} from "../model/types";

const svgIcon = (inner: string) =>
  `<svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

export const stageMeta = {
  1: {
    id: "stage-1-wurzeln",
    title: "Quadratwurzeln",
    subtitle: "Definition, √2 ist irrational, Heron-Verfahren, Rechnen mit Wurzeln, Nenner rational machen",
    icon: "√",
    iconSvg: svgIcon(
      `<path d="M3 15 L7 13 L11 23 L16 5 H25"/><line x1="17" y1="13" x2="24" y2="13" stroke-width="1.6"/>`,
    ),
    accent: "#1d58c9",
    badgeTitle: "Wurzel-Profi",
    lehrplanLabel: "M9 LB 1: Quadratwurzeln",
  },
  2: {
    id: "stage-2-quadratisch",
    title: "Quadratische Funktionen",
    subtitle: "Parabeln, Scheitel, Lösungsformel, drei Darstellungsformen, Gleichungssysteme und Extremwertprobleme",
    icon: "∪",
    iconSvg: svgIcon(
      `<line x1="4" y1="23" x2="24" y2="23"/><line x1="14" y1="4" x2="14" y2="25"/><path d="M5 6 Q14 34 23 6"/><circle cx="14" cy="20" r="2.2" fill="currentColor"/>`,
    ),
    accent: "#0b7265",
    badgeTitle: "Parabel-Lotse",
    lehrplanLabel: "M9 LB 2: Quadratische Funktionen (2.1 und 2.2)",
  },
  3: {
    id: "stage-3-ereignisse",
    title: "Wahrscheinlichkeit verknüpfter Ereignisse",
    subtitle: "Schnitt und Vereinigung, Mengendiagramm, Vierfeldertafel und Additionssatz",
    icon: "∩",
    iconSvg: svgIcon(
      `<circle cx="10.5" cy="14" r="7"/><circle cx="17.5" cy="14" r="7"/>`,
    ),
    accent: "#7334d6",
    badgeTitle: "Ereignis-Kenner",
    lehrplanLabel: "M9 LB 3: Wahrscheinlichkeit verknüpfter Ereignisse",
  },
  4: {
    id: "stage-4-aehnlichkeit",
    title: "Ähnlichkeit und Strahlensatz",
    subtitle: "Ähnliche Figuren, ähnliche Dreiecke, Strahlensatz und Maßstab bei Fläche und Volumen",
    icon: "◺",
    iconSvg: svgIcon(
      `<line x1="4" y1="24" x2="25" y2="4"/><line x1="4" y1="24" x2="25" y2="24"/><line x1="13" y1="15.5" x2="13" y2="24"/><line x1="22" y1="7" x2="22" y2="24"/>`,
    ),
    accent: "#b45309",
    badgeTitle: "Strahlensatz-Ass",
    lehrplanLabel: "M9 LB 4: Ähnlichkeit und Strahlensatz",
  },
  5: {
    id: "stage-5-potenzen",
    title: "Potenzfunktionen und Potenzbegriff",
    subtitle: "Graphen von a · xⁿ, n-te Wurzel, rationale Exponenten und Potenzgesetze",
    icon: "xⁿ",
    iconSvg: svgIcon(
      `<line x1="4" y1="14" x2="24" y2="14"/><line x1="14" y1="4" x2="14" y2="24"/><path d="M6 24 Q12 14 14 14 Q16 14 22 4"/>`,
    ),
    accent: "#be185d",
    badgeTitle: "Exponenten-Meister",
    lehrplanLabel: "M9 LB 5: Potenzfunktionen mit natürlichen Exponenten und Erweiterung des Potenzbegriffs",
  },
  6: {
    id: "stage-6-pythagoras",
    title: "Satz des Pythagoras",
    subtitle: "Beweis, Umkehrung, Berechnungen und Anwendungen in Ebene und Raum",
    icon: "a²",
    iconSvg: svgIcon(
      `<polygon points="6,22 20,22 6,10"/><polyline points="6,19 9,19 9,22" stroke-width="1.5"/>`,
    ),
    accent: "#4338ca",
    badgeTitle: "Pythagoras-Kenner",
    lehrplanLabel: "M9 LB 6: Satz des Pythagoras",
  },
  7: {
    id: "stage-7-trigonometrie",
    title: "Trigonometrie",
    subtitle: "Sinus, Kosinus und Tangens, Einheitskreis, Sinussatz und Kosinussatz",
    icon: "sin",
    iconSvg: svgIcon(
      `<circle cx="14" cy="14" r="10"/><line x1="14" y1="14" x2="21" y2="7"/><line x1="21" y1="7" x2="21" y2="14" stroke-dasharray="2 2"/><line x1="4" y1="14" x2="24" y2="14" stroke-width="1.4"/>`,
    ),
    accent: "#15803d",
    badgeTitle: "Dreiecks-Vermesser",
    lehrplanLabel: "M9 LB 7: Trigonometrie (7.1 und 7.2)",
  },
} as const;

/** Quick check with three distinct options (`options[0]` is always the right one; `quizOrder` shuffles). */
export function Q(
  question: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  explanation: string,
): QuizQuestion {
  return {
    question,
    options: [correct, wrong1, wrong2],
    correctIndex: 0,
    explanation,
  };
}

/** Builds a generated task: Level 1 provides `hint` as `formulaHint`; Level 2 uses its own prompt and solution line. */
export function task(
  level: DifficultyLevel,
  level1Prompt: string,
  level2Prompt: string,
  fields: AnswerField[],
  hint: string,
  step1: string,
  step2: string,
  meta?: Record<string, number>,
  extra: Partial<Pick<ExerciseTask, "given" | "anyOrder" | "feedbackHint">> = {},
): ExerciseTask {
  return {
    prompt: level === 1 ? level1Prompt : level2Prompt,
    given: extra.given ?? [],
    ...(level === 1 && hint ? { formulaHint: hint } : {}),
    ...(extra.feedbackHint ? { feedbackHint: extra.feedbackHint } : {}),
    fields,
    ...(extra.anyOrder ? { anyOrder: extra.anyOrder } : {}),
    steps: [step1, step2],
    ...(meta ? { meta } : {}),
  };
}

/** " + 3" or " − 3" for continuing an algebraic or numeric expression. */
export function signed(k: number, digits = 2): string {
  return k < 0 ? ` ${MINUS} ${fmt(-k, digits)}` : ` + ${fmt(k, digits)}`;
}

/** Singular or plural noun phrase: `1 Schritt`, `3 Schritte`. */
export function countPhrase(value: number, one: string, many: string): string {
  return `${fmt(value, 0)} ${Math.abs(value) === 1 ? one : many}`;
}

/** Semicolon-separated list formatted in German decimal style. */
export function valueList(values: readonly number[], digits = 2): string {
  return values.map((v) => fmt(v, digits)).join("; ");
}
