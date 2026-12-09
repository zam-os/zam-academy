import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  affectedRegistryApps,
  changedFilesSince,
  checksSince,
  discoverApps,
  readPackageConfig,
  selectChecks,
} from "./changed-apps.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const apps = ["sql", "uml", "physik-gymnasium-11"];
const only = (...selected) => ({ apps: selected, cells: selected, itMigration: false });

// Package changes often include an atlas entry, the Pages list and docs.
test("adding package checks selects only that package", () => {
  const files = [
    "physik-gymnasium-11/cell.json",
    "academy.json",
    "README.md",
    ".github/workflows/pages.yml",
    "scripts/package-ci.json",
  ];
  const config = { "physik-gymnasium-11": { appChecks: ["verify-release"] } };
  assert.deepEqual(selectChecks(apps, files, config, {}), only("physik-gymnasium-11"));
  assert.deepEqual(
    selectChecks(apps, ["scripts/package-ci.json"], {}, config),
    only("physik-gymnasium-11"),
  );
  assert.deepEqual(selectChecks(apps, ["sql/src/main.ts", "uml/index.html"]), only("sql", "uml"));
});

test("docs, Pages and unrelated registry edits start no package jobs", () => {
  assert.deepEqual(
    selectChecks(apps, [
      "README.md",
      "docs/x.md",
      "academy.json",
      "sql-notes.md",
      ".github/workflows/pages.yml",
    ]),
    only(),
  );
  assert.deepEqual(selectChecks(apps, ["sql"]), only());
});

test("follows dependencies and consumers transitively without pulling in unrelated consumers", () => {
  const packages = ["source", "other", "middle", "consumer", "unrelated"];
  const config = {
    middle: { dependsOn: ["source"] },
    consumer: { dependsOn: ["middle", "other"] },
    unrelated: { dependsOn: ["other"] },
  };
  assert.deepEqual(
    selectChecks(packages, ["source/cell.json"], config),
    only("source", "other", "middle", "consumer"),
  );
  assert.deepEqual(
    selectChecks(packages, ["consumer/cell.json"], config),
    only("source", "other", "middle", "consumer"),
  );
});

test("selects both Natur und Technik and its Physics source in either direction", () => {
  const packages = ["nt-gymnasium-7", "physik-gymnasium-7", "sql"];
  const config = readPackageConfig(root);
  for (const app of packages.slice(0, 2)) {
    assert.deepEqual(
      selectChecks(packages, [`${app}/cell.json`], config),
      only(...packages.slice(0, 2)),
    );
  }
});

test("Biology Grade 7 tests theme-key isolation when another Biology app's HTML changes", () => {
  const packages = ["biologie-gymnasium-9", "biologie-realschule-7", "sql"];
  const config = readPackageConfig(root);
  assert.deepEqual(selectChecks(packages, ["biologie-gymnasium-9/index.html"], config), {
    ...only("biologie-gymnasium-9"),
    apps: packages.slice(0, 2),
  });
  assert.deepEqual(
    selectChecks(packages, ["biologie-gymnasium-9/cell.json"], config),
    only("biologie-gymnasium-9"),
  );
});

test("Informatik Grade 10 runs its coexistence check when a sibling cell changes", () => {
  const siblings = ["algorithmen", "datennetze", "sql", "uml"];
  const consumer = "informatik-realschule-10";
  const packages = [...siblings, consumer].sort();
  const config = readPackageConfig(root);
  for (const app of siblings) {
    const plan = selectChecks(packages, [`${app}/cell.json`], config);
    assert.deepEqual(plan.apps, [app]);
    assert.deepEqual(plan.cells, [app, consumer].sort());
  }
  assert.deepEqual(selectChecks(packages, ["sql/index.html"], config), only("sql"));
});

test("only changes to the registry data used by a package select that package", () => {
  const before = {
    pakete: [
      { app: "uml", lessons: 4 },
      { app: "other", version: "0.1" },
    ],
    faecher: [{ id: "pug", from: 8 }],
  };
  const after = structuredClone(before);
  after.pakete[1].version = "0.2";
  assert.deepEqual(affectedRegistryApps(before, after), []);
  after.pakete[0].lessons += 1;
  assert.deepEqual(affectedRegistryApps(before, after), ["uml"]);
  after.faecher[0].from = 9;
  assert.deepEqual(affectedRegistryApps(before, after), ["uml", "politik-realschule-10"]);
});

