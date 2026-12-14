import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import type { ModelKind } from "../src/model/types";
import { initialModelState, MODEL_SCENARIOS, PARAMS } from "../src/models";
import css from "../src/styles.css?raw";
import { renderFigure, renderIllustration } from "../src/ui/figures";
import { renderModel, renderModelOutput } from "../src/ui/models";

const KINDS = Object.keys(MODEL_SCENARIOS) as ModelKind[];
const STAGE_IDS = ["bw", "dy", "en", "kb", "sw", "fe", "in"] as const;
/** Every innermost rule of the stylesheet as [selector, declarations]. */
const RULES = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(
  (match): [string, string] => [
    match[1]!.replace(/\/\*[\s\S]*?\*\//g, "").trim(),
    match[2]!,
  ],
);
function tokens(selector: string): Record<string, string> {
  return Object.fromEntries(
    RULES.filter(([name]) => name === selector).flatMap(([, body]) =>
      [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((match) => [
        match[1]!,
        match[2]!.trim(),
      ]),
    ),
  );
}
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255)
    .map((channel) =>
      channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    );
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
/** WCAG contrast ratio of two #rrggbb colours. */
function contrast(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high! + 0.05) / (low! + 0.05);
}
const DARK = ':root[data-theme="dark"]',
  DARK_SYSTEM = ':root:not([data-theme="light"])';
/** The drawing of a figure without the legend below it. */
const drawing = (html: string): string =>
  html.split('<ul class="figure-legend">')[0]!;
/** The legend of a figure, or nothing when it has none. */
const legendOf = (html: string): string =>
  html.split('<ul class="figure-legend">')[1] ?? "";

describe("Zeichnungen der Modelle", () => {
  it("draws every comparison of every model with a text alternative and a legend", () => {
    for (const kind of KINDS)
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const html = renderFigure(kind, scenario.values);
        expect(html, kind).toContain('class="physics-figure"');
        expect(html, kind).toContain('role="img"');
        const label = /aria-label="([^"]*)"/.exec(html)?.[1] ?? "";
        expect(label.length, `${kind} ${scenario.id}`).toBeGreaterThan(60);
        const legend = [...html.matchAll(/<li class="q-([a-z]+)">/g)];
        expect(legend.length, kind).toBeGreaterThanOrEqual(1);
        // Every tone of the legend has its colour in the stylesheet.
        for (const [, tone] of legend)
          expect(
            RULES.some(([selector]) => selector === `.q-${tone}`),
            `${kind}: .q-${tone}`,
          ).toBe(true);
      }
  });
  it("names in the legend only what the drawing shows, on a grid of all sliders", () => {
    const missing: string[] = [];
    let drawings = 0;
    for (const kind of KINDS) {
      const params = PARAMS[kind],
        grid = params.map((param) => {
          const steps = Math.round((param.max - param.min) / param.step);
          return [...new Set([0, Math.round(steps / 2), steps])].map((step) =>
            Number((param.min + step * param.step).toFixed(6)),
          );
        }),
        settings = grid.reduce<Array<Record<string, number>>>(
          (all, values, index) =>
            all.flatMap((setting) =>
              values.map((value) => ({
                ...setting,
                [params[index]!.key]: value,
              })),
            ),
          [{}],
        );
      for (const values of [
        ...MODEL_SCENARIOS[kind].map((scenario) => scenario.values),
        ...settings,
      ]) {
        const html = renderFigure(kind, values);
        drawings++;
        for (const [, tone, name] of legendOf(html).matchAll(
          /<li class="q-([a-z]+)">.*?<\/span>([^<]*)<\/li>/g,
        ))
          if (!new RegExp(`q-${tone}(?![a-z])`).test(drawing(html)))
            missing.push(
              `${kind} ${JSON.stringify(values)}: ${tone} "${name}"`,
            );
      }
    }
    expect(drawings).toBeGreaterThan(300);
    expect(missing).toEqual([]);
  });
  it("reads no figure aloud with a vertical bar", () => {
    for (const kind of KINDS)
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const labels = [
          ...renderModelOutput(kind, scenario.values).matchAll(
            /aria-label="([^"]*)"/g,
          ),
        ];
        expect(labels.length, kind).toBeGreaterThan(0);
        for (const [, label] of labels) expect(label, kind).not.toContain("|");
      }
  });
  it("keeps every coordinate of every figure inside the canvas", () => {
    for (const kind of KINDS)
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const html = renderFigure(kind, scenario.values);
        for (const [, value] of html.matchAll(
          /\s(?:x|y|x1|x2|y1|y2|cx|cy|r|rx|ry|width|height)="(-?[\d.]+)"/g,
        ))
          expect(
            Math.abs(Number(value)),
            `${kind} ${scenario.id}`,
          ).toBeLessThan(2000);
      }
  });
  it("shows a choice as named buttons and a quantity as a slider with its value", () => {
    for (const kind of KINDS) {
      const lesson = LESSONS.find((entry) => entry.model === kind)!;
      const html = renderModel(lesson, [], initialModelState());
      for (const param of PARAMS[kind])
        if (param.options) {
          expect(param.options.length, `${kind} ${param.key}`).toBe(
            Math.round((param.max - param.min) / param.step) + 1,
          );
          expect(html, `${kind} ${param.key}`).not.toContain(
            `data-model-range="${param.key}"`,
          );
          for (const option of param.options)
            expect(html, `${kind} ${param.key}`).toContain(
              `>${option}</button>`,
            );
          expect(
            html.match(
              new RegExp(
                `data-model-choice="${param.key}" data-value="[^"]+" aria-pressed="true"`,
                "g",
              ),
            ),
            `${kind} ${param.key}`,
          ).toHaveLength(1);
        } else {
          expect(html, `${kind} ${param.key}`).toContain(
            `data-model-range="${param.key}"`,
          );
          expect(html, `${kind} ${param.key}`).toContain(
            `data-value-for="${param.key}"`,
          );
        }
    }
  });
  it("draws the fixed illustrations without a model lab", () => {
    for (const lesson of LESSONS.filter((entry) => !entry.model)) {
      const html = renderIllustration(lesson.id);
      expect(html, lesson.id).toContain('class="physics-figure"');
      expect(html, lesson.id).toContain('role="img"');
      expect(html, lesson.id).not.toMatch(/NaN|Infinity|undefined/);
      expect(
        /aria-label="([^"]*)"/.exec(html)?.[1]?.length ?? 0,
        lesson.id,
      ).toBeGreaterThan(60);
    }
  });
});

