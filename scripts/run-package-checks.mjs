#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { discoverApps, readPackageConfig } from "./changed-apps.mjs";

const [mode, input] = process.argv.slice(2);
const config = readPackageConfig();
const apps = new Set(discoverApps());
const run = (binary, args, cwd) => {
  console.log(`${cwd ?? "."}: ${[binary, ...args].join(" ")}`);
  execFileSync(binary, args, { cwd, stdio: "inherit" });
};
const node = (args, cwd) => run(process.execPath, args, cwd);

function assertKnownApp(app) {
  if (!apps.has(app)) throw new Error(`Unknown package: ${app}`);
}

if (mode === "app") {
  assertKnownApp(input);
  const { appChecks = [], browserBuild } = config[input] ?? {};
  for (const check of appChecks) {
    if (check === "verify-browser" && browserBuild) {
      assertKnownApp(browserBuild);
      run("npm", ["ci"], browserBuild);
      run("npm", ["run", "build"], browserBuild);
    }
    if (check === "verify-pages") {
      run("npm", ["run", "build:pages"], input);
      if (!existsSync(`${input}/dist/index.html`) || existsSync(`${input}/dist/physik`)) {
        throw new Error(
          `${input}: the Pages build must contain the course without the offline Physics copy`,
        );
      }
    } else {
      node([`scripts/${check}.mjs`], input);
    }
  }
} else if (mode === "cells") {
  const selected = JSON.parse(input);
  for (const app of selected) assertKnownApp(app);
  if (selected.length > 0) {
    node(["scripts/validate-cells.mjs", ...selected]);
  }
  for (const app of selected) {
    for (const check of config[app]?.cellChecks ?? []) {
      node([`${app}/scripts/${check}.mjs`]);
    }
  }
} else {
  throw new Error("Usage: run-package-checks.mjs app <package> | cells <JSON array>");
}
