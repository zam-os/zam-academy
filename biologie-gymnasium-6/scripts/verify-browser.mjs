// Opens the built single file in an own headless Chrome with an empty profile.
// Parts can run at the same time: BROWSER_QA_PART=lessons|studio|positions,
// BROWSER_QA_VIEWS=light-1280,dark-320 and BROWSER_QA_SLICE=1/3 split the
// studio part.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { runnerImport } from "vite";
import {
	auditPositions,
	auditStudio,
	overflowsViewport,
} from "./audit-studio.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STORE = "biologie_gy6_academy_progress_v1";
const out =
	process.env.BROWSER_QA_DIR ??
	mkdtempSync(join(tmpdir(), "zam-biologie-gy6-qa-"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zam-biologie-gy6-profile-"));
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
async function checkPageWidth(width, view) {
	const sizes = await evaluate(
		"({scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth})",
	);
	assert.ok(
		!overflowsViewport(sizes, width),
		`${view} at ${width}px: content ${sizes.scrollWidth}px, available ${sizes.clientWidth}px`,
	);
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
const part = process.env.BROWSER_QA_PART ?? "all";
assert.ok(
	["all", "studio", "positions", "lessons", "measure"].includes(part),
	"Unknown browser check",
);
// The lessons are TypeScript files; Vite reads them without a server.
const { module: curriculum } = await runnerImport(
	join(root, "src/curriculum/index.ts"),
	{ root, configFile: false, logLevel: "error" },
);
const lessons = curriculum.LESSONS.map((lesson) => ({
	...lesson,
	title:
		process.env.BROWSER_QA_LEGACY === "1"
			? lesson.title
			: curriculum.heading(lesson),
}));
const base = pathToFileURL(
	process.env.BROWSER_QA_FILE ?? join(root, "dist/index.html"),
).href;
const report = [];
async function pointerTest(kind, width, card) {
	const touch = kind === "touch";
	// Record only event types and card indices to diagnose missed input in CI.
	await evaluate(`(() => {
		window.gestures = [];
		const log = e => window.gestures.push([e.type, e.pointerType, e.target.closest?.("[data-card]")?.dataset.card]);
		for (const type of ["pointerdown", "pointerup", "pointercancel", "click"])
			window.addEventListener(type, log, true);
		window.stopLogging = () => {
			for (const type of ["pointerdown", "pointerup", "pointercancel", "click"])
				window.removeEventListener(type, log, true);
		};
	})()`);
	// Check the effect of one gesture. Never send a second tap on timeout.
	const expectState = async (selector, label) => {
		for (let i = 0; i < 80; i++) {
			if (
				await evaluate(`!!document.querySelector(${JSON.stringify(selector)})`)
			)
				return;
			await pause(25);
		}
		const events = await evaluate("JSON.stringify(window.gestures)");
		assert.fail(
			`${kind} ${width}px ${label}: missing ${selector}, events ${events}`,
		);
	};
	const point = (selector) =>
		evaluate(
			`(()=>{const b=document.querySelector('${selector}').getBoundingClientRect();return {x:Math.round(b.left+b.width/2),y:Math.round(b.top+b.height/2)}})()`,
		);
	const emit = async (type, p) => {
		if (touch)
			await send("Input.dispatchTouchEvent", {
				type: "touch" + type,
				touchPoints: type === "End" ? [] : [p],
			});
		else
			await send("Input.dispatchMouseEvent", {
				type: {
					Start: "mousePressed",
					Move: "mouseMoved",
					End: "mouseReleased",
				}[type],
				button: "left",
				buttons: type === "End" ? 0 : 1,
				clickCount: 1,
				...p,
			});
	};
	const drag = async (n, z) => {
		const a = await point('[data-card="' + n + '"]'),
			b = await point('[data-zone="' + z + '"]');
		await emit("Start", a);
		// Move to the target in steps and come to rest before releasing.
		for (let step = 1; step <= 6; step++) {
			await emit("Move", {
				x: Math.round(a.x + ((b.x - a.x) * step) / 6),
				y: Math.round(a.y + ((b.y - a.y) * step) / 6),
			});
			await pause(25);
		}
		await pause(180);
		await emit("End", b);
		await expectState(
			card.zone === z ? `[data-zone="${z}"].filled` : "#say.hint",
			card.zone === z ? "correct drop" : "wrong drop",
		);
		// The drag handler removes its click guard on the next browser task.
		// Let that task run before dispatching a separate gesture or reset.
		await evaluate("new Promise(resolve => setTimeout(resolve, 0))");
	};
	await send("Emulation.setTouchEmulationEnabled", { enabled: touch });
	await evaluate(
		`document.querySelector('button[data-step="workshop"]').click();document.querySelector('[data-page="1"]').click();
		new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))`,
	);
	await evaluate(
		`document.querySelector("#bench").scrollIntoView({block:"start"});window.gestures.length=0;`,
	);
	await drag(card.id, card.zone === "1" ? "0" : "1");
	await expectState(
		'[data-card="' + card.id + '"][aria-pressed="false"]',
		"after wrong drop",
	);
	const tap = await point('[data-card="' + card.id + '"]');
	assert.equal(
		await evaluate(
			`document.elementFromPoint(${tap.x},${tap.y})?.closest("[data-card]")?.dataset.card`,
		),
		card.id,
		kind + " tap target",
	);
	await emit("Start", tap);
	await pause(45);
	await emit("End", tap);
	await expectState(
		'[data-card="' + card.id + '"][aria-pressed="true"]',
		"next tap",
	);
	await drag(card.id, card.zone);
	assert.equal(
		await evaluate('document.querySelectorAll(".paper-card.placed").length'),
		1,
		kind + " correct drop",
	);
	await send("Emulation.setTouchEmulationEnabled", { enabled: false });
	await evaluate("window.stopLogging()");
}
// Execute every round and every answer in the rendered single file.
function play({ id, rounds, row, tasks }) {
	function checkFeedback(where) {
		const words = document
			.querySelector("main")
			.innerText.trim()
			.split(/\s+/).length;
		if (words > 120)
			throw Error(id + " " + where + " has " + words + " words with feedback");
	}
	const get = (s) => {
		const el = document.querySelector(s);
		if (!el) throw Error(id + " missing " + s);
		return el;
	};
	const click = (s) => get(s).click();
	const expect = (value, message) => {
		if (!value) throw Error(id + " " + message);
	};
	const feedback = () => get("#say p").textContent.replace(/\s+/g, " ").trim();
	const expected = (s) => s.replace(/\*/g, "").replace(/\s+/g, " ").trim();
	const tab = (name) => click('[data-step="' + name + '"]');
	const page = (n) => click('#step [data-page="' + n + '"]');
	const marked = (n) =>
		get('#step [data-page="' + n + '"]').classList.contains("on");
	const wrong = () =>
		expect(get("#say").classList.contains("hint"), "wrong answer not caught");
	const right = () =>
		expect(get("#say").classList.contains("good"), "correct answer rejected");
	tab("workshop");
	for (const [n, r] of rounds.entries()) {
		page(n);
		expect(!marked(n), "goal at start");
		if (r.kind === "spot") {
			const hit = (key) =>
				get('[data-spot="' + key + '"]').dispatchEvent(
					new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
				);
			hit(r.targets.find((t) => t.id !== r.calls[0].target).id);
			wrong();
			for (const c of r.calls) hit(c.target);
		} else if (r.kind === "place") {
			const first = r.cards[0];
			click(".next-card");
			expect(get("[data-card]").dataset.card !== first.id, "deck did not move");
			for (const [j] of r.cards.entries()) {
				const current = get("[data-card]").dataset.card;
				const c = r.cards.find((c) => c.id === current);
				click("[data-card]");
				if (!j) {
					click(
						'[data-zone="' + r.zones.find((z) => z.id !== c.zone).id + '"]',
					);
					wrong();
				}
				click('[data-zone="' + c.zone + '"]');
			}
			expect(!document.querySelector("[data-card]"), "unfinished deck");
		} else {
			const mark = (i) => click('[data-segment="' + i + '"]');
			mark(r.segments.findIndex((s) => !s.target));
			wrong();
			r.segments.forEach((s, i) => {
				if (s.target) mark(i);
			});
		}
		expect(marked(n), "missing goal " + n);
		checkFeedback("goal " + n);
	}
	tab("practice");
	for (const [n, task] of row.entries()) {
		page(n);
		expect(!marked(n), "already solved " + n);
		expect(Boolean(document.querySelector(".tip")) === n < 4, "tip " + n);
		if (n >= 4)
			expect(!get("#step").innerText.includes(task.tip), "early help");
		if (task.kind === "choice") {
			const answer = (s) =>
				[...document.querySelectorAll(".answer")]
					.find((el) => el.dataset.answer === s)
					.click();
			for (const [index, w] of task.wrong.entries()) {
				answer(w);
				wrong();
				expect(!marked(n), "wrong mark " + n);
				checkFeedback("wrong " + n);
				if (n < 4) {
					expect(
						feedback() === expected(task.hints[index]),
						"wrong hint for " + w,
					);
					expect(
						!feedback().includes(expected(task.explain)),
						"premature solution " + n,
					);
				} else
					expect(feedback().includes(expected(task.tip)), "missing bonus help");
			}
			answer(task.answer);
		} else {
			const sequence = (indices) => {
				for (const i of indices) click('[data-segment="' + i + '"]');
				click("#check");
			};
			const indices = task.parts.map((_, i) => i);
			sequence([...indices].reverse());
			wrong();
			page(n);
			sequence(indices);
		}
		right();
		expect(
			feedback().endsWith(expected(task.explain)),
			"wrong explanation " + n,
		);
		expect(marked(n), "correct unmarked " + n);
		checkFeedback("correct " + n);
		if (n === 3)
			expect(
				get("#row-note").innerText.includes("Aufgaben geschafft"),
				"completion before bonus",
			);
	}
	tab("show");
	expect(!!get("#card .exhibit"), "missing print");
	for (const n of [0, 1]) {
		page(n);
		const draft = get("#draft");
		draft.value =
			"\n\n<Beispiel> Dies ist mein eigener Text für " + id + "/" + n;
		draft.dispatchEvent(new Event("input", { bubbles: true }));
		click("#compare");
		expect(
			get(".model-answer .material").textContent.replaceAll("\u00a0", " ") ===
				tasks[n + 1].model,
			"wrong model",
		);
		for (const box of document.querySelectorAll(".criterion")) box.click();
		click("#accept");
		expect(marked(n), "unconfirmed text");
	}
	page(0);
	expect(get("#draft").value.startsWith("\n\n<Beispiel>"), "draft lost");
}
// Include the effective SVG scale, especially on a narrow phone.
async function verifyLabels(id, selector) {
	const stats =
		await evaluate(`[...document.querySelectorAll('${selector}')].map(s=>[...s.querySelectorAll('text')].flatMap(t=>{
 const ctm=t.getScreenCTM();
 if(!ctm || !t.getBoundingClientRect().width)return [];
 const size=parseFloat(getComputedStyle(t).fontSize)*Math.hypot(ctm.a,ctm.b);
 const rect=t.getBoundingClientRect(),frame=s.getBoundingClientRect();
 return size<13.99||rect.left<frame.left-1||rect.right>frame.right+1||rect.bottom>frame.bottom+1||rect.top<frame.top-1 ? [t.textContent] : [];
})).flat()`);
	assert.deepEqual(
		stats,
		[],
		id + " small or clipped labels: " + stats.join(", "),
	);
}
async function checkLessons() {
	const load = async (path) =>
		(
			await runnerImport(join(root, path), {
				root,
				configFile: false,
				logLevel: "error",
			})
		).module;
	const { taskRow } = await load("src/studio/stars.ts");
	const { studioLesson } = await load("src/studio/content/index.ts");
	const resize = async (width) =>
		send("Emulation.setDeviceMetricsOverride", {
			width,
			height: width < 500 ? 760 : 930,
			deviceScaleFactor: 1,
			mobile: width < 500,
		});
	const settled = () =>
		evaluate(
			"new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
		);
	const storage = async (check) => {
		for (let n = 0; n < 100; n++) {
			const saved = await evaluate(
				`JSON.parse(localStorage.getItem("${STORE}")||"null")`,
			);
			if (saved && check(saved)) return;
			await pause(25);
		}
		throw Error("localStorage did not settle");
	};
	const reset = async () => {
		await evaluate(
			'document.querySelector("#reset").click();document.querySelector("#confirm-reset").click()',
		);
		await storage(
			(s) =>
				!s.quizDone.length &&
				!s.goals.length &&
				!s.solved.length &&
				!Object.keys(s.drafts).length,
		);
	};
	await send("Page.navigate", { url: base });
	await pause(350);
	await reset();
	for (const theme of ["light", "dark"]) {
		for (const width of [1280, 320]) {
			await resize(width);
			await evaluate(
				`document.documentElement.dataset.motion="calm";document.documentElement.dataset.theme="${theme}"`,
			);
			for (const [name, selector] of [
				["path", "[data-view=path]"],
				["list", "#all-rooms"],
				["reference", "[data-view=reference]"],
			]) {
				await evaluate(`document.querySelector('${selector}').click()`);
				await settled();
				await checkPageWidth(width, name);
				await shot(theme + "-" + width + "-" + name);
			}
		}
	}
	await resize(1280);
	await evaluate('document.documentElement.dataset.theme="light"');
	let models = 0,
		figures = 0;
	const readings = [];
	for (const [i, l] of lessons.entries()) {
		const { id, title, tasks } = l;
		const { rounds } = studioLesson(id);
		await go(base + "#lesson=" + id + "&level=2", title);
		assert.equal(
			await evaluate('document.querySelector("#storage-warning").hidden'),
			true,
		);
		for (let n = 0; n < 3; n++) {
			const look = await evaluate(
				`document.querySelector('[data-try="${n}"]').click();[document.querySelector(".scene").outerHTML, document.querySelector("#caption").innerText]`,
			);
			assert.ok(look[1].length > 10);
			assert.ok(look[0].includes('data-when="' + (n + 1) + '" data-on'));
			await shot("look-" + id + "-" + n);
		}
		await evaluate(
			`document.querySelector("[data-step=understand]").click();document.querySelector(".plates").open=true`,
		);
		await settled();
		const checks = await evaluate(
			`[...document.querySelectorAll(".plates svg")].map(s=>[...s.querySelectorAll("text")].map(t=>[t.textContent,parseFloat(getComputedStyle(t).fontSize)*Math.hypot(t.getScreenCTM().a,t.getScreenCTM().b)]).filter(a=>a[1]<13.95))`,
		);
		figures += checks.length;
		for (const tiny of checks) if (tiny.length) readings.push({ id, tiny });
		assert.equal(checks.length, l.figures.length);
		await shot("plates-" + id);
		await resize(320);
		await checkPageWidth(320, id + " field book");
		await verifyLabels(id, ".plates svg");
		await resize(1280);
		await evaluate(
			`document.querySelector(".plates").open=false;document.querySelector(".full").open=true`,
		);
		const reading = await evaluate(
			'document.querySelector(".full").textContent.replaceAll("\\u00a0"," ")',
		);
		for (const p of [l.intro, ...l.paragraphs])
			assert.ok(reading.includes(p), id + " full text");
		await shot("reading-" + id);
		if (l.lab) {
			models++;
			await evaluate(
				'document.querySelector(".full").open=false;document.querySelector(".model").open=true',
			);
			await settled();
			await shot("model-" + id);
			const result = await evaluate(`(()=>{
    const stage=document.querySelector(".lab-stage"),was=stage.innerHTML;
    const range=document.querySelector("[data-lab-range]");
    if(range){
     range.value=range.value===range.min?range.max:range.min;range.dispatchEvent(new Event("input",{bubbles:true}));
    }if(was===stage.innerHTML)document.querySelector('[data-lab-check],[data-lab-set]:not([aria-pressed=true])')?.click();
    return [was!==stage.innerHTML,document.querySelector(".lab-readout").innerText];
   })()`);
			assert.ok(result[0] && result[1].length, id + " model control");
			await shot("changed-" + id);
			await resize(320);
			await checkPageWidth(320, id + " lab");
			await verifyLabels(id, ".lab-stage svg");
			await resize(1280);
		}
		await evaluate(
			`(${play})(${JSON.stringify({ id, rounds, row: taskRow(l), tasks })})`,
		);
		await storage(
			(s) =>
				s.writingDone.includes(id + ":2") &&
				s.goals.length === 3 * (i + 1) &&
				s.solved.length === 5 * (i + 1) &&
				s.quizDone.includes(id),
		);
	}
	assert.deepEqual(readings, []);
	await evaluate('document.querySelector("#back").click()');
	assert.equal(
		await evaluate('document.querySelectorAll(".album .exhibit").length'),
		lessons.length,
	);
	await shot("complete");
	await reset();
	const { id, title } = lessons[0],
		next = lessons[1].id;
	const old = {
		level: 2,
		activeLessonId: id,
		workshopDone: [id, next],
		quizDone: [id, next],
		writingDone: [id + ":1", next + ":2"],
		drafts: {
			[id + ":1"]: "\n\nHier ist der verglichene Text.",
			[id + ":2"]: "\n\n<Extra> mit einer Leerzeile.",
			[next + ":2"]: "Bisher nur den zweiten Text verglichen.",
		},
	};
	await evaluate(
		`localStorage.setItem("${STORE}",${JSON.stringify(JSON.stringify(old))})`,
	);
	await send("Page.reload");
	await pause(400);
	await go(base + "#lesson=" + id + "&level=1", title);
	assert.equal(
		await evaluate('document.querySelector(".progress-strip label").innerText'),
		"1 von 44 Lektionen geschafft",
	);
	for (let n = 0; n < 2; n++) {
		assert.equal(
			await evaluate(
				`document.querySelector("[data-step=show]").click();document.querySelector('[data-page="${n}"]').click();document.querySelector("#draft").value`,
			),
			old.drafts[id + ":" + (n + 1)],
		);
	}
	await go(base + "#lesson=" + next + "&level=2", lessons[1].title);
	for (let n = 4; n <= 5; n++) {
		const task = taskRow(lessons[1])[n];
		await evaluate(
			`document.querySelector("[data-step=practice]").click();document.querySelector('[data-page="${n}"]').click();[...document.querySelectorAll(".answer")].find(b=>b.dataset.answer===${JSON.stringify(task.answer)}).click()`,
		);
	}
	await storage((s) => s.solved.length === 2);
	assert.equal(
		await evaluate('document.querySelector(".progress-strip label").innerText'),
		"1 von 44 Lektionen geschafft",
	);
	await reset();
	for (const [kind, width] of [
		["mouse", 1280],
		["touch", 1280],
		["touch", 390],
	]) {
		await resize(width);
		const sample = lessons[1];
		await go(base + "#lesson=" + sample.id, sample.title);
		await pointerTest(kind, width, studioLesson(sample.id).rounds[1].cards[0]);
		await reset();
	}
	report.push({
		lessons: lessons.length,
		tasks: lessons.length * 6,
		rounds: lessons.length * 3,
		texts: lessons.length * 2,
		figures,
		models,
		legacy: true,
		gestures: 3,
	});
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
	await send("Page.bringToFront");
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
		await checkLessons();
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
			const legacy = await evaluate('!!document.querySelector("#level")');
			const steps = legacy
				? ["legacy"]
				: ["discover", "understand", "workshop", "practice", "show"];
			for (const step of steps) {
				if (!legacy)
					await evaluate(
						`document.querySelector('[data-step="${step}"]').click()`,
					);
				const pages = await evaluate(
					'document.querySelectorAll("#step [data-page]").length || 1',
				);
				for (let page = 0; page < pages; page++) {
					if (pages > 1)
						await evaluate(
							'document.querySelectorAll("#step [data-page]")[' +
								page +
								"].click()",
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
					await evaluate(
						'document.querySelector("[data-step=discover]").click()',
					);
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
		e.getBoundingClientRect().width > 0 &&
		e.checkVisibility({ opacityProperty: true });
	const first = [
		...step.querySelectorAll(
			"button:not([data-view],#back,[data-page]),input,select:not(#level),[role=button],textarea",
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
		if (
			!node.textContent.trim() ||
			e.closest("script,style,select,svg") ||
			!visible(e)
		)
			continue;
		const n = node.textContent.trim().split(/\s+/).length;
		words += n;
		if (
			first &&
			node.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING
		)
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
			!!step.querySelector("svg") &&
			!!step.querySelector("svg.scene,[data-lab]"),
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
