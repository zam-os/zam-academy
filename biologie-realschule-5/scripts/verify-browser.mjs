import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { auditStudio } from "./audit-studio.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STORE = "biologie_rs5_progress_v1";
const MODEL = "b5-mikroskop";
const out =
	process.env.BROWSER_QA_DIR ??
	mkdtempSync(join(tmpdir(), "zam-biologie-rs5-browser-"));
mkdirSync(out, { recursive: true });
const tabs = await (
	await fetch(
		`http://127.0.0.1:${process.env.CHROME_DEBUG_PORT ?? "9441"}/json/list`,
	)
).json();
const ws = new WebSocket(
	tabs.find((x) => x.type === "page").webSocketDebuggerUrl,
);
await new Promise((resolve, reject) => {
	ws.onopen = resolve;
	ws.onerror = reject;
});
let nextId = 0;
const pending = new Map();
const exceptions = [];
const external = [];
ws.onmessage = ({ data }) => {
	const m = JSON.parse(data);
	if (m.id) {
		const p = pending.get(m.id);
		pending.delete(m.id);
		if (m.error) p.reject(new Error(JSON.stringify(m.error)));
		else p.resolve(m.result);
	} else if (m.method === "Runtime.exceptionThrown")
		exceptions.push(m.params.exceptionDetails);
	else if (
		m.method === "Network.requestWillBeSent" &&
		/^https?:/.test(m.params.request.url)
	)
		external.push(m.params.request.url);
};
function send(method, params = {}) {
	return new Promise((resolve, reject) => {
		const id = ++nextId;
		pending.set(id, { resolve, reject });
		ws.send(JSON.stringify({ id, method, params }));
	});
}
async function evaluate(expression) {
	const r = await send("Runtime.evaluate", {
		expression,
		awaitPromise: true,
		returnByValue: true,
	});
	if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
	return r.result.value;
}
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
await send("Page.enable");
await send("Runtime.enable");
await send("Network.enable");
await send("Emulation.setDeviceMetricsOverride", {
	width: 1280,
	height: 1000,
	deviceScaleFactor: 1,
	mobile: false,
});
async function go(url, title) {
	await send("Page.navigate", { url });
	for (let i = 0; i < 100; i++) {
		if (
			await evaluate(
				`document.querySelector('main h1')?.textContent.trim()===${JSON.stringify(title)}`,
			)
		) {
			await evaluate(
				"new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
			);
			return;
		}
		await pause(20);
	}
	throw new Error(`Page did not render: ${url}`);
}
async function shot(name) {
	const metrics = await send("Page.getLayoutMetrics");
	const height = Math.ceil(metrics.cssContentSize.height);
	const { data } = await send("Page.captureScreenshot", {
		format: "jpeg",
		quality: 60,
		captureBeyondViewport: true,
		clip: { x: 0, y: 0, width: await evaluate("innerWidth"), height, scale: 1 },
	});
	writeFileSync(`${out}/${name}.jpg`, Buffer.from(data, "base64"));
}
function contrast(foreground, background) {
	const rgb = (value) =>
		value.startsWith("#")
			? [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16))
			: value
					.match(/[\d.]+/g)
					.slice(0, 3)
					.map(Number);
	const luminance = (value) =>
		rgb(value)
			.map((n) => n / 255)
			.map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
			.reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
	const a = luminance(foreground),
		b = luminance(background);
	return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
async function stageColours() {
	return evaluate(
		`Array.from(document.querySelectorAll('.stage')).map(stage => ({id:stage.dataset.stage,icon:getComputedStyle(stage.querySelector('h3')).color,border:getComputedStyle(stage).borderTopColor,surface:getComputedStyle(stage).getPropertyValue('--surface').trim()}))`,
	);
}

