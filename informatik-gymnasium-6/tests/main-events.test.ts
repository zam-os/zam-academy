import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { ALL_LESSONS } from "../src/curriculum";
import {
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
} from "../src/lab/engine";
import type { LabValues, Lesson } from "../src/model/types";
import { freshProgress, STORAGE_KEY } from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { moduleName } from "../src/studio/modules";
import { plain, praise } from "../src/studio/rich";
import {
  bonusPages,
  isBonus,
  placeKey,
  placeOf,
  requiredPages,
} from "../src/studio/stars";
import { makeTask } from "../src/studio/tasks";
import type { Explore, StepId } from "../src/studio/types";
import { PageNode } from "./mini-page";

const clean = (text: string): string =>
  text.replace(/&shy;|\u00ad/g, "").replace(/\u00a0/g, " ");
const shown = (node: { textContent: string | null }): string =>
  clean(node.textContent ?? "");
const read = (text: string): string => clean(plain(text));
const nodeOf = (html: string): PageNode => {
  const node = new PageNode("p");
  node.innerHTML = html;
  return node;
};
const spoken = (html: string): string => shown(nodeOf(html));
const flush = (): Promise<void> => new Promise((r) => setTimeout(r, 0));

async function openApp(route = "", initial = freshProgress()) {
  vi.resetModules();
  const stored = new Map<string, string>([
    [STORAGE_KEY, JSON.stringify(initial)],
  ]);
  const root = new PageNode("html");
  root.dataset.motion = "calm";
  const body = new PageNode("body");
  root.append(body);
  body.innerHTML = /<body>([\s\S]*)<\/body>/.exec(shell)?.[1] ?? "";
  const url = new URL(`http://localhost/informatik-gymnasium-6/${route}`);
  vi.stubGlobal("document", {
    documentElement: root,
    body,
    createElement: (tag: string) => new PageNode(tag),
    querySelector: (q: string) => root.querySelector(q),
    querySelectorAll: (q: string) => root.querySelectorAll(q),
  });
  vi.stubGlobal(
    "window",
    Object.assign(new EventTarget(), { scrollTo: vi.fn() }),
  );
  vi.stubGlobal("scrollBy", vi.fn());
  vi.stubGlobal("scrollY", 0);
  vi.stubGlobal("innerHeight", 800);
  vi.stubGlobal("location", url);
  vi.stubGlobal("history", {
    replaceState: (_data: unknown, _title: string, next: string) => {
      url.href = new URL(next, url).href;
    },
  });
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => void stored.set(key, value),
  });
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  await import("../src/main");
  await flush();
  const all = (selector: string) => root.querySelectorAll(selector);
  const get = (selector: string): PageNode => {
    const node = root.querySelector(selector);
    if (!node) throw new Error(`Missing on page: ${selector}`);
    return node;
  };
  return {
    url,
    stored,
    all,
    get,
    press: (selector: string) => get(selector).click(),
    step: (step: StepId) => get(`[data-step="${step}"]`).click(),
    submit: () =>
      void get("#task-form").dispatchEvent(
        new Event("submit", { cancelable: true }),
      ),
    say: () => shown(get("#say")),
    stars: () => all("#stars .star").map((s) => s.classList.contains("on")),
    read: () => JSON.parse(stored.get(STORAGE_KEY) ?? "null"),
  };
}
type App = Awaited<ReturnType<typeof openApp>>;
afterEach(() => vi.unstubAllGlobals());

const lessonOf = (id: string): Lesson => {
  const lesson = ALL_LESSONS.find((l) => l.id === id);
  if (!lesson) throw new Error(`Missing lesson ${id}`);
  return lesson;
};
const at = (lesson: Lesson, step: StepId) => `#lesson=${lesson.id}&step=${step}`;

function choose(app: App, lesson: Lesson, option: number): void {
  const words = read(lesson.quiz.options[option]);
  const button = app.all(".answer").find((b) => shown(b) === words);
  if (!button) throw new Error(`Missing answer: ${words}`);
  button.click();
}
const wrongOf = ({ quiz }: Lesson): number[] =>
  quiz.options.map((_, i) => i).filter((i) => i !== quiz.correctIndex);

function witnessOf(lesson: Lesson, goalId: string): LabValues {
  if (lesson.lab.witnesses?.[goalId]) return lesson.lab.witnesses[goalId];
  const goal = lesson.lab.goals.find((g) => g.id === goalId)!;
  const grid = enumerateLabGrid(lesson.lab, 17);
  const found = grid.find((v) => goal.check(v, computeReadouts(lesson.lab, v)));
  if (!found) throw new Error(`No witness found for ${lesson.id}:${goalId}`);
  return found;
}

