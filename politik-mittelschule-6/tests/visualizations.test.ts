import { describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
import { LESSONS } from "../src/curriculum";
import { TERMS } from "../src/curriculum";
import { FIGURES, renderFigure } from "../src/figures";
import { svgIcon, type IconName } from "../src/figures/icons";
import mainSource from "../src/main.ts?raw";
import {
  confirmWriting,
  freshProgress,
  loadProgress,
  recordQuizAnswer,
  recordWorkshopAnswer,
  saveProgress,
  updateDraft,
} from "../src/storage/progress";
import { renderWorkshopViz } from "../src/workshop-viz";

const ICON_NAMES: IconName[] = [
  "crest",
  "book",
  "layers",
  "pen",
  "check",
  "circle",
  "info",
  "theme",
  "cards",
  "compass",
  "shield",
];

describe("Interactive inline SVG diagrams", () => {
  it.each(LESSONS)("renders an accessible explorer SVG for $id", (lesson) => {
    const figId = lesson.figures[0];
    const fig = FIGURES[figId];
    const initial = renderFigure(figId, 0);
    expect(initial).toContain('<svg class="figure-svg"');
    expect(initial).toContain('viewBox="0 0 720 ');
    expect(initial).toContain('role="group"');
    expect(initial).toContain("aria-label=");
    expect(initial).toContain('data-figure-detail="');
    expect(initial).not.toMatch(/https?:\/\//i);
    expect(initial).not.toContain("&amp;amp;");
    // No pictographic emoji left in diagrams
    expect(initial).not.toMatch(/\p{Extended_Pictographic}/u);

    const buttonMatches = initial.match(/<button type="button" class="figure-tab/g) ?? [];
    const hotspotMatches = initial.match(/<g class="svg-part/g) ?? [];
    expect(buttonMatches).toHaveLength(fig.items.length);
    expect(hotspotMatches).toHaveLength(fig.items.length);

    // Every numbered hotspot badge matches its tab color (0 -> tone-a, 1 -> tone-b, 2 -> tone-c)
    for (let i = 0; i < fig.items.length; i++) {
      const tone = i === 0 ? "a" : i === 1 ? "b" : "c";
      expect(initial).toContain(
        `class="svg-part tone-${tone}${i === 0 ? " is-active" : ""}" data-figure-part="${figId}:${i}"`,
      );
      expect(initial).toContain(
        `class="figure-tab tone-${tone}" data-figure-part="${figId}:${i}"`,
      );
    }

    for (let i = 0; i < fig.items.length; i++) {
      const html = renderFigure(figId, i);
      expect(html).toContain(`<strong>${i + 1} · `);
      expect(html).toContain(fig.items[i].detail);
    }
  });

  it("renders crisp inline SVG UI icons without external requests", () => {
    for (const name of ICON_NAMES) {
      const icon = svgIcon(name);
      expect(icon).toContain("<svg");
      expect(icon).toContain('aria-hidden="true"');
      expect(icon).not.toMatch(/https?:\/\//i);
    }
  });
});

describe("Live workshop SVG visualizations and balance", () => {
  it.each(LESSONS)("balances categories and updates SVG live for $id", (lesson) => {
    const work = lesson.workshop;
    expect(work.entries).toHaveLength(6);
    const counts = work.categories.map(
      (_, cat) => work.entries.filter((entry) => entry.target === cat).length,
    );
    expect(new Set(counts).size).toBe(1);

    const emptyAnswer = work.entries.map(() => -1);
    const startSvg = renderWorkshopViz(lesson.id, work, emptyAnswer, false);
    expect(startSvg).toContain('<svg class="workshop-svg"');
    expect(startSvg).toContain("Zugeordnet: 0 von 6");
    expect(startSvg).toContain("Offen: 6");
    expect(startSvg).not.toContain("✓");
    expect(startSvg).not.toContain(">!<");

    const partial = work.entries.map((entry, idx) => (idx < 2 ? entry.target : -1));
    const partialSvg = renderWorkshopViz(lesson.id, work, partial, false);
    expect(partialSvg).toContain("Zugeordnet: 2 von 6");
    expect(partialSvg).toContain("Offen: 4");

    const solved = work.entries.map((entry) => entry.target);
    const solvedSvg = renderWorkshopViz(lesson.id, work, solved, true);
    expect(solvedSvg).toContain("6 von 6 richtig zugeordnet");
    expect((solvedSvg.match(/>✓</g) ?? []).length).toBe(6);

    const oneWrong = solved.map((value, idx) =>
      idx === 0 ? (value + 1) % work.categories.length : value,
    );
    const mixedSvg = renderWorkshopViz(lesson.id, work, oneWrong, true);
    expect(mixedSvg).toContain("5 von 6 richtig zugeordnet");
    expect((mixedSvg.match(/>✓</g) ?? []).length).toBe(5);
    expect((mixedSvg.match(/>!</g) ?? []).length).toBe(1);
  });

  it("uses specialized SVG metaphors for macht (scale) and staende (pyramid)", () => {
    const macht = LESSONS.find((l) => l.id === "macht")!;
    const staende = LESSONS.find((l) => l.id === "staende")!;
    expect(
      renderWorkshopViz(macht.id, macht.workshop, [0, 0, -1, -1, -1, -1], false),
    ).toContain("Live-Waage");
    const pyramid = renderWorkshopViz(staende.id, staende.workshop, [0, 1, 2, -1, -1, -1], false);
    expect(pyramid).toContain("Drei-Stände-Modell");
    expect(pyramid).toContain('class="svg-tier-a" stroke="var(--viz-a)"');
    expect(pyramid).toContain('class="svg-tier-b" stroke="var(--viz-b)"');
    expect(pyramid).toContain('class="svg-tier-c" stroke="var(--viz-c)"');
  });
});

describe("Privacy notice, reset behavior and conventions", () => {
  it("shows a clickable shared-account notice next to the draft textarea and for parents/teachers", () => {
    expect(mainSource).toContain('<details class="draft-privacy small">');
    expect(mainSource).toContain("Wo bleibt dein Text?");
    expect(mainSource).toContain("eigenes Benutzerkonto");
    expect(mainSource).toContain("Hinweis für Eltern und Lehrkräfte");
    expect(mainSource).toContain("löscht auch alle gespeicherten Texte");
  });

  it("deletes saved free texts from localStorage on explicit reset", async () => {
    const store = new Map<string, string>();
    vi.stubGlobal("navigator", {});
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    });
    try {
      const p = loadProgress();
      const draft = "Mein persönlicher Entwurf zu Burg Burghausen.";
      updateDraft(p, "burg", 1, draft);
      confirmWriting(p, "burg", 1, draft);
      recordQuizAnswer(p, "burg", true);
      recordWorkshopAnswer(p, "burg", true);
      await saveProgress(p);
      expect(loadProgress().drafts["burg:1"]).toBe(draft);

      await saveProgress(freshProgress());
      const afterReset = loadProgress();
      expect(afterReset.drafts).toEqual({});
      expect(afterReset.writingDone).toEqual([]);
      expect(afterReset.quizDone).toEqual([]);
      expect(afterReset.workshopDone).toEqual([]);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("follows German number formatting and keeps curated cell distractors complete", () => {
    const text = JSON.stringify({
      LESSONS,
      TERMS,
      FIGURES: Object.values(FIGURES).map((fig) => ({
        title: fig.title,
        caption: fig.caption,
        ariaLabel: fig.ariaLabel,
        items: fig.items,
      })),
    });
    expect(text.match(/\d\.\d/g)).toBeNull();
    expect(text.match(/\s-\d/g)).toBeNull();

    for (const atom of cell.atoms) {
      const fast = atom.practice_items.find((item) => item.tier === "tier1_fast")!;
      expect(fast.choice_distractors).toHaveLength(2);
      const texts = fast.choice_distractors!.map((d) => d.text);
      expect(new Set([fast.concept, ...texts]).size).toBe(3);
      for (const d of fast.choice_distractors!) {
        expect(d.reason.length).toBeGreaterThan(20);
      }
    }
  });
});
