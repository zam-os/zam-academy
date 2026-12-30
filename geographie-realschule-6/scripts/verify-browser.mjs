// Opens the built single-file app in headless Chrome with an empty profile and
// runs positions, studio and lessons checks (including solving all 150 tasks
// wrong + right, mouse & touch drag + wrong touch drop + immediate tap, legacy
// v0.0 storage migration, &level=2 deep links, leading-newline preservation in
// both #draft and project notebook, 7 stage accents, and zero external requests).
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
const coverage = JSON.parse(readFileSync(join(root, "coverage.json"), "utf8"));
const STAGES = coverage.areas;
const lessons = [1, 2, 3, 4, 5, 6, 7].flatMap((lb) =>
	JSON.parse(
		readFileSync(join(root, `src/curriculum/lessons-lb${lb}.json`), "utf8"),
	),
);
const v00Fixture = JSON.parse(
	readFileSync(join(root, "tests/fixtures/progress-v0.0.json"), "utf8"),
);
const STORE = "geographie_rs6_academy_progress_v1";
const out =
	process.env.BROWSER_QA_DIR ?? mkdtempSync(join(tmpdir(), "zam-geo-rs6-qa-"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zam-geo-rs6-profile-"));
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

		// Verify legacy v0.0 migration in real browser localStorage!
		await evaluate(`(() => {
			localStorage.clear();
			localStorage.setItem(${JSON.stringify(STORE)}, ${JSON.stringify(JSON.stringify(v00Fixture))});
		})()`);
		await send("Page.navigate", { url: base });
		await pause(200);
		const migrated = await evaluate(
			`({ strip: document.querySelector('#progress-strip')?.textContent?.trim(), stamps: document.querySelectorAll('.album .passport-page').length })`,
		);
		assert.ok(
			migrated.strip.includes("2 von 25 Lektionen geschafft"),
			`Expected 2 completed v0.0 lessons, got ${migrated.strip}`,
		);
		assert.equal(migrated.stamps, 2);
		await shot("light-with-stamp");

		// Capture critical secondary states, bonus diagrams & project notebook for visual QA.
		await evaluate("document.documentElement.dataset.motion='calm'");
		await go(
			`${base}#lesson=europa-natur&step=understand`,
			lessons[0].title,
		);
		await evaluate(`document.querySelector('[data-page="1"]')?.click()`);
		await pause(40);
		await shot("state-europe-ural");
		await go(
			`${base}#lesson=klimadiagramm&step=show`,
			lessons[6].title,
		);
		const climateTableCheck = await evaluate(`(() => {
			const d = document.querySelector('#climate-table');
			if (!d) return null;
			d.setAttribute('open', '');
			const txt = d.textContent ?? '';
			return {
				hasMonths: ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'].every(m => txt.includes(m)),
				hasSums: txt.includes('608 mm') && txt.includes('1.002 mm') && txt.includes('675 mm'),
				overflow: document.documentElement.scrollWidth > innerWidth,
			};
		})()`);
		assert.deepEqual(climateTableCheck, {
			hasMonths: true,
			hasSums: true,
			overflow: false,
		});
		await shot("state-climate-table");

		await go(
			`${base}#lesson=klimadiagramm&step=practice`,
			lessons[6].title,
		);
		await evaluate(`document.querySelector('.dots [data-page="4"]')?.click()`);
		await pause(40);
		await shot("state-bonus-climate");
		await go(
			`${base}#lesson=verkehr-zaehlen&step=practice`,
			lessons[15].title,
		);
		await evaluate(`document.querySelector('.dots [data-page="4"]')?.click()`);
		await pause(40);
		await shot("state-bonus-traffic");
		await go(
			`${base}#lesson=energie-vor-ort&step=practice`,
			lessons[19].title,
		);
		await evaluate(`document.querySelector('.dots [data-page="4"]')?.click()`);
		await pause(40);
		await shot("state-bonus-lamp");
		await go(
			`${base}#lesson=nordlink&step=understand`,
			lessons[18].title,
		);
		await evaluate(`document.querySelector('[data-page="1"]')?.click()`);
		await pause(40);
		await shot("state-nordlink-flow");
		await go(
			`${base}#lesson=aktuelles-quellen&step=understand`,
			lessons[23].title,
		);
		await evaluate(`document.querySelector('[data-page="2"]')?.click()`);
		await pause(40);
		await shot("state-crete-detail");

		// Verify project notebook textarea preserves leading newline + survives reload!
		await go(
			`${base}#lesson=europa-laenderprojekt&step=show`,
			lessons[3].title,
		);
		const notebookVal = "\nSüdeuropa auf der Iberischen Halbinsel (Madrid).";
		await evaluate(`(() => {
			document.querySelector('details.notebook')?.setAttribute('open', '');
			const f = document.querySelector('[data-project="countryLocation"]');
			f.value = ${JSON.stringify(notebookVal)};
			f.dispatchEvent(new Event('input', { bubbles: true }));
		})()`);
		await pause(80);
		await shot("state-notebook-country");
		await send("Page.reload");
		await pause(220);
		assert.equal(
			await evaluate(
				"document.querySelector('[data-project=\"countryLocation\"]').value",
			),
			notebookVal,
		);

		// Legacy &level=2 link, 6-task row tips (4 guided with tip, 2 bonus without tip),
		// leading-newline preservation in #draft, and reload persistence.
		const target = lessons[6]; // klimadiagramm
		await evaluate("localStorage.clear()");
		await go(
			`${base}#lesson=${target.id}&level=2&step=practice`,
			target.title,
		);
		const row = await evaluate(
			`[0,1,2,3,4,5].map(i=>{const b=document.querySelectorAll('.dots [data-page]')[i];b.click();return [i,!!document.querySelector('#step .tip'),!!document.querySelector('#bonus-note')]})`,
		);
		assert.deepEqual(row, [
			[0, true, false],
			[1, true, false],
			[2, true, false],
			[3, true, false],
			[4, false, true],
			[5, false, true],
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

		// Mouse AND touch drag test on workshop place round: wrong TOUCH drop ->
		// immediate tap MUST select card (fixed drag.ts!) -> right MOUSE drag places card!
		await send("Emulation.setDeviceMetricsOverride", {
			width: 1280,
			height: 900,
			deviceScaleFactor: 1,
			mobile: false,
		});
		await evaluate(
			"localStorage.clear(); document.documentElement.dataset.theme='light'; document.documentElement.dataset.motion='calm'",
		);
		await go(`${base}#lesson=europa-natur&step=workshop`, lessons[0].title);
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
		await dragCoords();
		await evaluate(
			"new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))",
		);
		const d0 = await dragCoords();
		const targetZoneId = /Ural/.test(d0.text)
			? "ost"
			: /Atlantik/.test(d0.text)
				? "west"
				: "sued";
		const rightZone = d0.zones.find((z) => z.id === targetZoneId);
		const wrongZone = d0.zones.find((z) => z.id !== rightZone.id);

		// 1) Wrong TOUCH drag -> hint shown, all 4 cards remain on table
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

		// 2) Immediate tap right after wrong touch drop MUST select the card!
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

		// 3) Deselect card and do a RIGHT MOUSE drag onto rightZone!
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

		// Solve EVERY ONE of the 25 * 6 = 150 practice + bonus tasks once WRONG and once RIGHT!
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
			legacyV00MigrationVerified: true,
			legacyLevel2DeepLinkVerified: true,
			notebookLeadingNewlineVerified: true,
			storedAndReloaded: true,
			mobileOverflow: false,
			themeAccentsVerified: true,
		});
	}
}

