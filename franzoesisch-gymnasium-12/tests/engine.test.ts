import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { createRound, submitRound } from "../src/exercises/practice";
import { esc, hashKey, placeAnswer, rich, shuffle } from "../src/format";
import type { CaseFile, SortWorkshop } from "../src/model/types";
import { freshProgress } from "../src/storage/progress";
import {
  canAcceptSelfAssessment,
  checkCase,
  checkSort,
  initialOrder,
  moveEntry,
  quizOptions,
  shownOptions,
} from "../src/workshop";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

const timeline: SortWorkshop = {
  kind: "timeline",
  title: "Arbeitsweg",
  instruction: "Bringe die Schritte in Reihenfolge.",
  categories: [],
  entries: [
    { text: "Frage und Material klären", target: 0, feedback: "Der Start." },
    { text: "Belege auswählen und ordnen", target: 1, feedback: "Dann die Auswahl." },
    { text: "Deutung aus den Belegen bilden", target: 2, feedback: "Dann die Deutung." },
    { text: "Ergebnis gegen die Frage prüfen", target: 3, feedback: "Dann der Schluss." },
  ],
  conclusion: "Der Arbeitsweg ist vollständig.",
};

describe("timeline workshop", () => {
  it("accepts only the complete unique order and starts unsolved", () => {
    expect(checkSort(timeline, [0, 1, 2, 3])).toEqual([true, true, true, true]);
    expect(checkSort(timeline, [0, 1, 2])).toEqual([false, false, false, false]);
    expect(checkSort(timeline, [0, 0, 2, 3])).toEqual([false, false, false, false]);
    for (const key of ["a", "b", "c", "d"]) {
      expect(initialOrder(timeline, key)).not.toEqual([0, 1, 2, 3]);
    }
  });

  describe("choice practice", () => {
    it("draws three reachable pronoun items and credits a fully correct round", () => {
      const lesson = LESSONS.find((candidate) => candidate.practice);
      if (!lesson) throw new Error("At least one authored practice lesson is required.");
      const progress = freshProgress();
      for (const level of [1, 2] as const) {
        const round = createRound(progress, lesson, level);
        if (round.kind !== "choose") throw new Error("Pronoun practice must be a choose round.");
        expect(round.items).toHaveLength(3);
        expect(round.items.every((item) => item.answer < item.options.length)).toBe(true);
        expect(submitRound(progress, round, round.items.map(() => true))).toBe(true);
        expect(progress.solved[round.key]).toBe(1);
      }
    });
  });
  it("moves entries within bounds", () => {
    expect(moveEntry([0, 1, 2], 0, -1)).toEqual([0, 1, 2]);
    expect(moveEntry([0, 1, 2], 2, 1)).toEqual([0, 1, 2]);
    expect(moveEntry([0, 1, 2], 0, 1)).toEqual([1, 0, 2]);
  });
});

