#!/usr/bin/env node
// Select the packages whose checks are affected by a Git change.
//   node scripts/changed-apps.mjs <base commit> [--plan]
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";

const CONFIG = "scripts/package-ci.json";
const REGISTRY = "academy.json";
const SHARED_CI = new Set([
  ".github/workflows/ci.yml",
  "scripts/changed-apps.mjs",
  "scripts/run-package-checks.mjs",
]);
const SHARED_CELL_CHECKS = new Set(["scripts/mapping-approval.mjs", "scripts/validate-cells.mjs"]);
const IT_PACKAGES = ["algorithmen", "datennetze"];
const IT_CHECK_INPUTS = new Set([
  "scripts/validate-it-migration.mjs",
  "tests/fixtures/de-by-realschule-9-informatik-algorithmen-strukturen-kvt.json",
]);

const git = (args, cwd) =>
  execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });

export const readPackageConfig = (cwd = process.cwd()) =>
  JSON.parse(readFileSync(join(cwd, CONFIG), "utf8"));

export function discoverApps(cwd = process.cwd()) {
  return git(["ls-files", "-z", "*/package.json"], cwd)
    .split("\0")
    .filter((file) => file.split("/").length === 2)
    .map((file) => file.split("/")[0])
    .sort();
}

/** Files changed between `base` and HEAD, or null when `base` is unusable. */
export function changedFilesSince(base, cwd = process.cwd()) {
  if (!base || /^0+$/.test(base)) return null;
  try {
    return git(["diff", "--name-only", "--no-renames", "-z", base, "HEAD", "--"], cwd)
      .split("\0")
      .filter(Boolean);
  } catch {
    return null;
  }
}

function expandApps(seeds, neighbours) {
  const selected = new Set(seeds);
  for (const app of selected) {
    for (const neighbour of neighbours(app)) selected.add(neighbour);
  }
  return selected;
}

export function selectChecks(apps, files, config = {}, before = config, registryApps = []) {
  if (files === null || files.some((file) => SHARED_CI.has(file))) {
    return { apps, cells: apps, itMigration: IT_PACKAGES.some((app) => apps.includes(app)) };
  }

  const changedFolders = new Set(
    files.filter((file) => file.includes("/")).map((file) => file.split("/")[0]),
  );
  const changed = apps.filter(
    (app) => changedFolders.has(app) || !isDeepStrictEqual(config[app], before[app]),
  );
  const dependencies = (app) => config[app]?.dependsOn ?? [];
  const consumers = (app) => apps.filter((candidate) => dependencies(candidate).includes(app));
  const affectedPackages = (seeds) => expandApps(expandApps(seeds, consumers), dependencies);
  const matchingInputs = (field) =>
    apps.filter((app) =>
      config[app]?.[field]?.some((pattern) =>
        files.some((file) => posix.matchesGlob(file, pattern)),
      ),
    );
  const required = affectedPackages(changed);
  const appInputs = affectedPackages([...registryApps, ...matchingInputs("appInputs")]);
  const cellInputs = new Set(matchingInputs("cellInputs"));
  const cells = files.some((file) => SHARED_CELL_CHECKS.has(file))
    ? apps
    : apps.filter((app) => required.has(app) || cellInputs.has(app));
  return {
    apps: apps.filter((app) => required.has(app) || appInputs.has(app)),
    cells,
    itMigration:
      IT_PACKAGES.some((app) => cells.includes(app)) ||
      files.some((file) => IT_CHECK_INPUTS.has(file)),
  };
}

// Package tests read these parts of the atlas. A change to another package's
// listing only needs the repository-wide registry checks.
export function affectedRegistryApps(before, after) {
  const uml = (registry) => registry.pakete?.find((pkg) => pkg.app === "uml")?.lessons;
  const politics = (registry) => {
    const pkg = registry.pakete?.find((entry) => entry.app === "politik-realschule-10");
    return [
      pkg && [pkg.fach, pkg.grade, pkg.school],
      registry.faecher?.find((subject) => subject.id === "pug")?.from,
      registry.kein_unterricht?.filter((entry) => entry.fach === "pug"),
      registry.fachverbunde?.find((group) => group.id === "gpg"),
    ];
  };
  return Object.entries({ uml, "politik-realschule-10": politics })
    .filter(([, project]) => !isDeepStrictEqual(project(before), project(after)))
    .map(([app]) => app);
}

function jsonAt(commit, file, cwd) {
  let content;
  try {
    content = git(["show", `${commit}:${file}`], cwd);
  } catch {
    return {};
  }
  return JSON.parse(content);
}

export function checksSince(base, cwd = process.cwd()) {
  const apps = discoverApps(cwd);
  const files = changedFilesSince(base, cwd);
  const config = readPackageConfig(cwd);
  const before = files?.includes(CONFIG) ? jsonAt(base, CONFIG, cwd) : config;
  const registryApps = files?.includes(REGISTRY)
    ? affectedRegistryApps(jsonAt(base, REGISTRY, cwd), jsonAt("HEAD", REGISTRY, cwd))
    : [];
  return selectChecks(apps, files, config, before, registryApps);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const plan = checksSince(process.argv[2]);
  console.log(JSON.stringify(process.argv[3] === "--plan" ? plan : plan.apps));
}
