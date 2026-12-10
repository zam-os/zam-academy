import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output =
	process.env.BROWSER_QA_DIR ?? join(tmpdir(), "zam-deutsch-gym12-browser");
mkdirSync(output, { recursive: true });
const lessons = [
	"lb1-sprechen",
	"lb2-lesen",
	"lb3-schreiben",
	"lb4-sprache",
].flatMap((file) =>
	JSON.parse(readFileSync(`${root}/src/curriculum/${file}.json`, "utf8")),
);

// Representative visual samples to capture cleanly in light and dark themes.
const keyLessonScreenshots = new Set([
	"d12-zuhoeren-diskurs",
	"d12-vortrag-interpretierend",
	"d12-referieren-rede",
	"d12-medien-praesentation",
	"d12-szenisch-interpretieren",
	"d12-deutungshypothese-kontext",
	"d12-weimarer-klassik",
	"d12-romantik-sehnsucht",
	"d12-kafka-verwandlung",
	"d12-film-multimediale-texte",
	"d12-gestaltend-produktiv",
	"d12-informieren-definieren",
	"d12-eroertern-kommentar-essay",
	"d12-grammatik-semantik",
	"d12-rechtschreibung-normen",
]);

const profile = mkdtempSync(join(tmpdir(), "zam-deutsch-gym12-browser-"));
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
	while (buffer.includes("\0")) {
		const index = buffer.indexOf("\0");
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
function send(method, params = {}, sessionId, timeout = 15000) {
	return new Promise((resolve, reject) => {
		const id = ++seq;
		const timer = setTimeout(() => {
			pending.delete(id);
			reject(Error(`Chrome timed out: ${method}`));
		}, timeout);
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
			`${JSON.stringify({
				id,
				method,
				params,
				...(sessionId ? { sessionId } : {}),
			})}\0`,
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
const screenshot = async (name, selector) => {
	const layout = await page("Page.getLayoutMetrics");
	const clip = selector
		? await evaluate(
				`(()=>{const box=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:box.x+scrollX,y:box.y+scrollY,width:box.width,height:box.height,scale:1}})()`,
			)
		: {
				x: 0,
				y: 0,
				width: layout.cssContentSize.width,
				height: layout.cssContentSize.height,
				scale: 1,
			};
	const result = await page("Page.captureScreenshot", {
		format: "png",
		captureBeyondViewport: true,
		clip,
	});
	writeFileSync(`${output}/${name}.png`, Buffer.from(result.data, "base64"));
};
const frame = () =>
	evaluate(
		"new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
	);
const route = async (hash) => {
	for (let attempt = 0; attempt < 6; attempt++) {
		await evaluate(`location.hash=${JSON.stringify(hash)}`);
		const ok = await evaluate(
			`new Promise((resolve)=>{const want=${JSON.stringify(hash)};let n=0;const check=()=>{const m=document.querySelector('main');const hashOk=location.hash===want;const viewOk=want.startsWith('#lesson=')?!!(m&&m.querySelector('#draft')):want==='#view=reference'?!!(m&&m.innerText.includes('Merksätze')):!!(m&&m.querySelector('.hero'));if((hashOk&&viewOk)||++n>40){resolve(hashOk&&viewOk);}else{setTimeout(check,10);}};check();})`,
		);
		if (ok) break;
	}
	await frame();
};
try {
	const { targetId } = await send(
		"Target.createTarget",
		{ url: "about:blank" },
		undefined,
		60000,
	);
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
	assert.equal(
		await evaluate('document.querySelectorAll(".lesson-link").length'),
		lessons.length,
	);
	assert.equal(
		await evaluate('document.querySelectorAll(".stage-svg").length'),
		4,
	);
	let states = 0;
	let explorationStates = 0;
	let modelStates = 0;
	for (const theme of ["light", "dark"]) {
		await evaluate(
			`document.documentElement.dataset.theme=${JSON.stringify(theme)}`,
		);
		await route("");
		await screenshot(`path-${theme}`);
		for (const lesson of lessons)
			for (const level of [1, 2]) {
				await route(`#lesson=${lesson.id}&level=${level}`);
				const result = await evaluate(
					`({title:document.querySelector('main h1')?.textContent,prompt:document.querySelector('.task-prompt')?.textContent,body:document.querySelector('main')?.innerText,quiz:document.querySelectorAll('.quiz-choice').length,cases:document.querySelectorAll('[data-case]').length,visual:document.querySelectorAll('[data-visual-step]').length,selected:document.querySelectorAll('[data-visual-step][aria-pressed=true]').length,svgs:document.querySelectorAll('[data-model-container] svg').length,over:document.documentElement.scrollWidth>innerWidth})`,
				);
				assert.equal(result.title, lesson.title);
				assert.equal(result.prompt, lesson.tasks[level].prompt);
				assert.equal(result.quiz, 3);
				assert.equal(result.cases, 2);
				assert.equal(result.visual, 3);
				assert.equal(result.selected, 0);
				assert.ok(result.svgs >= 1, `${lesson.id} missing SVG graphic`);
				assert.equal(
					await evaluate(
						'document.querySelectorAll("[data-model-reached=true]").length',
					),
					0,
				);
				assert.equal(result.over, false, lesson.id);
				assert.ok(!/NaN|undefined/.test(result.body));
				await evaluate(
					`var draft=document.querySelector('#draft');draft.value=${JSON.stringify(lesson.tasks[level].model)};draft.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click()`,
				);
				assert.equal(
					await evaluate('document.querySelectorAll(".criterion").length'),
					3,
				);
				assert.equal(
					await evaluate('document.querySelector("#accept").disabled'),
					true,
				);
				assert.ok(
					(
						await evaluate('document.querySelector("#comparison").innerText')
					).includes(lesson.tasks[level].model),
				);
				if (keyLessonScreenshots.has(lesson.id))
					await screenshot(`${lesson.id}-level${level}-${theme}`);
				states++;
			}
		await route("#view=reference");
		assert.ok(
			(await evaluate('document.querySelector("main").innerText')).includes(
				"Merksätze",
			),
		);
		await screenshot(`reference-${theme}`);
	}
	const tile = JSON.parse(readFileSync(`${root}/cell.json`));
	for (const theme of ["light", "dark"]) {
		await evaluate(
			`document.documentElement.dataset.theme=${JSON.stringify(theme)}`,
		);
		for (const lesson of lessons) {
			await route(`#lesson=${lesson.id}&level=1`);
			for (let i = 0; i < 3; i++) {
				if (i === 2) {
					await evaluate(
						`document.querySelector('[data-visual-step="${i}"]').focus()`,
					);
					await page("Input.dispatchKeyEvent", {
						type: "keyDown",
						key: "Enter",
						code: "Enter",
						windowsVirtualKeyCode: 13,
						text: "\r",
					});
					await page("Input.dispatchKeyEvent", {
						type: "keyUp",
						key: "Enter",
						code: "Enter",
						windowsVirtualKeyCode: 13,
					});
				} else {
					await evaluate(
						`document.querySelector('[data-visual-step="${i}"]').click()`,
					);
				}
				assert.equal(
					await evaluate(
						'document.querySelector("#visual-detail").textContent',
					),
					`${lesson.visual.steps[i].label}: ${lesson.visual.steps[i].detail}`,
				);
				assert.equal(
					await evaluate(
						'document.querySelectorAll("[data-visual-step][aria-pressed=true]").length',
					),
					1,
				);
				assert.equal(
					await evaluate(
						'document.querySelectorAll("[data-model-reached=true]").length',
					),
					i + 1,
				);
				assert.ok(
					(await evaluate('document.querySelectorAll("[data-model-container] svg").length')) >= 1,
					`${lesson.id} step ${i} missing SVG`,
				);
				const text = await evaluate(
					'document.querySelector("[data-language-model]").innerText',
				);
				for (const block of lesson.visual.steps[i].blocks)
					assert.ok(text.includes(block.text), `${lesson.id}: ${block.text}`);
				modelStates++;
				explorationStates++;
				if (keyLessonScreenshots.has(lesson.id))
					await screenshot(
						`model-${lesson.id}-step${i + 1}-${theme}`,
						".visual-workshop",
					);
			}

			await evaluate(
				`var answers=${JSON.stringify(lesson.cases.map((c) => c.answer))};document.querySelectorAll('[data-case]').forEach((group,i)=>{Array.from(group.querySelectorAll('input')).find(el=>el.value===answers[i]).checked=true});document.querySelector('#cases-form').requestSubmit()`,
			);
			assert.ok(
				(
					await evaluate('document.querySelector("#case-feedback").innerText')
				).includes("2 von 2 richtig"),
			);
		}
	}
	const first = lessons[0];
	for (const level of [1, 2]) {
		await route(`#lesson=${first.id}&level=${level}`);
		const item = tile.atoms.find((a) => a.slug === first.id).practice_items[0];
		await evaluate(
			`Array.from(document.querySelectorAll('.quiz-choice')).find(el=>el.textContent===${JSON.stringify(item.fast_check.options[1])}).click()`,
		);
		assert.ok(
			!(
				await evaluate('document.querySelector("#quiz-feedback").innerText')
			).includes(first.check.explanation),
		);
		await evaluate(
			`Array.from(document.querySelectorAll('.quiz-choice')).find(el=>el.textContent===${JSON.stringify(item.concept)}).click();document.querySelector('#compare').click()`,
		);
		assert.equal(
			await evaluate('document.querySelector("#accept").disabled'),
			true,
		);
		await evaluate(
			`document.querySelectorAll('.criterion').forEach(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}))});document.querySelector('#accept').click()`,
		);
		await frame();
		assert.ok(
			(
				await evaluate('document.querySelector("#progress-strip").innerText')
			).includes(`1 von ${lessons.length}`),
		);
	}
	await page("Page.reload");
	for (let i = 0; i < 100; i++) {
		if (await evaluate('!!document.querySelector("#draft")')) break;
		await new Promise((r) => setTimeout(r, 20));
	}
	assert.equal(
		await evaluate('document.querySelector("#draft").value'),
		first.tasks[2].model,
	);
	assert.ok(
		(
			await evaluate('document.querySelector("#progress-strip").innerText')
		).includes(`1 von ${lessons.length}`),
	);
	await evaluate(
		`var d=document.querySelector('#draft');d.value='Ein geänderter Entwurf mit neuen Angaben.';d.dispatchEvent(new Event('input',{bubbles:true}));`,
	);
	await frame();
	assert.ok(
		(
			await evaluate('document.querySelector("#progress-strip").innerText')
		).includes(`0 von ${lessons.length}`),
	);
	for (const id of ["d12-zuhoeren-diskurs", "d12-hoertext-vertiefen"]) {
		await route(`#lesson=${id}`);
		assert.deepEqual(
			await evaluate(
				'({open:document.querySelector("main details:not(.draft-info)")?.open,summary:document.querySelector("main details:not(.draft-info) summary")?.textContent,audio:document.querySelectorAll("audio").length})',
			),
			{ open: false, summary: "Text zum Vorlesen anzeigen", audio: 0 },
			id,
		);
	}
	await route("#lesson=d12-medien-praesentation");
	await evaluate(`document.querySelector('[data-visual-step="1"]').click()`);
	assert.deepEqual(
		await evaluate(
			'Array.from(document.querySelectorAll("[data-chart-bar]"), (bar)=>bar.dataset.emphasis)',
		),
		["false", "true", "true", "false"],
	);
	await screenshot("chart-comparison", ".visual-workshop");
	await route("#lesson=d12-schauerromantik-sandmann");
	await evaluate(`document.querySelector('[data-visual-step="2"]').click()`);
	assert.deepEqual(
		await evaluate(
			'Array.from(document.querySelectorAll("[data-relation]"), (relation)=>relation.dataset.emphasis)',
		),
		["false", "false", "true"],
	);
	await screenshot("constellation-sandmann", ".visual-workshop");
	for (const width of [320, 390, 720]) {
		await page("Emulation.setDeviceMetricsOverride", {
			width,
			height: 900,
			deviceScaleFactor: 1,
			mobile: width < 500,
		});
		for (const theme of ["light", "dark"]) {
			await evaluate(
				`document.documentElement.dataset.theme=${JSON.stringify(theme)}`,
			);
			for (const id of ["", ...lessons.map((l) => l.id), "reference"]) {
				await route(
					id === "reference"
						? "#view=reference"
						: id
							? `#lesson=${id}&level=2`
							: "",
				);
				if (id && id !== "reference") {
					const l = lessons.find((l) => l.id === id);
					const ready = await evaluate(
						`({draft:!!document.querySelector('#draft'),h1:document.querySelector('main h1')?.textContent,hash:location.hash})`,
					);
					assert.ok(ready.draft, `no draft for ${id}: ${JSON.stringify(ready)}`);
					await evaluate(
						`var d=document.querySelector('#draft');d.value=${JSON.stringify(l.tasks[2].model)};d.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click()`,
					);
					assert.equal(
						await evaluate('document.querySelectorAll(".criterion").length'),
						3,
					);
				}
				assert.equal(
					await evaluate("document.documentElement.scrollWidth>innerWidth"),
					false,
					`overflow ${width} ${id}`,
				);
				if (
					[
						"",
						"d12-medien-praesentation",
						"d12-schauerromantik-sandmann",
						"d12-deutungshypothese-kontext",
						"d12-planen-gliederung",
						"d12-film-multimediale-texte",
						"reference",
					].includes(id)
				)
					await screenshot(`mobile-${width}-${id || "path"}-${theme}`);
			}
		}
	}
	assert.deepEqual(errors, []);
	assert.deepEqual(
		requests.filter((url) => /^https?:/.test(url)),
		[],
	);
	writeFileSync(
		`${output}/report.json`,
		JSON.stringify(
			{
				states,
				lessons: lessons.length,
				visualControls: lessons.length * 3,
				explorationStates,
				modelStates,
				buildSha256: createHash("sha256")
					.update(readFileSync(join(root, "dist/index.html")))
					.digest("hex"),
				caseGoals: lessons.length * 2,
				checks: [
					"model and rubric on every level",
					"completion on both levels",
					"reload persistence",
					"edited draft invalidation",
					"folded read-aloud texts without audio",
					"inline SVGs verified across all 7 visual kinds",
					"bar chart and constellation interaction",
					"keyboard activation on every third visual control",
					"all selected language-model examples in both themes",
				],
				themes: ["light", "dark"],
				responsiveWidths: [320, 390, 720, 1280],
				runtimeErrors: 0,
				externalRequests: 0,
			},
			null,
			2,
		),
	);
	console.log(
		`ok: ${states} lesson/level/theme views; ${explorationStates} exploration states including ${modelStates} selected language-model views; ${lessons.length * 3} visual controls; ${lessons.length * 2} case goals; read-aloud texts, chart, constellation, inline SVGs, completion, reload and mobile layout pass; no runtime errors or external requests.`,
	);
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
