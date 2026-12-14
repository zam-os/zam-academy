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
const output = process.env.BROWSER_QA_DIR ?? join(tmpdir(), "zam-latein13-browser");
mkdirSync(output, { recursive: true });

const lessonIds = JSON.parse(readFileSync(join(root, "tests/fixtures/lesson-ids.json"), "utf8"));
const lessons = Array.from({ length: 5 }, (_, index) =>
	JSON.parse(readFileSync(join(root, `src/curriculum/stage-${index + 1}.json`), "utf8")),
).flat();
assert.deepEqual(lessons.map(({ id }) => id), lessonIds);

const SHOT_IDS = new Set(lessonIds);

const profile = mkdtempSync(join(tmpdir(), "zam-latein13-chrome-"));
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

async function openTab(width, height, mobile) {
	const { targetId } = await send("Target.createTarget", { url: "about:blank" });
	const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
	const page = (method, params) => send(method, params, sessionId);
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
		evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
	const route = async (hash, expectedTitle) => {
		await evaluate(`location.hash=${JSON.stringify(hash)}`);
		const checkExpr =
			hash === ""
				? '!!document.querySelector(".hero")'
				: hash === "#view=reference"
					? '!!document.querySelector(".reference")'
					: `document.querySelector("main h1")?.textContent===${JSON.stringify(expectedTitle)}`;
		let ok = false;
		for (let i = 0; i < 60; i++) {
			if (await evaluate(checkExpr)) {
				ok = true;
				break;
			}
			await new Promise((r) => setTimeout(r, 10));
		}
		if (!ok) {
			const diag = await evaluate(
				'({hash:location.hash,h1:document.querySelector("main h1")?.textContent,hero:!!document.querySelector(".hero")})',
			);
			throw Error(`route(${hash}) timed out: ${JSON.stringify(diag)} | errors=${JSON.stringify(errors)}`);
		}
		await frame();
	};

	await page("Page.enable");
	await page("Runtime.enable");
	await page("Network.enable");
	await page("Emulation.setDeviceMetricsOverride", {
		width,
		height,
		deviceScaleFactor: 1,
		mobile,
	});
	await page("Page.navigate", {
		url: pathToFileURL(join(root, "dist/index.html")).href,
	});
	for (let i = 0; i < 100; i++) {
		if (await evaluate('!!document.querySelector(".hero")')) break;
		await new Promise((r) => setTimeout(r, 25));
	}
	return { targetId, page, evaluate, screenshot, route, close: () => send("Target.closeTarget", { targetId }) };
}

