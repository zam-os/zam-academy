import { spawn } from "node:child_process";
import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = process.env.BROWSER_QA_DIR ?? join(tmpdir(), "zam-latein10-browser");
mkdirSync(output, { recursive: true });

const lessonIds = JSON.parse(readFileSync(join(root, "tests/fixtures/lesson-ids.json"), "utf8"));
const lessons = Array.from({ length: 6 }, (_, index) =>
	JSON.parse(readFileSync(join(root, `src/curriculum/stage-${index + 1}.json`), "utf8")),
).flat();
assert.deepEqual(lessons.map(({ id }) => id), lessonIds);

const profile = mkdtempSync(join(tmpdir(), "zam-latein10-chrome-"));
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
		`--user-data-dir=${profile}`,
		"about:blank",
	],
	{ stdio: ["ignore", "ignore", "pipe", "pipe", "pipe"] },
);

let seq = 0,
	buffer = "";
const pending = new Map();
const closed = new Promise((resolve) => chrome.once("close", resolve));
chrome.on("error", (error) => {
	for (const job of pending.values()) job.reject(error);
});
const errors = [];
const requests = [];
chrome.stdio[4].on("data", (chunk) => {
	buffer += chunk.toString();
	let index;
	while ((index = buffer.indexOf("\0")) >= 0) {
		const line = buffer.slice(0, index);
		buffer = buffer.slice(index + 1);
		if (!line) continue;
		const msg = JSON.parse(line);
		if (msg.id) {
			const job = pending.get(msg.id);
			pending.delete(msg.id);
			if (!job) continue;
			if (msg.error) job.reject(Error(JSON.stringify(msg.error)));
			else job.resolve(msg.result);
		} else {
			if (msg.method === "Runtime.exceptionThrown")
				errors.push(msg.params.exceptionDetails);
			if (msg.method === "Network.requestWillBeSent")
				requests.push(msg.params.request.url);
		}
	}
});

function send(method, params = {}, sessionId) {
	return new Promise((resolve, reject) => {
		const id = ++seq;
		const timer = setTimeout(() => {
			pending.delete(id);
			reject(Error(`Chrome timed out: ${method}`));
		}, 15000);
		pending.set(id, {
			resolve: (value) => {
				clearTimeout(timer);
				resolve(value);
			},
			reject: (error) => {
				clearTimeout(timer);
				reject(error);
			},
		});
		chrome.stdio[3].write(
			JSON.stringify({
				id,
				method,
				params,
				...(sessionId ? { sessionId } : {}),
			}) + "\0",
		);
	});
}

let session;
const page = (method, params) => send(method, params, session);
const evaluate = async (expression) => {
	const value = await page("Runtime.evaluate", {
		expression,
		returnByValue: true,
		awaitPromise: true,
	});
	if (value.exceptionDetails)
		throw Error(JSON.stringify(value.exceptionDetails));
	return value.result.value;
};
const screenshot = async (name) => {
	const result = await page("Page.captureScreenshot", {
		format: "png",
		captureBeyondViewport: true,
	});
	writeFileSync(`${output}/${name}.png`, Buffer.from(result.data, "base64"));
};
const frame = () =>
	evaluate(
		"new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
	);
const route = async (hash) => {
	await evaluate(`location.hash=${JSON.stringify(hash)}`);
	await frame();
};