describe("Farbsystem", () => {
  const light = tokens(":root"),
    dark = { ...light, ...tokens(DARK) };
  it("keeps the two dark blocks identical", () => {
    expect(Object.keys(tokens(DARK)).length).toBeGreaterThan(15);
    expect(tokens(DARK_SYSTEM)).toEqual(tokens(DARK));
    for (const stage of STAGE_IDS) {
      expect(tokens(`${DARK_SYSTEM} [data-stage="${stage}"]`)).toEqual(
        tokens(`${DARK} [data-stage="${stage}"]`),
      );
      expect(
        Object.keys(tokens(`${DARK} [data-stage="${stage}"]`)),
        stage,
      ).toEqual(["--accent", "--accent-soft"]);
    }
  });
  it("gives each Etappe its own accent in both themes", () => {
    for (const theme of ["", `${DARK} `]) {
      const accents = STAGE_IDS.map(
        (stage) => tokens(`${theme}[data-stage="${stage}"]`)["--accent"],
      );
      expect(new Set(accents).size).toBe(STAGE_IDS.length);
      expect(accents).not.toContain(
        theme ? dark["--accent"] : light["--accent"],
      );
    }
  });
  it("names one colour per kind of physical quantity, distinct in both themes", () => {
    for (const base of [light, dark]) {
      const tones = ["v", "f", "a", "s", "t", "e", "x", "one"].map(
        (tone) => base[`--q-${tone}`],
      );
      for (const colour of tones) expect(colour).toMatch(/^#[0-9a-f]{6}$/);
      expect(new Set(tones).size).toBe(tones.length);
    }
  });
  it("reaches a contrast of 4.5 : 1 for text colours on their surfaces", () => {
    const failures: string[] = [];
    const need = (name: string, fg: string, bg: string) => {
      if (contrast(fg, bg) < 4.5)
        failures.push(
          `${name}: ${fg} on ${bg} = ${contrast(fg, bg).toFixed(2)}`,
        );
    };
    for (const [theme, base] of [
      ["light", light],
      ["dark", dark],
    ] as const) {
      const text = Object.keys(base).filter((key) =>
        /^--(q-.+|ok|danger|gold|muted|ink|accent)$/.test(key),
      );
      expect(text.length).toBe(14);
      for (const key of text)
        for (const surface of ["--fig-bg", "--surface", "--bg"])
          need(`${theme} ${key} on ${surface}`, base[key]!, base[surface]!);
      for (const tone of ["ok", "gold", "danger", "accent"])
        need(
          `${theme} ${tone} on its tint`,
          base[`--${tone}`]!,
          base[`--${tone}-soft`]!,
        );
      need(`${theme} muted on soft`, base["--muted"]!, base["--soft"]!);
      for (const stage of ["", ...STAGE_IDS]) {
        const scoped = stage
          ? {
              ...base,
              ...tokens(`[data-stage="${stage}"]`),
              ...(theme === "dark"
                ? tokens(`${DARK} [data-stage="${stage}"]`)
                : {}),
            }
          : base;
        const name = `${theme} ${stage || "Basis"}`;
        for (const surface of [
          "--surface",
          "--bg",
          "--fig-bg",
          "--accent-soft",
        ])
          need(
            `${name} accent on ${surface}`,
            scoped["--accent"]!,
            scoped[surface]!,
          );
        need(`${name} ink on tint`, scoped["--ink"]!, scoped["--accent-soft"]!);
        need(
          `${name} muted on tint`,
          scoped["--muted"]!,
          scoped["--accent-soft"]!,
        );
        // Filled buttons and badges carry white text on the gradient.
        need(`${name} white on gradient start`, "#ffffff", scoped["--grad-a"]!);
        need(`${name} white on gradient end`, "#ffffff", scoped["--grad-b"]!);
      }
    }
    expect(failures).toEqual([]);
  });
});
