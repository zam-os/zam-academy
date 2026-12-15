import { describe, expect, it } from "vitest";
import type { ModelKind } from "../src/model/types";
import { initialModelState, MODEL_SCENARIOS, PARAMS } from "../src/models";
import css from "../src/styles.css?raw";
import {
  hasMotion,
  ILLUSTRATED_LESSONS,
  renderFigure,
} from "../src/ui/figures";
import { renderModelOutput } from "../src/ui/models";

const KINDS = Object.keys(MODEL_SCENARIOS) as ModelKind[];
const RULES = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(
  (match): [string, string] => [
    match[1].replace(/\/\*[\s\S]*?\*\//g, "").trim(),
    match[2],
  ],
);

function tokens(selector: string): Record<string, string> {
  return Object.fromEntries(
    RULES.filter(([name]) => name === selector).flatMap(([, body]) =>
      [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((match) => [
        match[1],
        match[2].trim(),
      ]),
    ),
  );
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const DARK = ':root[data-theme="dark"]';
const DARK_SYSTEM = ':root:not([data-theme="light"])';
const drawing = (html: string): string =>
  html.split('<ul class="figure-legend">')[0];
const legendOf = (html: string): string =>
  html.split('<ul class="figure-legend">')[1] ?? "";

describe("figures of the 50 model labs", () => {
  it("draws every scenario of all 50 models with aria-label and valid legend tones", () => {
    expect(KINDS).toHaveLength(50);
    expect(ILLUSTRATED_LESSONS).toEqual([]);
    for (const kind of KINDS) {
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const html = renderFigure(kind, scenario.values);
        expect(html, kind).toContain('class="physics-figure"');
        expect(html, kind).toContain('role="img"');
        expect(html, kind).toContain("<svg");
        expect(html, kind).not.toContain("NaN");
        expect(html, kind).not.toContain("undefined");
        const label = /aria-label="([^"]*)"/.exec(html)?.[1] ?? "";
        expect(label.length, `${kind}:${scenario.id}`).toBeGreaterThan(50);
        const legend = [...html.matchAll(/<li class="q-([a-z]+)">/g)];
        expect(legend.length, kind).toBeGreaterThanOrEqual(2);
        for (const [, tone] of legend) {
          expect(
            RULES.some(([selector]) => selector === `.q-${tone}`),
            `${kind}: .q-${tone}`,
          ).toBe(true);
        }
      }
    }
    expect(hasMotion("well", MODEL_SCENARIOS.well[0].values)).toBe(false);
    expect(hasMotion("measurement", MODEL_SCENARIOS.measurement[0].values)).toBe(true);
  });

  it("matches every legend tone in the SVG drawing across slider grids", () => {
    const missing: string[] = [];
    let drawings = 0;
    for (const kind of KINDS) {
      const params = PARAMS[kind];
      const grid = params.map((param) => {
        const steps = Math.round((param.max - param.min) / param.step);
        return [...new Set([0, Math.round(steps / 2), steps])]
          .filter((i) => i >= 0 && i <= steps)
          .map((i) => Number((param.min + i * param.step).toFixed(6)));
      });
      const settings = grid.reduce<Array<Record<string, number>>>(
        (all, vals, i) =>
          all.flatMap((s) => vals.map((v) => ({ ...s, [params[i].key]: v }))),
        [{}],
      );
      for (const values of [
        ...MODEL_SCENARIOS[kind].map((s) => s.values),
        ...settings.slice(0, 60),
      ]) {
        const html = renderFigure(kind, values);
        drawings++;
        for (const [, tone, name] of legendOf(html).matchAll(
          /<li class="q-([a-z]+)">.*?<\/span>([^<]*)<\/li>/g,
        )) {
          if (!new RegExp(`q-${tone}(?![a-z])`).test(drawing(html))) {
            missing.push(`${kind} ${JSON.stringify(values)}: ${tone} "${name}"`);
          }
        }
      }
      expect(initialModelState().values).toEqual({});
    }
    expect(drawings).toBeGreaterThan(500);
    expect(missing).toEqual([]);
  });

  it("avoids vertical bars in aria-labels of model readouts", () => {
    for (const kind of KINDS) {
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const labels = [
          ...renderModelOutput(kind, scenario.values).matchAll(
            /aria-label="([^"]*)"/g,
          ),
        ];
        expect(labels.length, kind).toBeGreaterThan(0);
        for (const [, label] of labels) {
          expect(label, kind).not.toContain("|");
        }
      }
    }
  });
});

