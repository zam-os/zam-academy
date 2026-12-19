import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import {
  findLesson,
  LESSONS,
  lessonsFor,
  SOURCES,
  STAGES,
} from "../src/curriculum";
import { pathLesson, visitLesson } from "../src/navigation";
import { checkWorkshop } from "../src/workshop";
import {
  experimentSummary,
  freshProgress,
  parseProgress,
  writingKey,
  isComplete,
} from "../src/storage/progress";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

const ids = [
  "magnetfelder",
  "elektromotor",
  "induktion",
  "generator",
  "transformator",
  "elektrifizierung",
  "impuls-vektoren",
  "impuls-stoss",
  "wechselwirkung",
  "bewegungsdiagramme",
  "beschleunigung-freier-fall",
  "waagrechter-wurf",
  "anhalteweg",
  "strahlungsarten",
  "zerfallsgleichungen",
  "masse-energie",
  "halbwertszeit",
  "kernreaktor",
  "strahlenschutz-urteil",
  "diode-kennlinie",
  "transistor",
  "wirbelstrom-projekt",
];

describe("curriculum and the learning path", () => {
  it("pins lesson links and counts only the compulsory track lessons towards progress", () => {
    expect(LESSONS.map(({ id }) => id)).toEqual(ids);
    expect(lessonsFor("ANDERE")).toHaveLength(19);
    expect(lessonsFor("NTG")).toHaveLength(21);
    expect(lessonsFor("NTG", true)).toHaveLength(22);
    expect(lessonsFor("ANDERE", true).map(({ lb }) => lb)).not.toContain(5);
    expect(STAGES.map(({ lb }) => lb)).toEqual([1, 2, 3, 4, 5]);
  });

  it("allows direct NTG links without changing the general learning path", () => {
    const progress = freshProgress();
    const optional = "wirbelstrom-projekt";
    expect(
      parseTrainingDeepLink(new URL(lessonLink(optional)).hash, "?level=2"),
    ).toEqual({ lessonId: optional, level: 2 });
    expect(visitLesson(progress, optional)?.id).toBe(optional);
    expect(progress.track).toBe("ANDERE");
    expect(pathLesson(progress).id).toBe(ids[0]);
    expect(parseProgress(JSON.stringify(progress)).activeLessonId).toBe(ids[0]);
  });

  it("maps all the statements and every lesson with the correct section and track", () => {
    const rows = coverage.rows;
    expect(rows.filter(({ status }) => status === "supported")).toHaveLength(
      14,
    );
    expect(
      rows
        .map(({ section }) => section)
        .reduce<Record<string, number>>((acc, key) => {
          acc[key] = (acc[key] ?? 0) + 1;
          return acc;
        }, {}),
    ).toEqual({ "1": 6, "2": 3, "3": 5, "4": 6, "5.1": 2, "5.2": 4 });
    expect(new Set(rows.flatMap(({ lessons }) => lessons))).toEqual(
      new Set(ids),
    );
    for (const row of rows) {
      expect(row.evidence.length).toBeGreaterThan(45);
      for (const id of row.lessons) {
        const lesson = findLesson(id)!;
        expect(lesson.lb).toBe(row.lb);
        expect(lesson.tracks).toEqual(
          row.track === "NTG" ? ["NTG"] : ["NTG", "ANDERE"],
        );
        expect(Boolean(lesson.optional)).toBe(row.section === "5.2");
      }
    }
  });

  it.each(LESSONS)(
    "gives $id a worked example, an unsolved accessible workshop and two different tasks",
    (lesson) => {
      expect(
        lesson.paragraphs.some((text) => text.startsWith("Beispiel:")),
      ).toBe(true);
      expect(lesson.formulas?.length).toBeGreaterThan(0);
      expect(
        lesson.sourceIds.every((id) =>
          SOURCES.some((source) => source.id === id),
        ),
      ).toBe(true);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      const entries = lesson.workshop.entries;
      expect(entries.length).toBeGreaterThanOrEqual(3);
      expect(
        checkWorkshop(
          lesson.workshop,
          entries.map(() => -1),
        ),
      ).toEqual(entries.map(() => false));
      expect(
        checkWorkshop(
          lesson.workshop,
          entries.map(({ target }) => target),
        ),
      ).toEqual(entries.map(() => true));
      expect(
        entries.every(({ target }) => lesson.workshop.categories[target]),
      ).toBe(true);
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      expect(lesson.tasks[1].criteria).toHaveLength(3);
      expect(lesson.tasks[2].criteria).toHaveLength(3);
      expect(
        JSON.stringify([
          lesson.paragraphs,
          lesson.takeaway,
          lesson.tasks,
          lesson.quiz,
        ]),
      ).not.toMatch(/\d\.\d/);
    },
  );

  it("counts two experiments in the same Lernbereich separately and keeps NTG entries track-specific", () => {
    const progress = freshProgress();
    const fields = {
      status: "done" as const,
      question: "Testfrage für die Dokumentation",
      setup: "Planmäßiger Vergleich nur einer Größe",
      data: "Aufgezeichnete simulierte Testwerte",
      conclusion: "Erklärung für den Test der App",
    };
    for (const i of [0, 1, 3]) Object.assign(progress.experiments[i], fields);
    const { experiments } = parseProgress(JSON.stringify(progress));
    expect(experimentSummary(experiments, "ANDERE")).toEqual({
      common: 2,
      ntg: 0,
    });
    expect(experimentSummary(experiments, "NTG")).toEqual({
      common: 2,
      ntg: 1,
    });
  });

  it("requires independent results at both calculation levels and keeps written work local", () => {
    const progress = freshProgress();
    const id = "transformator";
    Object.assign(progress, {
      explored: { [id]: ["a", "b"] },
      quizDone: [id],
      workshopDone: [id],
    });
    const first = writingKey(id, 1),
      second = writingKey(id, 2);
    progress.drafts[first] = "Eine ausreichend lange eigene Antwort.";
    progress.writingDone = [first];
    progress.calculationDone[first] = 3;
    expect(isComplete(progress, id)).toBe(false);
    progress.calculationDone[second] = 3;
    expect(isComplete(parseProgress(JSON.stringify(progress)), id)).toBe(true);
    expect(freshProgress().drafts).toEqual({});
  });
});