try {
	let states = 0;

	// Separate target per pass keeps each Blink NavigationController well under its hash-change rate limit.
	for (const theme of ["light", "dark"]) {
		const tab = await openTab(1280, 1100, false);
		const shared = lessons.filter((lesson) => !lesson.elevated).length;
		const track = 'document.querySelector("#track")';
		const choose = (value) => tab.evaluate(`(() => { const select = ${track}; select.value = "${value}"; select.dispatchEvent(new Event("change")); })()`);
		await choose("gA");
		assert.equal(await tab.evaluate('document.querySelectorAll(".lesson-link").length'), shared);
		await choose("eA");
		assert.equal(await tab.evaluate('document.querySelectorAll(".lesson-link").length'), lessons.length);
		assert.equal(await tab.evaluate('document.querySelectorAll(".stage-icon .stage-svg").length'), 5);
		assert.equal(await tab.evaluate('document.querySelectorAll(".hero-banner-svg").length'), 1);

		await choose("gA");
		const advanced = lessons.find((lesson) => lesson.elevated);
		await tab.route(`#lesson=${advanced.id}&level=2`, advanced.title);
		await tab.route("");
		assert.equal(await tab.evaluate('document.querySelector("#track").value'), "eA");
		await tab.evaluate(`document.documentElement.dataset.theme=${JSON.stringify(theme)}`);
		await tab.route("");
		await tab.screenshot(`path-${theme}`);
		for (const lesson of lessons) {
			for (const level of [1, 2]) {
				await tab.route(`#lesson=${lesson.id}&level=${level}`, lesson.title);
				const result = await tab.evaluate(
					`({title:document.querySelector('main h1')?.textContent,prompt:document.querySelector('.task-prompt')?.textContent,example:document.querySelector('.worked-example p')?.textContent,takeaway:document.querySelector('.takeaway p')?.textContent,body:document.querySelector('main')?.innerText,quiz:document.querySelectorAll('.quiz-choice').length,practice:document.querySelectorAll('.practice-input').length,goals:document.querySelectorAll('[data-workshop]').length,nodes:document.querySelectorAll('[data-diagram-node]').length,diagSvg:document.querySelectorAll('.diagram-svg').length,wsSvg:document.querySelectorAll('#workshop-svg').length,over:document.documentElement.scrollWidth>innerWidth,initial:document.querySelector('#workshop-status')?.textContent})`,
				);
				assert.equal(result.title, lesson.title);
				assert.equal(result.prompt, lesson.tasks[level].prompt);
				assert.equal(result.example, lesson.workedExample);
				assert.equal(result.takeaway, lesson.takeaway);
				assert.equal(result.quiz, 3);
				assert.equal(result.practice, 1);
				assert.equal(result.goals, 3);
				assert.equal(result.nodes, 3, lesson.id);
				assert.equal(result.diagSvg, 1, lesson.id);
				assert.equal(result.wsSvg, 1, lesson.id);
				assert.ok(result.initial.startsWith("0 von 3"), lesson.id);
				assert.equal(result.over, false, lesson.id);
				assert.ok(!/NaN|undefined/.test(result.body), `${lesson.id} L${level}`);
				if (level === 1 && SHOT_IDS.has(lesson.id)) {
					await tab.evaluate('document.querySelector("[data-diagram-node]").click()');
					await tab.screenshot(`${lesson.id}-level1-${theme}`);
				}
				states++;
			}
		}
		await tab.route("#view=reference");
		const refText = await tab.evaluate('document.querySelector("main").innerText');
		assert.ok(refText.includes("Pietas"));
		assert.ok(refText.includes("Figurenrede"));
		assert.ok(refText.includes("Zäsur"));
		assert.ok(refText.includes("Satzperiode"));
		await tab.screenshot(`reference-${theme}`);
		await tab.close();
	}

	// Pass 3: Diagram clicks, artwork rendering, workshop SVG gauge & persistence/dialog checks.
	const tab3 = await openTab(1280, 1100, false);
	await tab3.evaluate('localStorage.clear()');
	await tab3.evaluate('document.documentElement.dataset.theme="light"');
	for (const lesson of lessons) {
		await tab3.route(`#lesson=${lesson.id}&level=1`, lesson.title);
		assert.equal(await tab3.evaluate('document.querySelector(".translation").open'), false);
		await tab3.evaluate('document.querySelector(".translation summary").click()');
		assert.equal(await tab3.evaluate('document.querySelector(".translation p").innerText'), lesson.translation);
		for (const [index, node] of lesson.diagram.parts.entries()) {
			await tab3.evaluate(`document.querySelectorAll('[data-diagram-node]')[${index}].click()`);
			assert.equal(await tab3.evaluate('document.querySelector("#diagram-detail").textContent'), node.detail);
			assert.equal(await tab3.evaluate('document.querySelectorAll("[data-diagram-node][aria-pressed=true]").length'), 1);
			assert.equal(await tab3.evaluate('document.querySelector(".diagram-svg")?.getAttribute("data-active")'), node.id);
		}
		if (lesson.art) {
			assert.ok(
				await tab3.evaluate(
					'document.querySelector(".artwork img").complete && document.querySelector(".artwork img").naturalWidth === 960',
				),
				lesson.id,
			);
		}
		await tab3.evaluate(
			`var answers=${JSON.stringify(lesson.workshop.goals.map((g) => g.answer))};document.querySelectorAll('[data-workshop]').forEach((el,i)=>{el.value=answers[i];el.dispatchEvent(new Event('change',{bubbles:true}));});`,
		);
		assert.ok(
			(
				await tab3.evaluate('document.querySelector("#workshop-status").textContent')
			).startsWith("3 von 3"),
			lesson.id,
		);
		assert.equal(
			await tab3.evaluate('document.querySelector("#workshop-svg-count")?.textContent'),
			"3/3",
			lesson.id,
		);
		assert.equal(
			await tab3.evaluate('document.querySelector("#workshop-bar")?.getAttribute("width")'),
			"282",
			lesson.id,
		);
	}

	const first = lessons[0];
	await tab3.route(`#lesson=${first.id}&level=1`, first.title);
	await tab3.evaluate(
		`Array.from(document.querySelectorAll('.quiz-choice')).find(el=>el.textContent===${JSON.stringify(first.quiz.wrong[0])}).click()`,
	);
	assert.equal(await tab3.evaluate('document.querySelector("#quiz-feedback").innerText'), first.quiz.hint);
	await tab3.evaluate(
		`Array.from(document.querySelectorAll('.quiz-choice')).find(el=>el.textContent===${JSON.stringify(first.quiz.answer)}).click()`,
	);
	await tab3.evaluate(
		`var answers=${JSON.stringify(first.practice.map((p) => p.answers[0]))};document.querySelectorAll('.practice-input').forEach((el,i)=>{el.value=answers[i];});document.querySelector('#practice-form').requestSubmit()`,
	);

	await tab3.evaluate('document.querySelector("#storage-info").click()');
	assert.equal(await tab3.evaluate('document.querySelector("#dialog").open'), true);
	await tab3.evaluate('document.querySelector("#close-dialog").click()');
	assert.equal(await tab3.evaluate('document.querySelector("#dialog").open'), false);

	await tab3.evaluate(
		`var draft=document.querySelector('#draft');draft.value='Vergil verbindet in der Eröffnung des Epos Krieg und Irrfahrt.';draft.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click()`,
	);
	assert.equal(await tab3.evaluate('document.querySelector("#accept").disabled'), true);
	await tab3.evaluate(
		`document.querySelectorAll('.criterion').forEach(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));});document.querySelector('#accept').click()`,
	);
	assert.ok((await tab3.evaluate('document.querySelector("#progress-strip").innerText')).includes(`1 von ${lessons.length}`));

	await tab3.evaluate('document.querySelector("#reset").click()');
	assert.equal(await tab3.evaluate('document.querySelector("#dialog").open'), true);
	assert.equal(await tab3.evaluate('document.activeElement?.getAttribute("value") === "cancel"'), true);
	await tab3.evaluate('document.querySelector("#dialog button[value=cancel]").click()');
	assert.equal(await tab3.evaluate('document.querySelector("#dialog").open'), false);
	assert.ok((await tab3.evaluate('document.querySelector("#progress-strip").innerText')).includes(`1 von ${lessons.length}`));

	await tab3.page("Page.reload");
	for (let i = 0; i < 100; i++) {
		if (await tab3.evaluate('!!document.querySelector("#draft")')) break;
		await new Promise((r) => setTimeout(r, 20));
	}
	assert.ok((await tab3.evaluate('document.querySelector("#draft").value')).includes("Eröffnung des Epos"));
	assert.ok((await tab3.evaluate('document.querySelector("#progress-strip").innerText')).includes(`1 von ${lessons.length}`));
	await tab3.evaluate(
		`var draft=document.querySelector('#draft');draft.value='Eine geänderte Übersetzung ohne erneute Bestätigung.';draft.dispatchEvent(new Event('input',{bubbles:true}));`,
	);
	assert.ok((await tab3.evaluate('document.querySelector("#progress-strip").innerText')).includes(`0 von ${lessons.length}`));
	await tab3.evaluate('document.querySelector("#reset").click(); document.querySelector("#confirm-reset").click();');
	assert.equal(await tab3.evaluate('document.querySelector("#track").value'), "gA");
	assert.ok((await tab3.evaluate('document.querySelector("#progress-strip").innerText')).includes(`0 von ${lessons.filter((lesson) => !lesson.elevated).length}`));
	await tab3.close();

	// Pass 4: Mobile (360px) across all 24 lessons & reference view.
	const mobileTab = await openTab(360, 900, true);
	await mobileTab.evaluate('document.documentElement.dataset.theme="light"');
	await mobileTab.route("");
	assert.equal(await mobileTab.evaluate('document.documentElement.scrollWidth > innerWidth'), false);
	await mobileTab.screenshot("path-mobile");
	for (const lesson of lessons) {
		await mobileTab.route(`#lesson=${lesson.id}&level=2`, lesson.title);
		assert.equal(await mobileTab.evaluate('document.documentElement.scrollWidth > innerWidth'), false, lesson.id);
		if (SHOT_IDS.has(lesson.id)) {
			await mobileTab.evaluate('document.querySelector(".diagram-node").click()');
			await mobileTab.screenshot(`${lesson.id}-mobile`);
		}
	}
	await mobileTab.route("#view=reference");
	assert.equal(await mobileTab.evaluate('document.documentElement.scrollWidth > innerWidth'), false);
	await mobileTab.close();

	assert.deepEqual(errors, []);
	assert.deepEqual(requests.filter((url) => /^https?:/.test(url)), []);
	console.log(`ok: ${states} desktop lesson/level/theme views, ${lessons.length} mobile lesson views, all diagrams, workshop SVG updates, the Raphael reproduction, recall tasks, draft persistence and no network requests.`);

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
