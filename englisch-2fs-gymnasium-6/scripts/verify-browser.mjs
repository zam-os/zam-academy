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
const STORE = "englisch_2fs_gym6_academy_progress_v1";
const out =
	process.env.BROWSER_QA_DIR ??
	mkdtempSync(join(tmpdir(), "zam-englisch-2fs-gym6-qa-"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zam-englisch-2fs-gym6-profile-"));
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
/** What stands on the page, with the no-break spaces read as spaces. */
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
const lessons = curriculum.LESSONS;
const base = pathToFileURL(
	process.env.BROWSER_QA_FILE ?? join(root, "dist/index.html"),
).href;
const report = [];
/** Exercises the DOM, not the checking functions imported by the app. */
function exercise(l) {
	const one = (s) => document.querySelector(s);
	const all = (s) => [...document.querySelectorAll(s)];
	const check = (ok, msg) => {
		if (!ok) throw Error(l.id + " " + msg);
	};
	const click = (s) => {
		check(one(s), s);
		one(s).click();
	};
	const page = (i) => click('#step [data-page="' + i + '"]');
	const step = (id) => click('button[data-step="' + id + '"]');
	const good = () => check(one("#say.good"), "no positive feedback");
	const hint = () =>
		check(one("#say.hint"), "no feedback after a wrong answer");
	const finished = () => Boolean(one("#finished").textContent);
	check(!one("#level"), "level selector");
	step("understand");
	for (let i = 0; i < 3; i++) {
		page(i);
		check(
			one("#step").innerText.includes(l.studio.frames[i].label),
			"piece " + i,
		);
	}
	page(3);
	check(one(".memo-card"), "memo");
	click(".story summary");
	check(
		one(".story")
			.innerText.replaceAll(" ", " ")
			.includes(
				l.paragraphs[0].replaceAll("*", "").replaceAll(" ", " ").slice(0, 25),
			),
		"missing long text",
	);
	check(
		one(".story .explorer")?.checkVisibility(),
		"missing interactive reading material",
	);
	step("workshop");
	page(0);
	click('[data-card="1"]');
	click('[data-zone="0"]');
	hint();
	for (let i = 0; i < 3; i++) {
		click('[data-card="' + i + '"]');
		click('[data-zone="' + i + '"]');
		good();
	}
	page(1);
	const targets = l.studio.mark.targets;
	for (const i of l.studio.mark.segments.keys())
		if (!targets.includes(i)) {
			click('[data-segment="' + i + '"]');
			hint();
		}
	for (const i of targets) {
		click('[data-segment="' + i + '"]');
		good();
	}
	page(2);
	if (l.studio.talk.excerpt)
		check(
			one(".bench .excerpt")?.textContent === l.studio.talk.excerpt,
			"missing conversation context",
		);
	for (const b of all("[data-reply]"))
		if (b.dataset.reply !== "0") {
			b.click();
			hint();
		}
	click('[data-reply="0"]');
	good();
	check(one("#stars .on"), "no workshop star");
	step("practice");
	const tasks = [l.quiz, ...l.practice, ...l.bonus];
	const run = (i) => {
		page(i);
		const t = tasks[i];
		const prompt = one(".question").textContent;
		check(
			prompt.replaceAll(" ", " ") ===
				t.question.replaceAll("*", "").replaceAll(" ", " "),
			"wrong prompt " + i,
		);
		if (t.excerpt)
			check(
				one(".excerpt span[lang=en]")?.textContent === t.excerpt,
				"missing task context " + i,
			);
		check(Boolean(one(".tip")) === i < 4, "tip " + i);
		check(!one("#say").textContent, "premature help");
		if ("answers" in t) {
			const type = (value) => {
				one("#short").value = value;
				one("#typed").requestSubmit();
			};
			type("zzz");
			hint();
			for (const a of t.answers) {
				type(a.replace(/^~/, "").replaceAll("'", "’"));
				good();
			}
		} else {
			const buttons = all("[data-answer]");
			check(buttons.length === 3, "options");
			for (const w of t.wrong) {
				buttons.find((b) => b.dataset.answer === w).click();
				hint();
			}
			buttons.find((b) => b.dataset.answer === t.answer).click();
			good();
		}
		check(one('#step [data-page="' + i + '"].on'), "page not marked " + i);
	};
	for (const i of [0, 1, 2, 4, 5]) run(i);
	check(!finished(), "bonus completed a partial lesson");
	run(3);
	check(finished() === !l.listening, "wrong listening gate");
	if (l.listening) {
		step("understand");
		page(0);
		click("#partner-listened");
		check(finished(), "no credit for partner");
		click("#partner-listened");
		check(!finished(), "withdrawal");
		click("#partner-listened");
	}
	step("show");
	for (let i = 0; i < 2; i++) {
		page(i);
		const suffix = i ? "-2" : "";
		check(
			one(".task-prompt").textContent.replaceAll(" ", " ") ===
				l.tasks[i + 1].prompt.replaceAll("*", "").replaceAll(" ", " "),
			"writing prompt",
		);
		if (l.id === "e6s-north-america" && !i)
			check(one(".frame .explorer svg")?.checkVisibility(), "missing map");
		if (
			l.id === "e6s-listening" ||
			l.id === "e6s-reading" ||
			(!i &&
				["e6s-sounds", "e6s-rhyme", "e6s-writing", "e6s-mediation"].includes(
					l.id,
				))
		)
			check(
				one(".frame .excerpt")?.checkVisibility() &&
					one(".story .material").textContent === l.material,
				"missing writing context",
			);
		const text = one("textarea");
		const value = "\n\nMy text <b> & my words for " + l.id + " " + i;
		text.value = value;
		text.dispatchEvent(new Event("input"));
		page(1 - i);
		page(i);
		check(one("textarea").value === value, "draft changed");
		click("#compare" + suffix);
		check(one(".model-answer p").textContent === l.tasks[i + 1].model, "model");
		for (const c of all(".criterion")) c.click();
		click("#accept" + suffix);
		check(
			one("#writing-status" + suffix).textContent.includes("✓"),
			"comparison",
		);
	}
	check(finished() && one(".postcard"), "no postcard");
	return tasks.length;
}

async function pointerTest(kind, width) {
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
			n === z ? `[data-zone="${z}"].filled` : "#say.hint",
			n === z ? "correct drop" : "wrong drop",
		);
		// The drag handler removes its click guard on the next browser task.
		// Let that task run before dispatching a separate gesture or reset.
		await evaluate("new Promise(resolve => setTimeout(resolve, 0))");
	};
	await send("Emulation.setTouchEmulationEnabled", { enabled: touch });
	await evaluate(
		`document.querySelector('button[data-step="workshop"]').click();document.querySelector('[data-page="0"]').click();
		new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))`,
	);
	await evaluate("window.gestures.length = 0");
	await drag(0, 1);
	await expectState(
		'[data-card="0"][aria-pressed="false"]',
		"after wrong drop",
	);
	const tap = await point('[data-card="0"]');
	assert.equal(
		await evaluate(
			`document.elementFromPoint(${tap.x},${tap.y})?.closest("[data-card]")?.dataset.card`,
		),
		"0",
		kind + " tap target",
	);
	await emit("Start", tap);
	await pause(45);
	await emit("End", tap);
	await expectState('[data-card="0"][aria-pressed="true"]', "next tap");
	await drag(0, 0);
	assert.equal(
		await evaluate('document.querySelectorAll("[data-card]").length'),
		2,
		kind + " correct drop",
	);
	await send("Emulation.setTouchEmulationEnabled", { enabled: false });
	await evaluate("window.stopLogging()");
}
// Exercise each of the retained diagrams independently of the three rounds.
// Use the rendered controls, including every legal position of both dials.
function explore(index) {
	const root = document.querySelector(".explorer");
	const one = (s) => root.querySelector(s);
	const all = (s) => [...root.querySelectorAll(s)];
	const set = (el, value) => {
		el.value = value;
		el.dispatchEvent(new Event(el.matches("select") ? "change" : "input"));
	};
	const keys = all("[data-focus-key]");
	const transform = one("[data-transform]");
	const clock = one("#clock-hour");
	const day = one("#date-day");
	const items = all("[data-shop-qty]");
	if (keys.length) {
		const button = keys[index];
		button.click();
		if (
			button.getAttribute("aria-pressed") !== "true" ||
			one("[data-focus-readout]").textContent !== button.dataset.note
		)
			throw Error("focus feedback");
		if (
			one(".pairs-row") &&
			!all(".pairs-row[data-focus-item]").some(
				(row) =>
					row.dataset.dim !== "true" &&
					row.firstElementChild.textContent === button.dataset.focusKey,
			)
		)
			throw Error("highlighted pair");
		if (index === 0 && one("[data-calendar-shift]")) {
			const label = one("[data-calendar-year]");
			const year = +label.textContent;
			one('[data-calendar-shift="1"]').click();
			if (+label.textContent !== year + 1) throw Error("calendar");
			one('[data-calendar-shift="-1"]').click();
		}
	} else if (transform) {
		set(transform, index);
		if (
			one(".transform-in").textContent !==
			transform.selectedOptions[0].textContent
		)
			throw Error("word machine");
	} else if (clock) {
		const h = Math.floor(index / 12),
			m = (index % 12) * 5;
		set(clock, h);
		set(one("#clock-minute"), m);
		const two = (n) => String(n).padStart(2, "0");
		if (
			!one("#clock-readout").textContent.startsWith(two(h) + ":" + two(m)) ||
			!one("#minute-hand")
				.getAttribute("transform")
				.startsWith("rotate(" + m * 6 + " ")
		)
			throw Error("clock");
	} else if (day) {
		const m = Math.floor(index / 31);
		set(one("#date-month"), m);
		set(day, (index % 31) + 1);
		const d = Math.min((index % 31) + 1, new Date(2024, m + 1, 0).getDate());
		if (
			+day.value !== d ||
			!one("[data-date-written]").textContent.includes(
				one("[data-date-day]").textContent +
					" " +
					one("[data-date-month]").textContent,
			)
		)
			throw Error("date");
	} else if (items.length) {
		items.forEach((e, i) =>
			set(
				e,
				index === 0
					? 0
					: index === 1
						? [1, 2, 0, 0, 0][i]
						: index === 2
							? 3
							: i === 2
								? 1
								: 0,
			),
		);
		set(one("[data-shop-note]"), index === 2 ? 500 : 2000);
		if (index === 1 && !one("[data-shop-total]").textContent.includes("14"))
			throw Error("shop");
	} else throw Error("missing controls");
	const small = all("svg text").filter(
		(el) =>
			el.checkVisibility() &&
			el.getBoundingClientRect().width &&
			parseFloat(getComputedStyle(el).fontSize) *
				Math.abs(el.getScreenCTM().a) <
				13.95,
	);
	if (small.length)
		throw Error("small labels: " + small.map((x) => x.textContent).join(", "));
	if (/NaN|undefined/.test(root.innerText)) throw Error("bad readout");
	return (
		keys.length || transform?.options.length || (clock ? 288 : day ? 372 : 4)
	);
}
let states = 0;
async function checkExplorer(l) {
	await evaluate('document.querySelector(".explorer summary").click()');
	for (const width of [320, 1280]) {
		await send("Emulation.setDeviceMetricsOverride", {
			width,
			height: 900,
			deviceScaleFactor: 1,
			mobile: width < 500,
		});
		await evaluate(
			`document.documentElement.dataset.theme="${width === 320 ? "dark" : "light"}"`,
		);
		await checkPageWidth(width, l.id + " explorer");
		if (width === 1280)
			await evaluate('document.querySelector(".explorer .zoom")?.click()');
		let length = 1;
		for (let i = 0; i < length; i++) {
			try {
				length = await evaluate("(" + explore + ")(" + i + ")");
			} catch (e) {
				throw Error(l.id + " " + i + " " + e.message);
			}
			if (width === 1280) states++;
			if (i === 0 || width === 1280) {
				const clip = await evaluate(
					`(()=>{ const box=document.querySelector(".explorer").getBoundingClientRect();return {x:Math.max(0,box.left+scrollX),y:box.top+scrollY,width:box.width,height:box.height,scale:1}})()`,
				);
				const { data } = await send("Page.captureScreenshot", {
					format: "jpeg",
					quality: 75,
					captureBeyondViewport: true,
					clip,
				});
				writeFileSync(
					`${out}/extra-${width}-${l.id}-${i}.jpg`,
					Buffer.from(data, "base64"),
				);
			}
			if (width === 320) break;
		}
	}
	await evaluate(
		'document.querySelector("button[data-step=understand]").click();document.querySelector(".story summary").click()',
	);
	for (const width of [320, 1280]) {
		await send("Emulation.setDeviceMetricsOverride", {
			width,
			height: 900,
			deviceScaleFactor: 1,
			mobile: width < 500,
		});
		await checkPageWidth(width, l.id + " reading");
		await shot("reading-" + width + "-" + l.id);
	}
}

