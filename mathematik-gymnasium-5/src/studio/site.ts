// The building site beside the tasks: the lesson's building grows with every
// solved order and task. The bonus hangs lamps on the finished house.
import type { Lesson } from "../model/types";
import { building, buildingName } from "./buildings";
import { AMBER, box, dot, INK, line, stroke, times } from "./scenes/ink";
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

const [WIDE, HIGH, GROUND, SCALE] = [300, 250, 226, 1.72];

export interface Site {
	/** Built share of the house, 0 to 1. */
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
	// Whoever solved the whole former level 2 has the star without tasks 1 to 3.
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

/** `before` is the share that stood there a moment ago; the rest drops in. */
export function siteHtml(
	lesson: Lesson,
	site: Site,
	before = site.built,
): string {
	const art = building(lesson.id);
	const { built, lamps } = site;
	const done = built >= 1;
	const top = GROUND - Math.max(0.08, built) * 112 * SCALE;
	const scaffold = done
		? ""
		: `${line(44, GROUND, 44, 34, "#8a6a3f", 5)}${line(256, GROUND, 256, 34, "#8a6a3f", 5)}${times(4, (i) => line(36, GROUND - 44 - i * 44, 62, GROUND - 44 - i * 44, "#c99a5c", 6) + line(238, GROUND - 44 - i * 44, 264, GROUND - 44 - i * 44, "#c99a5c", 6))}${line(20, 22, 280, 22, AMBER, 8)}${line(280, 22, 280, GROUND, AMBER, 8)}${line(150, 22, 150, Math.max(34, top - 30), INK, 3)}${box(132, Math.max(34, top - 30), 36, 18, "#d2694e", 3)}`;
	const garland =
		done && lamps[0]
			? `${stroke(`M18 30Q150 74 282 30`, INK, 3)}${times(lamps[1], (i) => {
					const t = (i + 1) / (lamps[1] + 1);
					const x = 18 + 264 * t;
					const y = 30 + 88 * t * (1 - t);
					const on = i < lamps[0];
					return `${on ? dot(x, y + 11, 19, AMBER, 'opacity=".35"') : ""}${dot(x, y + 11, 10, on ? AMBER : "#c9ced4", `stroke="${INK}" stroke-width="2.5"`)}`;
				})}`
			: "";
	const share = Math.round(built * 100);
	return `<svg viewBox="0 0 ${WIDE} ${HIGH}" role="img" aria-label="Baustelle: ${buildingName(lesson.id)}, ${done ? "fertig gebaut" : `zu ${share} Prozent gebaut`}">${box(0, 0, WIDE, HIGH, "#cfe6f5", 16)}<path d="M0 ${GROUND}H${WIDE}V${HIGH - 16}a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16Z" fill="${done ? "#8cc07a" : "#cdb48c"}"/>${at(150, GROUND, `<g opacity=".17">${art}</g>${slice("site-old", art, 0, before)}`, SCALE)}${built > before ? `<g class="born">${at(150, GROUND, slice("site-new", art, before, built), SCALE)}</g>` : ""}${scaffold}${garland}</svg><figcaption>${buildingName(lesson.id)}${done ? ": fertig!" : ""}</figcaption>`;
}
