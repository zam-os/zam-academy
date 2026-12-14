import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { StringDecoder } from "node:string_decoder";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = process.env.BROWSER_QA_DIR ?? join(tmpdir(), "zam-bb12-browser");
if (process.env.BROWSER_QA_DIR) mkdirSync(output, { recursive: true });
const lessons = Array.from({ length: 11 }, (_, index) =>
  JSON.parse(readFileSync(join(root, `src/curriculum/lessons-s${index + 1}.json`))),
).flat();
const invalidRenderText = /\b(?:NaN|undefined|Infinity)\b/;
const saveScreenshots = process.env.BROWSER_QA_DIR !== undefined;
const profile = mkdtempSync(join(tmpdir(), "zam-bb12-browser-"));
const chrome = spawn(
  process.env.CHROME_BIN ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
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
let seq = 0;
let buffer = "";
const decoder = new StringDecoder("utf8");
const pending = new Map();
const closed = new Promise((resolve) => chrome.once("close", resolve));
chrome.on("error", (error) => {
  for (const job of pending.values()) job.reject(error);
});
const errors = [];
const requests = [];
chrome.stdio[4].on("data", (chunk) => {
  buffer += decoder.write(chunk);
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
      if (msg.method === "Runtime.exceptionThrown") errors.push(msg.params.exceptionDetails);
      if (msg.method === "Network.requestWillBeSent") requests.push(msg.params.request.url);
    }
  }
});
function send(method, params = {}, sessionId, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const id = ++seq;
    const timer = setTimeout(() => {
      pending.delete(id);
      const hint = params?.expression ? ` [${String(params.expression).slice(0, 120)}]` : "";
      reject(Error(`Chrome timed out: ${method}${hint}`));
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
  if (value.exceptionDetails) throw Error(JSON.stringify(value.exceptionDetails));
  return value.result.value;
};
const screenshot = async (name, clip) => {
  const result = await page("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    ...(clip ? { clip } : {}),
  });
  writeFileSync(`${output}/${name}.png`, Buffer.from(result.data, "base64"));
};
const frame = () => evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
const route = async (hash) => {
  await evaluate(`new Promise(r => {
    const target = ${JSON.stringify(hash)};
    const norm = h => h.replace(/^#/, "");
    if (norm(location.hash) === norm(target)) { r(); return; }
    const onHash = () => { removeEventListener("hashchange", onHash); r(); };
    addEventListener("hashchange", onHash);
    location.hash = target;
  })`);
  await frame();
};

const targets = [];
async function openTab(width, height, mobile) {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" }, undefined, 60000);
  targets.push(targetId);
  session = (await send("Target.attachToTarget", { targetId, flatten: true })).sessionId;
  await page("Page.enable");
  await page("Runtime.enable");
  await page("Network.enable");
  await page("Network.emulateNetworkConditions", {
    offline: true,
    latency: 0,
    downloadThroughput: 0,
    uploadThroughput: 0,
  });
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
  assert.equal(
    await evaluate('!!document.querySelector(".hero")'),
    true,
    "Offline home did not render",
  );
}

async function screenshotAt(name, selector) {
  const clip = await evaluate(`(() => {
    const rect = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();
    return { x: rect.left + window.scrollX, y: rect.top + window.scrollY,
      width: rect.width, height: rect.height, scale: 1 };
  })()`);
  await screenshot(name, clip);
}

async function assertCourse(theme, width) {
  await page("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-color-scheme", value: theme },
      { name: "prefers-reduced-motion", value: "reduce" },
    ],
  });
  await route("");
  assert.deepEqual(await evaluate(`({
    title: document.querySelector(".hero h1")?.textContent,
    hero: document.querySelector(".hero-art svg").getBoundingClientRect().width > 100,
    stages: document.querySelectorAll(".stages .stage").length,
    lessons: document.querySelectorAll(".stages [data-open]").length,
    overflows: document.documentElement.scrollWidth > window.innerWidth + 1,
    theme: getComputedStyle(document.documentElement).colorScheme,
  })`), { title: "Biologie 12", hero: true, stages: 11, lessons: lessons.length, overflows: false, theme });
  if (saveScreenshots) await screenshot(`home-${theme}-${width}`);

  for (const [track, count] of Object.entries({ ABU: 36, GH: 22, S: 16 })) {
    const expected = lessons.filter((lesson) => track in lesson.tracks).map((lesson) => lesson.id).sort();
    await evaluate(`document.querySelector('[data-track="${track}"]').click()`);
    const visible = await evaluate(`[...document.querySelectorAll(".stages [data-open]")].map(b => b.dataset.open).sort()`);
    assert.deepEqual(visible, expected, track);
    assert.deepEqual(visible.length, count);
    await route("#view=reference");
    assert.equal(await evaluate('document.querySelectorAll(".reference dt").length'), count);
    await route("");
  }
  await evaluate(`document.querySelector('[data-track=""]').click()`);
  await route("#view=reference");
  assert.equal(await evaluate('document.querySelectorAll(".reference dt").length'), lessons.length);
  if (saveScreenshots && width === 1280) await screenshot(`reference-${theme}`);

  for (const lesson of lessons) {
    for (const level of [1, 2]) {
      await route(`#lesson=${lesson.id}&level=${level}`);
      const state = await evaluate(`(() => {
        const main = document.querySelector("main");
        return {
          title: main.querySelector("h1")?.textContent,
          selectedLevel: main.querySelector("#level")?.value,
          prompt: main.querySelector(".task-prompt")?.textContent,
          buttons: main.querySelectorAll("[data-lab-case]").length,
          scene: main.querySelector("[data-lab-stage]").getBoundingClientRect().width > 150,
          answers: main.querySelectorAll(".quiz [data-choice]").length,
          invalid: ${invalidRenderText}.test(main.innerText),
          overflows: document.documentElement.scrollWidth > window.innerWidth + 1,
        };
      })()`);
      assert.deepEqual(state, {
        title: lesson.title, selectedLevel: String(level), prompt: lesson.tasks[level].prompt,
        buttons: 4, scene: true, answers: 3, invalid: false, overflows: false,
      }, `${lesson.id}, level ${level}, ${theme}, ${width}px`);
    }
    const result = await evaluate(`(() => {
      const readout = document.querySelector("[data-lab-readout]");
      const starting = readout.textContent;
      const cases = [...document.querySelectorAll("[data-lab-case]")].slice(1);
      const texts = cases.map(button => { button.click(); return readout.textContent; });
      return { starting, texts, goals: document.querySelector("[data-lab-count]").textContent };
    })()`);
    assert.equal(result.starting, lesson.model.states[0].readout);
    assert.deepEqual(result.texts, lesson.model.states.slice(1).map((state) => state.readout));
    assert.equal(result.goals, "3 / 3 erkundet");
    await evaluate('document.querySelector(\'[data-lab-case="0"]\').click()');
    if (saveScreenshots && width === 1280 && (lesson.model.illustration || lesson.id === "bb12-mendel")) {
      await evaluate('document.querySelector(\'[data-lab-case="1"]\').click()');
      await screenshotAt(`model-${lesson.id}-${theme}`, "[data-lab]");
      await evaluate(`document.querySelector('[data-lab-case="0"]').click()`);
    }
  }
}