try {
	const { targetId } = await send("Target.createTarget", {
		url: "about:blank",
	});
	session = (await send("Target.attachToTarget", { targetId, flatten: true }))
		.sessionId;
	await page("Page.enable");
	await page("Runtime.enable");
	await page("Network.enable");
	await page("Emulation.setDeviceMetricsOverride", {
		width: 1280,
		height: 1100,
		deviceScaleFactor: 1,
		mobile: false,
	});
	await page("Page.navigate", {
		url: pathToFileURL(join(root, "dist/index.html")).href,
	});
	for (let i = 0; i < 100; i++) {
		if (await evaluate('!!document.querySelector(".hero")')) break;
		await new Promise((r) => setTimeout(r, 25));
	}
	assert.equal(await evaluate('document.querySelectorAll(".lesson-link").length'), lessons.length);
	assert.equal(await evaluate('document.querySelectorAll(".stage-icon").length'), 6);

	let states = 0;
	for (const theme of ["light", "dark"]) {
		await evaluate(
			`document.documentElement.dataset.theme=${JSON.stringify(theme)}`,
		);
		await route("");
		await screenshot(`path-${theme}`);
		for (const lesson of lessons) {
			for (const level of [1, 2]) {
				await route(`#lesson=${lesson.id}&level=${level}`);
				const result = await evaluate(
					`({title:document.querySelector('main h1')?.textContent,prompt:document.querySelector('.task-prompt')?.textContent,body:document.querySelector('main')?.innerText,quiz:document.querySelectorAll('.quiz-choice').length,practice:document.querySelectorAll('.practice-input').length,goals:document.querySelectorAll('[data-workshop]').length,nodes:document.querySelectorAll('[data-diagram-node]').length,over:document.documentElement.scrollWidth>innerWidth,initial:document.querySelector('#workshop-status')?.textContent})`,
				);
				assert.equal(result.title, lesson.title);
				assert.equal(result.prompt, lesson.tasks[level].prompt);
				assert.equal(result.quiz, 3);
				assert.equal(result.practice, 2);
				assert.equal(result.goals, 3);
				assert.equal(result.nodes, 3, lesson.id);
				assert.ok(result.initial.startsWith("0 von 3"), lesson.id);
				assert.equal(result.over, false, lesson.id);
				assert.ok(!/NaN|undefined/.test(result.body), `${lesson.id} L${level}`);
				if (level === 1) {
					await screenshot(`${lesson.id}-level1-${theme}`);
				}
				states++;
			}
		}
		await route("#view=reference");
		const refText = await evaluate('document.querySelector("main").innerText');
		assert.ok(refText.includes("Gerundivum mit esse"));
		assert.ok(refText.includes("Ablativus absolutus"));
		assert.ok(refText.includes("Hendekasyllaben"));
		assert.ok(refText.includes("Pentameter"));
		await screenshot(`reference-${theme}`);
	}

	// Test the diagram and workshop handlers on every lesson.
	for (const lesson of lessons) {
		await route(`#lesson=${lesson.id}&level=1`);
		for (const [index, node] of lesson.diagram.parts.entries()) {
			await evaluate(`document.querySelectorAll('[data-diagram-node]')[${index}].click()`);
			assert.equal(await evaluate('document.querySelector("#diagram-detail").textContent'), node.detail);
			assert.equal(await evaluate('document.querySelectorAll("[data-diagram-node][aria-pressed=true]").length'), 1);
		}
		if (lesson.art) {
			assert.ok(
				await evaluate(
					'document.querySelector(".artwork img").complete && document.querySelector(".artwork img").naturalWidth === 960',
				),
				lesson.id,
			);
		}
		await evaluate(
			`var answers=${JSON.stringify(lesson.workshop.goals.map((g) => g.answer))};document.querySelectorAll('[data-workshop]').forEach((el,i)=>{el.value=answers[i];el.dispatchEvent(new Event('change',{bubbles:true}));});`,
		);
		assert.ok(
			(
				await evaluate('document.querySelector("#workshop-status").textContent')
			).startsWith("3 von 3"),
			lesson.id,
		);
	}

	// Interactive check on first lesson: quiz, practice, draft, rubric, dialogs, reload
	const first = lessons[0];
	await route(`#lesson=${first.id}&level=1`);
	await evaluate(
		`Array.from(document.querySelectorAll('.quiz-choice')).find(el=>el.textContent===${JSON.stringify(first.quiz.wrong[0])}).click()`,
	);
	assert.equal(await evaluate('document.querySelector("#quiz-feedback").innerText'), first.quiz.hint);
	await evaluate(
		`Array.from(document.querySelectorAll('.quiz-choice')).find(el=>el.textContent===${JSON.stringify(first.quiz.answer)}).click()`,
	);
	await evaluate(
		`var answers=${JSON.stringify(first.practice.map((p) => p.answers[0]))};document.querySelectorAll('.practice-input').forEach((el,i)=>{el.value=answers[i];});document.querySelector('#practice-form').requestSubmit()`,
	);

	// Check #storage-info modal dialog
	await evaluate('document.querySelector("#storage-info").click()');
	assert.equal(await evaluate('document.querySelector("#dialog").open'), true);
	await evaluate('document.querySelector("#close-dialog").click()');
	assert.equal(await evaluate('document.querySelector("#dialog").open'), false);

	await evaluate(
		`var draft=document.querySelector('#draft');draft.value='Ich hasse und liebe. Vielleicht fragst du, warum: Ich weiß es nicht.';draft.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click()`,
	);
	assert.equal(
		await evaluate('document.querySelector("#accept").disabled'),
		true,
	);
	await evaluate(
		`document.querySelectorAll('.criterion').forEach(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));});document.querySelector('#accept').click()`,
	);
	assert.ok(
		(
			await evaluate('document.querySelector("#progress-strip").innerText')
		).includes(`1 von ${lessons.length}`),
	);

	// Check #reset modal dialog safe Cancel (form method="dialog" + autofocus) keeps progress
	await evaluate('document.querySelector("#reset").click()');
	assert.equal(await evaluate('document.querySelector("#dialog").open'), true);
	assert.equal(
		await evaluate(
			'document.activeElement?.getAttribute("value") === "cancel"',
		),
		true,
	);
	await evaluate('document.querySelector("#dialog button[value=cancel]").click()');
	assert.equal(await evaluate('document.querySelector("#dialog").open'), false);
	assert.ok(
		(
			await evaluate('document.querySelector("#progress-strip").innerText')
		).includes(`1 von ${lessons.length}`),
	);

	await page("Page.reload");
	for (let i = 0; i < 100; i++) {
		if (await evaluate('!!document.querySelector("#draft")')) break;
		await new Promise((r) => setTimeout(r, 20));
	}
	assert.ok(
		(await evaluate('document.querySelector("#draft").value')).includes(
			"hasse und liebe",
		),
	);
	assert.ok(
		(
			await evaluate('document.querySelector("#progress-strip").innerText')
		).includes(`1 von ${lessons.length}`),
	);
	await evaluate(
		`var draft=document.querySelector('#draft');draft.value='Eine geänderte Übersetzung ohne erneute Bestätigung.';draft.dispatchEvent(new Event('input',{bubbles:true}));`,
	);
	assert.ok(
		(
			await evaluate('document.querySelector("#progress-strip").innerText')
		).includes(`0 von ${lessons.length}`),
	);

	// Check the small layout, including the schematic map and full-width artwork.
	await page("Emulation.setDeviceMetricsOverride", {
		width: 360, height: 900, deviceScaleFactor: 1, mobile: true,
	});
	await evaluate('document.documentElement.dataset.theme="light"');
	await route("");
	assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false);
	await screenshot("path-mobile");
	for (const lesson of lessons) {
		await route(`#lesson=${lesson.id}&level=2`);
		assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false, lesson.id);
		if (["l10-catull-basia", "l10-plinius-comum", "l10-einhard-rom", "l10-distichon", "l10-cicero-leben"].includes(lesson.id)) {
			await evaluate('document.querySelector(".diagram-node").click()');
			await screenshot(`${lesson.id}-mobile`);
		}
	}
	await route("#view=reference");
	assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false);
	assert.deepEqual(errors, []);
	assert.deepEqual(requests.filter((url) => /^https?:/.test(url)), []);
	console.log(`ok: ${states} desktop lesson/level/theme views, ${lessons.length} mobile lesson views, all diagrams and workshop goals, artwork, recall tasks, draft persistence and no network requests.`);

} finally {
	chrome.kill();
	await closed;
	rmSync(profile, {
		recursive: true,
		force: true,
		maxRetries: 5,
		retryDelay: 100,
	});
}
