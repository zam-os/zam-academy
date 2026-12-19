import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const chrome =
  process.env.CHROME_BIN ??
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome");
const html = readFileSync(
  new URL("../dist/index.html", import.meta.url),
  "utf8",
);
const scratch = mkdtempSync(join(tmpdir(), "zam-m10-browser-"));

try {
  // Probe the built offline document after its normal lesson entry point runs.
  const path = join(scratch, "lesson.html");
  writeFileSync(
    path,
    html.replace(
      "</body>",
      `<script type="module">
    const intro = document.querySelector(".lesson-intro");
    const lab = document.querySelector("#lab-card");
    const guide = document.querySelector(".guide");
    const exercise = document.querySelector("#exercise-card .task-prompt");
    const before = (first, second) =>
      Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING);
    const box = (el) => el.getBoundingClientRect();
    const narrow = innerWidth <= 1000;
    const displayed = intro && lab?.querySelector("svg") && guide && exercise;
    const ok = displayed && before(intro, lab) && before(lab, guide) &&
      box(intro).bottom <= box(lab).top && (
        narrow ? box(lab).bottom <= box(guide).top :
          box(lab).left >= box(guide).right && Math.abs(box(lab).top - box(guide).top) <= 1
      );
    document.documentElement.dataset.layoutCheck = ok ? (narrow ? "narrow" : "wide") : "failed";
  </script></body>`,
    ),
  );

  for (const [width, layout] of [
    [700, "narrow"],
    [1280, "wide"],
  ]) {
    const rendered = execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--disable-background-networking",
        "--no-first-run",
        `--user-data-dir=${join(scratch, layout)}`,
        `--window-size=${width},960`,
        "--virtual-time-budget=1500",
        "--dump-dom",
        `${pathToFileURL(path).href}#lesson=wachstumsvergleich&level=1`,
      ],
      { encoding: "utf8", maxBuffer: 2 * 1024 * 1024, timeout: 45_000 },
    );
    const actual = /<html\b[^>]*data-layout-check="([^"]+)"/.exec(
      rendered,
    )?.[1];
    assert.equal(actual, layout, `${layout} lesson layout at ${width}px`);
  }
  console.log(
    "The lesson title and lab precede the guide in document order. The lab precedes the guide on narrow screens and sits alongside it on wide screens.",
  );
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
