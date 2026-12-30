// Opens the built single file in an own headless Chrome with an empty profile.
// Parts can run at the same time: BROWSER_QA_PART=lessons|studio|positions|measure|play|reset|drag,
// BROWSER_QA_VIEWS=light-1280,dark-320 and BROWSER_QA_SLICE=1/3 split the
// studio part.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { auditPositions, auditStudio } from "./audit-studio.mjs";
import { loadLessons } from "./load-lessons.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { ALL_LESSONS: lessons, STAGES, STUDIO } = await loadLessons();
const STORE = "mathe_gy6_academy_progress_v1";
const out =
	process.env.BROWSER_QA_DIR ?? mkdtempSync(join(tmpdir(), "zam-math-gy6-qa-"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zam-math-gy6-profile-"));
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
function send(method, params = {}, tab = sessionId) {
	return new Promise((resolve, reject) => {
		const id = ++nextId;
		pending.set(id, { resolve, reject });
		chrome.stdio[3].write(
			`${JSON.stringify({ id, method, params, sessionId: tab ?? undefined })}\0`,
		);
	});
}
async function evaluate(expression, tab) {
	const r = await send(
		"Runtime.evaluate",
		{
			expression,
			awaitPromise: true,
			returnByValue: true,
		},
		tab,
	);
	if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
	return r.result.value;
}
/** What stands on the page: no-break spaces are spaces, soft hyphens nothing. */
const plain = (text) => text.replaceAll("\u00a0", " ").replaceAll("\u00ad", "").trim();
/** A text of the lesson without the marks for bold terms. */
const bare = (text) => text.replaceAll("*", "");
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function go(url, title) {
	await send("Page.navigate", { url });
	for (let i = 0; i < 100; i++) {
		if (
			await evaluate(
				`document.querySelector('main h1, main .lesson-title')?.textContent.replaceAll('\u00a0',' ').replaceAll('\u00ad','').trim()===${JSON.stringify(title)}`,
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

const part = process.env.BROWSER_QA_PART ?? "all";
const base = pathToFileURL(
	(part === "measure" && process.env.BROWSER_QA_BASELINE) ||
		join(root, "dist/index.html"),
).href;
const report = [];
/** Keep a solved exercise open while another tab resets the same lesson. */
async function resetAcrossTabs() {
	const { id, title } = lessons[0];
	const url = base + "#lesson=" + id + "&step=practice";
	await go(url, title);
	const click = (selector) => evaluate(`document.querySelector('${selector}').click()`);
	await click('[data-step="practice"]');
	await click('[data-page="1"]');
	assert.equal(await evaluate("document.querySelectorAll('#stars .on').length"), 3);
	assert(await evaluate("!!document.querySelector('#task-form #again')"));

	const { targetId } = await send(
		"Target.createTarget",
		{ url, background: true },
		null,
	);
	try {
		const { sessionId: other } = await send(
			"Target.attachToTarget",
			{ targetId, flatten: true },
			null,
		);
		const waitFor = async (expression, tab) => {
			for (let i = 0; i < 100; i++) {
				if (await evaluate(expression, tab)) return;
				await pause(20);
			}
			assert.fail("Timed out waiting for " + expression);
		};
		await waitFor("document.querySelectorAll('#stars .on').length === 3", other);
		await evaluate(
			"document.querySelector('#reset').click(); document.querySelector('#confirm-reset').click()",
			other,
		);
		await waitFor(
			"document.querySelector('#stars') && !document.querySelector('#stars .on')",
		);
		assert.deepEqual(
			await evaluate(`JSON.parse(localStorage.getItem('${STORE}')).places`),
			[],
		);
		assert(await evaluate("!!document.querySelector('#beat')"));
		await click('[data-step="workshop"]');
		assert.equal(await evaluate("document.querySelectorAll('.dots .on').length"), 0);
		await click('[data-step="practice"]');
		assert.equal(await evaluate("document.querySelectorAll('.dots .on').length"), 0);
		await click('[data-page="1"]');
		assert.equal(
			await evaluate(
				"document.querySelector('#task-form [data-field]:enabled')?.value",
			),
			"",
		);
		await click('[data-step="show"]');
		assert.equal(await evaluate("document.querySelector('#draft').value"), "");
		report.push({ resetAcrossTabs: true });
	} finally {
		await send("Target.closeTarget", { targetId }, null);
	}
}

/** Exercise the built UI, including correction of errors, in a fresh profile. */
async function play() {
	const click = (selector) =>
		evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
	const read = (path) =>
		evaluate(`JSON.parse(localStorage.getItem('${STORE}')).${path}`);
	const shotIf = async (name) => {
		if (!process.env.BROWSER_QA_NO_SHOTS) await shot(name);
	};
	const { makeTask, GOAL_WITNESSES } = await loadLessons();
	await send("Page.navigate", { url: base });
	await pause(150);
	await evaluate("localStorage.clear();document.documentElement.dataset.motion='calm'");
	for (const [width, height] of [
		[1280, 800],
		[1366, 650],
		[375, 700],
	]) {
		await send("Emulation.setDeviceMetricsOverride", {
			width,
			height,
			deviceScaleFactor: 1,
			mobile: width < 500,
		});
		assert(
			await evaluate(
				"document.querySelector('#continue').getBoundingClientRect().bottom<=innerHeight",
			),
			"Start " + width,
		);
	}
	await send("Emulation.setDeviceMetricsOverride", {
		width: 1280,
		height: 800,
		deviceScaleFactor: 1,
		mobile: false,
	});
	const surfaces = [];
	for (const [i, l] of lessons.entries()) {
		const { id, title, quiz } = l;
		console.log("Exercise", id);
		await go(base + "#lesson=" + id + "&level=1", title);
		await evaluate("document.documentElement.dataset.motion='calm'");
		assert.deepEqual(
			await evaluate("[...document.querySelectorAll('a.video-link')].map(a=>a.href)"),
			[],
		);
		const looks = new Set();
		for (let n = 0; n < 3; n++) {
			if (n) await click("#beat");
			looks.add(await evaluate("document.querySelector('.art').innerHTML"));
			const faults = await evaluate(`(function(){
 const rects=[...document.querySelectorAll('svg.picture text')].map(e=>e.getBoundingClientRect());
 const frame=document.querySelector('svg.picture').getBoundingClientRect();
 return rects.filter(r=>r.left<frame.left||r.right>frame.right||r.top<frame.top||r.bottom>frame.bottom).length;
 })()`);
			assert.equal(faults, 0, id);
			await shotIf("look-" + id + "-" + n);
		}
		assert.equal(looks.size, 3, id);
		await click('[data-step="workshop"]');
		for (const [round, goal] of l.lab.goals.entries()) {
			await click('[data-page="' + round + '"]');
			const v = GOAL_WITNESSES[id][goal.id];
			await evaluate(`(function(){
 for(const [key,value]of Object.entries(${JSON.stringify(v)})){
 const slide=document.querySelector('[data-slide="'+key+'"]');
 if(slide){slide.value=value;slide.dispatchEvent(new Event('input',{bubbles:true}))}
 else document.querySelector('[data-pick="'+key+'"][data-value="'+value+'"]').click();
 }
 })()`);
			await click("#check");
			assert((await read(`labGoals['${id}']`))?.includes(goal.id), id + " " + goal.id);
			const collisions = await evaluate(`(function(){
 const svg=document.querySelector('#bench .lab-svg');
 const frame=svg.getBoundingClientRect();
 const labels=[...svg.querySelectorAll('text')];
 return labels.flatMap((l,i)=>{
 const r=l.getBoundingClientRect();const list=[];
 if(r.left<frame.left-1||r.right>frame.right+1||r.top<frame.top-1||r.bottom>frame.bottom+1)list.push('edge '+l.textContent);
 for(const other of labels.slice(i+1)){
 const u=other.getBoundingClientRect();
 if(Math.min(r.right,u.right)-Math.max(r.left,u.left)>1 && Math.min(r.bottom,u.bottom)-Math.max(r.top,u.top)>3)list.push(l.textContent+' ~ '+other.textContent)
 }
 return list;
 })
 })()`);
			assert.deepEqual(collisions, [], id + " / " + goal.id + " labels");
			await shotIf("goal-" + id + "-" + round);
		}
		await click('[data-step="practice"]');
		for (const choice of [1, 2, 0]) {
			const got = await evaluate(`(function(){
 const b=[...document.querySelectorAll('.answer')].find(e=>e.textContent.replaceAll("\\u00a0"," ").trim()===${JSON.stringify(quiz.options[choice])});
 b.click();return document.querySelector('#say p').textContent;
 })()`);
			if (choice) assert.equal(plain(got), bare(STUDIO[i].slips[choice - 1]), id);
			else
				assert(
					plain(got).includes(quiz.explanation.replace(/^Richtig: /, "")),
					id + " " + got,
				);
		}
		for (let page = 1; page <= 5; page++) {
			await click('[data-page="' + page + '"]');
			const counter = await read(`attempts['${id}']`);
			const task = makeTask(l, page, counter);
			const sendAnswer = async (correct) => {
				const fields = task.fields.map((field) =>
					field.kind === "choice"
						? {
								choice: correct
									? field.correctIndex
									: (field.correctIndex + 1) % field.options.length,
							}
						: {
								value: correct
									? String(Number(field.answer.toFixed(7))).replace(".", ",")
									: "999999999",
							},
				);
				return evaluate(`(function(){
 const entry=${JSON.stringify(fields)};
 if(document.querySelector('#task-form .answer'))document.querySelectorAll('#task-form .answer')[entry[0].choice].click();
 else {
 entry.forEach(({choice,value},i)=>{
 if(value!==undefined){
 const el=document.querySelector('[data-field="'+i+'"]');
 el.value=value;el.dispatchEvent(new Event("input",{bubbles:true}));
 }else document.querySelector('[data-choice="'+i+'"][data-option="'+choice+'"]').click();
 });
 document.querySelector('#task-form [type=submit]').click();
 }
 return document.querySelector('#say').innerText;
 })()`);
			};
			assert.equal(await evaluate("!!document.querySelector('#step .tip')"), page <= 3);
			assert.equal(await evaluate("!!document.querySelector('#show-way')"), page <= 3);
			const old = (await read("places")).length;
			const feedback = await sendAnswer(false);
			assert(feedback.length > 5, id + " no clue");
			assert.equal((await read("places")).length, old, id);
			assert(await evaluate("!!document.querySelector('#show-way')"));
			const ok = await sendAnswer(true);
			assert.equal(
				(await read("places")).length,
				old + 1,
				id + " " + page + " " + task.prompt + " " + ok,
			);
			if (page === 3)
				assert.equal(
					await evaluate("document.querySelectorAll('#stars .on').length"),
					2,
				);
		}
		await click('[data-step="show"]');
		await evaluate(`document.querySelector("#bench").closest("details").open=true`);
		assert(await evaluate("!!document.querySelector('#bench .lab-svg')"));
		const draft = "\nDie Fläche ist <b>kein HTML</b>.";
		await evaluate(
			`{const el=document.querySelector('#draft');el.value=${JSON.stringify(draft)};el.dispatchEvent(new Event('input',{bubbles:true}));}`,
		);
		await click('[data-step="understand"]');
		await click('[data-step="show"]');
		assert.equal(await evaluate("document.querySelector('#draft').value"), draft);
		surfaces.push(id);
		if (part === "reset") return resetAcrossTabs();
	}
	await click("#back");
	await pause(150);
	await shotIf("completed");
	assert.equal(
		await evaluate("document.querySelectorAll('.album .plan-page').length"),
		lessons.length,
	);
	for (const width of [1280, 768, 320]) {
		await send("Emulation.setDeviceMetricsOverride", {
			width,
			height: 800,
			deviceScaleFactor: 1,
			mobile: width < 500,
		});
		const wrong =
			await evaluate(`[...document.querySelectorAll('.album .page-art')].filter(el=>{
 el.scrollIntoView({block:"center",inline:"center",behavior:"instant"});
 const svg=el.querySelector('svg').getBoundingClientRect(), box=el.getBoundingClientRect();
 return !svg.width||!svg.height||svg.left<box.left-1||svg.right>box.right+1||svg.bottom>box.bottom+1||svg.top<box.top-1||el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1;
 }).map(el=>el.dataset.plan)`);
		assert.deepEqual(wrong, [], "clipped plan at " + width + ": " + wrong);
		await evaluate(
			"document.querySelector('.album .page-art').scrollIntoView({block:'center',inline:'start',behavior:'instant'})",
		);
		await pause(150);
		assert(
			await evaluate(
				`(() => {const e=document.querySelector(".album .page-art"); const r=e.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth && r.height>=100 && e.checkVisibility({contentVisibilityAuto:true})})()`,
			),
			"first plan visible at " + width,
		);
		await shotIf("atlas-" + width);
		await click(".album .page-art");
		assert(
			await evaluate(
				"document.querySelector('dialog[open] .plan-detail svg').getBoundingClientRect().width>=520",
			),
		);
		await click("#close-dialog");
	}
	report.push({
		atlas: lessons.length * 3,
		played: surfaces.length,
		workshop: surfaces.length * 3,
		wrongAndCorrect: surfaces.length * 6,
	});
	await resetAcrossTabs();
}

/** Send actual pointer events, then a single tap, on the number rail. */
async function dragCheck() {
	const first = lessons[0];
	for (const touch of [false, true]) {
		await send("Emulation.setTouchEmulationEnabled", { enabled: touch });
		await send("Page.navigate", { url: base });
		await pause(180);
		await go(base + "#lesson=" + first.id + "&step=workshop", first.title);
		await evaluate(
			"document.documentElement.dataset.motion='calm';document.querySelector('[data-slide=den]').value=4;document.querySelector('[data-slide=den]').dispatchEvent(new Event('input',{bubbles:true}))",
		);
		const point = async (n) =>
			evaluate(`(function(){
 const dot=document.querySelector('[data-handle=num-griff] circle');
 const p=new DOMPoint(${n == null ? "Number(dot.getAttribute('cx'))" : 115 + (360 * n) / 12},Number(dot.getAttribute('cy'))).matrixTransform(dot.getScreenCTM());
 return {x:p.x,y:p.y};
 })()`);
		const action = (type, p) =>
			touch
				? send("Input.dispatchTouchEvent", {
						type: "touch" + type,
						touchPoints: type === "End" ? [] : [p],
					})
				: send("Input.dispatchMouseEvent", {
						type: { Start: "mousePressed", Move: "mouseMoved", End: "mouseReleased" }[
							type
						],
						button: "left",
						buttons: type === "End" ? 0 : 1,
						clickCount: 1,
						...p,
					});
		const tap = async (selector) => {
			const p = await evaluate(
				`(function(){const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`,
			);
			await action("Start", p);
			await action("End", p);
			await pause(60);
		};
		for (const v of [5, 2]) {
			await pause(200);
			const start = await point(null),
				end = await point(v);
			await action("Start", start);
			await action("Move", { x: (start.x + end.x) / 2, y: start.y });
			await action("Move", end);
			await pause(55);
			await action("End", end);
			await pause(80);
			assert.equal(
				await evaluate("document.querySelector('[data-slide=num]').value"),
				String(v),
			);
			await tap("#check");
			assert(
				await evaluate(
					`document.querySelector('#say').classList.contains('${v === 5 ? "hint" : "good"}')`,
				),
				"drag and tap " + v + " " + touch,
			);
		}
		await tap('[data-nudge=num][data-by="1"]');
		assert.equal(
			await evaluate("document.querySelector('[data-slide=num]').value"),
			"3",
		);
	}
	await evaluate("document.querySelector('[data-handle=num-griff]').focus()");
	for (const type of ["keyDown", "keyUp"])
		await send("Input.dispatchKeyEvent", {
			type,
			key: "ArrowRight",
			code: "ArrowRight",
			windowsVirtualKeyCode: 39,
		});
	assert.equal(await evaluate("document.querySelector('[data-slide=num]').value"), "4");
	await evaluate("document.querySelector('[data-step=show]').focus()");
	for (const type of ["keyDown", "keyUp"])
		await send("Input.dispatchKeyEvent", {
			type,
			key: "Enter",
			code: "Enter",
			windowsVirtualKeyCode: 13,
			text: type === "keyDown" ? "\r" : "",
		});
	assert(await evaluate("!!document.querySelector('#draft')"));
	report.push({ mouseAndTouch: true, keyboard: true });
}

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
	if (part === "drag") await dragCheck();
	if (part === "play" || part === "reset") await play();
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
		const audit = await auditStudio({
			send,
			evaluate,
			go,
			shot,
			base,
			lessons,
		});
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
			await evaluate(`document.documentElement.dataset.theme=${JSON.stringify(theme)}`);
			assert.equal(
				await evaluate(`document.querySelectorAll('.lesson-link').length`),
				lessons.length,
			);

			const colours = await stageColours();
			assert.equal(new Set(colours.map((c) => c.icon)).size, STAGES.length);
			for (const colour of colours) {
				assert.equal(colour.icon, colour.border);
				assert.ok(
					contrast(colour.icon, colour.surface) >= 4.5,
					`Stage ${colour.id} has insufficient contrast in ${theme}`,
				);
			}
			themeColours[theme] = colours.map((c) => c.icon);
			await shot(`${theme}-path`);
			for (const [i, lesson] of lessons.entries()) {
				const { job, sample, points } = STUDIO[i];
				await go(`${base}#lesson=${lesson.id}&step=show`, lesson.title);
				const content = await evaluate(
					`({title:document.querySelector('main h1').textContent,task:document.querySelector('#step h2').textContent,text:document.querySelector('main').innerText,overflow:document.documentElement.scrollWidth>innerWidth,theme:document.documentElement.dataset.theme})`,
				);
				assert.equal(plain(content.title), lesson.title);
				assert.equal(plain(content.task), bare(job));
				assert.equal(content.theme, theme);
				assert.ok(!/NaN|undefined/.test(content.text));
				assert.equal(content.overflow, false);

				// Inspect the actual rendered model too: script text alone would also
				// be present in a broken single-file build.
				await evaluate(
					`{const draft=document.querySelector('#draft');draft.value=${JSON.stringify(bare(sample))};draft.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click();}`,
				);
				assert.equal(
					plain(
						await evaluate(
							"document.querySelector('.model-answer .material').textContent",
						),
					),
					bare(sample),
				);
				assert.equal(
					await evaluate("document.querySelectorAll('.criterion').length"),
					points.length,
				);
				assert.equal(
					await evaluate("document.documentElement.scrollWidth>innerWidth"),
					false,
				);
				await shot(`${theme}-${lesson.id}`);
				states++;
			}
			console.log(`${theme}, ${lessons.length} rendered lessons checked`);
			await go(`${base}#view=reference`, "Formeln & Merksätze");
			assert.equal(
				await evaluate(`document.querySelectorAll('main .rules').length`),
				STAGES.length,
			);
			await evaluate(`document.querySelectorAll('details').forEach(x=>x.open=true)`);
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
		// Exercise actual UI completion and reload persistence. The link comes from
		// the version with two levels.
		const lesson = lessons[1];
		await go(`${base}#lesson=${lesson.id}&level=2&step=practice`, lesson.title);
		const answer = (text) =>
			evaluate(
				`{const b=[...document.querySelectorAll('.answer')].find(b=>b.textContent.replaceAll("\u00a0"," ").trim()===${JSON.stringify(text)});b.click();document.querySelector('#say p').textContent.replaceAll("\u00a0"," ")}`,
			);
		const stored = (path) =>
			evaluate(`JSON.parse(localStorage.getItem('${STORE}')).${path}`);
		const { quiz } = lesson;
		const wrong = quiz.options.findIndex((_, i) => i !== quiz.correctIndex);
		const slip = await answer(quiz.options[wrong]);
		assert.ok(slip.length > 10 && !slip.startsWith("Richtig"));
		assert.ok(!slip.includes(quiz.explanation));
		assert.deepEqual(await stored("quizDone"), []);
		assert.equal(
			await answer(quiz.options[quiz.correctIndex]),
			`Richtig! ${quiz.explanation}`,
		);
		await pause(20);
		assert.deepEqual(await stored("quizDone"), [lesson.id]);
		// Typing, sending the form and reading the hint in the real page.
		await evaluate(
			`{document.querySelector('[data-page="2"]').click();const f=document.querySelector('[data-field]');f.value='-123456';f.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#task-form [type=submit]').click();}`,
		);
		assert.equal(
			await evaluate(`document.querySelector('#say').classList.contains('hint')`),
			true,
		);
		assert.deepEqual(await stored("places"), []);
		// Three tasks with a tip, then the bonus without one.
		const row = await evaluate(
			`[0,1,2,3,4,5].map(i=>{const b=document.querySelectorAll('.dots [data-page]')[i];const name=b.getAttribute('aria-label');b.click();return [name,!!document.querySelector('#step .tip')]})`,
		);
		assert.deepEqual(row, [
			["Schnellcheck, geschafft", true],
			["Aufgabe 1", true],
			["Aufgabe 2", true],
			["Aufgabe 3", true],
			["Bonus, Aufgabe 4", false],
			["Bonus, Aufgabe 5", false],
		]);
		await go(`${base}#lesson=${lesson.id}&step=show`, lesson.title);
		assert.deepEqual(await stored("writingDone"), []);
		await evaluate(
			`{const d=document.querySelector('#draft');d.value=${JSON.stringify(bare(STUDIO[1].sample))};d.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click();document.querySelectorAll('.criterion').forEach(x=>{x.checked=true;x.dispatchEvent(new Event('change'))});document.querySelector('#accept').click();}`,
		);
		await pause(20);
		assert.deepEqual(await stored("writingDone"), [lesson.id]);
		await send("Page.reload");
		await pause(150);
		assert.deepEqual(await stored("writingDone"), [lesson.id]);
		assert.deepEqual(await stored("quizDone"), [lesson.id]);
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
			storedAndReloaded: true,
			mobileOverflow: false,
			themeAccentsVerified: true,
			helpAfterWrongAnswer: true,
			sampleComparisonVerified: true,
		});
	}
	if (part === "measure") {
		await send("Emulation.setDeviceMetricsOverride", {
			width: 1280,
			height: 800,
			deviceScaleFactor: 1,
			mobile: false,
		});
		const rows = [];
		for (const { id, title } of lessons) {
			await go(base + "#lesson=" + id, title);
			// Count the settled state. An entering step initially has zero opacity.
			await evaluate("document.documentElement.dataset.motion='calm'");
			const legacy = await evaluate('!!document.querySelector("[data-level]")');
			const steps = legacy
				? ["legacy"]
				: ["discover", "understand", "workshop", "practice", "show"];
			for (const step of steps) {
				if (!legacy)
					await evaluate(`document.querySelector('[data-step="${step}"]').click()`);
				const pages = await evaluate(
					'document.querySelectorAll("#step [data-page]").length || 1',
				);
				for (let page = 0; page < pages; page++) {
					if (pages > 1)
						await evaluate(
							'document.querySelectorAll("#step [data-page]")[' + page + "].click()",
						);
					rows.push({
						id,
						step,
						page,
						...(await evaluate("(" + measure + ")()")),
					});
				}
			}
			if (id === lessons[0].id) {
				if (!legacy)
					await evaluate('document.querySelector("[data-step=discover]").click()');
				await shot(legacy ? "before" : "after");
			}
		}
		const range = (values) => {
			values.sort((a, b) => a - b);
			return {
				median:
					(values[Math.floor((values.length - 1) / 2)] +
						values[Math.floor(values.length / 2)]) /
					2,
				max: values.at(-1),
			};
		};
		const entry = rows.filter((r) => ["discover", "legacy"].includes(r.step));
		report.push({
			screens: rows.length,
			pictures: entry.filter((r) => r.picture).length,
			interactive: entry.filter((r) => r.interactive).length,
			words: range(rows.map((r) => r.words)),
			before: range(entry.map((r) => r.before)),
			small: range(rows.map((r) => r.small)),
		});
		writeFileSync(out + "/measure.json", JSON.stringify(rows));
	}
}
function measure() {
	const main = document.querySelector("main");
	const step = document.querySelector("#step") ?? main;
	const visible = (e) =>
		e.getBoundingClientRect().width > 0 && e.checkVisibility({ opacityProperty: true });
	const first = [
		...step.querySelectorAll(
			"button:not([data-view],#back,[data-page],#prev-lesson-btn,#next-lesson-btn),input,select:not(#lesson-select),[role=button],textarea",
		),
	].find(visible);
	if (!first && (step === main || step.dataset.step === "discover"))
		throw Error("No lesson action visible");
	const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
	let words = 0,
		before = 0,
		small = 0,
		total = 0;
	for (let node = walker.nextNode(); node; node = walker.nextNode()) {
		const e = node.parentElement;
		if (!node.textContent.trim() || e.closest("script,style,select,svg") || !visible(e))
			continue;
		const n = node.textContent.trim().split(/\s+/).length;
		words += n;
		if (first && node.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING)
			before += n;
		total++;
		if (parseFloat(getComputedStyle(e).fontSize) < 14) small++;
	}
	return {
		words,
		before,
		small: Math.round((small * 100) / total),
		picture: !!step.querySelector("svg"),
		interactive:
			!!step.querySelector("svg") && !!step.querySelector("svg.scene,svg.lab-svg"),
	};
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
