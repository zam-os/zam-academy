import { expect, it } from "vitest";
import { overflowsViewport } from "../scripts/audit-studio.mjs";

it.each([
	["desktop with a scrollbar", 1280, 1265, 1265, false],
	["desktop with an overlay scrollbar", 1280, 1280, 1280, false],
	["one pixel beyond the available space", 1280, 1265, 1266, true],
	["phone with a widened layout viewport", 320, 334, 334, true],
])("%s", (_name, width, clientWidth, scrollWidth, expected) => {
	expect(overflowsViewport({ clientWidth, scrollWidth }, width)).toBe(expected);
});
