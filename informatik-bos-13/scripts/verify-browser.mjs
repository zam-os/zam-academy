import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { StringDecoder } from "node:string_decoder";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = process.env.BROWSER_QA_DIR;
if (output) mkdirSync(output, { recursive: true });
const lessons = JSON.parse(readFileSync(join(root, "cell.json"), "utf8")).atoms;
const profile = mkdtempSync(join(tmpdir(), "zam-bi13-browser-"));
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
const closed = new Promise((resolve) => chrome.once("exit", resolve));
chrome.stderr.resume();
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
    captureBeyondViewport: !!clip,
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

const click = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
const checkPage = async (label) => {
  const result = await evaluate(`({
    invalid: /NaN|undefined|Infinity/.test(document.querySelector("main").innerText),
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  })`);
  assert.deepEqual(result, { invalid: false, overflow: false }, label);
};

try {
  for (const width of [1280, 390]) {
    await openTab(width, 980, width < 500);
    for (const theme of ["light", "dark"]) {
      await evaluate(`if ((document.documentElement.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) !== "${theme}") {
        document.querySelector("#theme-toggle-btn").click();
      }`);
      assert.equal(await evaluate('getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()'),
        theme === "dark" ? "#0b1120" : "#f6f8fb");
      const prefix = `${width}-${theme}`;
      for (const [path, count] of [["W", 35], ["T", 38]]) {
        await click('[data-view="path"]');
        await evaluate(`document.querySelector("#path-select").value = "${path}";
          document.querySelector("#path-select").dispatchEvent(new Event("change"))`);
        assert.equal(await evaluate('document.querySelectorAll(".lesson-list [data-open-lesson]").length'), count);
        await click("#continue-btn");
        assert.match(await evaluate("location.hash"), path === "T" ? /bi13-wirkungsdiagramm/ : /bi13-formulare/);
        await click('[data-view="path"]');
        await click(".year-plan summary");
        assert.ok(await evaluate('document.querySelector(".badge-rack").getBoundingClientRect().right <= document.documentElement.clientWidth'));
        await checkPage(prefix + path);
        if (path === "T") {
          await evaluate(`for (const box of document.querySelectorAll(".module-options input:enabled:not(:checked)")) {
            if (box.value.startsWith("db-") && box.value !== "db-management") box.click();
          }`);
          assert.match(await evaluate('document.querySelector("#year-summary").innerText'), /56 von 56/);
          await click('[data-go="db-sql"]');
          assert.equal(await evaluate("document.activeElement.id"), "stage-db-sql");
          await evaluate("window.scrollTo(0,0)");
        }
        if (output) await screenshot(prefix + path);
        await click('[data-view="formulas"]');
        assert.equal(await evaluate('new Set(Array.from(document.querySelectorAll(".formula-table button"), b => b.dataset.openLesson)).size'), count);
        await checkPage(prefix + path + " terms");
        if (output) await screenshot(prefix + path + "-terms");
      }
      for (const { slug, title } of lessons) {
        for (const level of [1, 2]) {
          const label = `${prefix}-${slug}-${level}`;
          await route(`lesson=${slug}&level=${level}`);
          await checkPage(label);
          const rendered = await evaluate(`({
            title: document.querySelector(".lesson-title")?.textContent,
            level: Number(document.querySelector(".is-active[data-level]").dataset.level),
            svg: !!document.querySelector("#lab-visual svg"),
            goals: document.querySelectorAll("[data-goal]").length,
            task: !!document.querySelector(".task-prompt")?.innerText.trim()
          })`);
          assert.deepEqual(rendered, { title, level, svg: true, goals: 3, task: true }, label);
          if (output && level === 1 && width === 1280) {
            await screenshot(label, { x: 0, y: 0, width, height: 3300, scale: 0.6 });
          }
        }
      }
      await click('[data-view="path"]');
    }
    await send("Target.closeTarget", { targetId: targets.pop() });
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(requests.filter((url) => /^https?:/i.test(url)), []);
  console.log(`Offline Chrome passed ${lessons.length * 8} lesson checks, both paths, module selection and terms. No HTTP requests.`);
} finally {
  for (const targetId of targets) await send("Target.closeTarget", { targetId }).catch(() => {});
  await send("Browser.close").catch(() => {});
  await closed;
  for (const pipe of chrome.stdio.slice(2)) pipe.destroy();
  rmSync(profile, { recursive: true, force: true });
}
