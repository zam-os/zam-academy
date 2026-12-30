// The Objekt-Werkstatt home world for Informatik 6 Gymnasium (NT6 2.1–2.3):
// three decks on four circuit rows (Deck 1: 4+3=7, Deck 2: 2, Deck 3: 3),
// Nora & Lukas at the active socket, an animated data shuttle and Werkstatt-Ordner.
import type { LabValues, Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { planPage } from "./folder";
import { moduleArt, moduleIcon, moduleName } from "./modules";
import { figure, NAMES, portrait, type Who } from "./people";
import { narrow, rich } from "./rich";
import {
  AMBER,
  box,
  dot,
  GREEN,
  INDIGO,
  SLATE,
  TEAL,
  times,
} from "./scenes/ink";
import { at } from "./scenes/picture";

export interface WayState {
  stages: Stage[];
  lessons: Lesson[];
  done: (id: string) => boolean;
  stars: (lesson: Lesson) => string;
  plan: (id: string) => LabValues | undefined;
  begun: boolean;
  next: Lesson | null;
  arrival: Lesson | null;
  open: string;
  notice: string;
}

interface Area {
  name: string;
  rows: number[];
  emblem: string;
  fill: string;
  sign: string;
}

export const AREAS: Record<number, Area> = {
  1: {
    name: "Objekte & Dokumente",
    rows: [4, 3],
    emblem: "inf6-klassen-diagramme",
    fill: "#dff2ef",
    sign: "left:1.5%;top:2%",
  },
  2: {
    name: "Präsentation & Recht",
    rows: [2],
    emblem: "inf6-praesentation-qualitaet",
    fill: "#fdf1d8",
    sign: "left:1.5%;top:5%",
  },
  3: {
    name: "Dateibaum & Pfade",
    rows: [3],
    emblem: "inf6-dateisystem-oop",
    fill: "#e5e6fc",
    sign: "left:1.5%;top:5%",
  },
};

const WIDTH = 420;
const ROW = 114;
const COUNTS = Object.values(AREAS).flatMap((area) => area.rows);
const ROWS = COUNTS.length; // 4 rows
const HEIGHT = ROWS * ROW + 22;

const firstRow = (stage: number): number =>
  Object.entries(AREAS)
    .filter(([n]) => Number(n) < stage)
    .reduce((sum, [, a]) => sum + a.rows.length, 0);

const ground = (row: number): number => row * ROW + ROW - 18;

export const STOPS: Array<[number, number]> = COUNTS.flatMap((count, row) => {
  const step = count === 4 ? 92 : count === 3 ? 120 : 168;
  const start = WIDTH / 2 - ((count - 1) * step) / 2;
  const y = ground(row);
  return Array.from({ length: count }, (_, i): [number, number] => [
    start + (row % 2 ? count - 1 - i : i) * step,
    y,
  ]);
});

const BUS = (() => {
  let d = `M0 ${ground(0)}`;
  for (let r = 0; r < ROWS; r++) {
    const right = r % 2 === 0;
    const edge = right ? WIDTH - 20 : 20;
    d += `H${edge}`;
    if (r < ROWS - 1) d += `V${ground(r + 1)}`;
  }
  return d;
})();

const pathTo = (index: number): string => {
  if (index <= 0) return "";
  const [tx, ty] = STOPS[index];
  const targetRow = Math.min(ROWS - 1, Math.floor(ty / ROW));
  let d = `M0 ${ground(0)}`;
  for (let r = 0; r < targetRow; r++) {
    const edge = r % 2 === 0 ? WIDTH - 20 : 20;
    d += `H${edge}V${ground(r + 1)}`;
  }
  return `${d}H${Math.round(tx)}`;
};

const scenery =
  Object.entries(AREAS)
    .map(([n, area]) => {
      const y = firstRow(Number(n)) * ROW;
      const h = area.rows.length * ROW + (Number(n) === 3 ? 22 : 0);
      return [
        box(0, y, WIDTH, h, area.fill),
        times(4, (i) => {
          const ly = y + 32 + i * 26;
          return ly < y + h - 20
            ? `<line x1="16" y1="${ly}" x2="${WIDTH - 16}" y2="${ly}" stroke="${SLATE}" stroke-opacity=".08" stroke-width="1.5"/>`
            : "";
        }),
      ].join("");
    })
    .join("") +
  `<path d="${BUS}" fill="none" stroke="#9aa8b8" stroke-width="12" stroke-linejoin="round"/>` +
  `<path d="${BUS}" fill="none" stroke="#e2ecf5" stroke-width="2.5" stroke-dasharray="10 9" stroke-linejoin="round"/>`;

const shuttleSvg =
  '<g transform="scale(.34)"><rect x="-26" y="-22" width="52" height="40" rx="11" fill="#0f6d66" stroke="#1b2838" stroke-width="4"/><rect x="-16" y="-12" width="32" height="16" rx="6" fill="#fffdf8"/><circle cx="-7" cy="-4" r="3.5" fill="#1b2838"/><circle cx="7" cy="-4" r="3.5" fill="#1b2838"/><polygon points="26,-9 37,-2 26,5" fill="#f59e0b" stroke="#1b2838" stroke-width="3"/></g>';

function powered(activeIndex: number): string {
  const reach = activeIndex < 0 ? STOPS.length - 1 : activeIndex;
  const route = activeIndex < 0 ? BUS : pathTo(reach);
  if (!route) return "";
  const time = Math.max(4, Math.round(reach * 1.4));
  return `<path d="${route}" fill="none" stroke="#0f6d66" stroke-width="12" stroke-linejoin="round"/><path d="${route}" fill="none" stroke="#d9f4f0" stroke-width="2.5" stroke-dasharray="10 9" stroke-linejoin="round"/><g class="shuttle" style="offset-path:path('${route}');--to:96%;--time:${time}s">${shuttleSvg}</g>`;
}

function stops(state: WayState): string {
  return state.lessons
    .map((lesson, i) => {
      const [x, y] = STOPS[i];
      const built = state.done(lesson.id);
      const isNext = state.next?.id === lesson.id;
      const landed = state.arrival?.id === lesson.id;
      const cls = `stop ${built ? "built" : ""} ${isNext ? "pulse" : ""}`;
      const socket = `<rect class="lot" x="-30" y="-12" width="60" height="12" rx="6" fill="${built ? "#0f6d66" : "#cbd5e1"}" stroke="${built ? "#1b2838" : "#94a3b8"}" stroke-width="1.6"/>`;
      const mod = `<g transform="translate(-28 -64) scale(.56)" opacity="${built ? "1" : "0.28"}">${moduleArt(lesson.id)}</g>`;
      return `<g class="${cls}" data-lesson="${lesson.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${socket}<g class="${landed ? "drop" : ""}">${mod}</g></g>`;
    })
    .join("");
}

const leds = (x: number, w: number, y: number): string =>
  `<path d="M${x} ${y}Q${x + w / 2} ${y + 12} ${x + w} ${y}" fill="none" stroke="${SLATE}" stroke-width="1.4"/>${times(Math.floor(w / 24), (i) => {
    const t = (i + 0.5) / Math.floor(w / 24);
    const fy = y + 24 * t * (1 - t);
    return dot(x + t * w, fy + 2, 4.2, [GREEN, AMBER, TEAL, INDIGO][i % 4]);
  })}`;

function map(state: WayState): string {
  const { stages, lessons, done, next, open } = state;
  const here = next ? lessons.indexOf(next) : -1;
  const [x, y] = next ? STOPS[here] : [42, ground(ROWS - 1)];
  const pair = `<g class="here">${at(x - 24, y + 6, figure("nora"), 0.19)}${at(x - 4, y + 7, figure("lukas"), 0.19)}</g>`;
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
  const head = "<h1>Hier wächst deine Objekt-Werkstatt!</h1>";
  if (!begun)
    return `${head}${says("nora", "Hi! Ich bin Nora. Wir zerlegen Grafiken, Texte und Folien in *Objekte*, *Attribute* und *Klassen*.")}${says("lukas", "Und ich bin Lukas! Danach planst du gute Präsentationen und baust *Dateibäume* mit 12 *Modulen*.")}`;
  return `${head}${says(next?.module === "2.3" ? "lukas" : "nora", next ? `Weiter geht es hier: ${studioLesson(next.id).topic}.` : "Alle 12 Module deiner Objekt-Werkstatt laufen! Stark!")}${tray}`;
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
          return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${narrow(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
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
