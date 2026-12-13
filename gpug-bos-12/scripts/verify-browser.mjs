import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { StringDecoder } from "node:string_decoder";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = process.env.BROWSER_QA_DIR ?? join(tmpdir(), "zam-gpug-bos12-browser");
if (process.env.BROWSER_QA_DIR) mkdirSync(output, { recursive: true });
const lessons = JSON.parse(readFileSync(join(root, "cell.json"))).atoms.map(atom => ({
  id: new URL(atom.source_link).hash.slice("#lesson=".length), title: atom.title,
}));
const profile = mkdtempSync(join(tmpdir(), "zam-gpug-bos12-browser-"));
const chrome = spawn(
  process.env.CHROME_BIN ?? (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome"),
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
// (flooding protection). With repeated visits the checks would cross that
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

async function checkPage(name, width) {
  const state = await evaluate(`({
    width: document.documentElement.scrollWidth,
    text: document.querySelector("main").innerText,
  })`);
  if (state.width > width) {
    const elements = await evaluate(`[...document.querySelectorAll("body *")]
      .flatMap(el => {
        const { left, right, width: boxWidth } = el.getBoundingClientRect();
        const edge = Math.max(right, left + el.scrollWidth);
        return (boxWidth && edge > ${width} + 1) ? [{
          selector: el.className || el.tagName, edge: Math.round(edge),
        }] : [];
      }).sort((a, b) => b.edge - a.edge).slice(0, 8)`);
    assert.fail(`${name} overflow: ${state.width} > ${width} (${JSON.stringify(elements)})`);
  }
  assert.doesNotMatch(state.text, /NaN|undefined|\[object Object\]/);
  if (process.env.BROWSER_QA_DIR && width === 1280 && /-(?:home|reference|un-sicherheitsrat-1|medien-2)$/.test(name)) {
    const height = await evaluate("document.documentElement.scrollHeight");
    await screenshot(name, { x: 0, y: 0, width, height, scale: 0.6 });
  }
}
const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
try {
  for (const width of [1280, 390, 320]) {
    await openTab(width, 900, width < 600);
    for (const theme of ["light", "dark"]) {
      await evaluate(`document.documentElement.dataset.theme = "${theme}"`);
      await route("");
      assert.equal(await evaluate('document.querySelectorAll(".lesson-link").length'), lessons.length);
      assert.equal(await evaluate('document.querySelectorAll(".stage").length'), 8);
      await checkPage(`${theme}-home`, width);
      await route("#view=reference");
      assert.ok(await evaluate('!!document.querySelector(".reference dl")'));
      await checkPage(`${theme}-reference`, width);
      for (const { id, title } of lessons) {
        const prompts = new Set();
        for (const level of [1, 2]) {
          await route(`#lesson=${id}&level=${level}`);
          const name = `${theme}-${id}-${level}`;
          await checkPage(name, width);
          assert.equal(await evaluate('document.querySelector("main h1").textContent'), title, name);
          assert.equal(await evaluate('document.querySelector("#level").value'), String(level));
          assert.ok(await evaluate('!!document.querySelector(".workshop select, .workshop [data-move]")'));
          const prompt = await evaluate('document.querySelector(".task-prompt").innerText');
          assert.ok(prompt.length > 20);
          prompts.add(prompt);
        }
        assert.equal(prompts.size, 2, id);
      }
    }
  }
  await route("#lesson=un-sicherheitsrat&level=1");
  const selectVote = (index) => evaluate(`(() => {
    const input = document.querySelector('[data-map="un-sicherheitsrat"]');
    input.value = "${index}";
    input.dispatchEvent(new Event("change"));
    return document.querySelector(".veto-control + [role=status]").textContent;
  })()`);
  assert.match(await selectVote(0), /^Angenommen:/);
  assert.match(await selectVote(1), /^Blockiert:/);
  assert.match(await selectVote(2), /^Abgelehnt:/);
  await route("#lesson=reden-diskutieren&level=1");
  await click('[data-choice="0"]');
  await evaluate(`document.querySelectorAll("[data-assign]").forEach((el, i) => {
    el.value = String([0, 1, 0, 1][i]);
    el.dispatchEvent(new Event("change"));
  })`);
  await click("#check-workshop");
  await evaluate(`document.querySelector("#draft").value = "Ein Testtext für die Selbsteinschätzung.";
    document.querySelector("#draft").dispatchEvent(new Event("input"))`);
  await click("#compare");
  await evaluate('document.querySelectorAll("[data-rubric]").forEach(el => el.click())');
  await click("#accept-writing");
  assert.match(await evaluate('document.querySelector("#progress-label").textContent'), /^1 \/ 36/);
  await route("");
  await click("#reset");
  await click("#confirm-reset");
  await route("#lesson=reden-diskutieren&level=1");
  assert.equal(await evaluate('document.querySelector("#draft").value'), "");
  assert.deepEqual(errors, [], "Browser JavaScript exceptions");
  assert.deepEqual(requests.filter(url => /^https?:/i.test(url)), []);
  console.log(`${lessons.length * 12} lesson/level/theme/width cases, learning path, reference, Security Council model, progress and reset passed offline.`);
} finally {
  for (const targetId of targets) await send("Target.closeTarget", { targetId }).catch(() => {});
  await send("Browser.close").catch(() => {});
  await closed;
  rmSync(profile, { recursive: true, force: true });
}
