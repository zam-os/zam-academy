import { describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import publication from "../publication.json";
import contract from "./fixtures/public-contract.json";
import official from "./fixtures/official-curriculum.json";
import legacy5 from "./fixtures/de-by-realschule-5-geographie-erde-gradnetz-orientierung-kvt.json";
import legacy6 from "./fixtures/de-by-realschule-6-geographie-deutschland-bayern-raum-kvt.json";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { DISTRICTS, type LonLat } from "../src/data/sketches";
import { canReview } from "../src/practice";
import {
	completion,
	freshProgress,
	isComplete,
	loadProgress,
	parseProgress,
	saveProgress,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO } from "../src/studio/content";
import { notebookStatus } from "../src/studio/notebook";
import { plain } from "../src/studio/rich";
import { starsOf } from "../src/studio/stars";
import { COUNTS, loss } from "../src/studio/scenes/forces";
import { MIDDLE, TRIP } from "../src/studio/scenes/home";
import { onBar } from "../src/studio/scenes/space";
import { seasonAt } from "../src/studio/scenes/sun";
import { ROUTES, shaded, WAY } from "../src/studio/scenes/town";
import {
	degrees,
	distanceText,
	metres,
	onWorld,
	SCALES,
} from "../src/studio/scenes/world";
import {
	lessonLink,
	parseTrainingDeepLink,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";

const items = cell.atoms.flatMap((a) => a.practice_items);
const oldItems = [...legacy5.atoms, ...legacy6.atoms].flatMap(
	(a) => a.practice_items,
);
describe("official curriculum and authored content", () => {
	it("binds all 30 verbatim competences to the shared Grade 5 curriculum", () => {
		expect(publication.status).toBe("ready");
		expect(LESSONS).toHaveLength(31);
		expect(STAGES.map((s) => s.hours)).toEqual([8, 8, 10, 10, 8, 8, 4]);
		expect(
			STAGES.map((s) => LESSONS.filter((l) => l.lb === s.lb).length),
		).toEqual([4, 5, 6, 5, 5, 3, 3]);
		expect(coverage.areas.flatMap((a) => a.competencies)).toHaveLength(30);
		const ids = coverage.areas.flatMap((a) =>
			a.competencies.flatMap((c) => c.lessons),
		);
		expect(new Set(ids)).toEqual(new Set(LESSONS.map((l) => l.id)));
		for (const a of coverage.areas) {
			expect(a.competencies.map((c) => c.competence)).toEqual(
				official.areas.find((o) => o.lb === a.lb)!.competences,
			);
			for (const c of a.competencies) {
				expect(c.evidence.length).toBeGreaterThan(50);
				expect(["implemented", "supported"]).toContain(c.status);
				for (const id of c.lessons)
					expect(LESSONS.some((l) => l.id === id)).toBe(true);
			}
		}
		expect(coverage.areas[3].competencies[3].status).toBe("supported");
		expect(coverage.areas[5].competencies[3].status).toBe("supported");
		expect(
			coverage.areas[6].competencies.every((c) => c.status === "supported"),
		).toBe(true);
	});
	it.each(LESSONS)(
		"has examples, sourced explanations and distinct writing levels: $id",
		(l) => {
			expect(l.paragraphs).toHaveLength(2);
			expect(l.paragraphs.join(" ").length).toBeGreaterThan(550);
			expect(l.paragraphs[1]).toContain("Beispiel");
			expect(l.takeaway.length).toBeGreaterThan(40);
			expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
			for (const id of l.sourceIds)
				expect(SOURCES.some((s) => s.id === id)).toBe(true);
			expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
			for (const t of Object.values(l.tasks)) {
				expect(t.model.length).toBeGreaterThan(150);
				expect(t.hints).toHaveLength(2);
				expect(t.criteria).toHaveLength(3);
			}
			const text = JSON.stringify({
				intro: l.intro,
				paragraphs: l.paragraphs,
				quiz: l.quiz,
				tasks: l.tasks,
			});
			expect(text).not.toMatch(/\d\.\d/);
			expect(text).not.toMatch(/<\/?[a-z]+[ >]/i);
			expect(text).not.toContain("Halb kugel");
			expect("teacherVideo" in l).toBe(false);
		},
	);
});

/** Is the place inside the ring? Counts how often a ray crosses the edge. */
const inside = (ring: LonLat[], lon: number, lat: number): boolean => {
	let within = false;
	ring.forEach(([x, y], i) => {
		const [px, py] = ring[(i || ring.length) - 1];
		if (y > lat !== py > lat && lon < ((px - x) * (lat - y)) / (py - y) + x)
			within = !within;
	});
	return within;
};
const districtOf = (lon: number, lat: number): string[] =>
	DISTRICTS.filter((d) => inside(d[5], lon, lat)).map((d) => d[1]);
/** Length of a path of straight lines with absolute coordinates. */
const lengthOf = (path: string): number => {
	let [x, y, sum] = [0, 0, 0];
	for (const [, key, rest] of path.matchAll(/([MLHV])([\d. -]*)/g)) {
		const n = rest.trim().split(/ +/).map(Number);
		const to: [number, number][] =
			key === "H" ? [[n[0], y]] : key === "V" ? [[x, n[0]]] : n.flatMap((v, i) => (i % 2 ? [] : [[v, n[i + 1]] as [number, number]]));
		for (const [a, b] of to) {
			if (key !== "M") sum += Math.hypot(a - x, b - y);
			[x, y] = [a, b];
		}
	}
	return sum;
};
describe("the geography behind the pictures", () => {
	it("puts every seat of government into its own district", () => {
		expect(Object.fromEntries(DISTRICTS.map(([, name, seat]) => [name, seat]))).toEqual({
			Unterfranken: "Würzburg",
			Oberfranken: "Bayreuth",
			Mittelfranken: "Ansbach",
			Oberpfalz: "Regensburg",
			Niederbayern: "Landshut",
			Oberbayern: "München",
			Schwaben: "Augsburg",
		});
		for (const [id, name, , lon, lat] of DISTRICTS) {
			expect(districtOf(lon, lat)).toEqual([name]);
			expect(districtOf(...MIDDLE[id])).toEqual([name]);
		}
	});
	it.each([
		["Aschaffenburg", 9.15, 49.97, "Unterfranken"],
		["Schweinfurt", 10.23, 50.05, "Unterfranken"],
		["Bamberg", 10.89, 49.89, "Oberfranken"],
		["Hof", 11.92, 50.31, "Oberfranken"],
		["Nürnberg", 11.08, 49.45, "Mittelfranken"],
		["Weißenburg", 10.97, 49.03, "Mittelfranken"],
		["Amberg", 11.86, 49.44, "Oberpfalz"],
		["Cham", 12.66, 49.22, "Oberpfalz"],
		["Passau", 13.46, 48.57, "Niederbayern"],
		["Kelheim", 11.87, 48.92, "Niederbayern"],
		["Ingolstadt", 11.42, 48.77, "Oberbayern"],
		["Berchtesgaden", 13.0, 47.63, "Oberbayern"],
		["Kempten", 10.32, 47.73, "Schwaben"],
		["Nördlingen", 10.49, 48.85, "Schwaben"],
	] as const)("finds %s in its district", (_town, lon, lat, name) => {
		expect(districtOf(lon, lat)).toEqual([name]);
	});
	it("travels from Berlin to Munich further south with every stop", () => {
		expect(TRIP.map(([place]) => place)).toEqual(["Berlin", "Halle", "Erfurt", "Nürnberg", "München"]);
		TRIP.slice(1).forEach(([, , , lat], i) => expect(lat).toBeLessThan(TRIP[i][3]));
	});
	it("calculates distances on both maps", () => {
		expect(SCALES).toEqual([25000, 50000]);
		expect(metres(1, 25000)).toBe(250);
		expect(metres(8, 25000)).toBe(2000);
		expect(metres(8, 50000)).toBe(4000);
		expect(plain(distanceText(250)).replace(/\u00a0/g, " ")).toBe("250 m");
		expect(plain(distanceText(2500)).replace(/\u00a0/g, " ")).toBe("2,5 km");
	});
	it("names latitude and longitude by their side", () => {
		const read = (value: number, plus: string, minus: string) => degrees(value, plus, minus).replace(/\u00a0/g, " ");
		expect(read(48, "Nord", "Süd")).toBe("48° Nord");
		expect(read(-34, "Nord", "Süd")).toBe("34° Süd");
		expect(read(-78.5, "Ost", "West")).toBe("78,5° West");
		// North is up and east is right on the map of the world.
		expect(onWorld(12, 48)[1]).toBeLessThan(onWorld(12, 0)[1]);
		expect(onWorld(12, 48)[0]).toBeGreaterThan(onWorld(-78, 48)[0]);
	});
	it("turns the seasons round between the two halves of the Earth", () => {
		const names = [0, 1, 2, 3].map((m) => [seasonAt(m, 0).name, seasonAt(m, 1).name]);
		expect(names).toEqual([["Frühling", "Herbst"], ["Sommer", "Winter"], ["Herbst", "Frühling"], ["Winter", "Sommer"]]);
		// Midday sun at 49° north: 90 − 49 = 41, in summer and winter 23.5 more or less.
		expect(seasonAt(1, 0).high).toBe(65);
		expect(seasonAt(3, 0).high).toBe(18);
	});
	it("keeps the bar of the Earth's history to scale", () => {
		// 4600 million years on 720 units: the dinosaurs are at its very end.
		expect(onBar(0) - onBar(4600)).toBe(720);
		expect(onBar(0) - onBar(230)).toBe(36);
	});
	it("loses more soil with more rain and less with plants", () => {
		for (const steep of [0, 1]) {
			for (const plants of [0, 1])
				expect(loss(1, plants, steep)).toBeGreaterThanOrEqual(loss(0, plants, steep));
			expect(loss(1, 1, steep)).toBeLessThan(loss(1, 0, steep));
		}
	});
	it("counts the bottles the way the lesson does", () => {
		expect(COUNTS.map((days) => days.reduce((a, b) => a + b))).toEqual([26, 10]);
	});
	it("shades one bench after the other while the sun moves on", () => {
		expect([0, 1, 2].map(shaded)).toEqual([["A"], ["B"], ["C"]]);
	});
	it("draws both ways across the square to the same scale", () => {
		const [today, planned] = ROUTES.map(lengthOf);
		expect(planned / today).toBeCloseTo(WAY[1] / WAY[0], 1);
		expect(Math.abs((planned / today) * WAY[0] - WAY[1])).toBeLessThan(5);
	});
});
describe("local progress and deep links", () => {
	const text = "Das ist mein eigener Text, lang genug zum Vergleichen.";
	/** What the first version stored for a lesson with everything done. */
	const old = (id: string, more: object = {}) =>
		JSON.stringify({
			activeLessonId: id,
			level: 1,
			quizDone: [id],
			workshopDone: [id],
			writingDone: [writingKey(id, 1)],
			drafts: { [writingKey(id, 1)]: text },
			...more,
		});
	it("keeps a lesson of the first version finished, by the rule of that version", () => {
		const done = parseProgress(old("geo-stadt"));
		expect(isComplete(done, "geo-stadt")).toBe(true);
		expect(starsOf(done, LESSONS.find((l) => l.id === "geo-stadt")!)).toEqual([true, true, false]);
		expect(completion(done)).toMatchObject({ completed: 1, total: 31 });
		expect(STORAGE_KEY).toBe("geographie_rs5_academy_progress_v1");
		// A second reading changes nothing.
		expect(parseProgress(JSON.stringify(done))).toEqual(done);
	});
	it("asks for the scenarios of an old model before it calls the lesson finished", () => {
		for (const [id, scenarios] of [
			["geo-erdbewegungen", ["june", "december"]],
			["geo-weltkarte", ["munich", "quito", "sydney"]],
			["geo-massstab", ["detail", "overview"]],
			["geo-bayern", ["berlin", "munich", "ansbach"]],
			["geo-grosslandschaften", ["gentle", "steep"]],
			["geo-themenkarten", ["settlement", "agriculture"]],
		] as [string, string[]][]) {
			expect(parseProgress(old(id)).earlier).toEqual([]);
			expect(parseProgress(old(id, { explored: { [id]: scenarios.slice(1) } })).earlier).toEqual([]);
			expect(parseProgress(old(id, { explored: { [id]: scenarios } })).earlier).toEqual([id]);
		}
	});
	it("asks for the filled worksheet where the first version asked for it", () => {
		const id = "geo-aktuelle-frage";
		const project = {
			place: "Marktplatz",
			event: "Die Gemeinde plant den Marktplatz neu.",
			eventDate: "2026-11-02",
			question: "Wie verändert der Umbau die Fußwege zur Schule?",
		};
		expect(parseProgress(old(id)).earlier).toEqual([]);
		const filled = parseProgress(old(id, { project }));
		expect(filled.earlier).toEqual([id]);
		expect(filled.project.place).toBe("Marktplatz");
		const lesson = LESSONS.find((l) => l.id === id)!;
		expect(notebookStatus(lesson, filled.project)).not.toBe(notebookStatus(lesson, freshProgress().project));
	});
	it("asks for a real sentence before the comparison opens", () => {
		expect(canReview("kurz")).toBe(false);
		expect(canReview(text)).toBe(true);
	});
	it("keeps drafts separate by level and drops unknown or oversized data", () => {
		const p = freshProgress(),
			key = writingKey(p.activeLessonId, 1);
		p.drafts[key] = "x".repeat(9000);
		p.writingDone = [key];
		const parsed = parseProgress(
			JSON.stringify({
				...p,
				quizDone: [p.activeLessonId, "unknown"],
				drafts: { ...p.drafts, unknown: "secret" },
			}),
		);
		expect(parsed.drafts[key]).toHaveLength(8000);
		expect(parsed.drafts.unknown).toBeUndefined();
		expect(parsed.quizDone).toEqual([p.activeLessonId]);
		expect(parsed.drafts[writingKey(p.activeLessonId, 2)]).toBeUndefined();
		for (const raw of [null, "null", "[]", "broken", "12"])
			expect(parseProgress(raw)).toEqual(freshProgress());
	});
	it("remains usable when browser storage is unavailable", () => {
		vi.stubGlobal("localStorage", {
			getItem() {
				throw Error("blocked");
			},
			setItem() {
				throw Error("blocked");
			},
		});
		try {
			expect(loadProgress()).toEqual(freshProgress());
			expect(saveProgress(freshProgress(), freshProgress())).toBe(false);
		} finally {
			vi.unstubAllGlobals();
		}
	});
	it("opens every lesson and rejects malicious or invalid fragments", () => {
		for (const l of LESSONS)
			expect(parseTrainingDeepLink(`#lesson=${l.id}&level=2`)).toEqual({
				lessonId: l.id,
				level: 2,
			});
		expect(parseTrainingDeepLink("#lesson=%3Cscript%3E&level=3")).toEqual({});
		expect(
			parseTrainingDeepLink(
				"#lesson=geo-atlas&level=2",
				"?lesson=geo-stadt&level=1",
			),
		).toEqual({ lessonId: "geo-atlas", level: 2 });
	});
});
describe("shown text and cards", () => {
	it("answers the second card of every lesson with words the lesson shows", () => {
		// The names a learner needs for the written card; they must stand in the
		// pieces, stops, rounds or found lines and not only in the longer text.
		const NEEDED: Record<string, string[]> = {
			"geo-deutschland": ["Südosten", "Bundeshauptstadt", "Landeshauptstadt"],
			"geo-bayern": ["Oberbayern", "Oberpfalz", "Unterfranken", "Donau", "Main"],
			"geo-grosslandschaften": ["Hamburg", "Harz", "München", "Zugspitze"],
			"geo-themenkarten": ["Ruhrgebiet", "Lössbörden", "Allgäu", "Äcker", "Weiden"],
			"geo-schutzgebiete": ["Tschechien", "Nordseeküste", "Ebbe und Flut"],
			"geo-stadt": ["Marktplatz", "Rathaus", "Bildung", "pendeln"],
			"geo-exkursion": ["Frage", "Route", "Haltepunkten", "Uhrzeit", "Skizze"],
			"geo-lebensqualitaet": ["Linienplan", "Fahrplan", "Wanderkarte", "maßstäblich", "vor Ort"],
			"geo-aktuelle-frage": ["Fußwege", "Schulkinder", "erfundene"],
			"geo-quellen": ["vorhat", "Stimmen", "Wer", "Wann", "Belege", "noch nicht gebaut"],
			"geo-urteil": ["kürzer", "Erreichbarkeit", "Schatten"],
		};
		for (const [id, words] of Object.entries(NEEDED)) {
			const studio = STUDIO.find((s) => s.id === id)!;
			const text = plain(
				[studio.hook, studio.found, ...studio.pieces.map((p) => p.text), ...(studio.explore.kind === "slide" ? studio.explore.stops : [])].join(" "),
			);
			for (const word of words) expect(text, id).toContain(word);
		}
	});
});
describe("cell contract and approved history mapping", () => {
	it("pins stable generated identifiers and all 62 lesson source anchors", () => {
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(cell.atoms).toHaveLength(31);
		expect(items).toHaveLength(62);
		expect(
			cell.atoms.map((a) => ({
				id: a.id,
				slug: a.slug,
				lesson: a.source_link,
				items: a.practice_items.map((i) => ({ id: i.id, slug: i.slug })),
			})),
		).toEqual(contract);
		const ids = [...cell.atoms, ...items].map((x) => x.id);
		expect(new Set(ids).size).toBe(ids.length);
		for (const id of ids) expect(id).toMatch(/^[0-9A-HJKMNP-TV-Z]{26}$/);
		for (const l of LESSONS) {
			const atom = cell.atoms.find((a) => a.source_link === lessonLink(l.id))!;
			expect(atom.title).toBe(l.title);
			expect(
				atom.curricula.find((c) => c.provider === "lehrplanplus-bayern"),
			).toMatchObject({
				grade: 5,
				school_type: "realschule",
				subject: "geographie",
				topic_code: `lb${l.lb}`,
			});
			expect(atom.curricula.every((c) => !("track" in c))).toBe(true);
			for (const prereq of atom.prerequisites)
				expect(cell.atoms.some((a) => a.id === prereq.atom_id)).toBe(true);
			for (const item of atom.practice_items) {
				expect(item.source_link).toBe(lessonLink(l.id));
				expect(item.question).toBeTruthy();
				expect(item.concept).toBeTruthy();
			}
			const fast = atom.practice_items[0];
			expect(fast.fast_check?.options).toHaveLength(2);
			expect(fast.fast_check?.correct_index).toBe(0);
			expect(atom.practice_items[1].sample_solution).toBeTruthy();
		}
	});
	it("classifies every old item once and wires the six approved transfers", () => {
		expect(mapping.approved).toBe("2026-11-14");
		expect(mapping.status).toBe("approved");
		expect(mapping.rows).toHaveLength(16);
		expect(new Set(mapping.rows.map((r) => r.de_by_id))).toEqual(
			new Set(oldItems.map((i) => i.id)),
		);
		const aRows = mapping.rows.filter((r) => r.category === "A");
		const cRows = mapping.rows.filter((r) => r.category === "C");
		expect(aRows).toHaveLength(6);
		expect(cRows).toHaveLength(10);
		expect("retired_items" in cell).toBe(false);
		expect(
			items.filter(
				(i) => "replaces" in i && Array.isArray(i.replaces) && i.replaces.length > 0,
			),
		).toHaveLength(6);
		for (const row of mapping.rows) {
			expect(row.reason.length).toBeGreaterThan(50);
			if (row.academy_slug) {
				const matches = items.filter((i) => i.slug === row.academy_slug);
				expect(matches).toHaveLength(1);
				expect(matches[0]).toHaveProperty("replaces", [row.de_by_id]);
			}
			if (row.category === "A") {
				expect(row.action).toBe("replace");
			} else {
				expect(row.action).toBe("keep-active");
			}
		}
	});
});
