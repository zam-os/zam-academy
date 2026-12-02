// Pass the official page saved as HTML. No network request is made by this check.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";

const [htmlPath] = process.argv.slice(2);
assert.ok(htmlPath, "Usage: node scripts/check-curriculum.mjs <official-fachlehrplan.html>");
const html = readFileSync(htmlPath);
const coverage = JSON.parse(readFileSync(new URL("../coverage.json", import.meta.url), "utf8"));
const { window } = new JSDOM(html.toString("utf8"));
try {
  assert.match(window.document.querySelector("h1")?.textContent ?? "", /Wirtschaft und Recht 9 \(WWG\)/);
  const normalise = (value) => value.replace(/\s+/gu, " ").trim();
  const expected = [
    coverage.rows.filter((row) => row.lb === "1").map((row) => row.competence),
    coverage.contents.filter((row) => row.lb === "1").map((row) => row.content),
    coverage.rows.filter((row) => row.lb === "2.1").map((row) => row.competence),
    coverage.contents.filter((row) => row.lb === "2.1").map((row) => row.content),
    coverage.rows.filter((row) => row.lb === "2.2").map((row) => row.competence),
    coverage.contents.filter((row) => row.lb === "2.2").map((row) => row.content),
  ];
  const actual = [...window.document.querySelectorAll(".thema_absch")]
    .filter((section) => section.querySelector(":scope > ul"))
    .map((section) =>
      [...section.querySelectorAll(":scope > ul > li")].map((item) => {
        item.querySelectorAll("dialog, button").forEach((meta) => meta.remove());
        return normalise(item.textContent);
      }),
    );
  assert.deepEqual(actual, expected);
  const sha = createHash("sha256").update(html).digest("hex");
  console.log(
    `${coverage.rows.length} competence rows and ${coverage.contents.length} content rows, 0 not found`,
  );
  console.log(
    `Source SHA-256 ${sha}${sha === coverage.curriculum_sha256 ? " (matches the editorial snapshot)" : " (current download differs from the editorial snapshot)"}`,
  );
} finally {
  window.close();
}
