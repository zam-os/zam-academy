// Opens the built single-file app in headless Chrome with an empty profile and
// runs positions, studio and lessons checks with zero network requests allowed.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { auditPositions, auditStudio } from "./audit-studio.mjs";
import { loadLessons } from "./load-lessons.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const {
  ALL_LESSONS: lessons,
  STAGES,
  STUDIO,
  makeTask,
  richPlain,
} = await loadLessons();
const STORE = "informatik_gym6_academy_progress_v1";
const out =
  process.env.BROWSER_QA_DIR ?? mkdtempSync(join(tmpdir(), "zam-inf-gym6-qa-"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zam-inf-gym6-profile-"));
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
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
const bare = (text) => text.replaceAll("*", "");
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function go(url, title) {
  await send("Page.navigate", { url });
  for (let i = 0; i < 100; i++) {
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
    quality: 65,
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
      await pause(120);
      await evaluate(
        `document.documentElement.dataset.theme=${JSON.stringify(theme)}`,
      );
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
          `({title:document.querySelector('main h1').textContent,task:document.querySelector('#step .order').textContent,text:document.querySelector('main').innerText,overflow:document.documentElement.scrollWidth>innerWidth,theme:document.documentElement.dataset.theme})`,
        );
        assert.equal(plain(content.title), lesson.title);
        assert.ok(plain(content.task).includes(bare(job)));
        assert.equal(content.theme, theme);
        assert.ok(!/NaN|undefined/.test(content.text));
        assert.equal(content.overflow, false);

        await evaluate(
          `{const draft=document.querySelector('#draft');draft.value=${JSON.stringify(bare(sample))};draft.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click();}`,
        );
        assert.equal(
          plain(await evaluate("document.querySelector('.sample p').textContent")),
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

      await go(`${base}#view=reference`, "Fachbegriffe & Merksätze");
      assert.equal(
        await evaluate(`document.querySelectorAll('main .rules').length`),
        STAGES.length,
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

    // Exercise actual UI completion, legacy &level=2 link, wrong + right answer, and reload persistence.
    const pathLesson = lessons.find((l) => l.id === "inf6-pfade-dateizugriff");
    await go(
      `${base}#lesson=${pathLesson.id}&level=2&step=practice`,
      pathLesson.title,
    );
    const answer = (text) =>
      evaluate(
        `{const b=[...document.querySelectorAll('.answer')].find(b=>b.textContent.replaceAll("\u00a0"," ").trim()===${JSON.stringify(text)});b.click();document.querySelector('#say').textContent.replaceAll("\u00a0"," ")}`,
      );
    const stored = (path) =>
      evaluate(`JSON.parse(localStorage.getItem('${STORE}')).${path}`);
    const { quiz } = pathLesson;
    const wrong = quiz.options.findIndex((_, i) => i !== quiz.correctIndex);
    const slip = await answer(quiz.options[wrong]);
    assert.ok(slip.length > 10 && !slip.startsWith("Richtig"));
    assert.ok(!slip.includes(quiz.explanation));
    await pause(40);
    assert.deepEqual(await stored("quizDone"), []);
    assert.equal(
      await answer(quiz.options[quiz.correctIndex]),
      `Richtig! ${quiz.explanation}`,
    );
    await pause(60);
    assert.deepEqual(await stored("quizDone"), [pathLesson.id]);

    // Typing a wrong file path on page 2 gives a hint without saving.
    await evaluate(
      `{document.querySelector('[data-page="2"]').click();const f=document.querySelector('[data-field]');f.value='H: \\\\ falsch';f.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#task-form [type=submit]').click();}`,
    );
    assert.equal(
      await evaluate(`document.querySelector('#say').dataset.tone`),
      "hint",
    );
    await pause(40);
    assert.deepEqual(await stored("places"), []);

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

    const studioPath = STUDIO.find((s) => s.id === pathLesson.id);
    await go(`${base}#lesson=${pathLesson.id}&step=show`, pathLesson.title);
    assert.deepEqual(await stored("writingDone"), []);
    await evaluate(
      `{const d=document.querySelector('#draft');d.value=${JSON.stringify(`\n${bare(studioPath.sample)}`)};d.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#compare').click();document.querySelectorAll('.criterion').forEach(x=>{x.checked=true;x.dispatchEvent(new Event('change'))});document.querySelector('#accept').click();}`,
    );
    await pause(60);
    assert.deepEqual(await stored("writingDone"), [pathLesson.id]);
    await send("Page.reload");
    await pause(160);
    assert.deepEqual(await stored("writingDone"), [pathLesson.id]);
    assert.equal(
      await evaluate("document.querySelector('#draft').value"),
      `\n${bare(studioPath.sample)}`,
    );
    assert.deepEqual(await stored("quizDone"), [pathLesson.id]);

    // Mobile layout & dialog check.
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

    // Solve every practice task (12 quick checks + 36 required + 24 bonus = 72) once wrong and once right.
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await evaluate("localStorage.clear(); document.documentElement.dataset.theme='light'; document.documentElement.dataset.motion='calm'");
    let tasksWrong = 0;
    let tasksRight = 0;
    for (const lesson of lessons) {
      await go(`${base}#lesson=${lesson.id}&step=practice`, lesson.title);
      for (let page = 0; page < 6; page++) {
        await evaluate(`document.querySelector('[data-page="${page}"]')?.click()`);
        await pause(15);
        if (page === 0) {
          const wrongIdx = lesson.quiz.options.findIndex(
            (_, idx) => idx !== lesson.quiz.correctIndex,
          );
          const wrongText = plain(richPlain(lesson.quiz.options[wrongIdx]));
          const rightText = plain(
            richPlain(lesson.quiz.options[lesson.quiz.correctIndex]),
          );
          const wrongTone = await evaluate(`(() => {
            const b = [...document.querySelectorAll('.answer')].find(x => x.textContent.replace(/\\u00a0/g,' ').replace(/\\u00ad/g,'').replace(/\\s+/g,' ').trim() === ${JSON.stringify(wrongText)});
            if (!b) return 'missing';
            b.click();
            return document.querySelector('#say')?.dataset.tone;
          })()`);
          assert.equal(wrongTone, "hint", `${lesson.id} quiz wrong`);
          tasksWrong++;
          const rightTone = await evaluate(`(() => {
            const b = [...document.querySelectorAll('.answer')].find(x => x.textContent.replace(/\\u00a0/g,' ').replace(/\\u00ad/g,'').replace(/\\s+/g,' ').trim() === ${JSON.stringify(rightText)});
            if (!b) return 'missing';
            b.click();
            return document.querySelector('#say')?.dataset.tone;
          })()`);
          assert.equal(rightTone, "good", `${lesson.id} quiz right`);
          tasksRight++;
          continue;
        }
        const ui = await evaluate(`({
          q: document.querySelector('.question')?.textContent ?? '',
          given: [...document.querySelectorAll('.given-list li')].map(x => x.textContent),
          opts: [...document.querySelectorAll('[data-answer],[data-choice]')].map(x => x.textContent),
        })`);
        const qClean = plain(ui.q);
        const gClean = ui.given.map(plain).join("|");
        const oClean = ui.opts.map(plain);
        const task = Array.from({ length: 40 }, (_, i) =>
          makeTask(lesson, page, i + 1),
        ).find(
          (t) =>
            plain(t.prompt) === qClean &&
            t.given.map(plain).join("|") === gClean &&
            t.fields.every(
              (f) =>
                f.kind !== "choice" ||
                f.options.every((o) => oClean.includes(plain(richPlain(o)))),
            ),
        );
        assert.ok(task, `Could not match task for ${lesson.id} page ${page}`);
        const f0 = task.fields[0];
        if (f0.kind === "choice") {
          const wt = plain(
            richPlain(f0.options[(f0.correctIndex + 1) % f0.options.length]),
          );
          const rt = plain(richPlain(f0.options[f0.correctIndex]));
          const wTone = await evaluate(`(() => {
            const b = [...document.querySelectorAll('[data-answer],[data-choice]')].find(x => x.textContent.replace(/\\u00a0/g,' ').replace(/\\u00ad/g,'').replace(/\\s+/g,' ').trim() === ${JSON.stringify(wt)});
            b.click();
            return document.querySelector('#say')?.dataset.tone;
          })()`);
          assert.equal(wTone, "hint", `${lesson.id} p${page} wrong choice`);
          tasksWrong++;
          const rTone = await evaluate(`(() => {
            const b = [...document.querySelectorAll('[data-answer],[data-choice]')].find(x => x.textContent.replace(/\\u00a0/g,' ').replace(/\\u00ad/g,'').replace(/\\s+/g,' ').trim() === ${JSON.stringify(rt)});
            b.click();
            return document.querySelector('#say')?.dataset.tone;
          })()`);
          assert.equal(rTone, "good", `${lesson.id} p${page} right choice`);
          tasksRight++;
        } else {
          const wrongVal =
            f0.kind === "number"
              ? String(f0.answer + 999)
              : "falsche eingabe 99";
          const rightVal =
            f0.kind === "number"
              ? String(f0.answer).replace(".", ",")
              : f0.answers[0];
          const wTone = await evaluate(`(() => {
            const inp = document.querySelector('[data-field="0"]');
            inp.value = ${JSON.stringify(wrongVal)};
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('#task-form [type="submit"]').click();
            return document.querySelector('#say')?.dataset.tone;
          })()`);
          assert.equal(wTone, "hint", `${lesson.id} p${page} wrong input`);
          tasksWrong++;
          const rTone = await evaluate(`(() => {
            const inp = document.querySelector('[data-field="0"]');
            inp.value = ${JSON.stringify(rightVal)};
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            document.querySelector('#task-form [type="submit"]').click();
            return document.querySelector('#say')?.dataset.tone;
          })()`);
          assert.equal(rTone, "good", `${lesson.id} p${page} right input`);
          tasksRight++;
        }
      }
    }
    assert.equal(tasksWrong, lessons.length * 6);
    assert.equal(tasksRight, lessons.length * 6);

    // Drag all 8 SVG handles with mouse AND touch, followed by an immediate tap.
    const DRAG_SPECS = [
      { lessonId: "inf6-objekte-attribute-punktnotation", handle: "banner", dx: 120, dy: 70 },
      { lessonId: "inf6-vektor-pixelgrafik", handle: "zoomHandle", dx: 140, dy: 0 },
      { lessonId: "inf6-vektorgrafik-ebenen", handle: "kreis", dx: 160, dy: 55 },
      { lessonId: "inf6-textdokumente", handle: "einzug", dx: 130, dy: 0 },
      { lessonId: "inf6-praesentation-qualitaet", handle: "wordsHandle", dx: -150, dy: 0 },
      { lessonId: "inf6-praesentation-qualitaet", handle: "sizeHandle", dx: 0, dy: -90 },
      { lessonId: "inf6-baumstrukturen", handle: "depthHandle", dx: 0, dy: 110 },
      { lessonId: "inf6-pfade-dateizugriff", handle: "stepHandle", dx: 0, dy: 110 },
    ];
    for (const spec of DRAG_SPECS) {
      const targetLesson = lessons.find((l) => l.id === spec.lessonId);
      await go(`${base}#lesson=${spec.lessonId}&step=workshop`, targetLesson.title);
      await evaluate(`(async () => {
        document.documentElement.dataset.motion = 'calm';
        document.querySelector('[data-handle="${spec.handle}"]').scrollIntoView({ block: 'center', behavior: 'instant' });
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      })()`);
      const getBox = () =>
        evaluate(`(() => {
          const g = document.querySelector('[data-handle="${spec.handle}"]');
          const r = g.querySelector('circle').getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        })()`);
      const m0 = await getBox();
      await send("Input.dispatchMouseEvent", { type: "mousePressed", x: m0.x, y: m0.y, button: "left", clickCount: 1 });
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: m0.x + spec.dx * 0.5, y: m0.y + spec.dy * 0.5, button: "left", buttons: 1 });
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: m0.x + spec.dx, y: m0.y + spec.dy, button: "left", buttons: 1 });
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: m0.x + spec.dx, y: m0.y + spec.dy, button: "left", clickCount: 1 });
      await evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))");
      const m1 = await getBox();
      assert.ok(Math.hypot(m1.x - m0.x, m1.y - m0.y) > 8, `Mouse drag failed on ${spec.lessonId}/${spec.handle}`);
      await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: m1.x, y: m1.y, id: 1 }] });
      await send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: m1.x - spec.dx * 0.6, y: m1.y - spec.dy * 0.6, id: 1 }] });
      await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))");
      const t1 = await getBox();
      assert.ok(Math.hypot(t1.x - m1.x, t1.y - m1.y) > 8, `Touch drag failed on ${spec.lessonId}/${spec.handle}`);
      const tapOk = await evaluate(`(() => {
        document.querySelector('#check').click();
        return document.querySelector('#say').textContent.trim().length > 0;
      })()`);
      assert.equal(tapOk, true, `Tap after touch failed on ${spec.lessonId}/${spec.handle}`);
    }

    report.push({
      lessons: lessons.length,
      states,
      tasksSolvedWrongAndRight: tasksRight,
      dragHandlesMouseTouchTap: DRAG_SPECS.length,
      storedAndReloaded: true,
      mobileOverflow: false,
      themeAccentsVerified: true,
      helpAfterWrongAnswer: true,
      sampleComparisonVerified: true,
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
