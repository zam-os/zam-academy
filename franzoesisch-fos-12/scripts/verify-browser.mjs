import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const html = readFileSync(join(root, "dist/index.html"));
const contract = JSON.parse(
  readFileSync(join(root, "tests/fixtures/public-contract.json"), "utf8"),
);
const output = process.env.BROWSER_QA_DIR ?? join(tmpdir(), "zam-french12-browser");
mkdirSync(output, { recursive: true });

const server = createServer((_, response) => {
  response.writeHead(200, {
    "content-type": "text/html; charset=utf-8",
    "content-security-policy": "default-src 'self' 'unsafe-inline' data:; img-src 'self' data:; connect-src 'self'",
  });
  response.end(html);
});
await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}/`;
const profile = mkdtempSync(join(tmpdir(), "zam-french12-browser-profile-"));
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

let sequence = 0;
let buffer = "";
let session;
const pending = new Map();
const errors = [];
const requests = [];
const targets = [];
const closed = new Promise((resolve) => chrome.once("close", resolve));
chrome.on("error", (error) => {
  for (const job of pending.values()) job.reject(error);
});
chrome.stdio[4].on("data", (chunk) => {
  buffer += chunk.toString();
  let separator;
  while ((separator = buffer.indexOf("\0")) >= 0) {
    const line = buffer.slice(0, separator);
    buffer = buffer.slice(separator + 1);
    if (!line) continue;
    const message = JSON.parse(line);
    if (message.id) {
      const job = pending.get(message.id);
      if (!job) continue;
      pending.delete(message.id);
      if (message.error) job.reject(Error(JSON.stringify(message.error)));
      else job.resolve(message.result);
    } else {
      if (message.method === "Runtime.exceptionThrown")
        errors.push(message.params.exceptionDetails);
      if (message.method === "Network.requestWillBeSent")
        requests.push(message.params.request.url);
    }
  }
});

function send(method, params = {}, sessionId, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(Error(`Chrome timed out: ${method}`));
    }, timeout);
    pending.set(id, {
      resolve(value) {
        clearTimeout(timer);
        resolve(value);
      },
      reject(error) {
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
const frame = () =>
  evaluate("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))");
const route = async (hash) => {
  await evaluate(`new Promise(resolve => {
    const target = ${JSON.stringify(hash)};
    if (location.hash === target) { resolve(); return; }
    const onHash = () => { removeEventListener("hashchange", onHash); resolve(); };
    addEventListener("hashchange", onHash);
    location.hash = target;
  })`);
  await frame();
};
const screenshot = async (name) => {
  const image = await page("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
  });
  writeFileSync(join(output, `${name}.png`), Buffer.from(image.data, "base64"));
};

async function openTab(width, height, mobile, colorScheme) {
  const { targetId } = await send(
    "Target.createTarget",
    { url: "about:blank" },
    undefined,
    60000,
  );
  targets.push(targetId);
  session = (
    await send("Target.attachToTarget", { targetId, flatten: true })
  ).sessionId;
  await page("Page.enable");
  await page("Runtime.enable");
  await page("Network.enable");
  await page("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
  });
  await page("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-color-scheme", value: colorScheme }],
  });
  await page("Page.navigate", { url: baseUrl });
  for (let i = 0; i < 100; i++) {
    if (await evaluate('Boolean(document.querySelector(".hero"))')) break;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.equal(
    await evaluate("document.querySelectorAll('.lesson-link').length"),
    contract.lessons.length,
  );
  assert.equal(await evaluate("document.documentElement.scrollWidth > innerWidth"), false);
  return { targetId, sessionId: session };
}

let states = 0;
try {
  for (const [width, height, mobile, theme] of [
    [1280, 1400, false, "light"],
    [1280, 1400, false, "dark"],
    [375, 812, true, "light"],
    [375, 812, true, "dark"],
  ]) {
    const tab = await openTab(width, height, mobile, theme);
    session = tab.sessionId;
    if (width === 1280) await screenshot(`path-${theme}`);
    else await screenshot(`path-375-${theme}`);

    for (const [course, count, first] of [
      ["AHR", 29, "frfos12-sich-vorstellen"],
      ["G", 63, "frfos12-liefertermin-telefon"],
      ["A", 63, "frfos12-podcast-reparaturcafe"],
      ["F", 63, "frfos12-podcast-reparaturcafe"],
    ]) {
      const result = await evaluate(`(() => {
        const button = document.querySelector('[data-course="${course}"]');
        button.click();
        return {
          count: document.querySelectorAll(".lesson-link").length,
          first: document.querySelector(".map-lesson")?.dataset.lesson,
          selected: document.querySelector('[data-course="${course}"]').getAttribute("aria-pressed"),
          select: document.querySelector("#course-filter").value,
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      })()`);
      assert.deepEqual(result, { count, first, selected: "true", select: course, overflow: false });
    }
    await evaluate('document.querySelector("#course-all").click()');

    for (const lessonId of contract.lessons) {
      const levels = width === 375 ? [1] : [1, 2];
      let levelOnePrompt = "";
      for (const level of levels) {
        await route(`#lesson=${lessonId}&level=${level}`);
        const rendered = await evaluate(`(() => ({
          title: document.querySelector(".lesson-title")?.textContent ?? "",
          prompt: document.querySelector("#writing > p")?.textContent ?? "",
          quiz: document.querySelectorAll("#quiz input[name=quiz]").length,
          workshop: Boolean(document.querySelector("#workshop-panel #workshop")),
          casework: Boolean(document.querySelector(".case #casework")),
          writing: Boolean(document.querySelector("#writing textarea")),
          storageNote: Boolean(document.querySelector("#writing .draft-storage summary")),
          overflow: document.documentElement.scrollWidth > innerWidth,
          text: document.querySelector("main")?.innerText ?? ""
        }))()`);
        assert.ok(rendered.title.length > 5, `Missing lesson title for ${lessonId}`);
        assert.equal(rendered.quiz, 3, `Quick check missing on ${lessonId}`);
        assert.ok(rendered.workshop, `Workshop missing on ${lessonId}`);
        assert.ok(rendered.casework, `Case missing on ${lessonId}`);
        assert.ok(rendered.writing, `Writing task missing on ${lessonId}`);
        assert.ok(rendered.storageNote, `Storage marker missing on ${lessonId}`);
        assert.equal(rendered.overflow, false, `Horizontal overflow: ${lessonId} at ${width}px`);
        assert.doesNotMatch(rendered.text, /\bNaN\b|\bundefined\b/);
        if (level === 1) levelOnePrompt = rendered.prompt;
        else assert.notEqual(rendered.prompt, levelOnePrompt, `Level 2 repeats level 1: ${lessonId}`);
        states++;
      }
      if (
        width === 1280 &&
        [
          "frfos12-gare-durchsage",
          "frfos12-liefertermin-telefon",
          "frfos12-podcast-reparaturcafe",
          "frfos12-statistik-teilnahme",
          "frfos12-equipe-deadline",
          "frfos12-plus-que-parfait",
        ].includes(lessonId)
      ) {
        await evaluate('window.scrollTo(0, 0)');
        await frame();
        await screenshot(`${lessonId}-${theme}`);
      }
    }

    await route("#sources");
    assert.equal(
      await evaluate("document.querySelector('#sources-note').tagName"),
      "DETAILS",
    );
    await evaluate('document.querySelector("#sources-note").open = true');
    assert.ok(await evaluate("document.querySelectorAll('#sources-note a').length >= 2"));
    assert.match(
      await evaluate("document.querySelector('#sources-note').innerText"),
      /Hinweis für Eltern und Lehrkräfte/,
    );
    if (width === 1280) await screenshot(`sources-${theme}`);
    await send("Target.closeTarget", { targetId: tab.targetId });
    targets.pop();
  }

  const tab = await openTab(1280, 1000, false, "light");
  session = tab.sessionId;
  await route(`#lesson=${contract.lessons[0]}&level=1`);
  for (const id of ["sich-vorstellen", "gare-durchsage", "liefertermin-telefon", "podcast-reparaturcafe"]) {
    await route(`#lesson=frfos12-${id}&level=1`);
    const media = await evaluate(`(() => {
      const audio = document.querySelector("audio");
      const transcript = document.querySelector(".listening-panel details");
      return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(Error("audio metadata timed out")), 3000);
        audio.addEventListener("loadedmetadata", () => {
          clearTimeout(timeout);
          resolve({
            duration: audio.duration,
            embedded: audio.src.startsWith("data:audio/"),
            transcriptClosed: !transcript.open,
            language: transcript.querySelector("p").lang,
          });
        }, { once: true });
        audio.addEventListener("error", () => reject(Error("audio file failed")), { once: true });
        audio.load();
      });
    })()`);
    assert.ok(media.duration > 8, `Missing duration for ${id}`);
    assert.equal(media.embedded, true);
    assert.equal(media.transcriptClosed, true);
    assert.equal(media.language, "fr");
    assert.equal(await evaluate(`(() => {
      const marker = document.querySelector(".visual-steps details");
      marker.querySelector("summary").click();
      return marker.open && marker.querySelector("p").textContent.length > 10;
    })()`), true, `Missing interactive explanation for ${id}`);
  }
  await route("#lesson=frfos12-statistik-teilnahme");
  assert.deepEqual(await evaluate('Array.from(document.querySelectorAll("meter"), (bar) => bar.value)'), [20, 10, 10]);
  await route(`#lesson=${contract.lessons[0]}&level=1`);
  const reset = await evaluate(`(() => {
    const draft = document.querySelector("#draft");
    draft.value = "Ein eigener Text, der nach dem Zurücksetzen verschwinden muss.";
    draft.dispatchEvent(new Event("input", { bubbles: true }));
    const before = localStorage.getItem("franzoesisch_fos12_academy_progress_v1");
    window.confirm = () => true;
    document.querySelector("#sources-note").open = true;
    document.querySelector("#reset-progress").click();
    return {
      before: Boolean(before),
      after: localStorage.getItem("franzoesisch_fos12_academy_progress_v1"),
      map: Boolean(document.querySelector(".hero"))
    };
  })()`);
  assert.deepEqual(reset, { before: true, after: null, map: true });
  await send("Target.closeTarget", { targetId: tab.targetId });
  targets.pop();

  assert.deepEqual(errors, [], "No browser runtime exceptions");
  assert.deepEqual(
    requests.filter((url) => !url.startsWith(baseUrl) && !url.startsWith("data:")),
    [],
    "No third-party runtime requests",
  );
  console.log(
    `ok: ${states} lesson/level/theme/viewport views; path, sources, ${contract.lessons.length} lessons, course filters, interactive diagrams, four decoded audio files, mobile, reset and zero external requests.`,
  );
} finally {
  for (const targetId of targets)
    await send("Target.closeTarget", { targetId }).catch(() => {});
  chrome.kill("SIGTERM");
  await closed;
  await new Promise((resolve) => server.close(resolve));
  rmSync(profile, { recursive: true, force: true });
}
