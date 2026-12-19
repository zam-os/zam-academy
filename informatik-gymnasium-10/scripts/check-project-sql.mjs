import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const source = readFileSync(
  new URL("../src/lab/booking-lab.ts", import.meta.url),
  "utf8",
);
const literal = (name) => {
  const match = source.match(
    new RegExp("export const " + name + " = `([^\x60]+)`;"),
  );
  assert.ok(match, `Missing lesson literal: ${name}`);
  return match[1];
};
const db = new DatabaseSync(":memory:");
try {
  db.exec(literal("projectSchema"));
  const atTen = db.prepare(literal("projectQuery"));
  assert.deepEqual(
    atTen.all().map((row) => [row.name, row.slot]),
    [["Atelier", "10:00"]],
  );

  const insert = db.prepare("INSERT INTO Buchung VALUES (?, ?, ?)");
  assert.throws(() => insert.run(12, 1, "10:00"), /UNIQUE constraint failed/);
  assert.throws(
    () => insert.run(12, 9, "10:00"),
    /FOREIGN KEY constraint failed/,
  );
  assert.deepEqual(
    db
      .prepare("SELECT id FROM Buchung")
      .all()
      .map((row) => row.id),
    [11],
  );

  insert.run(12, 2, "10:00");
  insert.run(13, 1, "11:00");
  assert.deepEqual(
    atTen
      .all()
      .map((row) => row.name)
      .sort(),
    ["Atelier", "Studio"],
  );
} finally {
  db.close();
}

const mapping = JSON.parse(
  readFileSync(new URL("../replaces-de-by.json", import.meta.url), "utf8"),
);
for (const fixture of mapping.sources) {
  const raw = readFileSync(new URL(`../${fixture.file}`, import.meta.url));
  assert.equal(createHash("sha256").update(raw).digest("hex"), fixture.sha256);
}
console.log(
  "ok: SQLite example builds, queries and enforces both rules; legacy fixture matches its SHA-256.",
);