describe("case work and self-assessment", () => {
  const file: CaseFile = {
    title: "Fall",
    story: "Ein Fall mit drei begründeten Entscheidungen und einer nachvollziehbaren Quelle.",
    verdict: "Die Prüfung folgt der Aufgabe, dem Material und dem Abschluss.",
    steps: [
      { question: "Welche Aussage passt zuerst?", options: ["x", "y", "z"], answer: 1, explanation: "y folgt aus der Ausgangsfrage." },
      { question: "Welche Aussage folgt danach?", options: ["x", "y", "z"], answer: 0, explanation: "x prüft den Beleg." },
      { question: "Womit wird abgeschlossen?", options: ["x", "y", "z"], answer: 2, explanation: "z kontrolliert den Abschluss." },
    ],
  };
  it("shuffles consistently and checks every displayed step", () => {
    const first = shownOptions(file, 0, "lesson");
    expect(shownOptions(file, 0, "lesson")).toEqual(first);
    expect(first.options[first.answer]).toBe("y");
    const answers = file.steps.map((_, index) => shownOptions(file, index, "lesson").answer);
    expect(checkCase(file, "lesson", answers)).toEqual([true, true, true]);
    expect(checkCase(file, "lesson", answers.slice(0, 2))).toEqual([true, true, false]);
  });
  it("accepts self-assessment only for a real text and all three criteria", () => {
    expect(canAcceptSelfAssessment("zu kurz", [true, true, true])).toBe(false);
    expect(canAcceptSelfAssessment("a".repeat(40), [true, true, true])).toBe(false);
    expect(canAcceptSelfAssessment("Ein vollständiger begründeter Satz.", [true, true])).toBe(false);
    expect(canAcceptSelfAssessment("Ein vollständiger begründeter Satz.", [true, false, true])).toBe(false);
    expect(
      canAcceptSelfAssessment(
        "Ein vollständiger begründeter Satz verbindet die Behauptung mit einem konkreten Beleg aus dem Material.",
        [true, true, true],
      ),
    ).toBe(true);
  });
});

describe("text helpers, placement and links", () => {
  it("escapes arbitrary HTML and marks French quotations", () => {
    expect(esc('<a href="x">&</a>')).toBe("&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;");
    expect(rich("Das **Wort** <b>x</b>")).toBe("Das <strong>Wort</strong> &lt;b&gt;x&lt;/b&gt;");
    expect(rich("Er sagt « Je suis **là** » zu Léa.")).toBe(
      'Er sagt <span lang="fr">« Je suis <strong>là</strong> »</span> zu Léa.',
    );
  });
  it("shuffles deterministically without losing elements", () => {
    const values = [1, 2, 3, 4, 5, 6];
    expect(shuffle(values, "key")).toEqual(shuffle(values, "key"));
    expect([...shuffle(values, "key")].sort()).toEqual(values);
  });
  it("places all options once and varies the answer position", () => {
    const wrong = ["a", "b"];
    const places = [0, 1, 2].map((step) => placeAnswer("R", wrong, "key", step).answer);
    expect(new Set(places).size).toBe(3);
    for (let step = 0; step < 5; step++) {
      const placed = placeAnswer("R", wrong, "key", step);
      expect(placed.items[placed.answer]).toBe("R");
      expect([...placed.items].sort()).toEqual(["R", "a", "b"]);
      expect(placeAnswer("R", wrong, "key", step)).toEqual(placed);
    }
    const hashes = ["lesson:case:0", "lesson:case:1", "lesson:case:2"].map(hashKey);
    expect(new Set(hashes).size).toBe(3);
  });
  it("builds the F12 ZAM deep link and safely reads it", () => {
    expect(lessonLink("fr12-participe-present-cause-relative")).toBe(
      "https://academy.zam-os.org/franzoesisch-gymnasium-12/#lesson=fr12-participe-present-cause-relative",
    );
    expect(parseTrainingDeepLink("#lesson=fr12-participe-present-cause-relative&level=2")).toEqual({
      lessonId: "fr12-participe-present-cause-relative",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=../x")).toEqual({});
    expect(parseTrainingDeepLink("", "?lesson=fr12-participe-present-cause-relative")).toEqual({
      lessonId: "fr12-participe-present-cause-relative",
    });
  });
  it("varies case and quiz positions across all lessons", () => {
    for (const lesson of LESSONS) {
      const casePositions = lesson.casework.steps.map((_, index) => {
        const shown = shownOptions(lesson.casework, index, lesson.id);
        expect(shown.options[shown.answer]).toBe(
          lesson.casework.steps[index].options[lesson.casework.steps[index].answer],
        );
        return shown.answer;
      });
      expect(new Set(casePositions).size).toBeGreaterThan(1);
      const shownQuiz = quizOptions(lesson);
      expect(shownQuiz.options[shownQuiz.answer]).toBe(lesson.quiz.answer);
    }
  });
});
