import { describe, expect, it } from "vitest";
import { CORE_LESSONS, findLesson, LESSONS } from "../src/curriculum";
import { looksLikeDraft } from "../src/format";
import {
  completion,
  freshProgress,
  isComplete,
  keyOf,
  mergeProgress,
  parseProgress,
  STORAGE_KEY,
  visibleLessons,
} from "../src/storage/progress";

const plain = LESSONS.find((l) => !l.practice);

describe("learning evidence, track filtering and local recovery", () => {
  it("keeps its progress under its own BOS 13 key", () => {
    expect(STORAGE_KEY).toBe("franzoesisch_bos13_academy_progress_v1");
  });

  it("filters lessons cleanly per official BOS 13 course track", () => {
    expect(visibleLessons("ALL")).toHaveLength(52);
    for (const track of ["G", "A", "AHR", "F"] as const) {
      const list = visibleLessons(track);
      expect(list.length).toBeGreaterThan(30);
      expect(list.every((l) => l.tracks.includes(track))).toBe(true);
    }
  });

  it("counts a lesson only when every kind of evidence is there", () => {
    if (!plain) throw new Error("a lesson without practice is needed");
    const p = freshProgress();
    const key = keyOf(plain.id, 1);
    p.quiz.push(plain.id);
    p.workshop.push(plain.id);
    p.casework.push(plain.id);
    expect(isComplete(p, plain.id)).toBe(false);
    p.assessed.push(key);
    expect(isComplete(p, plain.id)).toBe(false);
    p.drafts[key] = "Ein eigener Text zu den Anforderungen der BOS 13.";
    expect(isComplete(p, plain.id)).toBe(true);
    expect(completion(p).done).toBe(1);
    expect(completion(p).total).toBe(CORE_LESSONS.length);
  });

  it("sanitizes corrupt storage", () => {
    expect(parseProgress("bad")).toEqual(freshProgress());
    expect(parseProgress("[]")).toEqual(freshProgress());
    expect(parseProgress(null)).toEqual(freshProgress());
    const id = LESSONS[0].id;
    const p = parseProgress(
      JSON.stringify({
        active: id,
        track: "INVALID",
        quiz: [id, id, "bad"],
        casework: [id, 5],
        drafts: { [keyOf(id, 1)]: "Ein Satz mit mehreren Wörtern. ".repeat(400), bad: "x" },
        assessed: [keyOf(id, 1), keyOf(LESSONS[1].id, 1)],
        solved: { [keyOf(id, 1)]: 900, [keyOf(LESSONS[1].id, 1)]: -1 },
        serial: { [keyOf(id, 1)]: 999999999 },
      }),
    );
    expect(p.active).toBe(id);
    expect(p.track).toBe("ALL");
    expect(p.quiz).toEqual([id]);
    expect(p.casework).toEqual([id]);
    expect(p.drafts[keyOf(id, 1)]).toHaveLength(8000);
    expect(p.assessed).toEqual([keyOf(id, 1)]);
    expect(p.solved).toEqual({ [keyOf(id, 1)]: 3 });
    expect(p.serial).toEqual({ [keyOf(id, 1)]: 1000000 });
  });

  it("opens every lesson by id and merges multi-tab progress safely", () => {
    for (const lesson of LESSONS) expect(findLesson(lesson.id)).toBeDefined();
    const [a, b] = LESSONS;
    const stored = freshProgress();
    stored.quiz.push(a.id);
    stored.drafts[keyOf(a.id, 1)] = "Ein gespeicherter Text aus dem anderen Tab.";
    stored.assessed.push(keyOf(a.id, 1));
    const own = freshProgress();
    own.level = 2;
    own.casework.push(b.id);
    const merged = mergeProgress(stored, own);
    expect(merged.quiz).toEqual([a.id]);
    expect(merged.casework).toEqual([b.id]);
    expect(merged.level).toBe(2);
    expect(merged.assessed).toEqual([keyOf(a.id, 1)]);
    expect(looksLikeDraft("zu kurz")).toBe(false);
    expect(looksLikeDraft("Ein vollständiger französischer Satz mit klarer Begründung.")).toBe(true);
  });
});