function setModel(app: App, lesson: Lesson, wanted: LabValues): void {
  for (let round = 0; round < 2; round++)
    for (const [key, value] of Object.entries(wanted)) {
      const param = lesson.lab.params.find((p) => p.key === key);
      if (param?.type === "state") continue;
      const tab = app.all(`[data-select-tab="${key}"]`)[0];
      if (tab) tab.click();
      const button = app.all(`[data-pick="${key}"][data-value="${value}"]`)[0];
      const field = app.all(`[data-exact="${key}"]`)[0];
      const slide = app.all(`[data-slide="${key}"]`)[0];
      if (button) button.click();
      else if (field) field.enter(String(value));
      else if (slide) slide.enter(String(value));
    }
  // Action-driven state goals (punktnotation setzeFarbe & multimedia Klicks).
  if (lesson.id === "inf6-objekte-attribute-punktnotation" && (wanted.aktionen ?? 0) >= 1) {
    app.press('[data-action="orange-faerben"]');
  }
  if (lesson.id === "inf6-multimediadokumente" && (wanted.schritt ?? 0) >= 2) {
    app.press('[data-action="klick"]');
    app.press('[data-action="klick"]');
  }
}

function explore(app: App, way: Explore): void {
  if (way.kind === "beats") for (const _ of way.calls) app.press("#beat");
  if (way.kind === "choose")
    way.options.forEach((_, i) => app.press(`[data-try="${i}"]`));
  if (way.kind === "slide") app.get("#slide").enter(String(way.goal));
  if (way.kind === "finds")
    for (const spot of way.spots) app.press(`[data-clue="${spot.id}"]`);
}

function practise(app: App, lesson: Lesson, pages: number[]): string[] {
  const seen: string[] = [];
  for (const page of pages) {
    app.press(`[data-page="${page}"]`);
    if (page === 0) {
      expect(shown(app.get(".question"))).toBe(read(lesson.quiz.question));
      choose(app, lesson, lesson.quiz.correctIndex);
      continue;
    }
    const question = shown(app.get(".question"));
    const givenShown = app
      .all(".given-list li")
      .map((li) => shown(li))
      .join("|");
    const offered = app
      .all("[data-answer], [data-choice]")
      .map((b) => shown(b));
    const task = Array.from({ length: 30 }, (_, i) =>
      makeTask(lesson, page, i + 1),
    ).find(
      ({ prompt, given, fields }) =>
        spoken(prompt) === question &&
        given.map((g) => spoken(g)).join("|") === givenShown &&
        fields.every(
          (f) =>
            f.kind !== "choice" ||
            f.options.every((o) => offered.includes(read(o))),
        ),
    );
    if (!task) throw new Error(`Unknown task in ${lesson.id}: ${question}`);
    expect(app.all(".tip")).toHaveLength(
      !isBonus(lesson, page) && task.formulaHint ? 1 : 0,
    );
    task.fields.forEach((field, i) => {
      if (field.kind === "number")
        app
          .get(`[data-field="${i}"]`)
          .enter(String(field.answer).replace(".", ","));
      else if (field.kind === "text")
        app.get(`[data-field="${i}"]`).enter(field.answers[0]);
      else {
        const right = read(field.options[field.correctIndex]);
        app
          .all(
            task.fields.length === 1 ? "[data-answer]" : `[data-choice="${i}"]`,
          )
          .find((button) => shown(button) === right)
          ?.click();
      }
    });
    seen.push(`${question} ${givenShown} ${spoken(task.steps[0])}`);
    if (app.all('#task-form [type="submit"]').length) app.submit();
    const explain = task.steps[1] ?? task.steps[0];
    expect(app.say()).toBe(`Richtig! ${spoken(explain)}`);
  }
  return seen;
}

