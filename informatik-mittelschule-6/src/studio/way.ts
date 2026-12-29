// The start page: "Deine Code-Werkstatt" — a drawn circuit-board studio with
// two decks (Inf6 LB 1 & Inf6 LB 2). A glowing signal bus connects all 12
// sockets; each completed lesson mounts its collectible module onto its socket
// and adds a Werkstattkarte to the learner's folder.
import type { LabValues, Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { planPage } from "./folder";
import { moduleArt, moduleIcon, moduleName } from "./modules";
import { figure, NAMES, portrait, type Who } from "./people";
import { narrow, rich } from "./rich";
import { AMBER, box, dot, GREEN, INDIGO, INK, SLATE, TEAL, times } from "./scenes/ink";
import { at } from "./scenes/picture";

export interface WayState {
  stages: Stage[];
  lessons: Lesson[];
  done: (id: string) => boolean;
  stars: (lesson: Lesson) => string;
  plan: (id: string) => LabValues | undefined;
  next?: Lesson;
  begun: boolean;
  arrival?: Lesson;
  open: string;
  notice: string;
}

const [WIDTH, HEIGHT, ROW] = [420, 412, 98];
const ground = (row: number): number => row * ROW + 82;

interface Area {
  name: string;
  rows: number[];
  sign: string;
  emblem: string;
  wall: string;
  trace: string;
}

export const AREAS: Record<number, Area> = {
  1: {
    name: "Informationsaustausch",
    rows: [3, 3],
    sign: "left:.4rem",
    emblem: "ms6-suchstrategien",
    wall: "#dbf2ee",
    trace: "#a8dcd3",
  },
  2: {
    name: "Programmieren",
    rows: [3, 3],
    sign: "left:.4rem",
    emblem: "ms6-ablaeufe-sequenz",
    wall: "#e3e5fb",
    trace: "#bcc1f5",
  },
};

const SPREAD: Record<number, number[]> = {
  3: [84, 210, 336],
};

const lots = (row: number, count: number): [number, number][] => {
  const xs = [...SPREAD[count]];
  return (row % 2 ? xs.reverse() : xs).map((x) => [x, ground(row)]);
};

const LOTS = Object.values(AREAS).flatMap((area) => area.rows);
export const STOPS: [number, number][] = LOTS.flatMap((count, row) =>
  lots(row, count),
);

const firstRow = (area: number): number =>
  Object.entries(AREAS)
    .filter(([id]) => Number(id) < area)
    .reduce((sum, [, { rows }]) => sum + rows.length, 0);

const ROWS = LOTS.length;

const road = (rows: number, end: number): string =>
  `M-10 ${ground(0) + 8}${times(rows, (row) => `H${row % 2 ? 22 : 398}v${ROW}`)}H${end}`;

const lengthOf = (rows: number, end: number): number =>
  rows * (ROW + 376) + Math.abs(end - (rows % 2 ? 398 : 22));

const EXIT = ROWS % 2 ? 430 : -10;
const WHOLE = road(ROWS - 1, EXIT);

const pcbDecor = (y: number, colour: string, turned: boolean): string =>
  `<g fill="none" stroke="${colour}" stroke-width="2.4" opacity=".85" transform="translate(${turned ? 420 : 0} ${y})${turned ? " scale(-1 1)" : ""}"><path d="M18-48h48l16 16h34M260-52h46l18 18h54"/><circle cx="116" cy="-32" r="3.5" fill="${colour}"/><circle cx="378" cy="-34" r="3.5" fill="${colour}"/></g>`;

const scenery = `${Object.entries(AREAS)
  .map(([id, { rows, wall, trace }]) =>
    rows
      .map((_, i) => {
        const row = firstRow(Number(id)) + i;
        return `<rect y="${row * ROW}" width="420" height="${ROW}" fill="${wall}"/>${pcbDecor(ground(row), trace, i % 2 === 1)}`;
      })
      .join(""),
  )
  .join("")}
  ${times(ROWS, (row) => `<rect y="${ground(row)}" width="420" height="${ROW - 82}" fill="#cedae4"/>`)}
  <path d="${WHOLE}" fill="none" stroke="#9aaaba" stroke-width="11" stroke-linejoin="round"/>
  <path d="${WHOLE}" fill="none" stroke="#eef4f8" stroke-width="2" stroke-dasharray="4 9" stroke-linecap="round"/>`;

const socket = `<path class="lot" d="M-36 0L-29-10H29L36 0Z" fill="#9fb2c4" stroke="#fffef9" stroke-width="1.8" stroke-dasharray="4 3"/>`;

function stops(state: WayState): string {
  const { lessons, done, next, arrival } = state;
  return lessons
    .map((lesson, i) => {
      const [x, y] = STOPS[i];
      const complete = done(lesson.id);
      const art = `<g transform="scale(.58)">${moduleArt(lesson.id)}</g>`;
      const inside = complete
        ? `<g class="${arrival?.id === lesson.id ? "drop" : ""}">${art}</g>`
        : `${socket}<g opacity=".24">${art}</g>`;
      const active =
        lesson === next
          ? `<g class="pulse"><path d="M-38 3V-10H38V3Z" fill="none" stroke="${AMBER}" stroke-width="3.6" stroke-linejoin="round"/></g>`
          : "";
      return at(
        x,
        y,
        `<g class="stop" data-lesson="${lesson.id}"><title>${esc(lesson.title)}</title><rect x="-38" y="-66" width="76" height="72" fill="transparent"/>${inside}${active}</g>`,
      );
    })
    .join("");
}

/** Powered data trace and animated mini-bot shuttle along completed progress. */
function powered(to: number): string {
  const row = to < 0 ? ROWS - 1 : Math.round((STOPS[to][1] - ground(0)) / ROW);
  const x = to < 0 ? EXIT : STOPS[to][0];
  const built = road(row, x);
  const share = (100 * lengthOf(row, x)) / lengthOf(ROWS - 1, EXIT);
  const shuttle = `<g class="shuttle" style="offset-path:path('${WHOLE}');--to:${share.toFixed(1)}%;--time:${(3 + share / 5).toFixed(1)}s">${box(-12, -12, 24, 14, TEAL, 4, `stroke="${INK}" stroke-width="1.8"`)}${box(-7, -9, 14, 7, "#d9f4ff", 2)}${dot(-4, -5.5, 1.5, INK)}${dot(4, -5.5, 1.5, INK)}${dot(0, -14, 2.5, AMBER)}</g>`;
  return `<path d="${built}" fill="none" stroke="${TEAL}" stroke-width="11" stroke-linejoin="round"/><path d="${built}" fill="none" stroke="#c2f4eb" stroke-width="2" stroke-dasharray="8 8"/>${to === 0 ? "" : shuttle}`;
}

/** Celebratory LED garland across a finished deck. */
const leds = (x: number, w: number, y: number): string =>
  `<path d="M${x} ${y}Q${x + w / 2} ${y + 12} ${x + w} ${y}" fill="none" stroke="${SLATE}" stroke-width="1.4"/>${times(Math.floor(w / 24), (i) => {
    const t = (i + 0.5) / Math.floor(w / 24);
    const fy = y + 24 * t * (1 - t);
    return dot(x + t * w, fy + 2, 4.2, [GREEN, AMBER, TEAL, INDIGO][i % 4]);
  })}`;

function map(state: WayState): string {
  const { stages, lessons, done, next, open } = state;
  const here = next ? lessons.indexOf(next) : -1;
  const [x, y] = next ? STOPS[here] : [84, ground(ROWS - 1)];
  const pair = `<g class="here">${at(x - 24, y + 6, figure("mila"), 0.19)}${at(x - 4, y + 7, figure("tarik"), 0.19)}</g>`;
  const count = (stage: Stage) =>
    stage.lessons.filter((lesson) => done(lesson.id)).length;
  const festive = stages
    .filter((stage) => count(stage) === stage.lessons.length)
    .map(({ stageNumber: n }) => leds(8, 404, firstRow(n) * ROW + 5))
    .join("");
  const areas = stages
    .map((stage) => {
      const n = stage.stageNumber;
      const { name, rows, sign } = AREAS[n];
      const own = stage.lessons.length;
      return `<button type="button" class="site ${count(stage) === own ? "full" : ""}" data-stage="${n}" data-room="${n}" aria-pressed="${String(n) === open}" style="top:${((firstRow(n) * ROW * 100) / HEIGHT).toFixed(1)}%;height:${((rows.length * ROW * 100) / HEIGHT).toFixed(1)}%"><span style="${sign}">${name} <small>${count(stage)}/${own}</small></span></button>`;
    })
    .join("");
  const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
  return `<div class="map"><svg ${view}>${scenery}${powered(here)}${festive}</svg>${areas}<svg class="stops" ${view}>${stops(state)}${pair}</svg></div>`;
}

const says = (who: Who, text: string): string =>
  `<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;

function greeting(state: WayState): string {
  const { arrival, begun, next, lessons, stages, done } = state;
  const count = lessons.filter((l) => done(l.id)).length;
  const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Modulen aktiv</p>`;
  if (arrival) {
    const stage = stages.find((s) => s.id === arrival.stageId);
    const whole = stage?.lessons.every((l) => done(l.id));
    return `<h1>${whole && stage ? `${esc(AREAS[stage.stageNumber].name)}: alles aktiv!` : `Neu gebaut: ${esc(moduleName(arrival.id))}!`}</h1><div class="laid">${planPage(arrival, studioLesson(arrival.id), state.plan(arrival.id))}</div>${tray}`;
  }
  const head = "<h1>Hier wächst deine Code-Werkstatt!</h1>";
  if (!begun)
    return `${head}${says("mila", "Hi! Ich bin Mila. Bei mir geht es um sichere Suche, Quellen, Lizenzen und Datenschutz.")}${says("tarik", "Und ich bin Tarik! Mit unserem Roboter *Karo* steuerst du Struktogramme und schaltest 12 *Module* frei.")}`;
  return `${head}${says(next?.module === "2" ? "tarik" : "mila", next ? `Weiter geht es hier: ${studioLesson(next.id).topic}.` : "Alle 12 Module deiner Code-Werkstatt laufen! Stark!")}${tray}`;
}

