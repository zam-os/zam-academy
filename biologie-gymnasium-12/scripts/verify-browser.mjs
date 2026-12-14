import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { StringDecoder } from "node:string_decoder";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = process.env.BROWSER_QA_DIR ?? join(tmpdir(), "zam-bio12-browser");
if (process.env.BROWSER_QA_DIR) mkdirSync(output, { recursive: true });
const lessons = ["s1", "s2a", "s2b", "s3", "s4"]
  .map((part) => JSON.parse(readFileSync(join(root, `src/curriculum/lessons-${part}.json`))))
  .flat();
const gALessons = lessons.filter((lesson) => lesson.tracks.includes("gA"));
const saveScreenshots = process.env.BROWSER_QA_DIR !== undefined;
const showcaseFigures = [
  "b12-erkenntnisweg",
  "b12-proteinbiosynthese",
  "b12-crispr",
  "b12-stammbaumanalyse",
  "b12-artbildung",
  "b12-kooperation-altruismus",
];
const profile = mkdtempSync(join(tmpdir(), "zam-bio12-browser-"));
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
// Chrome ignores same-document navigations beyond 200 in 10 seconds
// (flooding protection). With 58 lessons the checks would cross that
// limit, so routes pause briefly once 150 happened in the last 10 s.
const routeTimes = [];
const route = async (hash) => {
  const now = Date.now();
  while (routeTimes.length && now - routeTimes[0] > 10000) routeTimes.shift();
  if (routeTimes.length >= 150) {
    await new Promise((r) => setTimeout(r, 10200 - (now - routeTimes[0])));
    routeTimes.length = 0;
  }
  routeTimes.push(Date.now());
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
  const home = await evaluate(`({
    title: document.querySelector(".hero h1")?.textContent,
    heroSvg: (document.querySelector(".hero-art svg")?.getBoundingClientRect().width ?? 0) > 100,
    stages: document.querySelectorAll(".stages .stage").length,
    lessons: document.querySelectorAll(".stages [data-open]").length,
    overflows: document.documentElement.scrollWidth > window.innerWidth + 1,
    theme: getComputedStyle(document.documentElement).colorScheme,
  })`);
  assert.deepEqual(home, {
    title: "Biologie 12",
    heroSvg: true,
    stages: 4,
    lessons: lessons.length,
    overflows: false,
    theme,
  });
  if (saveScreenshots) await screenshot(`home-${theme}-${width}`);

  await route("#view=reference");
  const ref = await evaluate(`({
    entries: document.querySelectorAll("#main .reference dt").length,
    overviewSvg: (document.querySelector("#main .reference .lesson-figure svg")?.getBoundingClientRect().width ?? 0) > 100,
    overflows: document.documentElement.scrollWidth > window.innerWidth + 1,
  })`);
  assert.deepEqual(ref, {
    entries: lessons.length,
    overviewSvg: true,
    overflows: false,
  });
  if (saveScreenshots) await screenshot(`reference-${theme}-${width}`);

  for (const lesson of lessons) {
    for (const level of [1, 2]) {
      await route(`#lesson=${lesson.id}&level=${level}`);
      const shown = await evaluate(`({
        section: document.querySelector("#main article")?.dataset.lb,
        title: document.querySelector("#main h1")?.textContent,
        task: document.querySelector("#main .task-prompt")?.textContent,
        level: document.querySelector("#level")?.value,
        figures: document.querySelectorAll("#main .lesson-figure").length,
        expButtons: document.querySelectorAll("#main .exp-btn").length,
        expParts: document.querySelectorAll("#main .exp-part").length,
        scene: !!document.querySelector("#main .bio-scene"),
        hotspots: document.querySelectorAll("#main .scene-hotspot").length,
        stageIconOk: (() => {
          const box = document.querySelector("#main .lesson-heading .stage-inline-icon svg")?.getBoundingClientRect();
          return !!box && box.width > 10 && box.width <= 28 && box.height > 10 && box.height <= 28;
        })(),
        choices: document.querySelectorAll("#main [data-choice]").length,
        workshop: !!document.querySelector("#main #check-workshop"),
        lab: document.querySelector("#main [data-lab]")?.dataset.lab ?? null,
        labScene: !!document.querySelector("#main .lab-scene"),
        positionedAnimations: document.querySelectorAll(
          ".scene-microbe[transform], .scene-pulse[transform], .scene-runner[transform], .scene-hominin[transform], .lab-antibody[transform]",
        ).length,
        badText: /\\b(NaN|undefined|Infinity)\\b/.test(document.querySelector("#main").innerText),
        overflows: document.documentElement.scrollWidth > window.innerWidth + 1,
      })`);
      assert.deepEqual(
        shown,
        {
          section: String(lesson.lb),
          title: lesson.title,
          task: lesson.tasks[level].prompt,
          level: String(level),
          figures: lesson.figures.length,
          expButtons: lesson.figures.length * 4,
          expParts: lesson.figures.length * 4,
          scene: true,
          hotspots: lesson.figures.length * 4,
          stageIconOk: true,
          choices: 3,
          workshop: true,
          lab: lesson.lab ?? null,
          labScene: Boolean(lesson.lab),
          positionedAnimations: 0,
          badText: false,
          overflows: false,
        },
        `${lesson.id} level ${level}, ${theme}, ${width}px`,
      );
      if (saveScreenshots && width === 1280 && level === 1) {
        if (["b12-genetischer-code", "b12-crispr", "b12-selektionsformen"].includes(lesson.id)) {
          await screenshot(`lesson-${lesson.id}-${theme}`);
        }
        if (lesson.lab) await screenshotAt(`lab-${lesson.id}-${theme}`, ".lab");
        if (showcaseFigures.includes(lesson.id)) {
          await screenshotAt(`fig-${lesson.id}-${theme}`, ".lesson-figure");
        }
      }
    }
  }
}