describe("Actual page event handlers", () => {
  const lesson = ALL_LESSONS[0];

  it("refreshes the Objekt-Werkstatt when another tab finishes a lesson (even from v0.0)", async () => {
    const app = await openApp();
    expect(app.get(".stage-count").textContent).toBe("0/7");
    const remote = app.read();
    const other = ALL_LESSONS[1];
    remote.quizDone.push(other.id);
    remote.labGoals[other.id] = other.lab.goals.map((g) => g.id);
    remote.solved[other.id] = { 1: 3, 2: 3 };
    delete remote.places;
    app.stored.set(STORAGE_KEY, JSON.stringify(remote));
    window.dispatchEvent(
      Object.assign(new Event("storage"), { key: STORAGE_KEY }),
    );
    expect(app.get("#progress-strip").textContent).toContain(
      `1 von ${ALL_LESSONS.length}`,
    );
    expect(app.get(".stage-count").textContent).toBe("1/7");
    expect(
      app
        .get(`.lesson-link[data-lesson="${other.id}"]`)
        .classList.contains("complete"),
    ).toBe(true);
    app.press("#continue");
    expect(app.url.hash).toContain(`lesson=${lesson.id}`);
  });

  it("opens legacy &level=1/2 links and #view=formulas cleanly without a level switcher", async () => {
    const old = { ...freshProgress(), difficultyLevel: 2 };
    for (const level of [1, 2]) {
      const app = await openApp(
        `?from=zam#lesson=${lesson.id}&level=${level}&step=practice`,
        old,
      );
      expect(shown(app.get(".question"))).toBe(read(lesson.quiz.question));
      expect(app.all("#level")).toHaveLength(0);
      choose(app, lesson, lesson.quiz.correctIndex);
      await flush();
      expect(app.url.hash).not.toContain("level");
      expect(app.url.searchParams.get("from")).toBe("zam");
      expect(app.read()).not.toHaveProperty("difficultyLevel");
    }
    const refApp = await openApp("#view=formulas");
    expect(shown(refApp.get("h1"))).toContain("Fachbegriffe");
  });

  it("explains every wrong quick-check answer without marking it done", async () => {
    for (const own of ALL_LESSONS) {
      const app = await openApp(at(own, "practice"));
      for (const [i, wrong] of wrongOf(own).entries()) {
        choose(app, own, wrong);
        await flush();
        expect(app.say()).toBe(read(studioLesson(own.id).slips[i]));
        expect(app.read().quizDone).not.toContain(own.id);
      }
      choose(app, own, own.quiz.correctIndex);
      await flush();
      expect(app.say()).toBe(read(praise(own.quiz.explanation)));
      expect(app.read().quizDone).toEqual([own.id]);
    }
  });

  it("rejects space-corrupted file paths and shows Lösungsweg without giving a star", async () => {
    const own = lessonOf("inf6-pfade-dateizugriff");
    const app = await openApp(at(own, "practice"));
    app.press('[data-page="2"]');
    app.get("[data-field]").enter("");
    app.submit();
    expect(app.get("#say").dataset.tone).toBe("plain");
    app.get("[data-field]").enter("H: \\ Klasse6 \\ Logo.svg");
    app.submit();
    expect(app.get("#say").dataset.tone).toBe("hint");
    expect(app.say()).toContain("Leerzeichen");
    app.press("#show-way");
    expect(shown(app.get(".worked"))).toContain("Lösungsweg");
    await flush();
    expect(app.read().places).toEqual([]);
  });

  it("syncs a draft edited in another tab while open on step 5 without keeping old comparison", async () => {
    const initial = freshProgress();
    initial.drafts[lesson.id] = "Mein alter Entwurf über Darstellungsformen.";
    const app = await openApp(at(lesson, "show"), initial);
    app.press("#compare");
    expect(app.get("#accept").disabled).toBe(true);
    for (const box of app.all(".criterion")) box.tick();
    const remote = app.read();
    remote.drafts[lesson.id] = "Geänderter Entwurf aus dem zweiten Tab.";
    app.stored.set(STORAGE_KEY, JSON.stringify(remote));
    window.dispatchEvent(
      Object.assign(new Event("storage"), { key: STORAGE_KEY }),
    );
    expect(app.read().writingDone).not.toContain(lesson.id);
    expect(app.get("#draft").value).toBe(remote.drafts[lesson.id]);
    expect(app.get("#comparison").innerHTML).toBe("");
    expect(app.get("#writing-status").textContent).toContain("anderen Tab");
  });

  it("preserves a leading blank line in textarea and displays privacy note", async () => {
    const initial = freshProgress();
    const text = "\nIch wähle Diagramme für Messwerte und Skizzen für Wege.";
    initial.drafts[lesson.id] = text;
    const app = await openApp(at(lesson, "show"), initial);
    expect(app.get("#draft").value).toBe(text);
    expect(app.get(".privacy-marker").textContent).toContain(
      "eigenes Benutzerkonto",
    );
    app.press("#compare");
    for (const box of app.all(".criterion")) box.tick();
    app.press("#accept");
    await flush();
    expect(app.read().writingDone).toEqual([lesson.id]);
    expect(app.read().drafts[lesson.id]).toBe(text);
  });

  it("marks Üben done without bonus and keeps half-done former level 2 unfinished", async () => {
    const initial = freshProgress();
    initial.labGoals[lesson.id] = lesson.lab.goals.map((g) => g.id);
    initial.places = [1, 3].map((p) => placeKey(lesson.id, 2, p));
    const app = await openApp(at(lesson, "practice"), initial);
    practise(app, lesson, [bonusPages(lesson)[1]]);
    await flush();
    expect(app.stars()).toEqual([true, false, true]);
    app.press("#back");
    expect(app.get(".tray").textContent).toContain("0 von");
  });

  it("deletes texts, plans and stars on confirmed reset", async () => {
    const initial = freshProgress();
    initial.drafts[lesson.id] = "Eigener Text über Objekte.";
    initial.labGoals[lesson.id] = [lesson.lab.goals[0].id];
    initial.plans[lesson.id] = defaultLabValues(lesson.lab);
    const app = await openApp("", initial);
    app.press("#reset");
    app.press("#confirm-reset");
    await flush();
    expect(app.read()).toEqual({
      ...freshProgress(),
      resetAt: expect.any(Number),
    });
  });

  it("opens Fachbegriffe and lists every lesson", async () => {
    const app = await openApp("#view=reference");
    const text = shown(app.get("#main"));
    for (const own of ALL_LESSONS) expect(text).toContain(clean(own.title));
    expect(text).not.toMatch(/NaN|undefined/);
  });
});