test("shared CI changes and an unknown base test every package", () => {
  assert.deepEqual(selectChecks(apps, [".github/workflows/ci.yml"]), only(...apps));
  assert.deepEqual(selectChecks(apps, null), only(...apps));
  assert.equal(changedFilesSince(""), null);
  assert.equal(changedFilesSince("0".repeat(40)), null);
  assert.equal(changedFilesSince("not-a-commit"), null);
});

test("shared cell validation and the shared IT migration have separate scopes", () => {
  const packages = ["algorithmen", "datennetze", "uml"];
  assert.deepEqual(selectChecks(packages, ["scripts/validate-cells.mjs"]), {
    apps: [],
    cells: packages,
    itMigration: true,
  });
  assert.deepEqual(selectChecks(packages, ["scripts/validate-it-migration.mjs"]), {
    ...only(),
    itMigration: true,
  });
  assert.deepEqual(selectChecks(packages, ["datennetze/cell.json"]), {
    ...only("datennetze"),
    itMigration: true,
  });
});

test("the Git base comparison scopes a config-only change", () => {
  const cwd = mkdtempSync(join(tmpdir(), "academy-ci-selection-"));
  try {
    const git = (...args) =>
      execFileSync("git", ["-c", "commit.gpgsign=false", ...args], {
        cwd,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      }).trim();
    git("init", "-q");
    git("config", "user.name", "Academy CI test");
    git("config", "user.email", "academy-ci@example.test");
    for (const folder of ["scripts", "source", "consumer", "unrelated"])
      mkdirSync(join(cwd, folder));
    for (const app of ["source", "consumer", "unrelated"])
      writeFileSync(join(cwd, app, "package.json"), "{}");
    const config = { consumer: { dependsOn: ["source"] } };
    writeFileSync(join(cwd, "scripts/package-ci.json"), JSON.stringify(config));
    git("add", ".");
    git("commit", "-qm", "Base");
    const base = git("rev-parse", "HEAD");
    config.consumer.appChecks = ["verify-release"];
    writeFileSync(join(cwd, "scripts/package-ci.json"), JSON.stringify(config));
    git("commit", "-qam", "Add a check for the consumer");
    assert.deepEqual(checksSince(base, cwd), only("consumer", "source"));
  } finally {
    rmSync(cwd, { force: true, recursive: true });
  }
});

test("CI finds every package that Pages publishes", () => {
  const found = discoverApps(root);
  const workflow = readFileSync(join(root, ".github/workflows/pages.yml"), "utf8");
  const pages = workflow.match(/^\s*for app in (.+); do$/m)[1].split(" ");
  assert.deepEqual(
    pages.filter((app) => !found.includes(app)),
    [],
  );
});

test("the Pages app loop stays inside its run block", () => {
  // A merge once left `for app in …` at column 0. That ends the YAML block
  // scalar, GitHub rejects the workflow and every Pages run fails in 0 s.
  const lines = readFileSync(join(root, ".github/workflows/pages.yml"), "utf8").split("\n");
  const run = lines.findIndex((line) => /^\s+- name: Build site$/.test(line)) + 1;
  assert.match(lines[run], /^ +run: \|$/);
  const indent = lines[run].match(/^ */)[0].length + 2;
  const loop = lines.findIndex((line) => /for app in .+; do$/.test(line));
  assert.ok(loop > run, "the Build site step contains the app loop");
  for (const line of lines.slice(run + 1, loop + 1)) {
    if (line.trim() === "") continue;
    assert.ok(
      line.startsWith(" ".repeat(indent)),
      `indented by at least ${indent} spaces: ${line.slice(0, 40)}`,
    );
  }
});

test("package CI configuration only refers to current packages and scripts", () => {
  const found = new Set(discoverApps(root));
  for (const [
    app,
    { appChecks = [], cellChecks = [], dependsOn = [], browserBuild },
  ] of Object.entries(readPackageConfig(root))) {
    assert.ok(found.has(app), app);
    for (const dependency of dependsOn) {
      assert.notEqual(dependency, app);
      assert.ok(found.has(dependency), `${app}: unknown dependency ${dependency}`);
    }
    if (browserBuild) {
      assert.ok(dependsOn.includes(browserBuild), `${app}: browser build is a dependency`);
      assert.ok(appChecks.includes("verify-browser"), `${app}: missing browser check`);
    }
    for (const check of [...appChecks, ...cellChecks]) {
      if (check === "verify-pages") {
        const pkg = JSON.parse(readFileSync(join(root, app, "package.json"), "utf8"));
        assert.ok(pkg.scripts["build:pages"], app);
      } else {
        assert.ok(
          existsSync(join(root, app, "scripts", `${check}.mjs`)),
          `${app}: missing ${check}`,
        );
      }
    }
  }
});
