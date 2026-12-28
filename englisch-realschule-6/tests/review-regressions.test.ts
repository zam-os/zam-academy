import { describe, expect, it } from "vitest";
import { findLesson } from "../src/curriculum";
import { US_CITIES } from "../src/places-map";
import { checkPractice } from "../src/practice";
import {
	comparisonSentence,
	fahrenheitToCelsius,
	fmtDe,
	timelineLabel,
} from "../src/workshop";

describe("Grade 6 Realschule pedagogical accuracy checks", () => {
	it("formats negative Celsius values with U+2212 minus and decimal comma", () => {
		expect(fmtDe(fahrenheitToCelsius(14), 1)).toBe("\u221210,0");
		expect(fmtDe(fahrenheitToCelsius(32), 1)).toBe("0,0");
		expect(fmtDe(fahrenheitToCelsius(68), 1)).toBe("20,0");
		expect(fmtDe(fahrenheitToCelsius(86), 1)).toBe("30,0");
	});

	it("keeps possessive pronouns apostrophe-free and distinct from determiners", () => {
		const lesson = findLesson("e6-possessives")!;
		expect(lesson.paragraphs.join(" ")).toContain("niemals einen Apostroph");
		expect(checkPractice(lesson.practice, ["mine", "her's", "theirs"])).toEqual(
			[true, false, true],
		);
		expect(checkPractice(lesson.practice, ["mine", "hers", "theirs"])).toEqual([
			true,
			true,
			true,
		]);
	});

	it("keeps will-future and going-to-future separated without contrast traps", () => {
		const willLesson = findLesson("e6-will-future")!;
		const goingLesson = findLesson("e6-going-to-future")!;
		expect(willLesson.quiz.wrong.join(" ")).not.toContain("going to");
		expect(goingLesson.quiz.wrong.join(" ")).not.toContain("will");
	});

	it("keeps comparison and timeline helpers finite across all slider stops", () => {
		for (let a = 40; a <= 120; a += 10)
			for (let b = 40; b <= 120; b += 10) {
				const out = comparisonSentence(a, b);
				expect(out.en).not.toMatch(/NaN|undefined/);
				expect(out.de).not.toMatch(/NaN|undefined/);
			}
		for (let minute = 0; minute <= 60; minute += 5) {
			const point = timelineLabel(minute);
			expect(point.time).toMatch(/^1[67]:\d{2}$/);
			expect(point.en).not.toMatch(/NaN|undefined/);
		}
	});

	it("keeps review fixes intact across IPA, grammar prompts, and regions", () => {
		const pron = findLesson("e6-pronunciation")!;
		expect(pron.paragraphs.join(" ")).toContain("/təˈmeɪtoʊ/");
		expect(pron.paragraphs.join(" ")).not.toContain("/təˈmeɪtəʊ/");
		expect(pron.material).toContain("/təˈmeɪtoʊ/");
		expect(pron.material).not.toContain("/təˈmeɪtəʊ/");

		const will = findLesson("e6-will-future")!;
		expect(will.quiz.answer).toContain("pick it up");
		expect(will.quiz.wrong[0]).toContain("pick it up");

		const ppUse = findLesson("e6-present-perfect-use")!;
		expect(ppUse.tasks["1"].model).not.toContain("I've got");

		const goingTo = findLesson("e6-going-to-future")!;
		expect(goingTo.quiz.wrong.join(" ")).not.toContain("Present Progressive");

		expect(US_CITIES.washington.region).toBe("midAtlantic");
	});
});

describe("lesson text agrees with the material learners see", () => {
	it("accepts each New York temperature separately and rejects the joined list", () => {
		const weather = findLesson("e6-usa-weather")!;
		const fromReport = /New York City,.*?at (\d+) degrees/.exec(
			weather.material,
		)![1];
		const forms = [fromReport, "sixty-eight", "sixty eight", "sixty‑eight"];
		for (const form of forms) {
			expect(
				checkPractice(weather.practice, ["cool", "raincoat", form]),
			).toEqual([true, true, true]);
		}
		expect(
			checkPractice(weather.practice, [
				"cool",
				"raincoat",
				forms.slice(0, 3).join(","),
			])[2],
		).toBe(false);
	});

	it("distinguishes walking time, stops, pickup time and after-school activities", () => {
		const { material, paragraphs } = findLesson("e6-usa-teens")!;
		expect(material).toContain(
			"walk five minutes to the subway and ride three stops",
		);
		expect(material).toContain("play handball");
		const pickup = /picks me up at (\d+:\d+)/.exec(material)![1];
		const example = paragraphs.join(" ");
		expect(example).toMatch(/Noah.*fünf Minuten.*drei Stationen.*Handball/);
		expect(example).toContain(pickup);
		expect(example).not.toMatch(/Basketball|(?:15|35) Minuten/);
	});

	it("quotes Maya's plan without guessing why Lucas called", () => {
		const { material, quiz } = findLesson("e6-listening-stories")!;
		expect(quiz.question).toMatch(/Maya/);
		expect(quiz.excerpt).toContain("Our school eco-club");
		expect(material).toContain(quiz.excerpt);
		expect(quiz.excerpt).toMatch(/plant .*trees/);
		expect(JSON.stringify(quiz)).not.toContain("Lucas");
	});

	it("turns left after the bridge in the reading, dialogue and model", () => {
		const l = findLesson("e6-london-directions")!;
		for (const text of [l.paragraphs.join(" "), l.material, l.tasks[1].model]) {
			expect(text).toMatch(
				/across the bridge[^.!?]*[.,] turn left.*along the river/i,
			);
		}
	});
});
