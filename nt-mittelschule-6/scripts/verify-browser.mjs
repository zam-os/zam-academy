// Opens the built single-file app in headless Chrome with an empty profile and
// runs positions, studio and lessons checks (including solving all 228 tasks
// wrong + right, mouse & touch drag + wrong touch drop + immediate tap, legacy
// storage migration, &level=2 deep links, and zero external requests).
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { auditPositions, auditStudio } from "./audit-studio.mjs";
import { loadLessons } from "./load-lessons.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { LESSONS: lessons, STAGES } = await loadLessons();
const STORE = "nt_ms6_academy_progress_v1";
const LEGACY_STORE = "chemie_ms6_academy_progress_v1";
const out =
	process.env.BROWSER_QA_DIR ?? mkdtempSync(join(tmpdir(), "zam-nt-ms6-qa-"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zam-nt-ms6-profile-"));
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
const plain = (text) =>
	text
		.replace(/<[^>]+>/g, "")
		.replaceAll("\u00a0", " ")
		.replaceAll("\u00ad", "")
		.replace(/&shy;/g, "")
		.replace(/\s+/g, " ")
		.trim();
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function go(url, title) {
	await send("Page.navigate", { url });
	for (let i = 0; i < 120; i++) {
		if (
			await evaluate(
				`document.querySelector('main h1')?.textContent.replaceAll('\u00a0',' ').replaceAll('\u00ad','').trim()===${JSON.stringify(title)}`,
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
		quality: 68,
		captureBeyondViewport: true,
		clip: {
			x: 0,
			y: 0,
			width: await evaluate("innerWidth"),
			height,
			scale: 1,
		},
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

const part = process.env.BROWSER_QA_PART ?? "all";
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
		height: 900,
		deviceScaleFactor: 1,
		mobile: false,
	});

	if (part === "all" || part === "positions") {
		await send("Page.navigate", { url: base });
		await pause(250);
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
			height: 900,
			deviceScaleFactor: 1,
			mobile: false,
		});
		const themeColours = {};
		for (const theme of ["light", "dark"]) {
			await send("Page.navigate", { url: base });
			await pause(150);
			await evaluate(
				`document.documentElement.dataset.theme=${JSON.stringify(theme)}`,
			);
			await evaluate(`document.querySelector('#all-rooms')?.click()`);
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

			await go(`${base}#view=reference`, "Merksätze & Praxis");
			assert.equal(
				await evaluate(`document.querySelectorAll('main details').length`),
				STAGES.length,
			);
			await shot(`${theme}-reference`);
		}

		assert.notDeepEqual(themeColours.light, themeColours.dark);
		await send("Page.navigate", { url: base });
		await pause(120);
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

		// Verify legacy chemie_ms6 migration in real browser storage.
		await evaluate(`(() => {
			localStorage.clear();
			localStorage.setItem(${JSON.stringify(LEGACY_STORE)}, JSON.stringify({
				resetAt: 0,
				activeLessonId: 'c6-molekuele',
				level: 2,
				quizDone: ['c6-forschen'],
				workshopDone: ['c6-forschen'],
				writingDone: ['c6-forschen:1', 'c6-forschen:2'],
				drafts: {
					'c6-forschen:1': 'Bei 60 °C löst sich das Salz in 40 s, deutlich schneller als bei 20 °C.',
					'c6-forschen:2': 'Temperatur und Rühren wurden zugleich geändert, deshalb war der Vergleich unfair.'
				}
			}));
		})()`);
		await send("Page.navigate", { url: base });
		await pause(200);
		const migrated = await evaluate(
			`({ tray: document.querySelector('.tray')?.textContent?.trim(), hasAlbum: !!document.querySelector('.album .exhibit') })`,
		);
		assert.equal(migrated.tray, "1 von 38 Versuchen auf dem Tisch");
		assert.equal(migrated.hasAlbum, true);
		await shot("light-with-exhibit");

		// Capture critical secondary states (female/male organ schematics, placenta,
		// electrolysis atom balance, inquiry chart, and bonus diagrams) for visual QA.
		await evaluate("document.documentElement.dataset.motion='calm'");
		await go(
			`${base}#lesson=nt6-geschlechtsorgane&step=understand`,
			lessons[23].title,
		);
		await shot("state-organs-female");
		await evaluate(`document.querySelector('[data-page="1"]')?.click()`);
		await pause(40);
		await shot("state-organs-male");
		await evaluate(`document.querySelector('[data-page="2"]')?.click()`);
		await pause(40);
		await shot("state-organs-gametes");
		await go(
			`${base}#lesson=nt6-schwangerschaft&step=understand`,
			lessons[25].title,
		);
		await evaluate(`document.querySelector('[data-page="1"]')?.click()`);
		await pause(40);
		await shot("state-pregnancy-placenta");
		await go(
			`${base}#lesson=c6-wasserzerlegung&step=understand`,
			lessons[10].title,
		);
		await evaluate(`document.querySelector('[data-page="2"]')?.click()`);
		await pause(40);
		await shot("state-electrolysis-atoms");
		await go(`${base}#lesson=c6-forschen&step=understand`, lessons[0].title);
		await evaluate(`document.querySelector('[data-page="2"]')?.click()`);
		await pause(40);
		await shot("state-inquiry-chart");
		await go(`${base}#lesson=nt6-weg-zeit&step=practice`, lessons[34].title);
		await evaluate(`document.querySelector('[data-page="4"]')?.click()`);
		await pause(40);
		await shot("state-bonus-graph");
		await go(`${base}#lesson=nt6-anhalteweg&step=practice`, lessons[35].title);
		await evaluate(`document.querySelector('[data-page="4"]')?.click()`);
		await pause(40);
		await shot("state-bonus-stop");

		// Legacy &level=2 link, 6-task row tips (4 guided with tip, 2 bonus without tip),
		// leading-newline textarea preservation, and reload persistence.
		const target = lessons[9]; // c6-molekuele
		await evaluate("localStorage.clear()");
		await go(
			`${base}#lesson=${target.id}&level=2&step=practice`,
			target.title,
		);
		const row = await evaluate(
			`[0,1,2,3,4,5].map(i=>{const b=document.querySelectorAll('.dots [data-page]')[i];b.click();return [i,!!document.querySelector('#step .tip')]})`,
		);
		assert.deepEqual(row, [
			[0, true],
			[1, true],
			[2, true],
			[3, true],
			[4, false],
			[5, false],
		]);

		await go(`${base}#lesson=${target.id}&step=show`, target.title);
		const draftVal = `\n${target.tasks[1].model}`;
		await evaluate(`(() => {
			const d = document.querySelector('#draft');
			d.value = ${JSON.stringify(draftVal)};
			d.dispatchEvent(new Event('input', { bubbles: true }));
			document.querySelector('#compare').click();
			document.querySelectorAll('.criterion').forEach(x => { x.checked = true; x.dispatchEvent(new Event('change')); });
			document.querySelector('#accept').click();
		})()`);
		await pause(120);
		await send("Page.reload");
		await pause(220);
		assert.equal(
			await evaluate("document.querySelector('#draft').value"),
			draftVal,
		);
		const stored = await evaluate(
			`JSON.parse(localStorage.getItem(${JSON.stringify(STORE)}))`,
		);
		assert.ok(stored.writingDone.includes(`${target.id}:1`));

		// Mobile 375x700 layout + ZAM dialog check.
		await send("Emulation.setDeviceMetricsOverride", {
			width: 375,
			height: 700,
			deviceScaleFactor: 1,
			mobile: true,
		});
		await send("Page.navigate", { url: base });
		await pause(150);
		assert.equal(
			await evaluate(`document.documentElement.scrollWidth>innerWidth`),
			false,
		);
		await shot("mobile-path");
		await go(`${base}#lesson=${target.id}&step=discover`, target.title);
		assert.equal(
			await evaluate(`document.documentElement.scrollWidth>innerWidth`),
			false,
		);
		await shot("mobile-lesson");
		await evaluate(`document.querySelector('#zam').click()`);
		assert.equal(await evaluate(`document.querySelector('#dialog').open`), true);
		await shot("mobile-dialog");
		await evaluate(`document.querySelector('#dialog').close()`);

		// Mouse AND touch drag test on workshop place round: right drop, wrong touch drop,
		// then immediate tap (verifying fixed drag.ts never swallows next tap!).
		await send("Emulation.setDeviceMetricsOverride", {
			width: 1280,
			height: 900,
			deviceScaleFactor: 1,
			mobile: false,
		});
		await evaluate(
			"localStorage.clear(); document.documentElement.dataset.theme='light'; document.documentElement.dataset.motion='calm'",
		);
		await go(`${base}#lesson=c6-forschen&step=workshop`, lessons[0].title);
		await evaluate(`(async () => {
			document.querySelector('[data-page="0"]')?.click();
			await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
		})()`);
		const dragCoords = () =>
			evaluate(`(() => {
				const card = document.querySelector('[data-card]');
				const zones = [...document.querySelectorAll('[data-zone]')];
				card.scrollIntoView({ block: 'center', behavior: 'instant' });
				const cr = card.getBoundingClientRect();
				return {
					id: card.dataset.card,
					text: card.textContent.trim(),
					cx: cr.left + cr.width / 2,
					cy: cr.top + cr.height / 2,
					zones: zones.map(z => {
						const r = z.getBoundingClientRect();
						return { id: z.dataset.zone, x: r.left + r.width / 2, y: r.top + r.height / 2 };
					}),
				};
			})()`);
		// Wait 2 frames after scroll, then find a wrong zone + right zone for first card.
		await dragCoords();
		await evaluate(
			"new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))",
		);
		const d0 = await dragCoords();
		const isBeob = /40 s|120 s/.test(d0.text);
		const rightZone = d0.zones.find((z) => z.id === (isBeob ? "beob" : "folg"));
		const wrongZone = d0.zones.find((z) => z.id !== rightZone.id);
		// 1) Wrong TOUCH drag -> hint shown, card remains on table
		await send("Input.dispatchTouchEvent", {
			type: "touchStart",
			touchPoints: [{ x: d0.cx, y: d0.cy, id: 1 }],
		});
		await send("Input.dispatchTouchEvent", {
			type: "touchMove",
			touchPoints: [
				{ x: (d0.cx + wrongZone.x) / 2, y: (d0.cy + wrongZone.y) / 2, id: 1 },
			],
		});
		await send("Input.dispatchTouchEvent", {
			type: "touchMove",
			touchPoints: [{ x: wrongZone.x, y: wrongZone.y, id: 1 }],
		});
		await send("Input.dispatchTouchEvent", {
			type: "touchEnd",
			touchPoints: [],
		});
		await pause(40);
		const afterWrongTouch = await evaluate(
			`({ tone: document.querySelector('#say')?.className ?? '', cards: document.querySelectorAll('[data-card]').length })`,
		);
		assert.ok(
			afterWrongTouch.tone.includes("hint"),
			"Wrong touch drop should show hint",
		);
		assert.equal(afterWrongTouch.cards, 4);
		// 2) Immediate tap on the same card right after wrong touch drop MUST select it!
		const tappedAfterWrongTouch = await evaluate(`(() => {
			const card = document.querySelector('[data-card]');
			card.click();
			return card.getAttribute('aria-pressed');
		})()`);
		assert.equal(
			tappedAfterWrongTouch,
			"true",
			"Tap immediately after wrong touch drop must not be swallowed",
		);
		// Deselect card and do a RIGHT MOUSE drag onto rightZone!
		await evaluate(`document.querySelector('[data-card]').click()`);
		const d1 = await dragCoords();
		await send("Input.dispatchMouseEvent", {
			type: "mousePressed",
			x: d1.cx,
			y: d1.cy,
			button: "left",
			clickCount: 1,
		});
		await send("Input.dispatchMouseEvent", {
			type: "mouseMoved",
			x: (d1.cx + rightZone.x) / 2,
			y: (d1.cy + rightZone.y) / 2,
			button: "left",
			buttons: 1,
		});
		await send("Input.dispatchMouseEvent", {
			type: "mouseMoved",
			x: rightZone.x,
			y: rightZone.y,
			button: "left",
			buttons: 1,
		});
		await send("Input.dispatchMouseEvent", {
			type: "mouseReleased",
			x: rightZone.x,
			y: rightZone.y,
			button: "left",
			clickCount: 1,
		});
		await pause(40);
		const afterRightMouse = await evaluate(
			`document.querySelectorAll('[data-card]').length`,
		);
		assert.equal(afterRightMouse, 3, "Right mouse drag should place card");

		// Solve EVERY ONE of the 38 * 6 = 228 practice + bonus tasks once WRONG and once RIGHT!
		await evaluate(
			"localStorage.clear(); document.documentElement.dataset.theme='light'; document.documentElement.dataset.motion='calm'",
		);
		let tasksWrong = 0;
		let tasksRight = 0;
		for (const lesson of lessons) {
			await go(`${base}#lesson=${lesson.id}&step=practice`, lesson.title);
			for (let page = 0; page < 6; page++) {
				await evaluate(
					`document.querySelector('.dots [data-page="${page}"]')?.click()`,
				);
				await pause(10);
				const kind = await evaluate(`(() => {
					if (document.querySelector('#short')) return 'type';
					if (document.querySelector('.segment')) return 'tap';
					return 'choice';
				})()`);
				if (kind === "choice") {
					const count = await evaluate(
						`document.querySelectorAll('.answer').length`,
					);
					assert.ok(count >= 3, `${lesson.id} p${page} missing choice buttons`);
					let hitWrong = false;
					let hitRight = false;
					for (let k = 0; k < count; k++) {
						const res = await evaluate(`(() => {
							const b = document.querySelectorAll('.answer')[${k}];
							b.click();
							const say = document.querySelector('#say');
							return { cls: say?.className ?? '', text: say?.textContent?.trim() ?? '' };
						})()`);
						if (res.cls.includes("good")) {
							hitRight = true;
							break;
						}
						if (res.cls.includes("hint")) hitWrong = true;
					}
					if (!hitWrong) {
						await evaluate(
							`document.querySelector('.dots [data-page="${page}"]')?.click()`,
						);
						const res = await evaluate(`(() => {
							document.querySelectorAll('.answer')[1].click();
							return document.querySelector('#say')?.className ?? '';
						})()`);
						assert.ok(
							res.includes("hint"),
							`${lesson.id} p${page} wrong choice gave no hint`,
						);
						hitWrong = true;
						await evaluate(`document.querySelectorAll('.answer')[0].click()`);
					}
					assert.ok(hitWrong && hitRight, `${lesson.id} p${page} choice`);
					tasksWrong++;
					tasksRight++;
				} else if (kind === "type") {
					const wrongCls = await evaluate(`(() => {
						const inp = document.querySelector('#short');
						inp.value = 'falsche-antwort-99999';
						inp.dispatchEvent(new Event('input', { bubbles: true }));
						document.querySelector('#typed [type="submit"]').click();
						return document.querySelector('#say')?.className ?? '';
					})()`);
					assert.ok(
						wrongCls.includes("hint"),
						`${lesson.id} p${page} wrong type gave no hint`,
					);
					tasksWrong++;
					const rightVal = TYPE_ANSWERS[`${lesson.id}:${page}`];
					assert.ok(
						rightVal,
						`Missing TYPE_ANSWERS entry for ${lesson.id}:${page}`,
					);
					const rightCls = await evaluate(`(() => {
						const inp = document.querySelector('#short');
						inp.value = ${JSON.stringify(rightVal)};
						inp.dispatchEvent(new Event('input', { bubbles: true }));
						document.querySelector('#typed [type="submit"]').click();
						return document.querySelector('#say')?.className ?? '';
					})()`);
					assert.ok(
						rightCls.includes("good"),
						`${lesson.id} p${page} right type "${rightVal}" rejected`,
					);
					tasksRight++;
				} else if (kind === "tap") {
					const wrongCls = await evaluate(`(() => {
						document.querySelectorAll('.segment').forEach(b => {
							if (b.getAttribute('aria-pressed') !== 'true') b.click();
						});
						document.querySelector('#check').click();
						return document.querySelector('#say')?.className ?? '';
					})()`);
					assert.ok(
						wrongCls.includes("hint"),
						`${lesson.id} p${page} wrong tap gave no hint`,
					);
					tasksWrong++;
					const rightIdxs = TAP_ANSWERS[`${lesson.id}:${page}`];
					assert.ok(
						rightIdxs,
						`Missing TAP_ANSWERS entry for ${lesson.id}:${page}`,
					);
					const rightCls = await evaluate(`(() => {
						const want = new Set(${JSON.stringify(rightIdxs)});
						document.querySelectorAll('.segment').forEach((b) => {
							const on = b.getAttribute('aria-pressed') === 'true';
							const seg = Number(b.dataset.segment);
							if (on !== want.has(seg)) b.click();
						});
						document.querySelector('#check').click();
						return document.querySelector('#say')?.className ?? '';
					})()`);
					assert.ok(
						rightCls.includes("good"),
						`${lesson.id} p${page} right tap rejected`,
					);
					tasksRight++;
				}
			}
		}
		assert.equal(tasksWrong, lessons.length * 6);
		assert.equal(tasksRight, lessons.length * 6);

		report.push({
			lessons: lessons.length,
			tasksSolvedWrongAndRight: tasksRight,
			dragMouseAndTouchPlusTapAfterWrongDrop: true,
			legacyChemieMigrationVerified: true,
			legacyLevel2DeepLinkVerified: true,
			storedAndReloaded: true,
			mobileOverflow: false,
			themeAccentsVerified: true,
		});
	}
}

// Exact solutions for every type & tap task across all 38 lessons (pages 1..5).
const TYPE_ANSWERS = {
	"c6-forschen:4": "80 s",
	"c6-wasser-eigenschaften:1": "0 °C",
	"c6-zustandswechsel:3": "Verdunsten",
	"c6-wasseranomalie:1": "4 °C",
	"c6-molekuele:2": "4",
	"c6-molekuele:4": "9",
	"c6-wasserzerlegung:2": "24 ml",
	"c6-wasserzerlegung:4": "30 ml",
	"nt6-mikroskop-zelle:3": "400",
	"nt6-mikroskop-zelle:4": "10",
	"c6-bodenleben:3": "8",
	"c6-bodenleben:4": "14",
	"nt6-kraefte-wirkungen:1": "Newton",
	"nt6-kraftmesser:4": "3,5 N",
	"nt6-arbeit-energie:3": "Joule",
	"nt6-arbeit-energie:4": "60 J",
	"nt6-hebel:4": "4 N",
	"nt6-kraftwandler:4": "20 N",
	"nt6-geschwindigkeit:2": "18 km/h",
	"nt6-geschwindigkeit:4": "100 m",
	"nt6-weg-zeit:3": "24 m",
	"nt6-weg-zeit:5": "6 m/s",
	"nt6-anhalteweg:4": "28 m",
};
const TAP_ANSWERS = {
	"c6-forschen:2": [0, 2],
	"c6-sicherheit:3": [0, 2],
	"c6-sicherheit:5": [0, 2],
	"c6-wasser-bedeutung:3": [0, 2],
	"c6-wasser-bedeutung:5": [0, 2],
	"c6-wasser-eigenschaften:5": [0, 2],
	"c6-loesen-leiten:3": [0, 2],
	"c6-oberflaeche:3": [0, 2],
	"c6-teilchen-zustaende:3": [0, 2],
	"c6-gasnachweise:3": [0, 1],
	"c6-wasserkraft:3": [0, 1],
	"c6-wasserkraft:5": [0, 2],
	"nt6-gewaesser-bestimmen:3": [0, 1],
	"nt6-fische:3": [0, 1],
	"nt6-gewaesser-nahrungsnetz:5": [0, 2],
	"nt6-gewaesserschutz:3": [0, 1],
	"c6-waldnetz:3": [0, 1],
	"c6-fotosynthese:3": [0, 1],
	"c6-bodenschutz:3": [0, 1],
	"nt6-pubertaet-hygiene:3": [0, 1],
	"nt6-geschlechtsorgane:3": [0, 1],
	"nt6-geschlechtsorgane:5": [0, 2],
	"nt6-befruchtung:5": [0, 1],
	"nt6-schwangerschaft:5": [0, 1],
	"nt6-verhuetung:5": [0, 1],
	"nt6-kraefte-wirkungen:4": [0, 1],
	"nt6-werkzeuge-koerper:5": [0, 1],
	"nt6-verkehr:5": [0, 1],
};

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
