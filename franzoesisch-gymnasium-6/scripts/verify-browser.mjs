// Opens the built single file in an own headless Chrome with an empty profile.
// Parts can run separately: BROWSER_QA_PART=lessons|studio|positions,
// BROWSER_QA_VIEWS=light-1280,dark-320 and BROWSER_QA_SLICE=1/3 split studio.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { auditPositions, auditStudio } from "./audit-studio.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STORE = "franzoesisch_gym6_academy_progress_v1";
const SECOND_LANG_STORE = "franzoesisch_2fs_gym6_academy_progress_v1";
const LISTENING = "f6-1-meteo";
const out =
	process.env.BROWSER_QA_DIR ?? mkdtempSync(join(tmpdir(), "zam-fr6-1fs-qa-"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zam-fr6-1fs-profile-"));
const chrome = spawn(
	process.env.CHROME_BIN ??
		"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
	[
		"--headless=new",
		"--remote-debugging-pipe",
		"--no-first-run",
		"--disable-background-networking",
		"--disable-component-update",
		"--disable-sync",
		"--disable-default-apps",
		"--no-default-browser-check",
		"--disable-ipc-flooding-protection",
		`--user-data-dir=${profile}`,
		"about:blank",
	],
	{ stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] },
);
const closed = new Promise((done) => chrome.once("close", done));
const pending = new Map();
const exceptions = [];
const external = [];
let nextId = 0;
let buffer = "";
let sessionId;
chrome.on("error", (error) => {
	for (const job of pending.values()) job.reject(error);
});
chrome.stdio[4].on("data", (chunk) => {
	buffer += chunk;
	const lines = buffer.split("\0");
	buffer = lines.pop();
	for (const line of lines) {
		const m = JSON.parse(line);
		if (m.id) {
			const job = pending.get(m.id);
			pending.delete(m.id);
			if (m.error) job?.reject(new Error(JSON.stringify(m.error)));
			else job?.resolve(m.result);
		} else if (m.method === "Runtime.exceptionThrown")
			exceptions.push(m.params.exceptionDetails);
		else if (
			m.method === "Network.requestWillBeSent" &&
			/^https?:/.test(m.params.request.url)
		)
			external.push(m.params.request.url);
	}
});
function send(method, params = {}) {
	return new Promise((resolve, reject) => {
		const id = ++nextId;
		pending.set(id, { resolve, reject });
		chrome.stdio[3].write(
			`${JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) })}\0`,
		);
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
const plain = (text) => text.replaceAll("\u00a0", " ").trim();
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function go(url, title) {
	await send("Page.navigate", { url });
	for (let i = 0; i < 100; i++) {
		if (
			await evaluate(
				`document.querySelector('main h1')?.textContent.replaceAll('\u00a0',' ').trim()===${JSON.stringify(title)}`,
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
	const a = luminance(foreground);
	const b = luminance(background);
	return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
async function stageColours() {
	return evaluate(
		`Array.from(document.querySelectorAll('.stage')).map(stage => ({id:stage.dataset.stage,icon:getComputedStyle(stage.querySelector('h3')).color,border:getComputedStyle(stage).borderTopColor,surface:getComputedStyle(stage).getPropertyValue('--surface').trim()}))`,
	);
}
async function openText(lesson, slot) {
	await go(`${base}#lesson=${lesson.id}&step=show`, lesson.title);
	await evaluate(
		`document.querySelector('#step [data-page="${slot - 1}"]').click()`,
	);
}

const part = process.env.BROWSER_QA_PART ?? "all";
const lessons = JSON.parse(readFileSync(`${root}/src/curriculum/lessons.json`));
const base = pathToFileURL(join(root, "dist/index.html")).href;
const report = [];
async function qa() {
	const { targetId } = await send("Target.createTarget", {
		url: "about:blank",
	});
	({ sessionId } = await send("Target.attachToTarget", {
		targetId,
		flatten: true,
	}));
	await send("Page.enable");
	await send("Runtime.enable");
	await send("Network.enable");
	await send("Emulation.setDeviceMetricsOverride", {
		width: 1280,
		height: 1000,
		deviceScaleFactor: 1,
		mobile: false,
	});
	if (part === "all" || part === "positions") {
		await send("Page.navigate", { url: base });
		await pause(300);
		const audit = await auditPositions({
			send,
			evaluate,
			ids: lessons.map((l) => l.id),
		});
		console.log(JSON.stringify(audit, null, 1));
		report.push({ positions: audit.summary });
		assert.deepEqual(audit.problems, []);
	}
	if (part === "all" || part === "studio") {
		await send("Page.navigate", { url: base });
		await pause(150);
		const audit = await auditStudio({ send, evaluate, go, shot, base, lessons });
		console.log(JSON.stringify(audit, null, 1));
		report.push({ studio: audit.summary });
		assert.deepEqual(audit.problems, []);
	}
	if (part === "all" || part === "lessons") {
		await send("Emulation.setDeviceMetricsOverride", {
			width: 1280,
			height: 1000,
			deviceScaleFactor: 1,
			mobile: false,
		});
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
			assert.ok(
				await evaluate(
					`[...document.querySelectorAll('main a')].some((a) => a.href === 'https://academy.zam-os.org/franzoesisch-2fs-gymnasium-6/')`,
				),
			);
			const colours = await stageColours();
			assert.equal(new Set(colours.map((c) => c.icon)).size, 8);
			for (const colour of colours) {
				assert.equal(colour.icon, colour.border);
				assert.ok(
					contrast(colour.icon, colour.surface) >= 4.5,
					`Stage ${colour.id} has insufficient contrast in ${theme}`,
				);
			}
			themeColours[theme] = colours.map((c) => c.icon);
			await shot(`${theme}-path`);
			for (const slot of [1, 2]) {
				for (const lesson of lessons) {
					await openText(lesson, slot);
					const content = await evaluate(
						`({title:document.querySelector('main h1').textContent,task:document.querySelector('.task-prompt').textContent,hasLevel:Boolean(document.querySelector('#level')),text:document.querySelector('main').innerText,overflow:document.documentElement.scrollWidth>innerWidth,theme:document.documentElement.dataset.theme})`,
					);
					assert.equal(plain(content.title), lesson.title);
					assert.equal(plain(content.task), lesson.tasks[slot].prompt);
					assert.equal(content.hasLevel, false);
					assert.equal(content.theme, theme);
					assert.ok(!/NaN|undefined/.test(content.text));
					assert.equal(content.overflow, false);
					await evaluate(
						`{const draft=document.querySelector('#draft');draft.value=${JSON.stringify(lesson.tasks[slot].model)};draft.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click();}`,
					);
					assert.equal(
						await evaluate(
							"document.querySelector('.model-answer .material')?.textContent",
						),
						lesson.tasks[slot].model,
					);
					assert.equal(
						await evaluate("document.querySelectorAll('.criterion').length"),
						lesson.tasks[slot].criteria.length,
					);
					assert.equal(
						await evaluate("document.documentElement.scrollWidth>innerWidth"),
						false,
					);
					if (
						slot === 1 &&
						[
							"f6-1-routine",
							"f6-1-accord",
							"f6-1-etre-passe",
							"f6-1-photo",
							"f6-1-ville",
							"f6-1-bd",
						].includes(lesson.id)
					)
						await shot(`${theme}-text${slot}-${lesson.id}`);
					states++;
				}
				console.log(
					`${theme}, text ${slot}, ${lessons.length} rendered lessons checked`,
				);
			}
			await go(`${base}#view=reference`, "Merksätze & Praxis");
			assert.equal(
				await evaluate(`document.querySelectorAll('main details').length`),
				8,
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

		// Moved second-language lesson link offline shows helpful notice.
		await send("Page.navigate", { url: `${base}#lesson=f6-2-paris&level=2` });
		await pause(150);
		assert.equal(
			await evaluate(
				`[...document.querySelectorAll('.notice a')].map((a) => a.href).join()`,
			),
			"https://academy.zam-os.org/franzoesisch-2fs-gymnasium-6/#lesson=f6-2-paris",
		);
		await shot("moved-lesson-notice");

		// Exercise practice (4 required + #row-note contrast + bonus without upfront tip),
		// both text slots, and reload persistence.
		const lesson = lessons[0];
		await go(`${base}#lesson=${lesson.id}&step=practice`, lesson.title);
		const answer = (text) =>
			evaluate(
				`{const b=[...document.querySelectorAll('.answer')].find(b=>b.dataset.answer===${JSON.stringify(text)});b.click();document.querySelector('#say p').textContent.replaceAll("\u00a0"," ")}`,
			);
		const quizDone = () =>
			evaluate(
				`JSON.parse(localStorage.getItem('${STORE}')).quizDone.includes('${lesson.id}')`,
			);
		const { quiz } = lesson;
		const slip = await answer(`~${quiz.wrong[0]}`);
		assert.ok(slip.length > 10 && !slip.startsWith("Richtig"));
		assert.ok(!slip.includes(quiz.explanation));
		assert.equal(await quizDone(), false);
		assert.equal(await answer(`~${quiz.answer}`), `Richtig! ${quiz.explanation}`);
		await pause(20);
		assert.equal(await quizDone(), true);
		for (const [i, item] of lesson.practice.entries()) {
			await evaluate(`document.querySelector('[data-page="${i + 1}"]').click()`);
			await pause(20);
			await evaluate(
				`{const inp=document.querySelector('#short');inp.value=${JSON.stringify(item.answers[0])};inp.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#typed').requestSubmit()}`,
			);
			await pause(20);
		}
		await evaluate(`document.querySelector('[data-page="3"]').click()`);
		await pause(20);
		await evaluate(
			`{const b=[...document.querySelectorAll('.answer')].find(b=>b.dataset.answer==='Le lundi, je vais au collège.');b.click()}`,
		);
		await pause(20);
		const rowCheck = await evaluate(`(() => {
			const say = document.querySelector('#say').getBoundingClientRect();
			const note = document.querySelector('#row-note .row-note');
			const b = note.querySelector('b');
			const parseRgb = (s) => {
				const nums = s.match(/[\\d.]+/g).slice(0, 3).map(Number);
				return s.startsWith('color(') ? nums : nums.map((v) => v / 255);
			};
			const lum = (rgb) => rgb.map((c) =>
				c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
			).reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
			const l1 = lum(parseRgb(getComputedStyle(b).color));
			const l2 = lum(parseRgb(getComputedStyle(note).backgroundColor));
			return {
				below: note.getBoundingClientRect().top >= say.bottom - 1,
				text: note.textContent,
				contrast: (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05),
			};
		})()`);
		assert.equal(rowCheck.below, true);
		assert.match(rowCheck.text, /Aufgaben geschafft!.*Der Bonus ist freiwillig\./);
		assert.ok(
			rowCheck.contrast >= 4.5,
			`Expected #row-note b contrast >= 4.5, got ${rowCheck.contrast.toFixed(2)}`,
		);
		await evaluate("document.querySelector('#step-next').click()");
		await pause(20);
		assert.equal(await evaluate("document.querySelectorAll('.tip').length"), 0);
		await evaluate(
			`{const inp=document.querySelector('#short');inp.value='vingt et une heures quinze';inp.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#typed').requestSubmit()}`,
		);
		await pause(20);
		assert.equal(
			await evaluate(
				`JSON.parse(localStorage.getItem('${STORE}')).solved.includes('${lesson.id}:bonus:b1')`,
			),
			true,
		);
		for (const slot of [1, 2]) {
			await openText(lesson, slot);
			assert.equal(
				await evaluate(
					`JSON.parse(localStorage.getItem('${STORE}')).writingDone.includes('${lesson.id}:${slot}')`,
				),
				false,
			);
			await evaluate(
				`{const d=document.querySelector('#draft');d.value=${JSON.stringify(lesson.tasks[slot].model)};d.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click();document.querySelectorAll('.criterion').forEach(x=>{x.checked=true;x.dispatchEvent(new Event('change'))});document.querySelector('#accept').click();}`,
			);
			await pause(20);
			assert.equal(
				await evaluate(
					`JSON.parse(localStorage.getItem('${STORE}')).writingDone.includes('${lesson.id}:${slot}')`,
				),
				true,
			);
		}
		await send("Page.reload");
		await pause(150);
		assert.deepEqual(
			await evaluate(`(() => {
				const s = JSON.parse(localStorage.getItem('${STORE}'));
				return {
					quiz: s.quizDone.includes('${lesson.id}'),
					practice: s.practiceDone.includes('${lesson.id}'),
					bonus: s.solved.includes('${lesson.id}:bonus:b1'),
					writing: s.writingDone.length,
				};
			})()`),
			{ quiz: true, practice: true, bonus: true, writing: 2 },
		);

		// Two-package hand-over: f6-2-* entries move to SECOND_LANGUAGE_STORAGE_KEY
		// and confirmed reset clears only this package's store.
		const mixed = {
			activeLessonId: "f6-2-paris",
			quizDone: ["f6-2-bonjour", "f6-1-routine"],
			practiceDone: ["f6-2-bonjour", "f6-1-routine"],
			workshopDone: ["f6-2-bonjour", "f6-1-routine"],
			writingDone: ["f6-2-bonjour:1", "f6-1-routine:1"],
			drafts: {
				"f6-2-bonjour:1": "Bonjour, Madame. Je m’appelle Léa. Au revoir !",
				"f6-1-routine:1": "À sept heures, je prends le petit déjeuner.",
			},
		};
		await evaluate(
			`localStorage.removeItem(${JSON.stringify(SECOND_LANG_STORE)});localStorage.setItem(${JSON.stringify(STORE)}, ${JSON.stringify(JSON.stringify(mixed))})`,
		);
		await send("Page.navigate", { url: base });
		await pause(150);
		await send("Page.reload");
		await pause(150);
		assert.ok(
			(await evaluate('document.querySelector("#progress-strip").innerText')).includes(
				"1 von 28",
			),
		);
		const handed = JSON.parse(
			await evaluate(`localStorage.getItem(${JSON.stringify(SECOND_LANG_STORE)})`),
		);
		assert.deepEqual(handed.quizDone, ["f6-2-bonjour"]);
		await evaluate('document.querySelector("#reset").click()');
		await pause(20);
		await evaluate('document.querySelector("#confirm-reset").click()');
		await pause(50);
		assert.ok(
			(await evaluate('document.querySelector("#progress-strip").innerText')).includes(
				"0 von 28",
			),
		);
		const keptSecond = JSON.parse(
			await evaluate(`localStorage.getItem(${JSON.stringify(SECOND_LANG_STORE)})`),
		);
		assert.deepEqual(keptSecond.quizDone, ["f6-2-bonjour"]);

		// Listening fallback & partner confirmation.
		await go(
			`${base}#lesson=${LISTENING}&step=understand`,
			lessons.find((l) => l.id === LISTENING).title,
		);
		await evaluate(`document.querySelector('#listen').click()`);
		await pause(2500);
		const voice = await evaluate(
			"document.querySelector('#voice-status').textContent",
		);
		assert.match(
			voice,
			/Hör gut zu|keine französische Stimme|keine Computerstimme|unterbrochen/,
		);
		await evaluate("document.querySelector('#partner-listened').click()");
		assert.equal(
			await evaluate(
				`JSON.parse(localStorage.getItem('${STORE}')).listening['${LISTENING}'].partner`,
			),
			true,
		);

		// Real mobile layout and ZAM dialog.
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
			voice,
			movedLessonNotice: true,
			bonusCompletionAndReload: true,
			secondLanguageHandOverAndReset: true,
			mobileOverflow: false,
			themeAccentsVerified: true,
			helpAfterWrongAnswer: true,
			modelComparisonVerified: true,
		});
	}
}
try {
	await qa();
	assert.deepEqual(exceptions, []);
	assert.deepEqual(external, []);
	writeFileSync(
		`${out}/report.json`,
		JSON.stringify({ report, exceptions, external }, null, 2),
	);
	console.log(JSON.stringify({ report, exceptions, external, artifacts: out }));
} finally {
	chrome.kill();
	await closed;
	for (let attempt = 1; ; attempt++) {
		try {
			rmSync(profile, { recursive: true, force: true });
			break;
		} catch (error) {
			if (attempt === 20) {
				console.warn(`Temporary profile left at ${profile}: ${error.code}`);
				break;
			}
			await new Promise((done) => setTimeout(done, 150));
		}
	}
}
