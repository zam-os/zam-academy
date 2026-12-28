// Opens the built single file in an own headless Chrome with an empty profile.
// Parts can run at the same time: BROWSER_QA_PART=lessons|studio|positions,
// BROWSER_QA_VIEWS=light-1280,dark-320 and BROWSER_QA_SLICE=1/3 split the
// studio part.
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
const STORE = "deutsch_rs6_progress_v1";
const LISTENING = ["d6-wege-hoeren", "d6-hoerbericht", "d6-gedicht"];
const out =
	process.env.BROWSER_QA_DIR ?? mkdtempSync(join(tmpdir(), "zam-de-rs6-qa-"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zam-de-rs6-profile-"));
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
		// Without this Chrome ignores the 201st change of address in 10 seconds.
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
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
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
		`Array.from(document.querySelectorAll('.stage')).map(stage => ({id:stage.dataset.stage,icon:getComputedStyle(stage.querySelector('.stage-icon')).color,border:getComputedStyle(stage).borderTopColor,surface:getComputedStyle(stage).getPropertyValue('--surface').trim()}))`,
	);
}

/** Text 1 opens with the last step, the voluntary text 2 on its second page. */
async function openText(lesson, text) {
	await go(`${base}#lesson=${lesson.id}&step=show`, lesson.title);
	await evaluate(
		`document.querySelector('#step [data-page="${text - 1}"]').click()`,
	);
}
// The limits for words, type and positions depend on the fonts of the machine,
// so the CI runs the part that opens every lesson in both themes.
const part = process.env.BROWSER_QA_PART ?? (process.env.CI ? "lessons" : "all");
const lessons = ["sprechen", "lesen", "schreiben", "sprache"].flatMap((stage) =>
	JSON.parse(readFileSync(`${root}/src/curriculum/lessons-${stage}.json`)),
);
const cell = JSON.parse(readFileSync(`${root}/cell.json`));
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
					await openText(lesson, text);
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
				await evaluate(`document.querySelectorAll('main details').length`),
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
		// The quick check is the first card of the lesson's atom in cell.json.
		const card = cell.atoms.find((a) => a.slug === lesson.id).practice_items[0];
		const quiz = {
			answer: card.concept,
			wrong: [card.fast_check.options[1]],
			explanation: lesson.check.explanation,
		};
		const slip = await answer(quiz.wrong[0]);
		assert.ok(slip.length > 10 && !slip.startsWith("Richtig"));
		assert.ok(!slip.includes(quiz.explanation));
		assert.equal(await quizDone(), false);
		assert.equal(await answer(quiz.answer), `Richtig! ${quiz.explanation}`);
		await pause(20);
		assert.equal(await quizDone(), true);
		for (const text of [1, 2]) {
			await openText(lesson, text);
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
		// The bundled recordings must be decodable in the offline file, not just
		// present on disk.
		const audio = [];
		for (const id of LISTENING) {
			await go(
				`${base}#lesson=${id}&step=understand`,
				lessons.find((l) => l.id === id).title,
			);
			// The poem is heard after a page of text.
			for (let i = 0; i < 4; i++)
				if (await evaluate("!document.querySelector('audio')"))
					await evaluate("document.querySelector('#step-next').click()");
			const sound = await evaluate(
				`new Promise((resolve,reject)=>{const a=document.querySelector('audio');const timer=setTimeout(()=>reject(Error('audio timeout')),5000);a.onloadedmetadata=()=>{clearTimeout(timer);resolve({duration:a.duration,local:a.src.startsWith('data:'),error:a.error?.code??null})};a.onerror=()=>{clearTimeout(timer);reject(Error('audio decode failure'))};a.load()})`,
			);
			assert.ok(sound.duration > 10);
			assert.equal(sound.local, true);
			assert.equal(sound.error, null);
			audio.push({ id, ...sound });
		}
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
			audio,
			bothTextsAndReload: true,
			mobileOverflow: false,
			themeAccentsVerified: true,
			helpAfterWrongAnswer: true,
			modelComparisonVerified: true,
		});
	}
}
try {
	await qa();
	// The built offline app must not ask the network for anything.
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
	// A helper process of Chrome may still write for a moment. A profile that
	// cannot be removed is no finding about the app.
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
