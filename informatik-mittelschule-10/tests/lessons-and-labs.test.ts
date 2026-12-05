import initSqlJs from "sql.js";
import { describe, expect, it } from "vitest";
import { ALL_LESSONS, initializeCurriculum, nextLesson, previousLesson, STAGES } from "../src/curriculum";
import { filterLoans, loanSchema, openLibrary, prepareReport, readLibrary, tryLoan } from "../src/db/library";
import { FIGURES } from "../src/figures";
import { applyAction, computeReadouts, defaultLabValues, enumerateLabGrid, reachedGoals, withChanges } from "../src/lab/engine";

const sqlite = await initSqlJs();
initializeCurriculum(sqlite);

describe("The M10 lesson path", () => {
  it("keeps the public lesson links in order", () => {
    const ids = [
      "ms10-datenbank", "ms10-er-modell", "ms10-relational", "ms10-abfragen",
      "ms10-formular", "ms10-vergleich", "ms10-anwendung",
    ];
    expect(STAGES.map((stage) => stage.module)).toEqual(["1"]);
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual(ids);
    for (const [index, lesson] of ALL_LESSONS.entries()) {
      expect(nextLesson(lesson.id)?.id).toBe(ids[index + 1]);
      expect(previousLesson(lesson.id)?.id).toBe(ids[index - 1]);
      expect(lesson.lehrplan).toMatch(/Inf10 LB 1/);
      expect(lesson.explanationHtml).toContain('class="example"');
      expect(lesson.explanationHtml).toContain('class="merke"');
      expect(lesson.formulas.length).toBeGreaterThanOrEqual(3);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(lesson.quiz.explanation).toBeTruthy();
      expect(new Set(lesson.exercises.map((generator) => generator.id)).size).toBe(2);
      expect(lesson.requiredCorrect).toBe(3);
      const figure = FIGURES[lesson.figureId];
      expect(figure.draw().match(/data-part="/g)).toHaveLength(3);
    }
  });

  for (const { id, lab } of ALL_LESSONS) {
    it(`${id} renders every control combination and all three goals are reachable`, () => {
      const start = defaultLabValues(lab);
      expect(reachedGoals(lab, start)).toEqual([]);
      const reached = new Set<string>();
      for (const combination of enumerateLabGrid(lab)) {
        const choices = withChanges(lab, start, combination);
        const states = [choices, ...(lab.actions ?? []).map((action) => applyAction(lab, choices, action.id))];
        for (const values of states) {
          const readouts = computeReadouts(lab, values);
          expect(lab.view.render(values, readouts)).not.toMatch(/\b(NaN|Infinity|undefined)\b/);
          for (const goal of reachedGoals(lab, values, readouts)) reached.add(goal.id);
        }
      }
      expect(lab.goals).toHaveLength(3);
      expect(reached).toEqual(new Set(lab.goals.map((goal) => goal.id)));
    });
  }

  it("reports an incorrect model even when SQLite accepts matching numbers", () => {
    const lab = ALL_LESSONS.find((lesson) => lesson.id === "ms10-relational")!.lab;
    const values = withChanges(lab, defaultLabValues(lab), {
      bookTarget: 1, personTarget: 1, id: 1, book: 3, person: 2,
    });
    const attempted = applyAction(lab, values, "run");
    const html = lab.view.render(attempted, {});
    expect(html).toContain("Das Modell passt noch nicht.");
    expect(html).toContain("Ausleihen im Testmodell");
    expect(html).toContain("<td>106</td><td>4</td><td>3</td>");
    expect(html).not.toContain("Eingetragen.");
    expect(reachedGoals(lab, attempted)).toEqual([]);

    const corrected = applyAction(lab, withChanges(lab, attempted, { personTarget: 2 }), "run");
    expect(lab.view.render(corrected, {})).toContain("Eingetragen.");
    expect(reachedGoals(lab, corrected).map((goal) => goal.id)).toEqual(["korrekt"]);
  });

  it("invalidates the submitted result when a form input changes", () => {
    const lab = ALL_LESSONS.find((lesson) => lesson.id === "ms10-formular")!.lab;
    let values = withChanges(lab, defaultLabValues(lab), { fields: 3, genre: 2, status: 2 });
    values = applyAction(lab, values, "run");
    expect(lab.view.render(values, {})).toContain("Spuren im Wald");
    values = withChanges(lab, values, { genre: 1 });
    expect(lab.view.render(values, {})).not.toContain("Formularergebnis");
    values = applyAction(lab, values, "run");
    expect(lab.view.render(values, {})).toContain("Stadt aus Papier");
  });
});

describe("SQLite library", () => {
  it("keeps books with zero loans in the book inventory", () => {
    const db = openLibrary(sqlite);
    try {
      expect(readLibrary(db, "books").values[3]).toEqual([4, "Sterne über Bayern", "Sachbuch"]);
      const report = readLibrary(db, "report").values;
      expect(report[0]).toEqual([101, "Stadt aus Papier", "Mina", "offen"]);
      expect(report[1]).toEqual([102, "Stadt aus Papier", "Cem", "zurück"]);
      expect(report.some((row) => row.includes("Sterne über Bayern"))).toBe(false);
    } finally {
      db.close();
    }
  });

  it("creates and applies the selected schema and keeps each attempt independent", () => {
    const inserted = tryLoan(sqlite, 106, 4, 3);
    expect(inserted.outcome).toBe("inserted");
    expect(inserted.result.values.at(-1)).toEqual([106, 4, 3, "offen"]);
    const duplicate = tryLoan(sqlite, 101, 4, 3);
    expect(duplicate.outcome).toBe("duplicate");
    expect(duplicate.result.values).toHaveLength(5);
    expect(tryLoan(sqlite, 106, 99, 3).outcome).toBe("missing-reference");
    expect(tryLoan(sqlite, 106, 1, 99).outcome).toBe("missing-reference");
    expect(tryLoan(sqlite, 106, 4, 3, loanSchema("person", "person")).outcome).toBe("missing-reference");
  });

  it("binds two filters and differentiates AND from inclusive OR", () => {
    const db = openLibrary(sqlite);
    try {
      const query = filterLoans(db, { genre: 2, status: 1 });
      expect(query.bindings).toEqual({ $kategorie: "Sachbuch", $status: "offen" });
      expect(query.sql).not.toContain("Sachbuch");
      expect(query.result.values).toEqual([[103, "Spuren im Wald", "offen"]]);
      expect(filterLoans(db, { genre: 2, status: 1, operator: "OR" }).result.values.map((row) => row[0]))
        .toEqual([101, 103, 104, 105]);
      expect(filterLoans(db, { genre: 1, status: 1 }).result.values.map((row) => row[0]))
        .toEqual([101, 104]);
      expect(filterLoans(db, { genre: 0, status: 1 }).result.values).toHaveLength(3);
      expect(prepareReport({ genre: 0, status: 0 }).sql).not.toContain("WHERE");
    } finally {
      db.close();
    }
  });

  it("returns column names and zero rows when no loan matches", () => {
    const db = openLibrary(sqlite);
    try {
      db.run("DELETE FROM ausleihe WHERE status = 'offen';");
      expect(filterLoans(db, { genre: 2, status: 1 }).result).toEqual({
        columns: ["ausleihe_id", "titel", "status"],
        values: [],
      });
    } finally {
      db.close();
    }
  });
});