describe("the whole five-step journey through every lesson", () => {
  it.each(STUDIO.map((s) => s.id))("%s", async (id) => {
    const lesson = lessonOf(id);
    const studio = studioLesson(id);
    const app = await openApp(`#lesson=${id}`);
    const page = () => {
      const text = shown(app.get("#main"));
      expect(text).not.toMatch(/[~*]|NaN|undefined/);
      return text;
    };
    expect(app.stars()).toEqual([false, false, false]);

    // 1. Entdecken
    expect(page()).toContain(read(studio.hook));
    expect(app.get("#found").hidden).toBe(true);
    explore(app, studio.explore);
    expect(app.get("#found").hidden).toBe(false);
    expect(shown(app.get("#found"))).toContain(read(studio.found));

    // 2. Verstehen
    app.step("understand");
    for (const piece of studio.pieces) {
      expect(shown(app.get(".explain p"))).toBe(read(piece.text));
      expect(app.all("[data-handle]")).toHaveLength(0);
      page();
      app.press("#step-next");
    }
    expect(shown(app.get(".rule"))).toContain("Merke");
    expect(app.all(".read-all").map(shown).join(" ")).toContain(
      "Alles noch einmal lesen",
    );

    // 3. Werkstatt
    app.step("workshop");
    for (const [i, goal] of lesson.lab.goals.entries()) {
      app.press(`[data-page="${i}"]`);
      expect(shown(app.get(".order"))).toContain(read(goal.text));
      if (i === 0) {
        app.press("#check");
        expect(app.say()).toBe(read(studio.orders[0].hint));
        await flush();
        expect(app.read().labGoals[id] ?? []).toEqual([]);
      }
      const witness = witnessOf(lesson, goal.id);
      setModel(app, lesson, witness);
      app.press("#check");
      await flush();
      expect(app.say()).toBe(read(studio.orders[i].done));
      page();
    }
    expect(app.read().labGoals[id]).toHaveLength(3);
    expect(app.stars()).toEqual([true, false, false]);

    // 4. Üben (required)
    app.step("practice");
    const asked = practise(app, lesson, requiredPages(lesson));
    await flush();
    expect(app.stars()).toEqual([true, true, false]);
    page();

    // 5. Zeigen
    app.step("show");
    app.get("#draft").enter(plain(studio.sample));
    app.press("#compare");
    for (const box of app.all(".criterion")) box.tick();
    app.press("#accept");
    await flush();
    expect(app.read().writingDone).toEqual([id]);
    expect(shown(app.get(".plan-page"))).toContain(moduleName(id));

    // 4b. Üben (bonus)
    app.step("practice");
    asked.push(...practise(app, lesson, bonusPages(lesson)));
    await flush();
    for (const p of bonusPages(lesson)) {
      const { level, place } = placeOf(lesson, p);
      expect(app.read().places).toContain(placeKey(id, level, place));
    }
    expect(new Set(asked).size).toBe(5);
    expect(app.stars()).toEqual([true, true, true]);
    page();

    // Back to Objekt-Werkstatt
    app.press("#back");
    expect(app.get(".tray").textContent).toBe(
      `1 von ${ALL_LESSONS.length} Modulen aktiv`,
    );
    expect(
      app
        .get(`.lesson-link[data-lesson="${id}"]`)
        .classList.contains("complete"),
    ).toBe(true);
  });
});