async function waitForProgress() {
  for (let attempt = 0; attempt < 150; attempt++) {
    const label = await evaluate('document.querySelector("#progress-label")?.textContent');
    if (label?.startsWith("1 / 58")) return;
    await new Promise((resolve) => setTimeout(resolve, 30));
  }
  assert.fail("The completed lesson did not reach the progress counter");
}

try {
  for (const width of [1280, 390]) {
    await openTab(width, 1000, width === 390);
    for (const theme of ["light", "dark"]) await assertCourse(theme, width);
  }

  await page("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
  });
  await route("#lesson=b12-crispr&level=1");
  const figClick = await evaluate(`(() => {
    document.querySelector('.exp-btn[data-part="2"]').click();
    return {
      tabSelected: document.querySelector('.exp-btn[data-part="2"]')?.getAttribute("aria-selected"),
      partPressed: document.querySelector('.exp-part[data-part="2"]')?.getAttribute("aria-pressed"),
      activeTiles: document.querySelectorAll(".scene-tile.is-active").length,
      detail: document.querySelector(".exp-detail")?.textContent,
    };
  })()`);
  assert.equal(figClick.tabSelected, "true");
  assert.equal(figClick.partPressed, "true");
  assert.equal(figClick.activeTiles, 1);
  assert.ok((figClick.detail?.length ?? 0) > 20);

  const crispr = await evaluate(`(() => {
    document.querySelector('[data-lab-set="leitrna"][data-lab-value="passend"]').click();
    document.querySelector('[data-lab-set="pam"][data-lab-value="vorhanden"]').click();
    return {
      goals: document.querySelector("[data-lab-count]").textContent,
      message: document.querySelector("[data-lab-readout]").textContent,
      sceneKey: document.querySelector("[data-lab-scene]").dataset.labScene,
      sceneTransform: document.querySelector(".lab-scene").getAttribute("transform"),
    };
  })()`);
  assert.match(crispr.goals, /^2 \/ 3/);
  assert.match(crispr.message, /Gen ist ausgeschaltet/);
  assert.equal(crispr.sceneKey, "crispr");
  assert.equal(crispr.sceneTransform, "translate(18 72)");
  if (saveScreenshots) await screenshotAt("crispr-lab-active", ".lab");

  await route("#lesson=b12-replikation-pcr&level=2");
  const pcr = await evaluate(`(() => {
    const input = document.querySelector('[data-lab-range="zyklen"]');
    input.value = 25;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    document.querySelector('[data-lab-set="schritt"][data-lab-value="denaturierung"]').click();
    return {
      goals: document.querySelector("[data-lab-count]").textContent,
      message: document.querySelector("[data-lab-readout]").textContent,
    };
  })()`);
  assert.match(pcr.goals, /^2 \/ 3/);
  assert.match(pcr.message, /33\.554\.432 Kopien/);

  await route("");
  const gaPath = await evaluate(`(async () => {
    const select = document.querySelector("#track");
    select.value = "gA";
    select.dispatchEvent(new Event("change", { bubbles: true }));
    for (let i = 0; i < 100 && !document.querySelector("#progress-label").textContent.includes("gA"); i++)
      await new Promise((r) => setTimeout(r, 20));
    return {
      main: document.querySelectorAll(".stages .stage > ol [data-open]").length,
      extra: document.querySelectorAll(".stages .ea-extra [data-open]").length,
      label: document.querySelector("#progress-label").textContent,
    };
  })()`);
  assert.equal(gaPath.main, gALessons.length);
  assert.equal(gaPath.extra, lessons.length - gALessons.length);
  assert.match(gaPath.label, /^0 \/ 41 Lektionen · gA/);
  if (saveScreenshots) await screenshot("home-gA");
  await evaluate(`(() => {
    const select = document.querySelector("#track");
    select.value = "eA";
    select.dispatchEvent(new Event("change", { bubbles: true }));
  })()`);

  const quellen = lessons.find((lesson) => lesson.id === "b12-quellen-kommunizieren");
  const targets = JSON.stringify(quellen.workshop.entries.map((entry) => entry.target));
  await route("#lesson=b12-quellen-kommunizieren&level=1");
  await evaluate(`(async () => {
    const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    document.querySelector("[data-choice='0']").click();
    await paint();
    const targets = ${targets};
    for (const [i, value] of targets.entries()) {
      document.querySelector('[data-assign="' + i + '"][data-value="' + value + '"]').click();
      await paint();
    }
    document.querySelector("#check-workshop").click();
    await paint();
    const area = document.querySelector("#draft");
    area.value = "Eine fachlich zuständige, aktuelle Quelle nennt Autor, Datum, Methode und die Grenze ihrer Aussage.";
    area.dispatchEvent(new Event("input", { bubbles: true }));
    await paint();
    document.querySelector("#compare").click();
    await paint();
    document.querySelectorAll("[data-rubric]").forEach(input => input.click());
    await paint();
    document.querySelector("#accept-writing").click();
    await paint();
  })()`);
  await waitForProgress();
  await page("Page.reload");
  await waitForProgress();

  await evaluate('document.querySelector("#zam").click()');
  assert.match(await evaluate('document.querySelector("dialog").textContent'), /174 Karten/);
  await evaluate('document.querySelector("dialog [data-close]").click()');
  await route("");
  await evaluate(`(() => {
    document.querySelector("#reset").click();
    document.querySelector("#confirm-reset").click();
  })()`);
  await route("#lesson=b12-quellen-kommunizieren&level=1");
  assert.equal(await evaluate('document.querySelector("#draft").value'), "");

  assert.deepEqual(errors, [], "Browser JavaScript exceptions");
  assert.deepEqual(
    requests.filter((url) => /^https?:/i.test(url)),
    [],
    "Unexpected network requests",
  );
  console.log(
    `${lessons.length * 2 * 2 * 2} lesson/level/theme/width combinations plus path, gA/eA switch, reference, explorer figure, CRISPR lab, PCR lab, progress, ZAM dialog and offline network checks passed.`,
  );
} finally {
  for (const targetId of targets) await send("Target.closeTarget", { targetId }).catch(() => {});
  await send("Browser.close").catch(() => {});
  await closed;
  rmSync(profile, { recursive: true, force: true });
}
