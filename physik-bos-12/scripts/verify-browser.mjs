import { spawn } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import assert from "node:assert/strict";
import { StringDecoder } from "node:string_decoder";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output =
  process.env.BROWSER_QA_DIR ?? join(tmpdir(), "zam-phbos12-browser");
if (process.env.BROWSER_QA_DIR) mkdirSync(output, { recursive: true });
const lessons = ["bw", "dy", "en", "kb", "sw", "fe", "in"].flatMap((stage) =>
  JSON.parse(readFileSync(join(root, `src/curriculum/lessons-${stage}.json`))),
);
const saveScreenshots = process.env.BROWSER_QA_DIR !== undefined;
const profile = mkdtempSync(join(tmpdir(), "zam-phbos12-browser-"));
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
      if (msg.method === "Runtime.exceptionThrown")
        errors.push(msg.params.exceptionDetails);
      if (msg.method === "Network.requestWillBeSent")
        requests.push(msg.params.request.url);
    }
  }
});
function send(method, params = {}, sessionId, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const id = ++seq;
    const timer = setTimeout(() => {
      pending.delete(id);
      const hint = params?.expression
        ? ` [${String(params.expression).slice(0, 120)}]`
        : "";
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
  if (value.exceptionDetails)
    throw Error(JSON.stringify(value.exceptionDetails));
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
const frame = () =>
  evaluate(
    "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))",
  );
const route = async (hash) => {
  await evaluate(`new Promise(r => {
    const target = ${JSON.stringify(hash)};
    if (location.hash === target) { r(); return; }
    addEventListener("hashchange", () => r(), { once: true });
    location.hash = target;
  })`);
  await frame();
};

const targets = [];
async function openTab(width, height, mobile) {
  const { targetId } = await send(
    "Target.createTarget",
    { url: "about:blank" },
    undefined,
    60000,
  );
  targets.push(targetId);
  session = (await send("Target.attachToTarget", { targetId, flatten: true }))
    .sessionId;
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

async function checkView(name, selector) {
  const result = await evaluate(`(() => {
    const main = document.querySelector("main");
    return [
      !!main.querySelector(${JSON.stringify(selector)}),
      !/NaN|undefined|Infinity/.test(main.innerText),
      document.documentElement.scrollWidth <= innerWidth + 1,
    ];
  })()`);
  assert.deepEqual(result, [true, true, true], name);
}

try {
  let count = 0;
  for (const width of [1280, 390]) {
    for (const theme of ["light", "dark"]) {
      await openTab(width, 860, width < 500);
      await evaluate(`document.documentElement.dataset.theme = "${theme}"`);
      const prefix = width + "-" + theme;
      for (const track of ["ABU", "T"]) {
        await route("#view=path");
        await evaluate(`(() => {
          const field = document.querySelector("#track");
          field.value = "${track}";
          field.dispatchEvent(new Event("change"));
        })()`);
        await checkView(prefix + track, ".hero");
        assert.equal(
          await evaluate('document.querySelectorAll(".lesson-link").length'),
          lessons.filter((lesson) => lesson.stages[track]).length,
        );
        if (saveScreenshots)
          await screenshot(prefix + track, {
            x: 0,
            y: 0,
            width,
            height: 900,
            scale: 1,
          });
        await route("#view=reference");
        await checkView(prefix + track, ".reference dl");
        await route("#view=experiments");
        await checkView(prefix + track, "textarea[data-experiment]");
        await route("#lesson=bw-stroboskop&level=1");
        assert.deepEqual(
          await evaluate(
            `Array.from(document.querySelectorAll("[data-scenario]"), b => b.dataset.scenario)`,
          ),
          track === "ABU" ? ["base", "fein"] : ["base", "fein", "krumm"],
        );
        await route("#lesson=dy-kraefteplan&level=1");
        await checkView(prefix + track, ".exploration .physics-figure");
        if (saveScreenshots)
          await screenshotAt(prefix + track + "-forces", ".exploration");
        assert.equal(
          await evaluate('!!document.querySelector(".calculation > p")'),
          track === "T",
        );
      }
      // Each level has its own tab to keep the navigation rate below Chrome’s limit.
      for (const level of [1, 2]) {
        if (level === 2) {
          await openTab(width, 860, width < 500);
          await evaluate(`document.documentElement.dataset.theme = "${theme}"`);
        }
        for (const lesson of lessons) {
          const name = `${prefix}-${lesson.id}-${level}`;
          await route(`#lesson=${lesson.id}&level=${level}`);
          await checkView(name, ".exploration .physics-figure");
          const result = await evaluate(`(() => {
            const main = document.querySelector("main");
            return [
              main.querySelector("h1").textContent,
              main.querySelector("#level").value,
              main.querySelector(".writing").innerText.includes(${JSON.stringify(lesson.tasks[level].prompt)}),
              !!main.querySelector(".calculation > p"),
              !!main.querySelector("#check-workshop"),
              main.querySelectorAll("[data-scenario]").length >= 2,
            ];
          })()`);
          assert.deepEqual(
            result,
            [
              lesson.title,
              String(level),
              true,
              !!lesson.calculation,
              true,
              true,
            ],
            name,
          );
          if (
            saveScreenshots &&
            level === 1 &&
            [
              "bw-schraeg",
              "dy-atwood",
              "sw-phase",
              "kb-messreihe",
              "sw-resonator",
            ].includes(lesson.id)
          )
            await screenshotAt(name, ".exploration");
          count++;
        }
      }
      await route("#lesson=sw-resonator&level=1");
      assert.equal(
        await evaluate(`(() => {
        document.querySelector("[data-motion]").click();
        return !!document.querySelector(".playing .air-parcel");
      })()`),
        true,
      );
      await route("#lesson=dy-atwood&level=1");
      assert.equal(
        await evaluate(`(() => {
        const value = () => document.querySelector(".model-output").innerText;
        const before = value();
        document.querySelectorAll("[data-scenario]")[1].click();
        return value() !== before;
      })()`),
        true,
      );
    }
  }
  assert.deepEqual(errors, [], "Browser exceptions");
  assert.deepEqual(
    requests.filter((url) => /^https?:/i.test(url)),
    [],
  );
  console.log(
    `Verified ${count} offline lesson views, both paths, notebooks, references and mass changes.`,
  );
} finally {
  for (const targetId of targets)
    await send("Target.closeTarget", { targetId }).catch(() => {});
  await send("Browser.close").catch(() => {});
  await closed;
  rmSync(profile, { recursive: true, force: true });
}
