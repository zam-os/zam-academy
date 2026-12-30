// Checks the step-by-step lessons against the limits of the Grade 6 upgrade:
// few words at once, no small text, enough contrast, no sideways scrolling,
// and nothing important below the edge of the window.
// Runs inside verify-browser.mjs on the built single file.
import assert from "node:assert/strict";

export const STEP_IDS = ["discover", "understand", "workshop", "practice", "show"];
export const LIMITS = {
	wordsAtOnce: 120,
	wordsBeforeAction: 40,
	smallestText: 14,
	contrast: 4.5,
};

/** Two views can be checked at the same time in two browsers. */
const VIEWS = [
	"light-1280",
	"dark-1280",
	"light-320",
	"dark-320",
	"light-768",
	"dark-768",
	"light-641",
];
/** At the narrow breakpoint only the steps with a row of dots are looked at. */
const TABLETS = [641];
const TABLET_STEPS = ["understand", "workshop", "practice"];

/** Common windows: a laptop, a small laptop and a phone. */
export const WINDOWS = [
	[1280, 800],
	[1366, 650],
	[375, 700],
];

/** Runs in the page: everything a child can see in the open step. */
function look(width) {
	const visible = (e) => {
		const box = e.getBoundingClientRect();
		return (
			box.width > 0 && box.height > 0 && e.checkVisibility({ opacityProperty: true })
		);
	};
	const parse = (value) => {
		const n = (value.match(/-?[\d.]+(?:e-?\d+)?/g) ?? []).map(Number);
		const unit = value.startsWith("color(");
		const rgb = n.slice(0, 3).map((v) => (unit ? v : v / 255));
		return { rgb, alpha: n[3] ?? 1 };
	};
	const light = (rgb) =>
		rgb
			.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
			.reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
	/** The plain colour behind an element, or null on a picture. */
	const behind = (element) => {
		for (let e = element; e; e = e.parentElement) {
			const style = getComputedStyle(e);
			if (style.backgroundImage !== "none") return null;
			const colour = parse(style.backgroundColor);
			if (colour.alpha > 0.98) return colour.rgb;
			if (colour.alpha > 0) return null;
		}
		return null;
	};
	const main = document.querySelector("main");
	const step = document.querySelector("#step");
	const first = [
		...step.querySelectorAll("button:not([data-page]), input, textarea, [role=button]"),
	].find(visible);
	const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
	const result = {
		words: 0,
		before: 0,
		small: [],
		faint: [],
		// Not innerWidth: a phone view widens it to fit what sticks out.
		overflow: document.documentElement.scrollWidth > width,
		height: document.querySelector(".studio").offsetHeight,
		broken: /NaN|undefined|Infinity|\[object|\bnull\b/.test(main.innerText),
		pictures: step.querySelectorAll(
			"svg.scene, svg.lab-svg, svg.vote-chart, .memo, .build-site",
		).length,
		narrow: [],
		cut: [],
		split: [],
		covered: [],
	};
	// The dots and the building float beside the text: nothing may lie below.
	const floats = [...step.querySelectorAll(".dots li, .build-site")]
		.filter(visible)
		.map((e) => e.getBoundingClientRect());
	const cover = (box) =>
		floats.some(
			(d) =>
				d.left < box.right - 1 &&
				d.right > box.left + 1 &&
				d.top < box.bottom - 1 &&
				d.bottom > box.top + 1,
		);
	// Every box with a colour or a border of its own, and every picture.
	const painted = (e) => {
		const style = getComputedStyle(e);
		return (
			e.matches("svg") ||
			parse(style.backgroundColor).alpha > 0 ||
			["Top", "Right", "Bottom", "Left"].some(
				(side) => Number.parseFloat(style[`border${side}Width`]) > 0,
			)
		);
	};
	for (const e of step.querySelectorAll(
		":not(svg *, .dots, .dots *, .build-site, .build-site *, :has(.dots, .build-site))",
	))
		if (visible(e) && painted(e) && cover(e.getBoundingClientRect()))
			result.covered.push(
				`box ${e.className?.baseVal ?? (e.className || e.localName)}`,
			);
	for (let node = walker.nextNode(); node; node = walker.nextNode()) {
		const text = node.textContent.trim();
		const parent = node.parentElement;
		if (!text || parent.closest("svg, select, script, style")) continue;
		if (!visible(parent)) continue;
		if (step.contains(node) && !parent.closest(".dots, .build-site")) {
			const range = document.createRange();
			range.selectNodeContents(node);
			if ([...range.getClientRects()].some(cover))
				result.covered.push(text.slice(0, 30));
		}
		const count = text.split(/\s+/).length;
		result.words += count;
		if (
			step.contains(node) &&
			first &&
			node.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING &&
			!parent.closest(".dots")
		)
			result.before += count;
		const style = getComputedStyle(parent);
		const size = Number.parseFloat(style.fontSize);
		// A word that breaks over two lines without a hyphen. Step names on a
		// phone are clipped to one pixel: only a screen reader gets them.
		if (style.hyphens !== "auto" && style.clipPath === "none")
			for (const word of node.textContent.matchAll(/\p{L}{4,}/gu)) {
				const range = document.createRange();
				// After a soft hyphen the first box still holds the hyphen itself.
				const soft = node.textContent[word.index - 1] === "\u00ad" ? 1 : 0;
				range.setStart(node, word.index + soft);
				range.setEnd(node, word.index + word[0].length);
				const tops = [...range.getClientRects()].map((b) => Math.round(b.top));
				if (new Set(tops).size > 1) result.split.push(word[0]);
			}
		if (size > 0 && size < 14) result.small.push(`${size}px ${text.slice(0, 30)}`);
		const back = behind(parent);
		const disabled = parent.closest(":disabled");
		if (back && size > 0 && !disabled) {
			const [a, b] = [light(parse(style.color).rgb), light(back)];
			const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
			if (ratio < 4.5) result.faint.push(`${ratio.toFixed(2)} ${text.slice(0, 30)}`);
		}
	}
	// Words inside a picture: large enough and not cut off at its edge.
	for (const e of main.querySelectorAll(
		"svg.scene text, svg.lab-svg text, svg.vote-chart text",
	)) {
		if (!visible(e) || !e.textContent.trim()) continue;
		const text = e.textContent.trim().slice(0, 30);
		const size =
			Number.parseFloat(getComputedStyle(e).fontSize) * Math.abs(e.getScreenCTM().a);
		const turned = Math.abs(e.getScreenCTM().b) > 0.01;
		if (!turned && size < 13.95)
			result.small.push(`picture ${size.toFixed(1)}px ${text}`);
		const own = e.getBoundingClientRect();
		const frame = e
			.closest("svg.scene, svg.lab-svg, svg.vote-chart")
			.getBoundingClientRect();
		// A part that waits outside the picture is not cut off.
		const inside = own.right > frame.left && own.left < frame.right;
		if (inside && (own.left < frame.left - 1 || own.right > frame.right + 1))
			result.cut.push(text);
	}
	for (const e of main.querySelectorAll("button, input, textarea, summary")) {
		const box = e.getBoundingClientRect();
		if (visible(e) && (box.width < 24 || box.height < 24))
			result.narrow.push(`${e.className || e.id} ${box.width}×${box.height}`);
	}
	return result;
}

export async function auditStudio({ send, evaluate, go, shot, base, lessons }) {
	// "1/3": every third lesson from the first on, for one of three browsers.
	const [slice, slices] = (process.env.BROWSER_QA_SLICE ?? "1/1")
		.split("/")
		.map(Number);
	const ids = lessons.map((l) => l.id).filter((_, i) => i % slices === slice - 1);
	const views = process.env.BROWSER_QA_VIEWS?.split(",") ?? VIEWS;
	assert.ok(ids.length > 0 && views.every((v) => VIEWS.includes(v)));
	const rows = [];
	for (const view of views) {
		const theme = view.split("-")[0];
		const width = Number(view.split("-")[1]);
		await send("Emulation.setDeviceMetricsOverride", {
			width,
			height: width === 320 ? 640 : 800,
			deviceScaleFactor: 1,
			mobile: width === 320,
		});
		// The app keeps an opened solution until it is loaded again. Without the
		// stored attempts every view gets the same tasks.
		await evaluate("localStorage.clear()");
		await send("Page.navigate", { url: base });
		await evaluate(
			"new Promise(r=>document.readyState==='complete'?r():addEventListener('load',()=>r()))",
		);
		await evaluate(
			`document.documentElement.dataset.theme=${JSON.stringify(theme)};document.documentElement.dataset.motion='calm'`,
		);
		for (const id of ids) {
			const { title } = lessons.find((l) => l.id === id);
			for (const step of TABLETS.includes(width) ? TABLET_STEPS : STEP_IDS) {
				await go(`${base}#lesson=${id}&step=${step}`, title);
				const pages = await evaluate(
					`document.querySelectorAll('#step [data-page]').length || 1`,
				);
				for (let page = 0; page < pages; page++) {
					if (pages > 1)
						await evaluate(
							`document.querySelectorAll('#step [data-page]')[${page}].click()`,
						);
					// The five tasks are looked at twice: open and with the solution.
					const task = step === "practice" && page > 0;
					for (const state of task ? ["", "-solution"] : [""]) {
						if (state)
							await evaluate(`{
              if (!document.querySelector('#show-way')) {
                const form=document.querySelector('#task-form');
                for (const input of form.querySelectorAll('input')) {
                  input.value='99999999';
                  input.dispatchEvent(new Event('input',{bubbles:true}));
                }
                for(const field of form.querySelectorAll('[data-field-box]')) field.querySelector('[data-choice]')?.click();
                form.querySelector('[type=submit]').click();
              }
              document.querySelector('#show-way').click();
            }`);
						const seen = await evaluate(`(${look})(${width})`);
						rows.push({ theme, width, id, step, page, state, ...seen });
						// Pictures for the reviewer: desktop light and phone dark.
						if (
							(width === 1280 || width === 320) &&
							(width === 1280) === (theme === "light") &&
							!process.env.BROWSER_QA_NO_SHOTS
						)
							await shot(`studio-${theme}-${width}-${id}-${step}-${page}${state}`);
					}
				}
			}
		}
	}
	await evaluate("delete document.documentElement.dataset.motion");
	const where = (r) =>
		`${r.theme} ${r.width}px ${r.id} ${r.step} ${r.page + 1}${r.state}`;
	const problems = rows.flatMap((r) => [
		...(r.overflow ? [`${where(r)}: scrolls sideways`] : []),
		...(r.broken ? [`${where(r)}: broken text`] : []),
		// A solution comes only when asked for, so it may be longer.
		...(r.words > LIMITS.wordsAtOnce && !r.state
			? [`${where(r)}: ${r.words} words`]
			: []),
		...(r.step === "discover" && r.before > LIMITS.wordsBeforeAction
			? [`${where(r)}: ${r.before} words before the first action`]
			: []),
		...r.small.map((s) => `${where(r)}: small ${s}`),
		...r.faint.map((s) => `${where(r)}: contrast ${s}`),
		...r.narrow.map((s) => `${where(r)}: target ${s}`),
		...r.split.map((s) => `${where(r)}: word breaks without a hyphen: ${s}`),
		...r.covered.map((s) => `${where(r)}: below the dots or the building: ${s}`),
		...r.cut.map((s) => `${where(r)}: cut off in the picture: ${s}`),
	]);
	const at = (list, pick) => ({
		mean: Math.round(list.reduce((s, r) => s + pick(r), 0) / list.length),
		max: Math.max(...list.map(pick)),
	});
	const desk = rows.filter((r) => r.width === rows[0].width && !r.state);
	return {
		problems: [...new Set(problems)],
		summary: {
			lessons: ids.length,
			screens: rows.length,
			words: at(desk, (r) => r.words),
			wordsBeforeAction: at(
				desk.filter((r) => r.step === "discover"),
				(r) => r.before,
			),
			height: at(desk, (r) => r.height),
			screensWithoutPicture: desk.filter((r) => !r.pictures).length,
		},
	};
}

/**
 * Runs in the page: opens every lesson the way a link does and looks at what
 * stands inside the window. A place on the page counts only when no other
 * element covers it.
 */
async function positions(ids) {
	// Clicks redraw at once and the calm view does not glide: no frame needed.
	// A task, because Chrome slows the timers of a page in the background.
	const wait = () => scheduler.postTask(() => {});
	const seen = (element) => {
		if (!element) return false;
		const box = element.getBoundingClientRect();
		if (!box.width || box.top < -1 || box.bottom > innerHeight + 1) return false;
		const top = document.elementFromPoint(
			box.left + box.width / 2,
			box.top + box.height / 2,
		);
		return !!top && (element.contains(top) || top.contains(element));
	};
	const all = (selector) => [...document.querySelectorAll(`#step ${selector}`)];
	const rows = [];
	for (const id of ids) {
		const opened = new Promise((done) =>
			addEventListener("hashchange", () => wait().then(done), { once: true }),
		);
		location.hash = `#lesson=${id}&step=discover`;
		await opened;
		const first = all("button, input, [role=button]").find(
			(e) => !e.disabled && e.getBoundingClientRect().width > 0,
		);
		const row = { id, action: seen(first), rounds: [] };
		document.querySelector('[data-step="workshop"]').click();
		await wait();
		for (let i = 0; i < 3; i++) {
			all("[data-page]")[i].click();
			await wait();
			// Nothing is set yet, so the check answers with a hint.
			const start = seen(all("#controls button, #controls input")[0]);
			document.querySelector("#check").click();
			await wait();
			const say = document.querySelector("#say");
			const model = all(".model")[0].getBoundingClientRect();
			row.rounds.push({
				round: i + 1,
				start,
				hint: say.classList.contains("hint") && seen(say.querySelector("p")),
				// With the hint, the drawing it speaks about is still there.
				model:
					(Math.min(model.bottom, innerHeight) - Math.max(model.top, 0)) /
						model.height >
					0.6,
			});
		}
		rows.push(row);
	}
	return rows;
}
export async function auditPositions({ send, evaluate, ids }) {
	const problems = [];
	const summary = [];
	await evaluate("document.documentElement.dataset.motion='calm'");
	for (const [width, height] of WINDOWS) {
		await send("Emulation.setDeviceMetricsOverride", {
			width,
			height,
			deviceScaleFactor: 1,
			mobile: width < 500,
		});
		const rows = await evaluate(`(${positions})(${JSON.stringify(ids)})`);
		const rounds = rows.flatMap((r) => r.rounds.map((x) => ({ id: r.id, ...x })));
		const size = `${width}×${height}`;
		for (const { id, action } of rows)
			if (!action) problems.push(`${size} ${id}: first action out of sight`);
		for (const { id, round, start, model, hint } of rounds) {
			if (!start) problems.push(`${size} ${id} ${round}: no control in sight`);
			if (!model) problems.push(`${size} ${id} ${round}: drawing gone after a hint`);
			if (!hint) problems.push(`${size} ${id} ${round}: hint out of sight`);
		}
		summary.push({
			size,
			firstActionInSight: `${rows.filter((r) => r.action).length}/${rows.length}`,
			modelAndHintInSight: `${rounds.filter((r) => r.model && r.hint).length}/${rounds.length}`,
		});
	}
	await evaluate("delete document.documentElement.dataset.motion");
	return { problems, summary };
}