/** Text 1 opens with the last step, the voluntary text 2 on its second page. */
async function openText(base, lesson, text) {
	await go(`${base}#lesson=${lesson.id}&step=show`, lesson.title);
	await evaluate(
		`document.querySelector('#step [data-page="${text - 1}"]').click()`,
	);
}
// "lessons" and "studio" can run at the same time in two browsers.
const part = process.env.BROWSER_QA_PART ?? "all";
const report = [];
if (part !== "lessons") {
	const base = pathToFileURL(join(root, "dist/index.html")).href;
	await send("Page.navigate", { url: base });
	await pause(150);
	// Texts from an earlier run in this profile would count as words on screen.
	await evaluate(`localStorage.removeItem('${STORE}')`);
	await send("Page.reload");
	await pause(150);
	const audit = await auditStudio({ send, evaluate, go, shot, base, root });
	console.log(JSON.stringify(audit, null, 1));
	report.push({ studio: audit.summary });
	assert.deepEqual(audit.problems, []);
}
if (part !== "studio") {
	// A dedicated developer browser profile is required: reset only this app's
	// own test evidence so the verification is repeatable.
	const lessons = JSON.parse(
		readFileSync(`${root}/src/curriculum/lessons.json`),
	);
	const cell = JSON.parse(readFileSync(`${root}/cell.json`));
	const base = pathToFileURL(join(root, "dist/index.html")).href;
	await send("Page.navigate", { url: base });
	await pause(150);
	await evaluate(`localStorage.removeItem('${STORE}')`);
	await send("Page.reload");
	await pause(150);
	let states = 0;
	const themeColours = {};
	for (const theme of ["light", "dark"]) {
		await send("Page.navigate", { url: base });
		await pause(100);
		await evaluate(
			`document.documentElement.dataset.theme=${JSON.stringify(theme)}`,
		);
		assert.equal(
			await evaluate(`document.querySelectorAll('.lesson-link').length`),
			lessons.length,
		);

		const colours = await stageColours();
		assert.equal(new Set(colours.map((c) => c.icon)).size, 4);
		for (const colour of colours) {
			assert.equal(colour.icon, colour.border);
			assert.ok(
				contrast(colour.icon, colour.surface) >= 4.5,
				`Stage ${colour.id} has insufficient contrast in ${theme}`,
			);
		}
		themeColours[theme] = colours.map((c) => c.icon);
		await shot(`${theme}-path`);
		for (const text of [1, 2]) {
			for (const lesson of lessons) {
				await openText(base, lesson, text);
				const content = await evaluate(
					`({title:document.querySelector('main h1').textContent,task:document.querySelector('.task-prompt').textContent,text:document.querySelector('main').innerText,overflow:document.documentElement.scrollWidth>innerWidth,theme:document.documentElement.dataset.theme})`,
				);
				assert.equal(content.title, lesson.title);
				assert.equal(content.task, lesson.tasks[text].prompt);
				assert.equal(content.theme, theme);
				assert.ok(!/NaN|undefined/.test(content.text));
				assert.equal(content.overflow, false);

				// Inspect the actual rendered model too: script text alone would also
				// be present in a broken single-file build.
				await evaluate(
					`{const draft=document.querySelector('#draft');draft.value=${JSON.stringify(lesson.tasks[text].model)};draft.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click();}`,
				);
				assert.equal(
					await evaluate(
						"document.querySelector('.model-answer .material')?.textContent",
					),
					lesson.tasks[text].model,
				);
				assert.equal(
					await evaluate("document.querySelectorAll('.criterion').length"),
					lesson.tasks[text].criteria.length,
				);
				assert.equal(
					await evaluate("document.documentElement.scrollWidth>innerWidth"),
					false,
				);
				await shot(`${theme}-text${text}-${lesson.id}`);
				states++;
			}
			console.log(
				`${theme}, text ${text}, ${lessons.length} rendered lessons checked`,
			);
		}
		await go(`${base}#view=reference`, "Quellen & Praxis");
		assert.equal(
			await evaluate(`document.querySelectorAll('details').length`),
			4,
		);
		await evaluate(
			`document.querySelectorAll('details').forEach(x=>x.open=true)`,
		);
		await shot(`${theme}-reference`);
	}

	assert.notDeepEqual(themeColours.light, themeColours.dark);
	await send("Page.navigate", { url: base });
	await pause(100);
	await send("Emulation.setEmulatedMedia", {
		features: [{ name: "prefers-color-scheme", value: "dark" }],
	});
	await evaluate("delete document.documentElement.dataset.theme");
	assert.deepEqual(
		(await stageColours()).map((c) => c.icon),
		themeColours.dark,
	);
	await evaluate("document.documentElement.dataset.theme='light'");
	assert.deepEqual(
		(await stageColours()).map((c) => c.icon),
		themeColours.light,
	);
	await send("Emulation.setEmulatedMedia", { features: [] });
	// Confirm both texts in the page and reload it.
	const lesson = lessons[0];
	await go(`${base}#lesson=${lesson.id}&step=practice`, lesson.title);
	const answer = (text) =>
		evaluate(
			`{const b=[...document.querySelectorAll('.answer')].find(b=>b.dataset.answer===${JSON.stringify(text)});b.click();document.querySelector('#say p').textContent}`,
		);
	const quizDone = () =>
		evaluate(
			`JSON.parse(localStorage.getItem('${STORE}')).quizDone.includes('${lesson.id}')`,
		);
	const { quiz } = lesson;
	const [quick] = cell.atoms.find((a) => a.slug === lesson.id).practice_items;
	assert.match(await answer(quiz.wrong[0]), /^Noch nicht\./);
	assert.equal(await quizDone(), false);
	assert.equal(await answer(quick.concept), `Richtig! ${quiz.explanation}`);
	await pause(20);
	assert.equal(await quizDone(), true);
	for (const text of [1, 2]) {
		await openText(base, lesson, text);
		assert.equal(
			await evaluate(
				`JSON.parse(localStorage.getItem('${STORE}')).writingDone.includes('${lesson.id}:${text}')`,
			),
			false,
		);
		await evaluate(
			`{const d=document.querySelector('#draft');d.value=${JSON.stringify(lesson.tasks[text].model)};d.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click();document.querySelectorAll('.criterion').forEach(x=>{x.checked=true;x.dispatchEvent(new Event('change'))});document.querySelector('#accept').click();}`,
		);
		await pause(20);
		assert.equal(
			await evaluate(
				`JSON.parse(localStorage.getItem('${STORE}')).writingDone.includes('${lesson.id}:${text}')`,
			),
			true,
		);
	}
	await send("Page.reload");
	await pause(150);
	assert.equal(
		await evaluate(
			`JSON.parse(localStorage.getItem('${STORE}')).writingDone.length`,
		),
		2,
	);
	// The microscope is a real model: a wrong setting gets a hint, the right
	// one counts, and the picture follows every control.
	await go(
		`${base}#lesson=${MODEL}&step=workshop`,
		lessons.find((l) => l.id === MODEL).title,
	);
	const set = (stops, focus) =>
		evaluate(
			`{${stops.map((stop, i) => `document.querySelector('[data-control="${i}"][data-stop="${stop}"]').click();`).join("")}const d=document.querySelector('[data-slide]');d.value='${focus}';d.dispatchEvent(new Event('input',{bubbles:true}));const seen=document.querySelector('#step svg.scene').innerHTML;const read=document.querySelector('#reading').textContent;document.querySelector('[data-check]').click();({read,seen,say:document.querySelector('#say').textContent})}`,
		);
	const goals = () =>
		evaluate(
			`JSON.parse(localStorage.getItem('${STORE}')).goals.filter(g=>g.startsWith('${MODEL}')).length`,
		);
	const blurred = await set([0, 1, 0], 3);
	assert.equal(blurred.read, "10 · 4 = 40-fach. Das Bild ist unscharf.");
	assert.match(blurred.say, /Triebrad/);
	const overview = await set([0, 1, 0], 6);
	assert.equal(overview.read, "10 · 4 = 40-fach. Das Bild ist scharf.");
	assert.notEqual(overview.seen, blurred.seen);
	await set([0, 1, 2], 8);
	assert.equal(await goals(), 0);
	await set([1, 1, 2], 8);
	await pause(20);
	assert.equal(await goals(), 1);
	// Real mobile layout and core dialogs.
	await send("Emulation.setDeviceMetricsOverride", {
		width: 390,
		height: 844,
		deviceScaleFactor: 1,
		mobile: true,
	});
	await shot("mobile-lesson");
	assert.equal(
		await evaluate(`document.documentElement.scrollWidth>innerWidth`),
		false,
	);
	await evaluate(`document.querySelector('#zam').click()`);
	assert.equal(await evaluate(`document.querySelector('#dialog').open`), true);
	await shot("mobile-dialog");
	await evaluate(`document.querySelector('#dialog').close()`);
	await send("Emulation.setDeviceMetricsOverride", {
		width: 1280,
		height: 1000,
		deviceScaleFactor: 1,
		mobile: false,
	});
	report.push({
		lessons: lessons.length,
		states,
		microscopeModel: true,
		bothTextsAndReload: true,
		mobileOverflow: false,
		themeAccentsVerified: true,
		helpAfterWrongAnswer: true,
		modelComparisonVerified: true,
	});
}
assert.deepEqual(exceptions, []);
assert.deepEqual(external, []);
writeFileSync(
	`${out}/report.json`,
	JSON.stringify({ report, exceptions, external }, null, 2),
);
console.log(JSON.stringify({ report, exceptions, external, artifacts: out }));
ws.close();