describe("colour system and WCAG contrast", () => {
  const light = tokens(":root");
  const dark = { ...light, ...tokens(DARK) };

  it("keeps the two dark theme blocks identical across all 5 LB accents", () => {
    expect(Object.keys(tokens(DARK)).length).toBeGreaterThan(15);
    expect(tokens(DARK_SYSTEM)).toEqual(tokens(DARK));
    for (const lb of [1, 2, 3, 4, 5]) {
      expect(tokens(`${DARK_SYSTEM} [data-lb="${lb}"]`)).toEqual(
        tokens(`${DARK} [data-lb="${lb}"]`),
      );
      expect(Object.keys(tokens(`${DARK} [data-lb="${lb}"]`))).toEqual([
        "--accent",
        "--accent-soft",
      ]);
    }
  });

  it("gives each Lernbereich its own accent colour in both themes", () => {
    for (const theme of ["", `${DARK} `]) {
      const accents = [1, 2, 3, 4, 5].map(
        (lb) => tokens(`${theme}[data-lb="${lb}"]`)["--accent"],
      );
      expect(new Set(accents).size).toBe(5);
      expect(accents).not.toContain(
        theme ? dark["--accent"] : light["--accent"],
      );
    }
  });

  it("achieves at least 4.5:1 contrast for text colours on their surfaces", () => {
    const failures: string[] = [];
    const need = (name: string, fg: string, bg: string) => {
      if (contrast(fg, bg) < 4.5) {
        failures.push(
          `${name}: ${fg} on ${bg} = ${contrast(fg, bg).toFixed(2)}`,
        );
      }
    };
    for (const [theme, base] of [
      ["light", light],
      ["dark", dark],
    ] as const) {
      const text = Object.keys(base).filter((key) =>
        /^--(q-.+|ok|danger|gold|muted|ink|accent)$/.test(key),
      );
      expect(text.length).toBe(14);
      for (const key of text) {
        for (const surface of ["--fig-bg", "--surface", "--bg"]) {
          need(`${theme} ${key} on ${surface}`, base[key], base[surface]);
        }
      }
      for (const tone of ["ok", "gold", "danger", "accent"]) {
        need(
          `${theme} ${tone} on its tint`,
          base[`--${tone}`],
          base[`--${tone}-soft`],
        );
      }
      need(`${theme} muted on soft`, base["--muted"], base["--soft"]);
      for (const lb of [1, 2, 3, 4, 5]) {
        const stage = {
          ...base,
          ...tokens(`[data-lb="${lb}"]`),
          ...(theme === "dark" ? tokens(`${DARK} [data-lb="${lb}"]`) : {}),
        };
        for (const surface of ["--surface", "--bg", "--fig-bg", "--accent-soft"]) {
          need(
            `${theme} LB ${lb} accent on ${surface}`,
            stage["--accent"],
            stage[surface],
          );
        }
        need(
          `${theme} LB ${lb} text on tint`,
          stage["--ink"],
          stage["--accent-soft"],
        );
        need(
          `${theme} LB ${lb} white on gradient start`,
          "#ffffff",
          stage["--grad-a"],
        );
        need(
          `${theme} LB ${lb} white on gradient end`,
          "#ffffff",
          stage["--grad-b"],
        );
      }
    }
    expect(failures).toEqual([]);
  });
});