const TYPE_ANSWERS = {
	"europa-natur:1": "das Uralgebirge",
	"europa-alltag:1": "das Schengen-Abkommen",
	"wetter-messen:2": "8 l/m²",
	"klimadiagramm:2": "30 Jahre",
	"klimadiagramm:4": "4°C",
	"klimadiagramm:5": "8 °C",
	"klimaraeume:1": "Nordatlantik-Strom",
	"verkehr-zaehlen:4": "128 Fahrzeuge/h",
	"energie-vor-ort:2": "0,3kWh",
	"energie-vor-ort:4": "0,25kWh",
};
const TAP_ANSWERS = {
	"europa-natur:3": [0, 1],
	"europa-staaten:3": [0, 1],
	"europa-staaten:5": [0, 1],
	"europa-alltag:3": [0, 1],
	"europa-laenderprojekt:3": [0, 1],
	"wetter-messen:3": [0, 1],
	"wetter-vorhersage:3": [0, 1],
	"klimaraeume:3": [0, 1],
	"hochwasser:3": [0, 1],
	"landwirtschaft-standort:3": [0, 1],
	"boden-wasser:3": [0, 1],
	"lebensmittel:3": [0, 1],
	"meer-fisch:3": [0, 1],
	"verkehrswege:3": [0, 1],
	"brenner:3": [0, 1],
	"verkehr-zaehlen:3": [0, 1],
	"industrie:3": [0, 1],
	"industrie:5": [0, 1],
	"energiequellen:3": [0, 1],
	"energiequellen:5": [0, 1],
	"nordlink:3": [0, 1],
	"energie-vor-ort:3": [0, 1],
	"tourismusraeume:3": [0, 1],
	"tourismus-folgen:3": [0, 1],
	"reiseplanung:3": [0, 1],
	"aktuelles-quellen:3": [0, 1],
	"aktuelles-urteil:3": [0, 1],
	"aktuelles-urteil:5": [0, 1],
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
