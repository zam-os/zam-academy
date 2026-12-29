// The module dock beside the practice tasks: the lesson's workshop module
// powers up piece by piece with every solved order and required task. Bonus
// tasks light up two golden indicator LEDs above the finished module.
import type { Lesson } from "../model/types";
import { moduleArt, moduleName } from "./modules";
import { AMBER, box, dot, GREEN, INDIGO, INK, line, SLATE, stroke, TEAL, times } from "./scenes/ink";
import { at } from "./scenes/picture";
import {
  bonusPages,
  type Evidence,
  goalsReached,
  pageSolved,
  requiredPages,
  studioDone,
  tasksSolved,
} from "./stars";

const [WIDE, HIGH, GROUND, SCALE] = [300, 250, 224, 1.66];

export interface Site {
  /** Built share of the module, 0 to 1. */
  built: number;
  /** Solved bonus tasks, and how many there are. */
  lamps: [number, number];
}

export function siteOf(progress: Evidence, lesson: Lesson): Site {
  const solved = (pages: number[]) =>
    pages.filter((page) => pageSolved(progress, lesson, page)).length;
  const required = requiredPages(lesson);
  const bonus = bonusPages(lesson);
  const parts = lesson.lab.goals.length + required.length;
  const tasks = tasksSolved(progress, lesson)
    ? required.length
    : solved(required);
  return {
    built: studioDone(progress, lesson)
      ? 1
      : (goalsReached(progress, lesson) + tasks) / parts,
    lamps: [solved(bonus), bonus.length],
  };
}

const slice = (id: string, art: string, from: number, to: number): string =>
  `<clipPath id="${id}"><rect x="-60" y="${-112 * to}" width="120" height="${112 * (to - from) + (from ? 0.5 : 8)}"/></clipPath><g clip-path="url(#${id})">${art}</g>`;

export function siteHtml(
  lesson: Lesson,
  site: Site,
  before = site.built,
): string {
  const art = moduleArt(lesson.id);
  const { built, lamps } = site;
  const done = built >= 1;
  const stageAccent = lesson.module === "1" ? TEAL : INDIGO;
  const bg = lesson.module === "1" ? "#dff2ef" : "#e5e7fb";
  const rails = done
    ? ""
    : `${line(34, GROUND, 34, 38, SLATE, 5)}${line(266, GROUND, 266, 38, SLATE, 5)}${times(3, (i) => line(26, GROUND - 44 - i * 48, 48, GROUND - 44 - i * 48, stageAccent, 5) + line(252, GROUND - 44 - i * 48, 274, GROUND - 44 - i * 48, stageAccent, 5))}`;
  const leds =
    done && lamps[0]
      ? `${stroke("M44 36Q150 66 256 36", INK, 3)}${times(lamps[1], (i) => {
          const t = (i + 1) / (lamps[1] + 1);
          const x = 44 + 212 * t;
          const y = 36 + 60 * t * (1 - t);
          const on = i < lamps[0];
          return `${on ? dot(x, y, 18, AMBER, 'opacity=".36"') : ""}${dot(x, y, 10, on ? AMBER : "#c9ced4", `stroke="${INK}" stroke-width="2.5"`)}`;
        })}`
      : "";
  const share = Math.round(built * 100);
  return `<svg viewBox="0 0 ${WIDE} ${HIGH}" role="img" aria-label="Modul-Dock: ${moduleName(lesson.id)}, ${done ? "fertig gebaut" : `zu ${share} Prozent gebaut`}">${box(0, 0, WIDE, HIGH, bg, 16)}<path d="M0 ${GROUND}H${WIDE}V${HIGH - 16}a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16Z" fill="${done ? "#99d4ad" : "#c5d2dc"}"/>${line(16, GROUND, WIDE - 16, GROUND, done ? GREEN : SLATE, 4)}${at(150, GROUND, `<g opacity=".18">${art}</g>${slice("site-old", art, 0, before)}`, SCALE)}${built > before ? `<g class="born">${at(150, GROUND, slice("site-new", art, before, built), SCALE)}</g>` : ""}${rails}${leds}</svg><figcaption>${moduleName(lesson.id)}${done ? ": aktiv!" : ""}</figcaption>`;
}
