import { describe, expect, it } from "vitest";
import { findLesson } from "../src/curriculum";
import { solves } from "../src/studio/engine";
import { studioLesson } from "../src/studio/content";
import { practiceTasks } from "../src/studio/stars";

describe("reviewed learner-facing language", () => {
	it("asks for the spoken time in words and still rejects bare digits", () => {
		const [, first, second] = practiceTasks(findLesson("e5-time")!, 1);
		expect([solves(first, "past"), solves(second, "to")]).toEqual([true, true]);
		expect([solves(first, "7.30"), solves(second, "7.45")]).toEqual([false, false]);
	});
	it("keeps goes with the o-rule and put on as a practised verb", () => {
		expect(findLesson("e5-simple-present")!.paragraphs.join(" ")).toContain(
			"goes gehört zur o-Regel",
		);
		expect(findLesson("e5-clothes")!.practice.some((item) => item.answers.includes("put"))).toBe(
			true,
		);
	});
	it("reads the clock past and to the right hour", () => {
		const { explore } = studioLesson("e5-time");
		if (explore.kind !== "slide") throw new Error("time");
		const said = ["seven o’clock", "quarter past seven", "half past seven", "quarter to eight", "eight o’clock"];
		expect(explore.stops).toHaveLength(said.length);
		said.forEach((words, i) => {
			expect(explore.stops[i]).toContain(words);
		});
		expect(JSON.stringify(studioLesson("e5-time").pieces)).toContain("midnight");
	});
});
