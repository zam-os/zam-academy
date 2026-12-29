// The step-by-step lesson: Entdecken, Verstehen, Werkstatt, Üben, Zeigen.
// One step is on screen at a time and each can be opened freely.
import { computeReadouts, defaultLabValues } from "../lab/engine";
import type { LabValues, Lesson } from "../model/types";
import { calm, replay } from "../motion";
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
import { planPage, still } from "./folder";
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

/** After a reset nothing of the old work stays on the bench. */
export function forgetPlace(): void {
  place = freshPlace("");
  activeApp = null;
}

/** Refresh stars, step marks and open draft/plan when another tab writes storage. */
export function syncStudioFromStorage(): void {
  activeApp?.syncExternal();
}

const isStep = (value: string | null): value is StepId =>
  STEPS.some((s) => s.id === value);

export const stageNumber = (lesson: Lesson): number => Number(lesson.module);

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
  <details class="lesson-more"><summary>Lehrplan und Hinweise</summary><p>${esc(lesson.lehrplan)} (LehrplanPLUS Bayern, Mittelschule).</p><p>Alle Figuren, Artikel- und Schulbeispiele sind erfunden. Eigene Recherchen im Browser und Programme in einer echten Entwicklungsumgebung gehören zusätzlich in den Unterricht. Die App bewertet eigene Texte nicht. Vergleiche sie mit dem Muster oder zeig sie jemandem.</p></details>`;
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

  /** Called on cross-tab storage events to keep UI current without disrupting typing. */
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

  /* ---------- moving between steps ---------- */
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
            ? `Weiter: ${STEPS[index + 1].label} →`
            : isComplete(progress, lesson.id)
              ? "In die Code-Werkstatt →"
              : "Zurück zur Werkstatt →";
    const back = this.find("#step-back");
    if (back) back.hidden = index === 0;
  }
  private say(html: string, tone: Tone = "plain"): void {
    const line = this.root.querySelector<HTMLElement>("#say");
    if (!line) return;
    if (!html) {
      line.innerHTML = "";
      return;
    }
    line.className = `say-line ${tone}`;
    line.innerHTML = `${portrait(this.guide, tone === "hint" ? "think" : "happy")}<p>${html}</p>`;
    keepVisible(line);
    replay(line, "speak");
  }
  private get guide(): Who {
    return stageNumber(this.lesson) === 1 ? "mila" : "tarik";
  }
  private burst(from: Element | null): void {
    if (!from || calm()) return;
    const box = from.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.className = "burst";
    layer.setAttribute("aria-hidden", "true");
    layer.style.left = `${box.left + box.width / 2}px`;
    layer.style.top = `${box.top + box.height / 2}px`;
    layer.innerHTML = Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const reach = 60 + ((i * 37) % 60);
      return `<i style="--x:${Math.round(Math.cos(angle) * reach)}px;--y:${Math.round(Math.sin(angle) * reach - 30)}px;--turn:${(i * 67) % 360}deg;--c:${i % 5}"></i>`;
    }).join("");
    document.body.append(layer);
    setTimeout(() => layer.remove(), 1100);
  }
  private dots(current: number, done: boolean[], label: string): string {
    return `<ol class="dots" aria-label="${label}">${done.map((d, i) => `<li><button type="button" data-page="${i}" class="${d ? "on" : ""}" ${i === current ? 'aria-current="true"' : ""} aria-label="${label} ${i + 1}${d ? ", geschafft" : ""}">${d ? "★" : i + 1}</button></li>`).join("")}</ol>`;
  }
  private bindDots(): void {
    for (const dot of this.root.querySelectorAll<HTMLElement>("[data-page]"))
      dot.addEventListener("click", () => {
        this.turn(Number(dot.dataset.page));
        this.show(true);
      });
  }
  private model(values: LabValues): string {
    const { lab } = this.lesson;
    const setting = { ...defaultLabValues(lab), ...values };
    return still(
      labView(lab.kind).render(setting, computeReadouts(lab, setting)),
    );
  }

  /* ---------- 1 Entdecken ---------- */
  private discover(): void {
    this.explore(
      this.studio.explore,
      bubble(this.guide, this.studio.hook),
      `<div id="found" class="found" role="status"></div>`,
    );
  }
  private reveal(): void {
    const box = this.root.querySelector<HTMLElement>("#found");
    if (!box || box.innerHTML) return;
    box.innerHTML = `<p>${rich(this.studio.found)}</p>`;
    keepVisible(box);
    replay(box, "enter");
  }
  private explore(way: Explore, head: string, found: string): void {
    const { lesson, studio } = this;
    if (way.kind === "lab") {
      this.root.innerHTML = `${head}<div id="bench"></div>${found}`;
      drawBench(this.root.querySelector("#bench") as HTMLElement, {
        lesson,
        values: { ...defaultLabValues(lesson.lab), ...way.start },
        read: studio.read,
        only: way.only,
        changed: (values) => {
          if (way.goal(values)) this.reveal();
        },
      });
      return;
    }
    const stage = (look: string, controls: string, inside = "") => {
      this.root.innerHTML = `<div class="split">${head}<div class="frame">${pictureHtml(studio.picture, look, inside)}</div><div class="do">${controls}${found}</div></div>`;
    };
    const turn = (look: string, caption: string) => {
      setLook(this.root.querySelector(".scene"), studio.picture, look);
      const box = this.root.querySelector<HTMLElement>("#caption");
      if (!box || box.textContent === plain(caption)) return;
      box.innerHTML = rich(caption);
      keepVisible(box);
      replay(box, "enter");
    };
    const tappable = (act: () => void) => {
      const frame = this.root.querySelector<HTMLElement>(".frame");
      frame?.classList.add("tappable");
      frame?.addEventListener("click", act);
    };
    if (way.kind === "beats") {
      stage(
        "0",
        `<div class="center"><button type="button" class="button accent" id="beat">${rich(way.calls[0])}</button></div><p class="caption" id="caption" role="status">${rich(way.captions[0])}</p>`,
      );
      const button = this.root.querySelector<HTMLButtonElement>("#beat");
      const last = way.calls.length;
      let beat = 0;
      const step = () => {
        if (!button) return;
        beat = beat === last ? 0 : beat + 1;
        turn(String(beat), way.captions[beat]);
        button.innerHTML = rich(way.calls[beat] ?? "Noch einmal von vorn");
        if (beat === last) this.reveal();
      };
      button?.addEventListener("click", step);
      tappable(step);
      return;
    }
    if (way.kind === "choose") {
      const placed = way.options.every((o) => o.at);
      stage(
        "0",
        `<div class="choices tries">${way.options.map((o, i) => `<button type="button" class="word" data-try="${i}" aria-pressed="false">${rich(o.text)}</button>`).join("")}</div><p class="caption" id="caption" role="status"></p>`,
        placed
          ? way.options
              .map(({ at = [0, 0], text }, i) =>
                targetHtml(
                  {
                    id: String(i),
                    x: at[0],
                    y: at[1],
                    r: at[2],
                    w: at[3],
                    label: text,
                  },
                  false,
                  "data-spot",
                ),
              )
              .join("")
          : "",
      );
      const buttons = [...this.root.querySelectorAll<HTMLElement>("[data-try]")];
      const tried = new Set<number>();
      const pick = (i: number) => {
        buttons.forEach(
          (b, k) => void b.setAttribute("aria-pressed", String(k === i)),
        );
        buttons[i].classList.add("tried");
        turn(String(i + 1), way.options[i].say);
        tried.add(i);
        if (tried.size === buttons.length) this.reveal();
      };
      buttons.forEach(
        (button, i) => void button.addEventListener("click", () => pick(i)),
      );
      if (placed)
        for (const spot of this.root.querySelectorAll<SVGElement>("[data-spot]"))
          bindTarget(spot, () => {
            spot.classList.replace("waiting", "found");
            pick(Number(spot.dataset.spot));
          });
      else
        tappable(() => {
          const open = buttons.findIndex((_, i) => !tried.has(i));
          const now = buttons.findIndex(
            (b) => b.getAttribute("aria-pressed") === "true",
          );
          pick(open < 0 ? (now + 1) % buttons.length : open);
        });
      return;
    }
    if (way.kind === "slide") {
      const { stops } = way;
      stage(
        "0",
        `<label class="slider ends"><span>${rich(way.from)}</span><input type="range" id="slide" min="0" max="${stops.length - 1}" step="1" value="0" aria-label="${esc(way.label)}"><span>${rich(way.to)}</span></label><p class="caption" id="caption" role="status">${rich(stops[0])}</p>`,
      );
      const input = this.root.querySelector<HTMLInputElement>("#slide");
      const slid = () => {
        const stop = Number(input?.value);
        input?.setAttribute("aria-valuetext", plain(stops[stop]));
        turn(String(stop), stops[stop]);
        if (stop === way.goal) this.reveal();
      };
      input?.addEventListener("input", slid);
      tappable(() => {
        if (!input) return;
        input.value = String((Number(input.value) + 1) % stops.length);
        slid();
      });
      return;
    }
    this.exploreFinds(way.spots, stage);
  }
  private exploreFinds(
    spots: Spot[],
    stage: (look: string, controls: string, inside: string) => void,
  ): void {
    const { picture } = this.studio;
    const has = (id: string) => place.found.includes(id);
    const list = () =>
      spots
        .map(
          (s) =>
            `<li class="${has(s.id) ? "on" : ""}"><b>${rich(s.ask)}</b> ${has(s.id) ? rich(s.answer) : "…"}</li>`,
        )
        .join("");
    const look = () => ["0", ...place.found].join(" ");
    stage(
      look(),
      `<ul class="finds" id="finds" aria-live="polite">${list()}</ul>`,
      spots.map((s) => targetHtml(s, has(s.id), "data-find")).join(""),
    );
    const scene = this.root.querySelector(".scene");
    if (place.found.length === spots.length) this.reveal();
    for (const spot of this.root.querySelectorAll<SVGElement>("[data-find]"))
      bindTarget(spot, () => {
        const id = spot.dataset.find ?? "";
        if (has(id)) return;
        place.found.push(id);
        spot.classList.replace("waiting", "found");
        setLook(scene, picture, look());
        const box = this.root.querySelector("#finds");
        if (box) box.innerHTML = list();
        if (place.found.length === spots.length) this.reveal();
      });
  }

  /* ---------- 2 Verstehen ---------- */
  private material(): string {
    const { lesson } = this;
    return `<details class="story"><summary>Alles noch einmal lesen</summary><p><b>${esc(lesson.whyItMatters)}</b></p>${lesson.explanationHtml}${formulasHtml(lesson)}</details>`;
  }
  private understand(): void {
    const { studio, lesson } = this;
    const dots = this.dots(
      place.piece,
      Array.from({ length: studio.pieces.length + 1 }, () => false),
      "Abschnitt",
    );
    const piece = studio.pieces[place.piece];
    if (!piece) {
      this.root.innerHTML = `${dots}<div class="memo"><div class="memo-card"><h2>Merkkarte</h2><p>${ruleOf(lesson)}</p>${portrait(this.guide)}</div></div>${this.material()}`;
      this.bindDots();
      return;
    }
    const rows = piece.chips ?? [];
    const board = rows.length
      ? `<div class="board">${rows.map((row) => `<div class="chip-row">${row.map(chipHtml).join("")}</div>`).join("")}</div>`
      : "";
    const drawing = piece.lab
      ? this.model(piece.lab)
      : pictureHtml(studio.picture, piece.look ?? studio.finalLook);
    this.root.innerHTML = `${dots}<h2>${narrow(piece.title)}</h2><div class="split"><div class="frame still">${drawing}</div><div class="do"><p class="lead">${rich(piece.text)}</p>${board}</div></div>`;
    this.bindDots();
  }

  /* ---------- 3 Werkstatt ---------- */
  private workshop(): void {
    const { lesson, studio } = this;
    const { lab } = lesson;
    const number = place.round;
    const order = studio.orders[number];
    this.root.innerHTML = `${this.dots(
      number,
      lab.goals.map((_, i) => goalReached(this.progress, lesson, i)),
      "Auftrag",
    )}<h2 class="order"><span>Auftrag ${number + 1}</span> ${rich(lab.goals[number].text)}</h2><div id="bench" class="bench"></div><div id="say" class="say-line" role="status"></div>`;
    this.bindDots();
    const bench = this.root.querySelector<HTMLElement>("#bench");
    if (!bench) return;
    let values = place.values ?? defaultLabValues(lab);
    drawBench(bench, {
      lesson,
      values,
      read: studio.read,
      below:
        '<div class="center"><button type="button" class="button accent" id="check">Passt so!</button></div>',
      changed: (now) => {
        values = now;
        place.values = now;
      },
    });
    bench.querySelector("#check")?.addEventListener("click", () => {
      if (!lab.goals[number].check(values, computeReadouts(lab, values))) {
        this.say(rich(order.hint), "hint");
        replay(bench.querySelector(".frame"), "shake");
        return;
      }
      this.say(rich(order.done), "good");
      if (goalReached(this.progress, lesson, number)) return;
      recordGoal(this.progress, lesson.id, lab.goals[number].id);
      this.host.persist();
      this.earned();
    });
  }

  private earned(): void {
    const before = this.host.main.querySelectorAll("#stars .on").length;
    this.frame();
    const now = this.host.main.querySelectorAll("#stars .on");
    const [page] = this.pages();
    const dot = this.root.querySelector<HTMLElement>(`[data-page="${page}"]`);
    if (dot) {
      const name = dot.getAttribute("aria-label") ?? "";
      if (!dot.classList.contains("on"))
        dot.setAttribute("aria-label", `${name}, geschafft`);
      dot.classList.add("on");
      dot.textContent = "★";
      replay(dot, "pop");
    }
    this.burst(now.length > before ? now[now.length - 1] : dot);
    if (now.length > before) replay(now[now.length - 1], "pop");
  }

  /* ---------- 4 Üben ---------- */
  private row(): string {
    const { lesson, progress } = this;
    const finished = tasksSolved(progress, lesson);
    const dot = (page: number): string => {
      const done =
        pageSolved(progress, lesson, page) ||
        (finished && !isBonus(lesson, page));
      const name = page
        ? `${isBonus(lesson, page) ? "Bonus, " : ""}Aufgabe ${page}`
        : "Schnellcheck";
      return `<li><button type="button" data-page="${page}" class="${done ? "on" : ""}" ${page === place.task ? 'aria-current="true"' : ""} aria-label="${name}${done ? ", geschafft" : ""}">${done ? "★" : page || "?"}</button></li>`;
    };
    return `<ol class="dots" aria-label="Aufgaben">${requiredPages(lesson).map(dot).join("")}<li class="bonus-word">Bonus</li>${bonusPages(lesson).map(dot).join("")}</ol>`;
  }

  private rowNote(): void {
    const box = this.root.querySelector<HTMLElement>("#row-note");
    const { lesson, progress } = this;
    if (!box || isBonus(lesson, place.task) || !tasksSolved(progress, lesson))
      return;
    const missing = this.missing();
    box.innerHTML = `<p class="row-note"><b>Aufgaben geschafft!</b> ${missing ? `Für dein Modul fehlt noch: ${missing}.` : "Dein Modul ist aktiv."} Der Bonus ist freiwillig.</p>`;
  }

  private practice(): void {
    const { lesson, studio } = this;
    const page = place.task;
    this.root.innerHTML = `${this.row()}<figure id="site" class="build-site">${siteHtml(lesson, siteOf(this.progress, lesson))}</figure>${isBonus(lesson, page) ? '<p class="row-note" id="bonus-note"><b>Bonus</b> Schwerer und ohne Tipp. Deine Lektion zählt auch ohne ihn.</p>' : ""}<div id="task"></div><div id="say" class="say-line" role="status"></div><div id="row-note" role="status"></div>${this.material()}`;
    this.bindDots();
    this.rowNote();
    drawPractice({
      body: this.root.querySelector("#task") as HTMLElement,
      lesson,
      studio,
      page,
      attempt: () => nextAttempt(this.progress, lesson.id),
      say: (html, tone) => this.say(html, tone),
      solved: () => {
        const fresh = !pageSolved(this.progress, lesson, page);
        const before = siteOf(this.progress, lesson).built;
        recordTask(this.progress, lesson, page);
        this.host.persist();
        if (!fresh) return;
        const site = this.root.querySelector("#site");
        if (site)
          site.innerHTML = siteHtml(
            lesson,
            siteOf(this.progress, lesson),
            before,
          );
        this.rowNote();
        keepVisible(this.root.querySelector("#row-note"));
        this.earned();
      },
    });
  }

  /* ---------- 5 Zeigen ---------- */
  private present(): void {
    const { lesson, studio } = this;
    const { id } = lesson;
    const { progress } = this;
    const draft = progress.drafts[id] ?? "";
    const starts = `<div class="starts" role="group" aria-label="Satzanfang"><button type="button" class="word" data-start="${esc(plain(studio.start))}">${rich(studio.start)}</button></div>`;
    this.root.innerHTML = `<h2>${rich(studio.job)}</h2><div id="bench" class="bench"></div>
    <label class="answer-label" for="draft">Deine Erklärung</label>${starts}<textarea id="draft" maxlength="4000" rows="3"></textarea>${this.host.privacyNote()}
    <div class="self-actions"><button type="button" class="button secondary" id="compare" ${canReview(draft) ? "" : "disabled"}>Mit einem Muster vergleichen</button></div>${this.material()}<div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${progress.writingDone.includes(id) ? "Verglichen und selbst eingeschätzt ✓" : ""}</p><div id="card"></div>`;
    drawBench(this.root.querySelector("#bench") as HTMLElement, {
      lesson,
      values: progress.plans[id] ?? {
        ...defaultLabValues(lesson.lab),
        ...studio.plan,
      },
      read: studio.read,
      changed: (values) => {
        this.progress.plans[id] = values;
        this.host.persist();
        this.card(false);
      },
    });
    const text = this.root.querySelector<HTMLTextAreaElement>("#draft");
    const compare = this.root.querySelector<HTMLButtonElement>("#compare");
    const status = this.root.querySelector<HTMLElement>("#writing-status");
    const comparison = this.root.querySelector<HTMLElement>("#comparison");
    if (!text || !compare || !status || !comparison) return;
    // Set via .value so leading blank lines survive reload.
    text.value = draft;
    const changed = () => {
      updateDraft(this.progress, id, text.value);
      compare.disabled = !canReview(text.value);
      comparison.innerHTML = "";
      status.textContent = "";
      this.host.persist();
      this.frame();
    };
    text.addEventListener("input", changed);
    this.root.querySelector("[data-start]")?.addEventListener("click", (event) => {
      const start = (event.currentTarget as HTMLElement).dataset.start ?? "";
      const before = text.value.trimEnd();
      text.value = `${before}${before ? " " : ""}${start.replace(/\s*…$/, " ")}`;
      text.focus();
      changed();
    });
    compare.addEventListener("click", () => {
      if (!canReview(text.value)) return;
      const compared = text.value;
      comparison.innerHTML = `<div class="model-answer"><h3>So kann es klingen</h3><p class="material">${rich(studio.sample)}</p><fieldset class="rubric"><legend>Hake ab, was in deinem Text steht.</legend>${studio.points.map((c) => `<label><input type="checkbox" class="criterion"><span>${rich(c)}</span></label>`).join("")}</fieldset><button type="button" class="button accent" id="accept" disabled>Fertig</button></div>`;
      const boxes = [
        ...comparison.querySelectorAll<HTMLInputElement>(".criterion"),
      ];
      const accept = comparison.querySelector<HTMLButtonElement>("#accept");
      for (const box of boxes)
        box.addEventListener("change", () => {
          if (accept) accept.disabled = !boxes.every((b) => b.checked);
        });
      accept?.addEventListener("click", () => {
        if (!confirmWriting(this.progress, id, compared)) return;
        status.textContent = "Verglichen und selbst eingeschätzt ✓";
        accept.disabled = true;
        this.host.persist();
        this.frame();
        this.card(true);
      });
    });
    this.card(false);
  }

  private card(fresh: boolean): void {
    const box = this.root.querySelector<HTMLElement>("#card");
    if (!box) return;
    const { lesson, progress, studio } = this;
    if (isComplete(progress, lesson.id)) {
      box.innerHTML = `${planPage(lesson, studio, progress.plans[lesson.id])}${bonusSolved(progress, lesson) ? "" : '<div class="other-star"><p>Ein Stern ist noch offen: der Bonus. Das sind zwei schwerere Aufgaben.</p><button type="button" class="button secondary" id="to-bonus">Zum Bonus</button></div>'}`;
      if (fresh) {
        replay(box.firstElementChild, "print");
        this.burst(box);
      }
      box.querySelector("#to-bonus")?.addEventListener("click", () => {
        const pages = bonusPages(lesson);
        place.step = "practice";
        place.task =
          pages.find((page) => !pageSolved(progress, lesson, page)) ?? pages[0];
        this.show(true);
      });
      return;
    }
    box.innerHTML = `<p class="missing">Für dein Modul fehlt noch: ${this.missing()}.</p>`;
  }

  private missing(): string {
    const { lesson, progress } = this;
    const orders = 3 - goalsReached(progress, lesson);
    const tasks = tasksSolved(progress, lesson)
      ? 0
      : requiredPages(lesson).filter(
          (page) => !pageSolved(progress, lesson, page),
        ).length;
    return [
      orders
        ? `${orders} ${orders === 1 ? "Auftrag" : "Aufträge"} in der Werkstatt`
        : "",
      tasks ? `${tasks} ${tasks === 1 ? "Aufgabe" : "Aufgaben"} beim Üben` : "",
    ]
      .filter(Boolean)
      .join(" und ");
  }
}
