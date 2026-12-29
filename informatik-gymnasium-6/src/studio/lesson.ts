// The step-by-step lesson: Entdecken, Verstehen, Werkstatt, Üben, Zeigen.
// One step is on screen at a time and each can be opened freely.
import { computeReadouts, defaultLabValues } from "../lab/engine";
import type { LabValues, Lesson } from "../model/types";
import { burst, calm, replay } from "../motion";
import { canReview, esc } from "../practice";
import {
  confirmWriting,
  isComplete,
  nextAttempt,
  type Progress,
  recordGoal,
  recordTask,
  updateDraft,
} from "../storage/progress";
import { drawBench } from "./bench";
import { planPage, stageOf, still } from "./folder";
import { type Mood, NAMES, portrait, type Who } from "./people";
import { narrow, plain, rich } from "./rich";
import { labView } from "./scenes/labs";
import { pictureHtml, setLook } from "./scenes/picture";
import { siteHtml, siteOf } from "./site";
import {
  bonusPages,
  bonusSolved,
  goalReached,
  goalsReached,
  isBonus,
  pageSolved,
  practicePages,
  requiredPages,
  starsOf,
  tasksSolved,
} from "./stars";
import { bindTarget, targetHtml } from "./target";
import { drawPractice } from "./tasks";
import {
  type Chip,
  type Explore,
  type Spot,
  STEPS,
  type StepId,
  type StudioLesson,
} from "./types";

export interface StudioHost {
  main: HTMLElement;
  progress: () => Progress;
  persist: () => void;
  privacyNote: () => string;
  address: (step: StepId) => void;
  arrive: () => void;
}

type Tone = "good" | "hint" | "plain";

interface Place {
  lesson: string;
  step: StepId;
  piece: number;
  round: number;
  task: number;
  found: string[];
  values: LabValues | null;
}

let place: Place = freshPlace("");
let activeApp: LessonApp | null = null;

function freshPlace(lesson: string, step: StepId = "discover"): Place {
  return {
    lesson,
    step,
    piece: 0,
    round: 0,
    task: 0,
    found: [],
    values: null,
  };
}

export function forgetPlace(): void {
  place = freshPlace("");
  activeApp = null;
}

export function syncStudioFromStorage(): void {
  activeApp?.syncExternal();
}

const isStep = (value: string | null): value is StepId =>
  STEPS.some((s) => s.id === value);

export const stageNumber = (lesson: Lesson): number => stageOf(lesson);

const star = (on: boolean, label: string): string =>
  `<svg class="star ${on ? "on" : ""}" viewBox="0 0 24 24" role="img" aria-label="${label}: ${on ? "geschafft" : "noch offen"}"><path d="M12 2.2l2.9 6.2 6.7.8-5 4.6 1.3 6.7L12 17.2l-5.9 3.3 1.3-6.7-5-4.6 6.7-.8Z"/></svg>`;

export const starsHtml = (stars: [boolean, boolean, boolean]): string =>
  `<span class="stars">${star(stars[0], "Werkstatt")}${star(stars[1], "Aufgaben")}${star(stars[2], "Bonus")}</span>`;

const chipHtml = (chip: Chip, i: number): string =>
  `<span class="chip" data-role="${chip.role}" style="--i:${i}">${chip.label ? `<small>${esc(chip.label)}</small>` : ""}<span>${rich(chip.text)}</span></span>`;