async function assertProgress() {
  const fosKeys = ["biologie_fos12_theme", "biologie_fos12_track", "biologie_fos12_academy_progress_v1"];
  await evaluate(`${JSON.stringify(fosKeys)}.forEach(key => localStorage.setItem(key, "FOS marker"))`);
  await evaluate('document.querySelector("#theme").click()');
  const first = lessons[0];
  const anchor = `#lesson=${first.id}&level=1`;
  await route(anchor);
  const draft = "Bei einem kontrollierten Vergleich ändern wir gezielt nur einen einzelnen Faktor.";
  const targets = first.workshop.entries.map((entry) => entry.target);
  await evaluate(`(async () => {
    const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    document.querySelector("[data-choice='0']").click();
    await paint();
    for (const [index, target] of ${JSON.stringify(targets)}.entries()) {
      document.querySelector('[data-assign="' + index + '"][data-value="' + target + '"]').click();
    }
    document.querySelector("#check-workshop").click();
    await paint();
    const area = document.querySelector("#draft");
    area.value = ${JSON.stringify(draft)};
    area.dispatchEvent(new Event("input", { bubbles: true }));
    await paint();
    document.querySelector("#compare").click();
    document.querySelectorAll("[data-rubric]").forEach(input => input.click());
    document.querySelector("#accept-writing").click();
    await paint();
  })()`);
  assert.equal(await evaluate('document.querySelector("#progress-label").textContent'), "1 / 41 Lektionen");
  await route("");
  await evaluate(`document.querySelector('[data-track="GH"]').click()`);
  assert.equal(await evaluate('document.querySelector("#progress-label").textContent'), "1 / 22 Lektionen");
  await page("Page.reload");
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await evaluate(`document.querySelector('[data-track="GH"]')?.getAttribute("aria-pressed") === "true"`)) break;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.equal(await evaluate('document.querySelector("#progress-label").textContent'), "1 / 22 Lektionen");
  await route(anchor);
  assert.equal(await evaluate('document.querySelector("#draft").value'), draft);
  await evaluate('document.querySelector("#zam").click()');
  assert.match(await evaluate('document.querySelector("dialog").textContent'), /123 Karten/);
  await evaluate('document.querySelector("dialog [data-close]").click()');
  await route("");
  await evaluate(`(() => {
    document.querySelector("#reset").click();
    document.querySelector("#confirm-reset").click();
  })()`);
  await route(anchor);
  assert.equal(await evaluate('document.querySelector("#draft").value'), "");
  assert.equal(await evaluate('document.querySelector("#progress-label").textContent'), "0 / 22 Lektionen");
  assert.deepEqual(
    await evaluate(`${JSON.stringify(fosKeys)}.map(key => localStorage.getItem(key))`),
    fosKeys.map(() => "FOS marker"),
    "BOS theme, progress, track selection and reset preserve FOS storage",
  );
}

try {
  for (const width of [1280, 390]) {
    await openTab(width, 1000, width === 390);
    assert.deepEqual(
      await evaluate(`["NaN", "undefined", "Infinity", "Zellatmung"].map(text => ${invalidRenderText}.test(text))`),
      [true, true, true, false],
      "Rendered text check in the browser",
    );
    for (const theme of ["light", "dark"]) await assertCourse(theme, width);
  }
  await assertProgress();
  assert.deepEqual(errors, [], "Browser JavaScript exceptions");
  assert.deepEqual(requests.filter((url) => /^https?:/i.test(url)), [], "Unexpected HTTP(S) requests");
  console.log(`${lessons.length * 2 * 2 * 2} offline lesson/level/theme/width views passed, with all model states, track filters, reference views and progress flow.`);
} finally {
  for (const targetId of targets) await send("Target.closeTarget", { targetId }).catch(() => {});
  await send("Browser.close").catch(() => {});
  await closed;
  rmSync(profile, { recursive: true, force: true });
}