async function checkLessons() {
	await send("Page.navigate", { url: base });
	await pause(300);
	await evaluate("document.documentElement.dataset.motion='calm'");
	for (const theme of ["light", "dark"]) {
		await evaluate(`document.documentElement.dataset.theme='${theme}'`);
		for (const width of [320, 1280]) {
			await send("Emulation.setDeviceMetricsOverride", {
				width,
				height: 900,
				deviceScaleFactor: 1,
				mobile: width < 500,
			});
			for (const v of ["path", "reference"]) {
				await evaluate(`document.querySelector('[data-view="${v}"]').click()`);
				await checkPageWidth(width, theme + " " + v);
				await shot(theme + "-" + width + "-" + v);
			}
			await evaluate(
				`document.querySelector('[data-view="path"]').click();document.querySelector("#all-rooms").click()`,
			);
			assert.equal(
				await evaluate("document.querySelectorAll('.lesson-link').length"),
				lessons.length,
			);
			await checkPageWidth(width, theme + " lesson list");
			await shot(theme + "-" + width + "-list");
		}
	}
	const desktop = {
		width: 1280,
		height: 900,
		deviceScaleFactor: 1,
		mobile: false,
	};
	const gestures = [
		["mouse", desktop],
		["touch", desktop],
		["touch", { ...desktop, width: 390, mobile: true }],
	];
	for (const [i, [kind, viewport]] of gestures.entries()) {
		const l = lessons[i];
		await send("Emulation.setDeviceMetricsOverride", viewport);
		await go(base + "#lesson=" + l.id, l.title);
		await pointerTest(kind, viewport.width);
	}
	await send("Emulation.setDeviceMetricsOverride", desktop);
	// Start each functional run without marks from sibling audits.
	await evaluate(
		'document.querySelector("#reset").click();document.querySelector("#confirm-reset").click()',
	);
	let tasks = 0,
		looks = 0;
	for (const l of lessons) {
		for (const level of [1, 2]) {
			await go(base + "#lesson=" + l.id + "&level=" + level, l.title);
			assert.equal(
				await evaluate("document.querySelector('#step').dataset.step"),
				"discover",
			);
		}
		for (let i = 0; i < 3; i++) {
			const term = await evaluate(
				`(()=>{const el=document.querySelector('[data-find="${i}"]');el.focus();el.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));return document.querySelector('#caption b')?.textContent})()`,
			);
			assert.equal(term, l.studio.frames[i].term);
			assert.equal(
				await evaluate(
					'document.querySelector("#caption").textContent.startsWith("Gefunden!")',
				),
				l.studio.frames[i].icon === l.studio.find.icon,
			);
			await shot("look-" + l.id + "-" + i);
			looks++;
		}
		await checkExplorer(l);
		tasks += await evaluate("(" + exercise + ")(" + JSON.stringify(l) + ")");
	}
	assert.equal(tasks, lessons.length * 6);
	await evaluate('document.querySelector("#home").click()');
	assert.equal(
		await evaluate('document.querySelectorAll(".album .postcard").length'),
		lessons.length,
	);
	// The strip renders off-screen cards lazily. Scroll by three cards
	// and verify their bounds before taking each picture.
	await evaluate(
		'document.querySelector(".album").scrollIntoView({block:"center",behavior:"instant"})',
	);
	for (let i = 0; i < lessons.length; i += 3) {
		const shown = await evaluate(`(async()=>{
 const strip=document.querySelector(".album-strip");
 const cards=Array.from(strip.querySelectorAll(".postcard")).slice(${i},${i}+3);
 const bounds=strip.getBoundingClientRect();
 const delta=cards[0].getBoundingClientRect().left-bounds.left;
 strip.scrollTo({left:strip.scrollLeft+delta,behavior:"instant"});
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 return cards.map(c=>[c.getBoundingClientRect().left,c.getBoundingClientRect().right,bounds.left,bounds.right]);
 })()`);
		for (const [x, y, a, b] of shown)
			assert.ok(
				x >= a - 2 && y <= b + 2,
				"Postcard group " + i + " " + JSON.stringify(shown),
			);
		// Keep the viewport fixed. Full-page capture resizes it and can
		// re-snap a horizontally scrolling strip to a different card.
		const { data } = await send("Page.captureScreenshot", {
			format: "jpeg",
			quality: 75,
		});
		writeFileSync(
			join(out, (i === 0 ? "album" : "album-" + i) + ".jpg"),
			Buffer.from(data, "base64"),
		);
	}
	const id = lessons[0].id,
		half = lessons[4].id;
	const old = {
		level: 2,
		quizDone: [id, half],
		practiceDone: [id, half],
		workshopDone: [id, half],
		writingDone: [id + ":1"],
		drafts: {
			[id + ":1"]: "\n\nA complete text saved in the old app.",
			[id + ":2"]: "\nMy extra text.",
		},
		listening: { [half]: { partner: true, synthetic: false } },
	};
	await evaluate(
		`localStorage.setItem("${STORE}",${JSON.stringify(JSON.stringify(old))})`,
	);
	await send("Page.reload");
	await pause(300);
	await go(base + "#lesson=" + half + "&level=2", lessons[4].title);
	assert.equal(
		await evaluate("!!document.querySelector('#finished').textContent"),
		false,
	);
	await evaluate(
		`document.querySelector('button[data-step="practice"]').click()`,
	);
	assert.deepEqual(
		await evaluate(
			`Array.from(document.querySelectorAll('#step [data-page]'),b=>b.classList.contains('on'))`,
		),
		[true, true, true, false, false, false],
	);
	await go(base + "#lesson=" + id + "&level=2", lessons[0].title);
	assert.equal(
		await evaluate("!!document.querySelector('#finished').textContent"),
		true,
	);
	await evaluate(`document.querySelector('button[data-step="show"]').click()`);
	assert.equal(
		await evaluate("document.querySelector('#draft').value"),
		old.drafts[id + ":1"],
	);
	await evaluate("document.querySelector('[data-page=\"1\"]').click()");
	assert.equal(
		await evaluate("document.querySelector('#draft-2').value"),
		old.drafts[id + ":2"],
	);
	await evaluate(
		'document.querySelector("#reset").click();document.querySelector("#confirm-reset").click()',
	);
	assert.deepEqual(
		await evaluate(`JSON.parse(localStorage.getItem("${STORE}")).drafts`),
		{},
	);
	report.push({
		tasks,
		looks,
		explorerStates: states,
		rounds: lessons.length * 3,
		writers: lessons.length * 2,
		legacyLinks: lessons.length * 2,
		drag: gestures.map(([kind, viewport]) => `${kind} ${viewport.width}px`),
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
			"button:not(.hear,#back,[data-page]),input,select:not(#level),[role=button],textarea",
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
		picture: !!step.querySelector("svg:not(.hear svg)"),
		interactive:
			!!step.querySelector("svg:not(.hear svg)") &&
			!!step.querySelector(
				"svg.scene,[data-focus-root],[data-transform],#clock-hour,[data-date-day],[data-shop-qty]",
			),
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