const bubble = (who: Who, text: string, mood: Mood = "happy"): string =>
  `<div class="bubble">${portrait(who, mood)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;

export const ruleOf = (lesson: Lesson): string =>
  /<div class="merke"><strong>Merke:<\/strong>\s*([\s\S]*?)<\/div>/.exec(
    lesson.explanationHtml,
  )?.[1] ?? "";

export const formulasHtml = (lesson: Lesson): string =>
  `<dl class="formulas">${lesson.formulas.map((f) => `<div><dt>${esc(f.name)}</dt><dd><span class="formula">${f.html}</span>${f.quantities ? `<small>${esc(f.quantities)}</small>` : ""}</dd></div>`).join("")}</dl>`;

function keepVisible(element: Element | null): void {
  if (!element) return;
  const below = element.getBoundingClientRect().bottom + 12 - innerHeight;
  if (below > 0)
    scrollBy({ top: below, behavior: calm() ? "instant" : "smooth" });
}

export function renderStudioLesson(
  host: StudioHost,
  lesson: Lesson,
  studio: StudioLesson,
  area: string,
  wanted: string | null,
): void {
  const { main } = host;
  if (place.lesson !== lesson.id) place = freshPlace(lesson.id);
  if (isStep(wanted)) place.step = wanted;
  main.innerHTML = `<article class="studio" data-stage="${stageNumber(lesson)}"><header class="studio-head"><button type="button" class="text-button" id="back">← Werkstatt</button><div class="studio-title"><p class="eyebrow">${esc(area)}</p><h1>${narrow(lesson.title)}</h1></div><div id="stars"></div></header>
  <nav aria-label="Schritte dieser Lektion"><ol class="stepper">${STEPS.map((s, i) => `<li><button type="button" data-step="${s.id}"><i>${i + 1}</i><span>${s.label}</span></button></li>`).join("")}</ol></nav>
  <section class="step" id="step" tabindex="-1"></section>
  <div class="step-nav"><button type="button" class="button secondary" id="step-back">← Zurück</button><button type="button" class="button accent" id="step-next">Weiter</button></div></article>
  <details class="lesson-more"><summary>Lehrplan und Hinweise</summary><p>${esc(lesson.lehrplan)} (LehrplanPLUS Bayern, Gymnasium NT6 Schwerpunkt Informatik).</p><p>Alle Figuren, Dokumente und Dateibeispiele sind erfunden. Eigene Grafiken, Texte, Präsentationen und Ordnerstrukturen in der Schulsoftware gehören zusätzlich in den Unterricht. Die App bewertet eigene Texte nicht. Vergleiche sie mit dem Muster oder zeig sie jemandem.</p></details>`;
  const app = new LessonApp(host, lesson, studio);
  activeApp = app;
  for (const button of main.querySelectorAll<HTMLElement>("[data-step]"))
    button.addEventListener("click", () => {
      if (isStep(button.dataset.step ?? null))
        app.open(button.dataset.step as StepId);
    });
  main.querySelector("#step-next")?.addEventListener("click", () => app.go(1));
  main.querySelector("#step-back")?.addEventListener("click", () => app.go(-1));
  app.show();
}

class LessonApp {
  private readonly root: HTMLElement;
  constructor(
    private readonly host: StudioHost,
    private readonly lesson: Lesson,
    private readonly studio: StudioLesson,
  ) {
    this.root = host.main.querySelector("#step") as HTMLElement;
  }
  private get progress(): Progress {
    return this.host.progress();
  }
  private find<T extends Element = HTMLElement>(selector: string): T | null {
    return this.host.main.querySelector<T>(selector);
  }

  syncExternal(): void {
    this.frame();
    if (place.step === "show") {
      this.card(false);
    } else if (place.step === "practice") {
      const site = this.root.querySelector("#site");
      if (site) site.innerHTML = siteHtml(this.lesson, siteOf(this.progress, this.lesson));
      this.rowNote();
    }
  }

  open(step: StepId): void {
    if (step === place.step) this.turn(0);
    place.step = step;
    this.show(true);
  }
  private pages(): [number, number] {
    if (place.step === "understand")
      return [place.piece, this.studio.pieces.length + 1];
    if (place.step === "workshop") return [place.round, 3];
    if (place.step === "practice")
      return [place.task, practicePages(this.lesson).length];
    return [0, 1];
  }
  private turn(page: number): void {
    if (place.step === "understand") place.piece = page;
    if (place.step === "workshop") place.round = page;
    if (place.step === "practice") place.task = page;
  }
  go(direction: 1 | -1): void {
    const [page, count] = this.pages();
    const index = STEPS.findIndex((s) => s.id === place.step);
    if (page + direction >= 0 && page + direction < count) {
      this.turn(page + direction);
      this.show(true);
      return;
    }
    const step = STEPS[index + direction];
    if (!step) {
      this.host.arrive();
      return;
    }
    place.step = step.id;
    this.turn(direction > 0 ? 0 : this.pages()[1] - 1);
    this.show(true);
  }
  show(moved = false): void {
    const { step } = place;
    this.root.dataset.step = step;
    if (step === "discover") this.discover();
    else if (step === "understand") this.understand();
    else if (step === "workshop") this.workshop();
    else if (step === "practice") this.practice();
    else this.present();
    this.frame();
    this.host.address(step);
    if (moved) {
      replay(this.root, "enter");
      this.root.focus({ preventScroll: true });
      const top = this.find(".studio")?.getBoundingClientRect().top ?? 0;
      if (Math.abs(top) > 8)
        scrollBy({ top: top - 4, behavior: calm() ? "instant" : "smooth" });
    }
  }
  private frame(): void {
    const index = STEPS.findIndex((s) => s.id === place.step);
    const [page, count] = this.pages();
    const { progress, lesson } = this;
    const finished: Partial<Record<StepId, boolean>> = {
      workshop: goalsReached(progress, lesson) === 3,
      practice: tasksSolved(progress, lesson),
      show: progress.writingDone.includes(lesson.id),
    };
    for (const button of this.host.main.querySelectorAll<HTMLElement>(
      "[data-step]",
    )) {
      const id = button.dataset.step as StepId;
      if (id === place.step) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
      button.classList.toggle("finished", finished[id] === true);
    }
    const stars = this.find("#stars");
    if (stars) stars.innerHTML = starsHtml(starsOf(progress, lesson));
    const next = this.find("#step-next");
    if (next)
      next.textContent =
        page + 1 < count
          ? place.step === "practice" && page === lesson.requiredCorrect
            ? "Weiter zum Bonus →"
            : "Weiter →"
          : STEPS[index + 1]
            ? `Zu ${STEPS[index + 1].label} →`
            : "Zur Objekt-Werkstatt →";
    const back = this.find("#step-back");
    if (back)
      back.textContent =
        page > 0 || index > 0 ? "← Zurück" : "← Objekt-Werkstatt";
  }

  private say(html: string, tone: Tone = "plain"): void {
    const line = this.root.querySelector<HTMLElement>("#say");
    if (!line) return;
    line.dataset.tone = tone;
    line.innerHTML = html;
    if (html) replay(line, "pop");
    if (html) keepVisible(line);
  }
  private guide(): Who {
    return stageNumber(this.lesson) === 3 ? "lukas" : "nora";
  }
  private dots(
    count: number,
    active: number,
    label: string,
    done: (index: number) => boolean = () => false,
    bonus: (index: number) => boolean = () => false,
  ): string {
    const buttons = Array.from({ length: count }, (_, i) => {
      const mark = done(i);
      const item = `<button type="button" class="dot ${mark ? "done" : ""} ${bonus(i) ? "bonus" : ""}" data-page="${i}" aria-label="${bonus(i) ? `Bonus ${i - this.lesson.requiredCorrect}` : `${label} ${i + 1}`}${mark ? ", geschafft" : ""}" ${i === active ? 'aria-current="true"' : ""}>${mark ? "★" : i + 1}</button>`;
      return bonus(i) && !bonus(i - 1)
        ? `<span class="row-split" aria-hidden="true">Bonus</span>${item}`
        : item;
    }).join("");
    return `<div class="dots" role="group" aria-label="${label}">${buttons}</div>`;
  }
  private bindDots(): void {
    for (const dot of this.root.querySelectorAll<HTMLElement>("[data-page]"))
      dot.addEventListener("click", () => {
        this.turn(Number(dot.dataset.page));
        this.show(true);
      });
  }

  /* ---------- 1. Entdecken ---------- */
  private discover(): void {
    const { studio } = this;
    const way = studio.explore;
    const spots = way.kind === "finds" ? way.spots : [];
    const targets = spots
      .map((s) => targetHtml(s.id, s.x, s.y, s.r, s.w, s.label))
      .join("");
    const art = pictureHtml(
      studio.picture,
      way.kind === "finds" ? ["0", ...place.found].join(" ") : "0",
      targets,
    );
    const controls = this.exploreControls(way);
    this.root.innerHTML = `${bubble(this.guide(), studio.hook)}
    <div class="stage-grid"><div class="frame">${art}</div><div class="controls">${controls}<p class="caption" id="caption" aria-live="polite"></p></div></div>
    <div class="found" id="found" hidden></div>`;

    const done = () => {
      const box = this.root.querySelector<HTMLElement>("#found");
      if (!box || !box.hidden) return;
      box.hidden = false;
      box.innerHTML = `<p><b>Entdeckt!</b> ${rich(studio.found)}</p>`;
      replay(box, "pop");
      keepVisible(box);
    };
    const scene = this.root.querySelector("svg.scene");
    const caption = (text: string) => {
      const box = this.root.querySelector<HTMLElement>("#caption");
      if (!box) return;
      box.innerHTML = rich(text);
      replay(box, "pop");
    };
    const bump = () => replay(this.root.querySelector(".frame"), "nudge");

    if (way.kind === "beats") {
      let beat = 0;
      const button = this.root.querySelector<HTMLButtonElement>("#beat");
      const paint = () => {
        if (scene) setLook(scene, studio.picture, String(beat));
        if (beat > 0) caption(way.lines[beat - 1]);
        if (!button) return;
        const more = beat < way.calls.length;
        button.textContent = more ? way.calls[beat] : "Noch einmal ansehen";
        button.classList.toggle("accent", more);
        button.classList.toggle("secondary", !more);
        if (!more) done();
      };
      button?.addEventListener("click", () => {
        beat = beat < way.calls.length ? beat + 1 : 0;
        if (beat === 0) caption("");
        paint();
        bump();
      });
      paint();
    } else if (way.kind === "choose") {
      const tried = new Set<number>();
      const buttons = [...this.root.querySelectorAll<HTMLElement>("[data-try]")];
      const pick = (i: number) => {
        tried.add(i);
        if (scene) setLook(scene, studio.picture, String(i + 1));
        for (const b of buttons)
          b.setAttribute("aria-pressed", String(Number(b.dataset.try) === i));
        caption(way.options[i].say);
        bump();
        if (tried.size >= Math.min(2, way.options.length)) done();
      };
      for (const b of buttons)
        b.addEventListener("click", () => pick(Number(b.dataset.try)));
    } else if (way.kind === "slide") {
      const input = this.root.querySelector<HTMLInputElement>("#slide");
      const update = () => {
        const at = Number(input?.value ?? 0);
        if (scene) setLook(scene, studio.picture, String(at));
        caption(way.stops[at]);
        if (at === way.goal) done();
      };
      input?.addEventListener("input", update);
      update();
    } else {
      const reveal = (spot: Spot) => {
        if (!place.found.includes(spot.id)) place.found.push(spot.id);
        if (scene)
          setLook(scene, studio.picture, ["0", ...place.found].join(" "));
        const el = this.root.querySelector(`[data-find="${spot.id}"]`);
        el?.setAttribute("aria-pressed", "true");
        const pill = this.root.querySelector(`[data-clue="${spot.id}"]`);
        if (pill) {
          pill.classList.add("done");
          pill.setAttribute("aria-pressed", "true");
        }
        caption(spot.answer);
        bump();
        if (place.found.length >= spots.length) done();
      };
      for (const spot of spots) {
        const target = this.root.querySelector(`[data-find="${spot.id}"]`);
        if (target) bindTarget(target, () => reveal(spot));
        this.root
          .querySelector(`[data-clue="${spot.id}"]`)
          ?.addEventListener("click", () => reveal(spot));
      }
      if (place.found.length >= spots.length) done();
    }
  }

  private exploreControls(way: Explore): string {
    if (way.kind === "beats")
      return `<button type="button" class="button accent big" id="beat">${esc(way.calls[0])}</button>`;
    if (way.kind === "choose")
      return `<div class="choice-row">${way.options.map((o, i) => `<button type="button" class="choice" data-try="${i}" aria-pressed="false">${rich(o.text)}</button>`).join("")}</div>`;
    if (way.kind === "slide")
      return `<div class="explore-slider"><label for="slide">${esc(way.label)}</label><input type="range" id="slide" min="0" max="${way.stops.length - 1}" step="1" value="0"><div class="ends"><span>${esc(way.from)}</span><span>${esc(way.to)}</span></div></div>`;
    return `<p class="ask">Tippe die markierten Stellen im Bild oder die Knöpfe an:</p><div class="clues">${way.spots.map((s) => `<button type="button" class="clue ${place.found.includes(s.id) ? "done" : ""}" data-clue="${s.id}" aria-pressed="${place.found.includes(s.id)}">${esc(s.ask)}</button>`).join("")}</div>`;
  }

  /* ---------- 2. Verstehen ---------- */
  private understand(): void {
    const { lesson, studio } = this;
    const pieces = studio.pieces;
    const count = pieces.length + 1;
    const page = Math.min(place.piece, count - 1);
    const header = `<div class="step-head"><h2>${page < pieces.length ? narrow(pieces[page].title) : "Merke & Übersicht"}</h2>${this.dots(count, page, "Stück")}</div>`;
    if (page < pieces.length) {
      const piece = pieces[page];
      const chips = piece.chips
        .map(
          (row) =>
            `<div class="chip-row">${row.map((chip, i) => chipHtml(chip, i)).join("")}</div>`,
        )
        .join("");
      this.root.innerHTML = `${header}<div class="stage-grid"><div class="frame">${pictureHtml(studio.picture, piece.look)}</div><div class="explain"><p>${rich(piece.text)}</p><div class="chips">${chips}</div></div></div>`;
    } else {
      const rule = ruleOf(lesson);
      const art = still(
        labView(lesson.lab.kind).render(
          { ...defaultLabValues(lesson.lab), ...studio.plan },
          computeReadouts(lesson.lab, {
            ...defaultLabValues(lesson.lab),
            ...studio.plan,
          }),
        ),
      );
      this.root.innerHTML = `${header}<div class="stage-grid"><div class="frame">${art}</div><div class="explain"><div class="rule"><b>Merke</b><p>${rule}</p></div></div></div><details class="read-all"><summary>Fachbegriffe dieser Lektion</summary>${formulasHtml(lesson)}</details><details class="read-all"><summary>Alles noch einmal lesen</summary><div class="prose">${lesson.explanationHtml}</div></details>`;
    }
    this.bindDots();
  }

  /* ---------- 3. Werkstatt ---------- */
  private workshop(): void {
    const { lesson, studio } = this;
    const round = Math.min(place.round, 2);
    const goal = lesson.lab.goals[round];
    const order = studio.orders[round];
    const done = (i: number) => goalReached(this.progress, lesson, i);
    const first = !done(round);
    this.root.dataset.step = "workshop";
    this.root.innerHTML = `<div class="step-head"><p class="order"><b>Auftrag ${round + 1}</b> ${rich(goal.text)}</p>${this.dots(3, round, "Auftrag", done)}</div>
    <div id="bench"></div>
    <div class="workshop-check"><button type="button" class="button accent" id="check">Prüfen</button></div>
    <p class="say" id="say" role="status" aria-live="polite" data-tone="${first ? "plain" : "good"}">${first ? "" : rich(order.done)}</p>`;
    this.bindDots();

    const bench = this.root.querySelector<HTMLElement>("#bench");
    if (!bench) return;
    const start = place.values ?? defaultLabValues(lesson.lab);
    place.values = start;
    let announced = !first;

    const evaluate = (values: LabValues, manual: boolean) => {
      place.values = values;
      const readouts = computeReadouts(lesson.lab, values);
      let gained = false;
      let hitCurrent = false;
      for (const [i, g] of lesson.lab.goals.entries()) {
        if (!g.check(values, readouts)) continue;
        if (i === round) hitCurrent = true;
        if (!goalReached(this.progress, lesson, i)) {
          recordGoal(this.progress, lesson.id, g.id);
          gained = true;
        }
      }
      if (gained) {
        this.host.persist();
        this.frame();
        for (let i = 0; i < 3; i++) {
          const dot = this.root.querySelector<HTMLElement>(`[data-page="${i}"]`);
          if (dot && done(i)) {
            dot.classList.add("done");
            dot.textContent = "★";
          }
        }
      }
      if (hitCurrent && (!announced || manual)) {
        announced = true;
        this.say(rich(order.done), "good");
        burst(this.root.querySelector(`[data-page="${round}"]`));
        if (goalsReached(this.progress, lesson) === 3) {
          burst(this.find("#stars"));
        }
      } else if (manual && !hitCurrent) {
        this.say(rich(order.hint), "hint");
      }
    };

    drawBench(bench, {
      lesson,
      values: start,
      read: studio.read,
      changed: (values) => evaluate(values, false),
    });
    this.root.querySelector("#check")?.addEventListener("click", () => {
      evaluate(place.values ?? start, true);
    });
  }

  /* ---------- 4. Üben ---------- */
  private practice(): void {
    const { lesson, studio } = this;
    const pages = practicePages(lesson);
    const page = Math.min(place.task, pages.length - 1);
    const bonus = isBonus(lesson, page);
    const solved = (i: number) => pageSolved(this.progress, lesson, i);

    this.root.innerHTML = `<div class="step-head"><div id="row-note"></div>${this.dots(
      pages.length,
      page,
      "Aufgabe",
      solved,
      (i) => isBonus(lesson, i),
    )}</div>
    ${bonus ? '<p class="bonus-banner"><b>Bonus</b> Schwerer und ohne Tipp. Deine Lektion zählt auch ohne ihn.</p>' : ""}
    <div class="practice-layout"><div class="practice-main"><div id="task-body"></div><p class="say" id="say" role="status" aria-live="polite"></p></div><aside class="practice-side" id="site">${siteHtml(lesson, siteOf(this.progress, lesson))}</aside></div>
    <details class="read-all"><summary>Alles noch einmal lesen</summary><div class="prose">${lesson.explanationHtml}</div></details>`;
    this.rowNote();
    this.bindDots();

    const body = this.root.querySelector<HTMLElement>("#task-body");
    if (!body) return;
    drawPractice({
      body,
      lesson,
      studio,
      page,
      attempt: () => nextAttempt(this.progress, lesson.id),
      say: (html, tone) => this.say(html, tone),
      solved: () => {
        const wasDone = tasksSolved(this.progress, lesson);
        const wasBonus = bonusSolved(this.progress, lesson);
        recordTask(this.progress, lesson, page);
        this.host.persist();
        this.frame();
        this.rowNote();
        const dot = this.root.querySelector<HTMLElement>(`[data-page="${page}"]`);
        if (dot) {
          dot.classList.add("done");
          dot.textContent = "★";
          burst(dot);
        }
        const site = this.root.querySelector("#site");
        if (site) site.innerHTML = siteHtml(lesson, siteOf(this.progress, lesson));
        if (!wasDone && tasksSolved(this.progress, lesson)) burst(this.find("#stars"));
        if (!wasBonus && bonusSolved(this.progress, lesson)) burst(this.find("#stars"));
      },
    });
  }

  private rowNote(): void {
    const box = this.root.querySelector<HTMLElement>("#row-note");
    if (!box) return;
    const { lesson, progress } = this;
    const req = requiredPages(lesson);
    const doneReq = req.filter((p) => pageSolved(progress, lesson, p)).length;
    const doneBonus = bonusPages(lesson).filter((p) =>
      pageSolved(progress, lesson, p),
    ).length;
    if (tasksSolved(progress, lesson)) {
      box.innerHTML = `<p class="row-status done">Pflichtaufgaben geschafft (${doneReq}/${req.length})${doneBonus ? ` · Bonus ${doneBonus}/2` : " · Bonus freiwillig"}</p>`;
    } else {
      box.innerHTML = `<p class="row-status">Schnellcheck &amp; ${lesson.requiredCorrect} Pflichtaufgaben (${doneReq}/${req.length}) · danach 2 Bonusaufgaben freiwillig</p>`;
    }
  }

  /* ---------- 5. Zeigen ---------- */
  private present(): void {
    const { lesson, studio } = this;
    const saved = this.progress.drafts[lesson.id] ?? "";
    const done = this.progress.writingDone.includes(lesson.id);
    const plan = this.progress.plans[lesson.id] ?? {
      ...defaultLabValues(lesson.lab),
      ...studio.plan,
    };

    this.root.innerHTML = `<p class="order"><b>Dein Beitrag</b> ${rich(studio.job)}</p>
    <div id="bench"></div>
    <div class="writing">
      <label for="draft"><b>Deine Erklärung</b></label>
      <div class="starters"><button type="button" class="starter" id="use-start">${esc(studio.start)}</button></div>
      <textarea id="draft" rows="4" placeholder="${esc(plain(studio.start))}"></textarea>
      <details class="privacy-marker"><summary>Wo bleibt mein Text?</summary><p>${esc(this.host.privacyNote())}</p></details>
      <div class="writing-actions">
        <button type="button" class="button accent" id="compare" ${canReview(saved) ? "" : "disabled"}>Mit einem Muster vergleichen</button>
        <span class="small" id="writing-status">${done ? "Verglichen ✓" : ""}</span>
      </div>
      <div class="comparison" id="comparison" hidden></div>
    </div>
    <div id="card"></div>`;

    const bench = this.root.querySelector<HTMLElement>("#bench");
    if (bench) {
      drawBench(bench, {
        lesson,
        values: plan,
        read: studio.read,
        changed: (values) => {
          this.progress.plans[lesson.id] = { ...values };
          this.host.persist();
          this.card(false);
        },
      });
    }

    const text = this.root.querySelector<HTMLTextAreaElement>("#draft");
    const compare = this.root.querySelector<HTMLButtonElement>("#compare");
    const status = this.root.querySelector<HTMLElement>("#writing-status");
    const comparison = this.root.querySelector<HTMLElement>("#comparison");
    if (text) text.value = saved;

    this.root.querySelector("#use-start")?.addEventListener("click", () => {
      if (!text) return;
      if (!text.value.trim()) {
        text.value = `${studio.start.replace(/…$/, "")} `;
        text.dispatchEvent(new Event("input", { bubbles: true }));
      }
      text.focus();
    });

    text?.addEventListener("input", () => {
      updateDraft(this.progress, lesson.id, text.value);
      this.host.persist();
      if (compare) compare.disabled = !canReview(text.value);
      if (status) status.textContent = "";
      if (comparison) comparison.hidden = true;
      this.frame();
    });

    compare?.addEventListener("click", () => {
      if (!text || !comparison || !canReview(text.value)) return;
      const snapshot = text.value;
      comparison.hidden = false;
      comparison.innerHTML = `<div class="sample"><h3>Mögliches Muster</h3><p>${rich(studio.sample)}</p></div>
      <fieldset class="checklist"><legend>Prüfe deinen Text selbst:</legend>${studio.points
        .map(
          (p, i) =>
            `<label><input type="checkbox" class="criterion" id="crit-${i}"> <span>${rich(p)}</span></label>`,
        )
        .join("")}</fieldset>
      <button type="button" class="button accent" id="accept" disabled>Meinen Text abhaken</button>`;
      const boxes = [
        ...comparison.querySelectorAll<HTMLInputElement>(".criterion"),
      ];
      const accept = comparison.querySelector<HTMLButtonElement>("#accept");
      const updateAccept = () => {
        if (accept) accept.disabled = !boxes.every((b) => b.checked);
      };
      for (const b of boxes) b.addEventListener("change", updateAccept);
      accept?.addEventListener("click", () => {
        if (!confirmWriting(this.progress, lesson.id, snapshot)) return;
        this.host.persist();
        if (status) status.textContent = "Verglichen ✓";
        comparison.hidden = true;
        this.frame();
        this.card(true);
      });
      keepVisible(comparison);
    });

    this.card(false);
  }

  private card(pop: boolean): void {
    const box = this.root.querySelector<HTMLElement>("#card");
    if (!box) return;
    const { lesson, studio, progress } = this;
    const ready = isComplete(progress, lesson.id);
    if (!ready && !progress.writingDone.includes(lesson.id)) {
      box.innerHTML = "";
      return;
    }
    box.innerHTML = `<div class="card-preview"><h3>Deine Werkstattkarte</h3>${planPage(lesson, studio, progress.plans[lesson.id])}<p class="small">${ready ? "Diese Karte liegt ab sofort in deinem Werkstatt-Ordner." : "Schließe noch Werkstatt und Pflichtaufgaben ab, damit dein Modul aktiv wird."}</p></div>`;
    if (pop) replay(box, "pop");
  }
}