export function wayHtml(state: WayState): string {
  const { stages, lessons, done, next, open, begun } = state;
  const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
  const ready = lessons.filter((l) => done(l.id));
  return `${state.notice}
  <section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
  <div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Bereiche zeigen</button></div>
  <div class="stages">${stages
    .map((stage) => {
      const n = String(stage.stageNumber);
      const own = stage.lessons;
      return `<section class="stage" data-stage="${n}" ${n === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${moduleIcon(AREAS[stage.stageNumber].emblem)}</span><div><h3>${narrow(stage.title)}</h3><span class="small">${esc(stage.lehrplanLabel)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
        .map((l, i) => {
          const complete = done(l.id);
          return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
        })
        .join("")}</ol></section>`;
    })
    .join("")}</div>
  ${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Werkstatt-Ordner</h2><div class="album-strip" tabindex="0" role="group" aria-label="Karten im Werkstatt-Ordner">${ready.map((l) => planPage(l, studioLesson(l.id), state.plan(l.id))).join("")}</div></section>` : ""}`;
}

export function bindWay(
  main: HTMLElement,
  chosen: (stage: string) => void,
): void {
  const sites = [...main.querySelectorAll<HTMLElement>("[data-room]")];
  const lists = [...main.querySelectorAll<HTMLElement>(".stage")];
  const every = main.querySelector<HTMLElement>("#all-rooms");
  const show = (stage: string | null) => {
    for (const list of lists)
      list.hidden = stage !== null && list.dataset.stage !== stage;
    for (const site of sites)
      site.setAttribute("aria-pressed", String(site.dataset.room === stage));
    every?.setAttribute("aria-pressed", String(stage === null));
  };
  for (const site of sites)
    site.addEventListener("click", () => {
      const stage = site.dataset.room ?? "";
      show(stage);
      chosen(stage);
      main.querySelector("#lessons-title")?.scrollIntoView({ block: "nearest" });
    });
  every?.addEventListener("click", () =>
    show(
      every.getAttribute("aria-pressed") === "true"
        ? (sites[0]?.dataset.room ?? null)
        : null,
    ),
  );
}