describe("ZAM cell and the approved history mapping", () => {
  it("binds one atom and three cards to each stable anchor with the correct official track", () => {
    expect(cell.atoms).toHaveLength(ids.length);
    const seen = new Set<string>();
    const slugs = new Set<string>();
    for (const [i, atom] of cell.atoms.entries()) {
      expect(atom.source_link).toBe(lessonLink(ids[i]));
      expect(atom.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
      expect(seen.has(atom.id)).toBe(false);
      for (const prerequisite of atom.prerequisites)
        expect(seen.has(prerequisite.atom_id)).toBe(true);
      seen.add(atom.id);
      expect(atom.practice_items).toHaveLength(3);
      const lesson = findLesson(ids[i])!;
      const binding = atom.curricula.find(
        ({ provider }) => provider === "lehrplanplus-bayern",
      )!;
      expect(binding.grade).toBe(10);
      expect("track" in binding ? binding.track : undefined).toBe(
        lesson.lb === 5 ? "NTG" : undefined,
      );
      expect(binding.topic_code).toBe(
        lesson.lb === 5
          ? lesson.optional
            ? "lb5.2"
            : "lb5.1"
          : `lb${lesson.lb}`,
      );
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        expect(item.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
        expect(seen.has(item.id)).toBe(false);
        expect(slugs.has(item.slug)).toBe(false);
        seen.add(item.id);
        slugs.add(item.slug);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
        } else expect(item.sample_solution?.length).toBeGreaterThan(25);
      }
    }
  });

  it("accounts for every old item and transfers only the approved pair", async () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-04");
    expect(mapping.source).toContain(
      "Freigabe erteilt! Du darfst als Admin mergen",
    );
    expect(cell).not.toHaveProperty("retired_items");
    const items = cell.atoms.flatMap<{ slug: string; replaces?: string[] }>(
      (atom) => atom.practice_items,
    );
    const files = import.meta.glob<string>("./fixtures/de-by-*.json", {
      query: "?raw",
      import: "default",
      eager: true,
    });
    const rows: string[] = [];
    expect(Object.keys(files)).toHaveLength(1);
    expect(mapping.sources.map(({ tile_id }) => tile_id)).toEqual([
      "de-by:gymnasium-10-physik-kernphysik-radioaktivitaet-zerfallsgesetz",
    ]);
    for (const source of mapping.sources) {
      const raw = files[source.file.replace(/^tests/, ".")];
      const bytes = new TextEncoder().encode(raw);
      const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
      expect(
        Array.from(hash, (byte) => byte.toString(16).padStart(2, "0")).join(""),
      ).toBe(source.sha256);
      const tile = JSON.parse(raw) as {
        tile_id: string;
        atoms: { practice_items: { id: string }[] }[];
      };
      expect(tile.tile_id).toBe(source.tile_id);
      rows.push(
        ...tile.atoms.flatMap((atom) =>
          atom.practice_items.map(({ id }) => `${tile.tile_id}:${id}`),
        ),
      );
    }
    expect(rows.sort()).toEqual(
      mapping.rows.map((row) => `${row.de_by_cell}:${row.de_by_id}`).sort(),
    );
    expect(new Set(rows).size).toBe(4);
    const approved = mapping.rows.filter((row) => row.category === "A");
    expect(approved.map((row) => row.academy_slug)).toEqual([
      "ph10-alpha-teilchen",
      "ph10-massendefekt",
    ]);
    expect(approved.every((row) => row.action === "replace")).toBe(true);
    const declared = items.flatMap((item) =>
      (item.replaces ?? []).map((id) => [id, item.slug]),
    );
    expect(declared.sort()).toEqual(
      approved.map((row) => [row.de_by_id, row.academy_slug]).sort(),
    );
    expect(
      mapping.rows
        .filter((row) => row.category === "C")
        .every(
          (row) => row.action === "keep-active" && row.academy_slug === null,
        ),
    ).toBe(true);
  });
});
