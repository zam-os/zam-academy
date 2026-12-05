import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import { findLesson, LESSONS, SOURCES } from "../src/curriculum";
import { renderFigure } from "../src/figures";
import { measures, model, renderLab, type Measure } from "../src/labs";
import { checkWorkshop } from "../src/workshop";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";

const lessonIds = [
  "geo-m10-indien-karte",
  "geo-m10-quellen-pruefen",
  "geo-m10-stadtwachstum",
  "geo-m10-hitzerisiko",
  "geo-m10-wirkungsnetz",
  "geo-m10-hitzeschutz",
  "geo-m10-laenderportraet",
];

describe("M10 learning path", () => {
  it("pins lesson IDs and maps the complete path to Lernbereich 1", () => {
    expect(LESSONS.map(({ id }) => id)).toEqual(lessonIds);
    expect(new Set(coverage.rows.flatMap(({ lessons }) => lessons))).toEqual(
      new Set(lessonIds),
    );
    expect(
      coverage.rows.every(
        ({ lb, status }) => lb === 1 && status === "supported",
      ),
    ).toBe(true);
  });

  it.each(LESSONS)(
    "has a reachable workshop and distinct tasks in $title",
    (lesson) => {
      const { quiz, tasks, workshop, sourceIds, figures } = lesson;
      expect(workshop.entries).toHaveLength(3);
      const targets = workshop.entries.map(({ target }) => target);
      expect(checkWorkshop(workshop, targets).every(Boolean)).toBe(true);
      expect(
        checkWorkshop(
          workshop,
          targets.map(() => -1),
        ).some(Boolean),
      ).toBe(false);
      expect(
        targets.every(
          (target) => target >= 0 && target < workshop.categories.length,
        ),
      ).toBe(true);
      expect(new Set([quiz.answer, ...quiz.wrong]).size).toBe(3);
      expect(tasks[1].prompt).not.toBe(tasks[2].prompt);
      expect(tasks[1].model).not.toBe(tasks[2].model);
      expect(tasks[1].criteria).toHaveLength(3);
      expect(tasks[2].criteria).toHaveLength(3);
      expect(
        sourceIds.every((id) => SOURCES.some((source) => source.id === id)),
      ).toBe(true);
      expect(figures.length).toBeGreaterThan(0);
      for (const id of figures) {
        const rendered = renderFigure(id);
        expect(rendered).toContain("<svg");
        expect(rendered.match(/data-part=/g)).toHaveLength(
          id === "stadtwachstum" ? 2 : id === "wirkungsnetz" ? 4 : 3,
        );
        expect(rendered).toContain('tabindex="0"');
        expect(rendered).not.toMatch(/NaN|undefined/);
      }
      expect(
        JSON.stringify({ quiz, tasks, paragraphs: lesson.paragraphs }),
      ).not.toMatch(/\d\.\d/u);
    },
  );

  it("keeps all measures off at the start and computes each combination", () => {
    expect(renderLab()).toContain("Ein Quartier für heiße Tage umbauen");
    expect(model(new Set()).every(({ reached }) => !reached)).toBe(true);
    for (let mask = 0; mask < 2 ** measures.length; mask++) {
      const active = new Set<Measure>(
        measures.filter((_, i) => mask & (1 << i)).map(({ id }) => id),
      );
      expect(model(active)).toEqual(
        measures.map(({ id, on, off }) => ({
          reached: active.has(id),
          text: active.has(id) ? on : off,
        })),
      );
    }
  });

  it("uses arrows for the portrait sequence and shows heat measures independently", () => {
    expect(renderFigure("laenderportraet")).toContain('class="arrow"');
    const heatMeasures = renderFigure("hitzeschutz");
    expect(heatMeasures).not.toContain('class="arrow"');
    for (const place of ["Warteplatz", "Wohnung", "Fußweg"]) {
      expect(heatMeasures).toContain(`>${place}</tspan>`);
    }
  });
});

describe("ZAM cell", () => {
  it("pins every app link and binds two distinct cards per M10 lesson", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map(({ slug }) => slug)).toEqual(lessonIds);
    const earlier = new Set<string>();
    const ids = new Set<string>();
    for (const atom of cell.atoms) {
      expect(atom.source_link).toBe(lessonLink(atom.slug));
      const link = parseTrainingDeepLink(new URL(atom.source_link).hash);
      expect(findLesson(link.lessonId!)?.title).toBe(atom.title);
      expect(
        atom.curricula.find(
          ({ provider }) => provider === "lehrplanplus-bayern",
        ),
      ).toMatchObject({
        grade: 10,
        school_type: "mittelschule",
        subject: "gpg",
        track: "M",
        topic_code: "lb1",
      });
      expect(
        atom.prerequisites.every(
          ({ atom_id, rationale }) =>
            earlier.has(atom_id) && rationale.length > 0,
        ),
      ).toBe(true);
      earlier.add(atom.id);
      expect(atom.practice_items).toHaveLength(2);
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        expect(item).not.toHaveProperty("replaces");
        expect(item.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
        ids.add(item.id);
      }
      const [fast, recall] = atom.practice_items;
      expect(fast.fast_check?.options[fast.fast_check.correct_index]).toBe(
        fast.concept,
      );
      expect(recall.sample_solution).toBeTruthy();
    }
    expect(ids.size).toBe(14);
    expect(cell).not.toHaveProperty("retired_items");
  });
});
