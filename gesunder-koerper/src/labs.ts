import { arrow, glyph, person } from "./figures";
import { svgIcon } from "./figures/icons";
import type { LabKind } from "./model/types";
import {
  changeGuide,
  evaluateGuide,
  type GuideCase,
  type GuideDef,
  guideInitial,
  type GuideKey,
  type GuideState,
} from "./models/guide";
import {
  AIDS,
  BACKS,
  changeLever,
  CM_MAX,
  CM_MIN,
  CM_STEP,
  evaluateLever,
  HEIGHTS,
  type HeightId,
  KG_MAX,
  KG_MIN,
  LEVER_CASES,
  LEVER_INITIAL,
  type LeverKey,
  type LeverState,
  loadForce,
} from "./models/lever-lab";
import { SLEEP_GUIDE } from "./models/sleep-guide-lab";
import {
  BEDTIME,
  changeSleepModel,
  CLOCK_TEXT,
  clockSignal,
  type CurvePoint,
  EVENINGS,
  evaluateSleepModel,
  hourText,
  MORNINGS,
  NAPS,
  PRESSURE_TEXT,
  pressureCurve,
  SLEEP_MODEL_INITIAL,
  type SleepModelKey,
  type SleepModelState,
  WAKE_MAX,
  WAKE_MIN,
} from "./models/sleep-model-lab";
import {
  changeStrength,
  COMEBACKS,
  evaluateStrength,
  type PlanWeek,
  REPS_MAX,
  repsText,
  RULES,
  SETS_LOW,
  SETS_MAX,
  setsText,
  STRENGTH_INITIAL,
  STRENGTH_PERSONS,
  type StrengthKey,
  type StrengthPerson,
  type StrengthState,
} from "./models/strength-lab";
import { WARNING_GUIDE } from "./models/warning-guide-lab";
import {
  BALANCE_DAYS,
  blockMinutes,
  type BlockKey,
  type BlockKind,
  changeWeek,
  daysText,
  evaluateWeek,
  MAX_DAYS,
  MINUTES_HIGH,
  MINUTES_LOW,
  MINUTES_SCALE,
  STRENGTH_DAYS,
  WEEK_INITIAL,
  WEEK_PERSONS,
  type WeekPerson,
  type WeekState,
} from "./models/week-lab";
import { refsHtml } from "./refs";
import { esc } from "./workshop";

export interface AllLabStates {
  sleepModel: SleepModelState;
  sleepGuide: GuideState;
  warningGuide: GuideState;
  week: WeekState;
  strength: StrengthState;
  lever: LeverState;
  /** Reached goal ids per lab, kept across case switches and separate from the live verdict. */
  reachedGoals: Record<LabKind, Set<string>>;
}

export function initialLabStates(): AllLabStates {
  return {
    sleepModel: { ...SLEEP_MODEL_INITIAL },
    sleepGuide: guideInitial(SLEEP_GUIDE),
    warningGuide: guideInitial(WARNING_GUIDE),
    week: { ...WEEK_INITIAL },
    strength: { ...STRENGTH_INITIAL },
    lever: { ...LEVER_INITIAL },
    reachedGoals: {
      "sleep-model": new Set<string>(),
      "sleep-guide": new Set<string>(),
      "warning-guide": new Set<string>(),
      "week-budget": new Set<string>(),
      "strength-planner": new Set<string>(),
      "lever-bench": new Set<string>(),
    },
  };
}

/** Sources behind the feedback of each lab; the lesson lists them together with those of its text. */
export const LAB_REFS: Readonly<Record<LabKind, readonly string[]>> = {
  "sleep-model": ["borbely-2016", "niosh-schlafdruck", "niosh-innere-uhr", "niosh-nachmittag", "niosh-licht"],
  "sleep-guide": SLEEP_GUIDE.cases.flatMap((x) => x.refs),
  "warning-guide": WARNING_GUIDE.cases.flatMap((x) => x.refs),
  "week-budget": ["bull-2020", "who-europa", "holtermann-2021"],
  "strength-planner": ["iversen-2021", "acsm-2026", "plotkin-2022", "grgic-2022", "coleman-2024", "hs-infekt", "hs-ausdauer", "hs-myokarditis"],
  "lever-bench": ["lasthandhabv-anhang", "lasthandhabv-2", "dguv-208-033", "saraceni-2020", "verbeek-2011"],
};

interface Goal {
  readonly id: string;
  readonly label: string;
  readonly done: boolean;
}

function goalsHtml(live: readonly Goal[], reachedSet: Set<string>): string {
  for (const g of live) if (g.done) reachedSet.add(g.id);
  const goals = live.map((g) => ({ ...g, done: reachedSet.has(g.id) }));
  const reached = goals.filter((g) => g.done).length;
  return `<div class="lab-goals" data-lab-goals>
    <h3>Experimentierziele (${reached} / ${goals.length} erreicht)</h3>
    <ul>${goals
      .map(
        (g) =>
          `<li class="${g.done ? "goal-done" : ""}"><span class="goal-mark" aria-hidden="true">${g.done ? "✓" : "○"}</span><span>${esc(g.label)}</span></li>`,
      )
      .join("")}</ul>
  </div>`;
}

/** HTML of the parts of a lab that follow the learner's input, one entry per `data-<prefix>-live` slot. */
export type LiveSlots = Readonly<Record<string, string>>;

/**
 * Returns an update function that rewrites only the slots whose content changed. The slot elements stay in the
 * document: screen readers announce a verdict only inside a `role="status"` that already exists, and controls
 * keep focus. Identical content is skipped, so the same verdict is not read out twice.
 */
export function liveSlotUpdater(panel: ParentNode, prefix: string, slotsOf: () => LiveSlots): () => void {
  let shown = slotsOf();
  return () => {
    const next = slotsOf();
    for (const [name, html] of Object.entries(next)) {
      if (html === shown[name]) continue;
      const slot = panel.querySelector<HTMLElement>(`[data-${prefix}-live="${name}"]`);
      if (slot) slot.innerHTML = html;
    }
    shown = next;
  };
}

type Level = "ok" | "caution" | "hazard";

const STATUS_FILL: Record<Level, string> = {
  ok: 'class="svg-ok-fill" opacity="0.24"',
  hazard: 'class="svg-warn-fill" opacity="0.24"',
  caution: 'class="svg-highlight-row"',
};

/** Content for a persistent `role="status"` slot; screen readers announce changes inside it. */
function statusHtml(level: Level, summary: string, notes: readonly string[]): string {
  const css = level === "ok" ? "lab-ok" : level === "hazard" ? "lab-issues" : "lab-caution";
  const list = notes.length ? `<ul>${notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "";
  return `<div class="${css}"><strong>${esc(summary)}</strong>${list}</div>`;
}

/** The case as it starts; the sliders and choices below may already say something else. */
const startSceneHtml = (text: string): string => `<p style="margin:0"><strong>Ausgangslage:</strong> ${esc(text)}</p>`;

/** Same values as in the SVG, shown as text on narrow screens where the SVG labels get tiny. */
function narrowValues(rows: readonly (readonly [string, string])[]): string {
  const list = rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  return `<dl class="lab-narrow-values">${list}</dl>`;
}

function basisHtml(ids: readonly string[]): string {
  const unique = [...new Set(ids)];
  return unique.length ? `Belege zur aktuellen Auswahl: ${refsHtml(unique)}` : "";
}

/** Radio group. Without `selected` nothing is checked, which keeps slot content independent of the answers. */
function radios(
  prefix: string,
  key: string,
  legend: string,
  options: readonly { readonly id: string; readonly label: string }[],
  selected = "",
  wide = false,
): string {
  return `<fieldset class="lab-choice${wide ? " lab-span-full" : ""}"><legend>${esc(legend)}</legend>${options
    .map(
      (o) => `<label class="lab-toggle">
        <input type="radio" name="${prefix}-${key}" value="${o.id}" data-${prefix}="${key}" ${o.id === selected ? "checked" : ""}/>
        <span>${esc(o.label)}</span>
      </label>`,
    )
    .join("")}</fieldset>`;
}

function slider(prefix: string, key: string, label: string, min: number, max: number, value: number, text: string, step = 1): string {
  return `<label><span>${esc(label)}: <strong data-${prefix}-live="${key}">${esc(text)}</strong></span>
    <input type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${esc(label)}" aria-valuetext="${esc(text)}" style="--control-value:${value};--attr-min:${min};--attr-max:${max}" data-${prefix}="${key}"/>
  </label>`;
}

function shell(kind: LabKind, eyebrow: string, title: string, intro: string, body: string): string {
  return `<section class="panel lab-panel" data-lab="${kind}" aria-labelledby="lab-${kind}-title">
    <div class="panel-heading"><span class="eyebrow eyebrow-icon">${svgIcon("lab", 14)} ${eyebrow}</span></div>
    <h2 id="lab-${kind}-title">${esc(title)}</h2>
    <p class="small">${esc(intro)}</p>
    ${body}
  </section>`;
}

/** Heading line of every lab picture: what is shown on the left, the verdict on the right. */
function svgHead(left: string, pill: string, level: Level): string {
  return `<text x="20" y="27" class="svg-label">${esc(left)}</text>
    <rect x="470" y="10" width="204" height="26" rx="8" ${STATUS_FILL[level]}/>
    <text x="572" y="27" text-anchor="middle" class="svg-small-strong">${esc(pill)}</text>`;
}

function svgFrame(height: number, aria: string, body: string): string {
  return `<svg class="lab-svg" viewBox="0 0 690 ${height}" role="img" aria-label="${esc(aria)}">
    <rect x="0" y="0" width="690" height="${height}" rx="12" class="svg-canvas"/>${body}</svg>`;
}

const textLines = (x: number, y: number, rows: readonly string[], css: string, gap = 17): string =>
  rows.map((t, i) => `<text x="${x}" y="${y + i * gap}" class="${css}">${esc(t)}</text>`).join("");

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 1a · sleep model
// ---------------------------------------------------------------------------------------------------------------------

const TIME_X0 = 56;
const TIME_PX = 12.6;
const timeX = (t: number): number => TIME_X0 + t * TIME_PX;

const PRESSURE_BASE = 176;
const PRESSURE_PX = 145;
const CLOCK_MID = 268;
const CLOCK_PX = 27;

function curvePath(points: readonly CurvePoint[], y: (value: number) => number): string {
  return points
    .filter((_, i) => i % 6 === 0 || i === points.length - 1)
    .map((p, i) => `${i ? "L" : "M"}${timeX(p.t).toFixed(1)} ${y(p.value).toFixed(1)}`)
    .join("");
}

const clockPoints = (shift: number): readonly CurvePoint[] =>
  Array.from({ length: 577 }, (_, i) => ({ t: i / 12, value: clockSignal(i / 12, shift) }));

const pressureY = (v: number): number => PRESSURE_BASE - v * PRESSURE_PX;
const clockY = (v: number): number => CLOCK_MID - v * CLOCK_PX;

function sleepModelSvg(state: SleepModelState): string {
  const ev = evaluateSleepModel(state);
  const nap = NAPS.find((n) => n.id === state.nap);
  const bands = [0, 24].flatMap((day) => [
    { from: day, to: day + state.wake, kind: "night" },
    { from: day + BEDTIME, to: day + 24, kind: "night" },
    ...(nap?.hours ? [{ from: day + nap.start, to: day + nap.start + nap.hours, kind: "nap" }] : []),
  ]);
  const panel = (y: number, h: number): string =>
    `<rect x="${TIME_X0}" y="${y}" width="${(48 * TIME_PX).toFixed(1)}" height="${h}" rx="6" class="svg-card"/>${bands
      .map(
        (b) =>
          `<rect data-band="${b.kind}" x="${timeX(b.from).toFixed(1)}" y="${y}" width="${((b.to - b.from) * TIME_PX).toFixed(1)}" height="${h}" fill="var(--viz-a)" opacity="${b.kind === "nap" ? 0.3 : 0.14}"/>`,
      )
      .join("")}`;
  const bedLines = (y: number, h: number): string =>
    [0, 24]
      .map((day) => timeX(day + BEDTIME).toFixed(1))
      .map((x) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + h}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 4"/>`)
      .join("");
  const curve = nap ? pressureCurve(state.wake, nap.id) : null;
  const plain = pressureCurve(state.wake, "none");
  const atBed = (points: readonly CurvePoint[], day: number): number => points.find((p) => p.t >= day + BEDTIME - 0.001)!.value;
  const open = (y: number, text: string): string =>
    `<rect x="${timeX(24) - 236}" y="${y - 22}" width="472" height="34" rx="8" class="svg-card"/><text x="${timeX(24)}" y="${y}" text-anchor="middle" class="svg-sub">${text}</text>`;

  return (
    svgFrame(
      366,
      `Zwei Kurven über zwei Tage. Aufstehen um ${hourText(state.wake)}, Schlafenszeit 23 Uhr. Nickerchen: ${nap?.label ?? "noch offen"}. Schlafdruck um 23 Uhr: ${ev.pressure ? PRESSURE_TEXT[ev.pressure] : "noch offen"}. Innere Uhr: ${ev.clock ? CLOCK_TEXT[ev.clock] : "noch offen"}. Modell, keine Vorhersage`,
      `${svgHead(`Alex’ Tag: auf um ${hourText(state.wake)}, ins Bett um 23 Uhr`, ev.pill, ev.statusLevel)}
      <text x="${TIME_X0}" y="54" class="svg-small-strong">Schlafdruck</text>
      ${curve && nap!.hours ? `<line x1="452" y1="50" x2="478" y2="50" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/><text x="484" y="54" class="svg-sub-tiny">zum Vergleich: ohne Nickerchen</text>` : ""}
      ${panel(62, 118)}${bedLines(62, 118)}
      ${curve && nap!.hours ? `<path data-curve="plain" d="${curvePath(plain, pressureY)}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>` : ""}
      ${
        curve
          ? `<path data-curve="pressure" data-nap="${nap!.id}" d="${curvePath(curve, pressureY)}" fill="none" stroke="var(--accent)" stroke-width="3.2" stroke-linejoin="round"/>
      ${[0, 24].map((day) => `<circle data-bed-pressure="${atBed(curve, day).toFixed(3)}" cx="${timeX(day + BEDTIME).toFixed(1)}" cy="${pressureY(atBed(curve, day)).toFixed(1)}" r="6" fill="${ev.pressure === "enough" ? "var(--success)" : "var(--gold)"}" stroke="var(--surface)" stroke-width="2"/>`).join("")}`
          : open(126, "Wähle ein Nickerchen, dann erscheint die Kurve.")
      }
      <text x="${TIME_X0}" y="208" class="svg-small-strong">Innere Uhr: Wachsignal</text>
      ${ev.shift ? `<line x1="452" y1="204" x2="478" y2="204" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/><text x="484" y="208" class="svg-sub-tiny">zum Vergleich: im Takt</text>` : ""}
      ${panel(216, 98)}${bedLines(216, 98)}
      ${ev.shift ? `<path data-curve="even" d="${curvePath(clockPoints(0), clockY)}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>` : ""}
      ${
        ev.shift === null
          ? open(270, "Wähle das Licht am Morgen und am Abend, dann erscheint die Kurve.")
          : `<path data-curve="clock" data-shift="${ev.shift}" d="${curvePath(clockPoints(ev.shift), clockY)}" fill="none" stroke="var(--viz-b)" stroke-width="3.2" stroke-linejoin="round"/>`
      }
      ${[0, 6, 12, 18, 24, 30, 36, 42, 48].map((t) => `<text x="${timeX(t).toFixed(1)}" y="331" text-anchor="middle" class="svg-sub-tiny">${t % 24} Uhr</text>`).join("")}
      <text x="${TIME_X0}" y="354" class="svg-small-strong">Modell, keine Vorhersage.</text>
      <text x="238" y="354" class="svg-sub-tiny">Getönte Streifen: Schlaf. Gestrichelt: 23 Uhr. Verschiebung vergrößert.</text>`,
    ) +
    narrowValues([
      ["Schlafdruck um 23 Uhr", ev.pressure ? PRESSURE_TEXT[ev.pressure] : "noch offen"],
      ["Innere Uhr", ev.clock ? CLOCK_TEXT[ev.clock] : "noch offen"],
    ])
  );
}

function sleepModelSlots(state: SleepModelState, reached: Set<string>): LiveSlots {
  const ev = evaluateSleepModel(state);
  return {
    wake: esc(hourText(state.wake)),
    svg: sleepModelSvg(state),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

function sleepModelHtml(state: SleepModelState, live: LiveSlots): string {
  return shell(
    "sleep-model",
    "HAUPTLABOR 1a · SCHLAFDRUCK &amp; INNERE UHR",
    "Warum liegt Alex um 23 Uhr wach?",
    "Stell Alex’ Tag ein und sieh zu, was mit Schlafdruck und innerer Uhr passiert. Beide Tage im Bild sind gleich. Das Modell zeigt Richtungen und keine Messwerte.",
    `<div class="lab-label-card">${startSceneHtml("Alex steht am Sonntag erst um 10 Uhr auf und will um 23 Uhr schlafen.")}</div>
    <div class="lab-figure" data-sm-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${slider("sm", "wake", "Alex steht auf um", WAKE_MIN, WAKE_MAX, state.wake, hourText(state.wake), 0.5)}
      ${radios("sm", "nap", "Nickerchen", NAPS, state.nap)}
      ${radios("sm", "morning", "Licht am Morgen", MORNINGS, state.morning)}
      ${radios("sm", "evening", "Licht am Abend", EVENINGS, state.evening)}
    </div>
    <div data-sm-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["sleep-model"])}. Wie stark Licht und Nickerchen wirken, ist bei jedem Menschen anders.</p>
    <div data-sm-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 1b and 2a · case guides
// ---------------------------------------------------------------------------------------------------------------------

const VERDICT_LEVEL = { right: "ok", caution: "caution", hazard: "hazard" } as const;
const VERDICT_MARK = { right: "✓ passt", caution: "noch nicht", hazard: "✕ passt nicht" } as const;

function guideSvg(def: GuideDef, state: GuideState): string {
  const ev = evaluateGuide(def, state);
  const gap = 175 / def.options.length;
  const lanes = def.options
    .map((o, i) => {
      const y = 72 + i * gap;
      const h = gap - 6;
      const on = state.first === o.id;
      const verdict = on ? ev.first!.verdict : null;
      const text = (y + h / 2 + 4.5).toFixed(1);
      const box = `x="292" y="${y.toFixed(1)}" width="382" height="${h.toFixed(1)}" rx="8"`;
      return `<g data-lane="${o.id}" ${verdict ? `data-verdict="${verdict}"` : ""}>
      <rect ${box} class="svg-card"/>
      ${verdict ? `<rect ${box} ${STATUS_FILL[VERDICT_LEVEL[verdict]]}/>` : ""}
      <circle cx="310" cy="${(y + h / 2).toFixed(1)}" r="6" fill="${on ? "var(--accent)" : "none"}" stroke="var(--muted)" stroke-width="1.6"/>
      <text x="326" y="${text}" class="${on ? "svg-small-strong" : "svg-sub"}">${esc(o.short)}</text>
      ${verdict ? `<text x="662" y="${text}" text-anchor="end" class="svg-small-strong">${VERDICT_MARK[verdict]}</text>` : ""}
    </g>`;
    })
    .join("");
  const follow = ev.followUp;
  const chosen = def.options.find((o) => o.id === state.first)?.short;

  return (
    svgFrame(
      352,
      `Fall ${ev.scene.nr}, ${ev.scene.title}. ${def.questions[0]} ${chosen ?? "noch offen"}. ${def.questions[1]} ${follow?.label ?? "noch offen"}. ${ev.pill}. Gelöst: ${state.solved.length} von ${def.cases.length}`,
      `${svgHead(`Fall ${ev.scene.nr}: ${ev.scene.title}`, ev.pill, ev.statusLevel)}
      <rect x="16" y="50" width="244" height="238" rx="12" class="svg-card"/>
      ${person(56, 122, 54, "var(--viz-a)")}${person(94, 122, 46, "var(--viz-c)")}
      <text x="122" y="98" class="svg-sub">Erfundener Fall</text>
      ${textLines(32, 156, ev.scene.lines, "svg-tiny", 20)}
      <text x="292" y="62" class="svg-small-strong">${esc(def.questions[0])}</text>
      ${lanes}
      ${arrow(483, 246, 483, 262, "var(--muted)", 2.4)}
      <g data-follow="${follow?.verdict ?? "open"}">
        <rect x="292" y="264" width="382" height="46" rx="8" class="svg-card" ${follow ? "" : 'stroke-dasharray="5 5"'}/>
        ${follow ? `<rect x="292" y="264" width="382" height="46" rx="8" ${STATUS_FILL[VERDICT_LEVEL[follow.verdict]]}/>` : ""}
        <text x="306" y="282" class="svg-small-strong">${esc(def.questions[1])}</text>
        ${follow ? `<text x="662" y="282" text-anchor="end" class="svg-small-strong">${VERDICT_MARK[follow.verdict]}</text>` : ""}
        <text x="306" y="300" class="${follow ? "svg-tiny" : "svg-sub"}">${esc(follow?.label ?? "noch offen")}</text>
      </g>
      <text x="20" y="334" class="svg-sub">Gelöste Fälle:</text>
      ${def.cases
        .map((x, i) => {
          const done = state.solved.includes(x.id);
          const cx = 122 + i * 30;
          return `<g data-case-dot="${x.nr}" data-done="${done}"><circle cx="${cx}" cy="330" r="11" fill="${done ? "var(--success)" : "var(--surface)"}" stroke="${x.id === state.caseId ? "var(--accent)" : "var(--line)"}" stroke-width="${x.id === state.caseId ? 2.8 : 1.4}"/><text x="${cx}" y="334" text-anchor="middle" class="${done ? "svg-badge-num" : "svg-sub"}">${x.nr}</text></g>`;
        })
        .join("")}`,
    ) +
    narrowValues([
      [def.noteLabels[0], chosen ?? "noch offen"],
      [def.noteLabels[1], follow?.label ?? "noch offen"],
      ["Gelöste Fälle", `${state.solved.length} von ${def.cases.length}`],
    ])
  );
}

interface GuideView {
  readonly kind: LabKind;
  readonly prefix: string;
  readonly def: GuideDef;
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
}

const SLEEP_VIEW: GuideView = {
  kind: "sleep-guide",
  prefix: "sg",
  def: SLEEP_GUIDE,
  eyebrow: "HAUPTLABOR 1b · SCHLAFPROBLEM-LOTSE",
  title: "Abwarten, ändern oder in die Praxis?",
  intro:
    "Entscheide in jedem erfundenen Fall zweimal: Wie dringend ist es, und was kommt als Nächstes? Das Labor übt Entscheidungen und stellt keine Diagnose, auch dir nicht.",
};

const WARNING_VIEW: GuideView = {
  kind: "warning-guide",
  prefix: "wg",
  def: WARNING_GUIDE,
  eyebrow: "HAUPTLABOR 2a · WARNZEICHEN-LOTSE BEI BELASTUNG",
  title: "Zehn Fälle, zwei Entscheidungen",
  intro:
    "Entscheide in jedem erfundenen Fall zweimal: Was muss jetzt sofort passieren, und was kommt danach? Das Labor übt Entscheidungen. Im echten Notfall rufst du die 112.",
};

const guideChoices = (view: GuideView, scene: GuideCase, selected = ""): string =>
  radios(view.prefix, "followUp", `2. ${view.def.questions[1]}`, scene.followUps, selected);

function guideSlots(view: GuideView, state: GuideState, reached: Set<string>): LiveSlots {
  const ev = evaluateGuide(view.def, state);
  return {
    svg: guideSvg(view.def, state),
    scene: `<p style="margin:0"><strong>Fall ${ev.scene.nr}:</strong> ${esc(ev.scene.text)}</p>`,
    // Depends on the case only: choosing an answer must not rebuild the radio button that has the focus.
    choices: guideChoices(view, ev.scene),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    basis: basisHtml(ev.scene.refs),
    goals: goalsHtml(ev.goals, reached),
  };
}

function guideHtml(view: GuideView, state: GuideState, live: LiveSlots): string {
  const { def, prefix } = view;
  const scene = def.cases.find((x) => x.id === state.caseId)!;
  return shell(
    view.kind,
    view.eyebrow,
    view.title,
    view.intro,
    `<div class="lab-controls">
      <label class="lab-span-full">Fall wählen
        <select data-${prefix}="caseId">${def.cases.map((x) => `<option value="${x.id}" ${x.id === state.caseId ? "selected" : ""}>${x.nr}. ${esc(x.title)}</option>`).join("")}</select>
      </label>
    </div>
    <div class="lab-label-card" data-${prefix}-live="scene">${live.scene}</div>
    <div class="lab-figure" data-${prefix}-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${radios(prefix, "first", `1. ${def.questions[0]}`, def.options, state.first)}
      <div data-${prefix}-live="choices">${guideChoices(view, scene, state.followUp)}</div>
    </div>
    <div data-${prefix}-live="status" role="status">${live.status}</div>
    <p class="small" data-${prefix}-live="basis">${live.basis}</p>
    <div data-${prefix}-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 2b · week of movement
// ---------------------------------------------------------------------------------------------------------------------

const WEEK_X0 = 150;
const WEEK_PX = 0.86;
const weekX = (minutes: number): number => WEEK_X0 + minutes * WEEK_PX;
const BLOCK_FILL: readonly string[] = ["var(--viz-a)", "var(--viz-b)", "var(--viz-c)", "var(--accent)"];
const KIND_TEXT: Record<BlockKind, string> = {
  moderate: "mäßig anstrengend",
  vigorous: "zählt doppelt",
  strength: "Kraft",
  combined: "Kraft und Gleichgewicht",
};

/** Seven day boxes with the wanted number of days marked. */
function dayBoxes(name: string, y: number, days: number, wanted: number, color: string): string {
  return (
    Array.from({ length: 7 }, (_, i) => {
      const on = i < days;
      return `<rect data-day="${name}" data-on="${on}" x="${WEEK_X0 + i * 38}" y="${y}" width="30" height="26" rx="6" ${on ? `fill="${color}"` : 'class="svg-track"'}/>`;
    }).join("") +
    `<rect x="${WEEK_X0 - 4}" y="${y - 4}" width="${wanted * 38}" height="34" rx="9" fill="none" stroke="var(--success)" stroke-width="2.2" stroke-dasharray="6 4"/>`
  );
}

function weekSvg(state: WeekState): string {
  const ev = evaluateWeek(state);
  let x = 0;
  const segments = ev.person.blocks
    .map((b, i) => {
      const minutes = blockMinutes(b, state[b.key]);
      if (!minutes) return "";
      const w = minutes * WEEK_PX;
      const g = `<rect data-block="${b.key}" data-minutes="${minutes}" x="${weekX(x).toFixed(1)}" y="76" width="${(w - 1.5).toFixed(1)}" height="40" rx="5" fill="${BLOCK_FILL[i]}"/>${w >= 48 ? `<text x="${(weekX(x) + w / 2).toFixed(1)}" y="101" text-anchor="middle" class="svg-on-fill">${esc(b.short)}</text>` : ""}`;
      x += minutes;
      return g;
    })
    .join("");
  const from65 = ev.person.from65;

  return (
    svgFrame(
      336,
      `Woche von ${ev.person.label}: ${ev.minutes} Ausdauerminuten, empfohlen sind 150 bis 300. ${daysText(ev.strength)} Kraft, empfohlen sind mindestens 2.${from65 ? ` ${daysText(ev.balance)} Kraft mit Gleichgewicht, empfohlen sind ab 65 mindestens 3.` : ""} ${ev.pill}. Darunter zum Vergleich Tonis schwere Arbeit`,
      `${svgHead(`Woche von ${ev.person.label}`, ev.pill, ev.statusLevel)}
      <text x="20" y="92" class="svg-small-strong">Ausdauer</text><text x="20" y="110" class="svg-sub-tiny">${ev.minutes} Minuten</text>
      <rect x="${weekX(0)}" y="76" width="${MINUTES_SCALE * WEEK_PX}" height="40" rx="5" class="svg-track"/>
      ${segments}
      <rect data-target="minutes" x="${weekX(MINUTES_LOW)}" y="70" width="${(MINUTES_HIGH - MINUTES_LOW) * WEEK_PX}" height="52" rx="7" fill="none" stroke="var(--success)" stroke-width="2.4" stroke-dasharray="6 4"/>
      <text x="${weekX((MINUTES_LOW + MINUTES_HIGH) / 2)}" y="62" text-anchor="middle" class="svg-sub-tiny">empfohlen: 150 bis 300</text>
      ${[0, 150, 300, 450, 600].map((m) => `<text x="${weekX(m)}" y="138" text-anchor="middle" class="svg-sub-tiny">${m}</text>`).join("")}
      <text x="20" y="172" class="svg-small-strong">Kraft</text><text x="20" y="190" class="svg-sub-tiny">${daysText(ev.strength)}</text>
      ${dayBoxes("strength", 162, ev.strength, STRENGTH_DAYS, "var(--viz-c)")}
      <text x="432" y="180" class="svg-sub-tiny">empfohlen: an mindestens 2 Tagen</text>
      <g data-balance="${from65}">${
        from65
          ? `<text x="20" y="222" class="svg-small-strong">Kraft und</text><text x="20" y="239" class="svg-small-strong">Gleichgewicht</text>
      ${dayBoxes("balance", 212, ev.balance, BALANCE_DAYS, "var(--viz-b)")}
      <text x="432" y="224" class="svg-sub-tiny">ab 65: an mindestens 3 Tagen</text><text x="432" y="241" class="svg-sub-tiny">${daysText(ev.balance)} geplant</text>`
          : `<text x="20" y="230" class="svg-sub">Kraft mit Gleichgewicht an mindestens 3 Tagen empfiehlt die WHO zusätzlich ab 65.</text>`
      }</g>
      <line x1="20" y1="262" x2="670" y2="262" stroke="var(--line)" stroke-width="1.4"/>
      ${glyph("work", 38, 296, "var(--muted)")}
      <g data-toni><text x="66" y="286" class="svg-small-strong">Zum Vergleich: Toni, fünf Dienste mit Heben und Lagern</text>
      <text x="66" y="304" class="svg-sub-tiny">Die WHO zählt Bewegung bei der Arbeit mit. Sehr schwere Arbeit ging in einer Studie trotzdem</text>
      <text x="66" y="320" class="svg-sub-tiny">mit mehr Risiko einher. Sie ersetzt keine freie Bewegung und keine Erholung.</text></g>`,
    ) +
    narrowValues([
      ["Ausdauer", `${ev.minutes} Minuten, empfohlen 150 bis 300`],
      ["Kraft", `${daysText(ev.strength)}, empfohlen mindestens 2`],
      ...(from65 ? ([["Kraft mit Gleichgewicht", `${daysText(ev.balance)}, empfohlen mindestens 3`]] as const) : []),
      ["Toni zum Vergleich", "Schwere Arbeit ersetzt keine freie Bewegung und keine Erholung."],
    ])
  );
}

const weekSliders = (p: WeekPerson, state?: WeekState): string =>
  p.blocks
    .map((b) => {
      const days = state?.[b.key] ?? 0;
      return slider("wb", b.key, `${b.label}, ${KIND_TEXT[b.kind]}`, 0, MAX_DAYS, days, daysText(days));
    })
    .join("");

function weekSlots(state: WeekState, reached: Set<string>): LiveSlots {
  const ev = evaluateWeek(state);
  return {
    svg: weekSvg(state),
    scene: `<p style="margin:0">${esc(ev.person.text)}</p>`,
    // Depends on the person only: moving a slider must not rebuild it. The day texts below follow the state.
    choices: weekSliders(ev.person),
    ...Object.fromEntries(ev.person.blocks.map((b) => [b.key, esc(daysText(state[b.key]))])),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

function weekHtml(state: WeekState, live: LiveSlots): string {
  return shell(
    "week-budget",
    "HAUPTLABOR 2b · WOCHEN-BEWEGUNGSBUDGET",
    "Bau eine Woche aus dem Alltag",
    "Stell ein, an wie vielen Tagen Alex, Kim oder Renate etwas davon macht. Ausdauer und Kraft haben eigene Balken, weil das eine das andere nicht ersetzt.",
    `<div class="lab-controls">${radios("wb", "personId", "Wessen Woche?", WEEK_PERSONS, state.personId, true)}</div>
    <div class="lab-label-card" data-wb-live="scene">${live.scene}</div>
    <div class="lab-figure" data-wb-live="svg">${live.svg}</div>
    <div class="lab-controls" data-wb-live="choices">${weekSliders(WEEK_PERSONS.find((p) => p.id === state.personId)!, state)}</div>
    <div data-wb-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["week-budget"])}. Wie anstrengend etwas ist, hängt von dir ab. Im Zweifel hilft der Sprechtest.</p>
    <div data-wb-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 3 · strength planner
// ---------------------------------------------------------------------------------------------------------------------

const PLAN_X0 = 146;
const PLAN_COL = 65;
/** Each variant has a band of its own; inside it the bar height follows the repetitions. */
const PLAN_BAND = 48;
const PLAN_BASE = 250;
const REP_PX = 1.75;
const bandBase = (level: number): number => PLAN_BASE - (level - 1) * PLAN_BAND;

function planWeekSvg(w: PlanWeek, p: StrengthPerson): string {
  const x = PLAN_X0 + (w.week - 1) * PLAN_COL;
  const mid = x + PLAN_COL / 2;
  const top = bandBase(4) - PLAN_BAND;
  if (w.level && w.reps) {
    const h = w.reps * REP_PX;
    const y = bandBase(w.level) - h;
    const color = w.kind === "easier" ? "var(--viz-b)" : "var(--accent)";
    return `<g data-week="${w.week}" data-kind="${w.kind}" data-level="${w.level}" data-reps="${w.reps}">
      <rect x="${x + 5}" y="${y.toFixed(1)}" width="${PLAN_COL - 10}" height="${(PLAN_BASE - y).toFixed(1)}" rx="5" fill="${color}" opacity="0.2"/>
      <rect data-bar x="${x + 5}" y="${y.toFixed(1)}" width="${PLAN_COL - 10}" height="${h.toFixed(1)}" rx="5" fill="${color}"/>
      <text x="${mid}" y="${(y - 4).toFixed(1)}" text-anchor="middle" class="svg-small-strong">${w.reps}</text></g>`;
  }
  const word = w.kind === "off" ? p.breakShort : w.kind === "paused" ? "Pause" : "offen";
  const dash = w.kind === "open" ? "4 5" : "none";
  return `<g data-week="${w.week}" data-kind="${w.kind}"><rect x="${x + 5}" y="${top + 4}" width="${PLAN_COL - 10}" height="${PLAN_BASE - top - 4}" rx="5" fill="${w.kind === "open" ? "none" : "var(--line)"}" ${w.kind === "open" ? "" : 'opacity="0.55"'} stroke="var(--line)" stroke-width="1.4" stroke-dasharray="${dash}"/>
    <text x="${mid}" y="${(top + PLAN_BASE) / 2 + 6}" text-anchor="middle" class="${w.kind === "open" ? "svg-sub-tiny" : "svg-small-strong"}">${esc(word)}</text></g>`;
}

const PLAN_WORD: Record<PlanWeek["kind"], string> = { train: "", easier: ", leichter", off: "", paused: "Pause", open: "offen" };

const planWeekText = (w: PlanWeek, p: StrengthPerson): string =>
  w.level ? `${p.variants[w.level - 1]!.short}, ${w.reps} Wdh.${PLAN_WORD[w.kind]}` : w.kind === "off" ? p.breakShort : PLAN_WORD[w.kind];

function strengthSvg(state: StrengthState): string {
  const ev = evaluateStrength(state);
  const p = ev.person;
  const right = PLAN_X0 + 8 * PLAN_COL;
  const enough = state.sets >= SETS_LOW;
  return (
    svgFrame(
      350,
      `Plan von ${p.name} über acht Wochen. ${state.level ? `Gewählt: Stufe ${state.level}, ${p.variants[Number(state.level) - 1]!.short}. ` : ""}${ev.weeks.map((w) => `Woche ${w.week} ${planWeekText(w, p)}`).join("; ")}. ${ev.pill}`,
      `${svgHead(`Acht Wochen von ${p.name}`, ev.pill, ev.statusLevel)}
      ${p.variants
        .map(
          (v, i) => `${state.level === String(i + 1) ? `<rect data-chosen="${i + 1}" x="12" y="${bandBase(i + 1) - PLAN_BAND + 3}" width="${PLAN_X0 - 16}" height="${PLAN_BAND - 6}" rx="7" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="2"/>` : ""}<line x1="20" y1="${bandBase(i + 1)}" x2="${right}" y2="${bandBase(i + 1)}" class="svg-grid"/>
        <text x="20" y="${bandBase(i + 1) - 24}" class="svg-small-strong">Stufe ${i + 1}</text><text x="20" y="${bandBase(i + 1) - 8}" class="svg-sub-tiny">${esc(v.short)}</text>`,
        )
        .join("")}
      ${ev.weeks.map((w) => planWeekSvg(w, p)).join("")}
      ${ev.weeks.map((w) => `<text x="${PLAN_X0 + (w.week - 0.5) * PLAN_COL}" y="269" text-anchor="middle" class="svg-sub-tiny">${w.week}</text>`).join("")}
      <text x="20" y="269" class="svg-sub-tiny">Woche</text>
      <text x="20" y="303" class="svg-small-strong">Sätze pro Woche</text>
      ${Array.from({ length: SETS_MAX }, (_, i) => {
        const x = 160 + i * 32 + (i % 2) * -4;
        return `<rect data-set="${i < state.sets}" x="${x}" y="289" width="22" height="20" rx="5" ${i < state.sets ? 'fill="var(--viz-c)"' : 'class="svg-track"'} ${i < SETS_LOW ? 'stroke="var(--success)" stroke-width="2"' : ""}/>`;
      }).join("")}
      <text x="426" y="304" class="svg-sub-tiny">${state.sets === 0 ? "noch offen, mindestens 4" : enough ? "genug für den Anfang" : "empfohlen: mindestens 4"}</text>
      <text x="20" y="335" class="svg-sub-tiny">Zahl über dem Balken: Wiederholungen je Satz. Die Farbe wechselt in der leichteren Woche.</text>`,
    ) +
    narrowValues([
      ...ev.weeks.map((w) => [`Woche ${w.week}`, planWeekText(w, p)] as const),
      ["Sätze pro Woche", setsText(state.sets)],
    ])
  );
}

const variantRadios = (p: StrengthPerson, selected = ""): string =>
  radios("sp", "level", "Mit welcher Variante beginnt der Plan?", p.variants.map((v, i) => ({ id: String(i + 1), label: v.label })), selected);

function strengthSlots(state: StrengthState, reached: Set<string>): LiveSlots {
  const ev = evaluateStrength(state);
  return {
    svg: strengthSvg(state),
    scene: `<p style="margin:0">${esc(ev.person.text)}</p><p style="margin:8px 0 0"><strong>Unterbrechung:</strong> ${esc(ev.person.breakText)}</p>`,
    choices: variantRadios(ev.person),
    reps: esc(repsText(state.reps)),
    sets: esc(setsText(state.sets)),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

function strengthHtml(state: StrengthState, live: LiveSlots): string {
  const p = STRENGTH_PERSONS.find((x) => x.id === state.personId)!;
  return shell(
    "strength-planner",
    "HAUPTLABOR 3 · KRAFT-STEIGERUNGS-PLANER",
    "Plane acht Wochen mit einer Unterbrechung",
    "Such eine Variante, die zur Person passt, und leg fest, wie es weitergeht. In Woche 5 kommt etwas dazwischen. Entscheide, was danach richtig ist.",
    `<div class="lab-controls">${radios("sp", "personId", "Wessen Plan?", STRENGTH_PERSONS, state.personId, true)}</div>
    <div class="lab-label-card" data-sp-live="scene">${live.scene}</div>
    <div class="lab-figure" data-sp-live="svg">${live.svg}</div>
    <div class="lab-controls"><div class="lab-span-full" data-sp-live="choices">${variantRadios(p, state.level)}</div>
      ${slider("sp", "reps", "Wiederholungen je Satz in Woche 1", 0, REPS_MAX, state.reps, repsText(state.reps))}
      ${slider("sp", "sets", "Sätze pro Woche", 0, SETS_MAX, state.sets, setsText(state.sets), 2)}
      ${radios("sp", "rule", "Wie wird gesteigert?", RULES, state.rule)}
      ${radios("sp", "comeback", "Was gilt für Woche 6?", COMEBACKS, state.comeback)}</div>
    <div data-sp-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["strength-planner"])}. Zwei Wiederholungen mehr pro Woche und „eine Stufe leichter“ sind Faustregeln dieses Kurses. Dein Tempo kann anders sein.</p>
    <div data-sp-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 4 · lever bench
// ---------------------------------------------------------------------------------------------------------------------

/** One scale for the whole scene: 1.5 px per centimetre, across and up. */
const CM_PX = 1.5;
const HIP_X = 92;
const FLOOR_Y = 300;
const HIP_CM = 90;
const TRUNK_CM = 52;
const ARM_CM = 62;
const LOAD_CM: Record<HeightId, number> = { floor: 16, knee: 50, hip: 90 };
const BAR_X = 366;
const NM_PX = 1.44;
/** The second person stands beside and a little behind; the arm reaches this much further, so the hand meets the box. */
const PARTNER_CM = 7;

/** A person seen from the side, looking right: hip fixed, straight arm to the load. */
function lifterSvg(hipX: number, handCm: number, handY: number, back: string, color: string): string {
  const hipY = FLOOR_Y - HIP_CM * CM_PX;
  const dx = handCm;
  const dy = (hipY - handY) / CM_PX;
  const reach = Math.hypot(dx, dy);
  // Shoulder: where a trunk from the hip and an arm from the hand meet, on the upper side.
  const along = (reach ** 2 + TRUNK_CM ** 2 - ARM_CM ** 2) / (2 * reach);
  const across = Math.sqrt(Math.max(0, TRUNK_CM ** 2 - along ** 2));
  const ux = dx / reach;
  const uy = dy / reach;
  const at = (cmX: number, cmY: number): readonly [number, number] => [hipX + cmX * CM_PX, hipY - cmY * CM_PX];
  const leansBack = along * ux - across * uy < 3;
  // Nobody leans back to reach a close load: then the trunk stays upright and the elbow bends instead.
  const sx = leansBack ? 3 : along * ux - across * uy;
  const sy = leansBack ? TRUNK_CM : along * uy + across * ux;
  const [shX, shY] = at(sx, sy);
  const [headX, headY] = at(sx + (sx / TRUNK_CM) * 15, sy + (sy / TRUNK_CM) * 15);
  const [handX] = at(dx, dy);
  // A round back bows away from the load, a straight one is a line.
  const bow = back === "round" ? 13 : 0;
  const [mx, my] = at(sx / 2 - (sy / TRUNK_CM) * bow, sy / 2 + (sx / TRUNK_CM) * bow);
  const span = Math.hypot(dx - sx, dy - sy);
  const bend = Math.sqrt(Math.max(0, (ARM_CM / 2) ** 2 - (span / 2) ** 2));
  const [elX, elY] = at((sx + dx) / 2 + ((dy - sy) / span) * bend, (sy + dy) / 2 - ((dx - sx) / span) * bend);
  const n = (v: number): string => v.toFixed(1);
  return `<g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M${n(hipX)} ${n(hipY)}L${n(hipX + 7)} ${n(FLOOR_Y - 66)}L${n(hipX)} ${FLOOR_Y - 4}h14" stroke-width="10"/>
    <path d="M${n(hipX)} ${n(hipY)}Q${n(mx)} ${n(my)} ${n(shX)} ${n(shY)}" stroke-width="13"/>
    <path d="M${n(shX)} ${n(shY)}${leansBack ? `L${n(elX)} ${n(elY)}` : ""}L${n(handX)} ${n(handY)}" stroke-width="6"/></g>
    <circle cx="${n(headX)}" cy="${n(headY)}" r="14" fill="${color}"/>`;
}

const comma = (v: number, digits: number): string => v.toFixed(digits).replace(".", ",");

function leverSvg(state: LeverState): string {
  const ev = evaluateLever(state);
  const hipY = FLOOR_Y - HIP_CM * CM_PX;
  const loadX = HIP_X + state.cm * CM_PX;
  const loadY = FLOOR_Y - LOAD_CM[state.height] * CM_PX;
  // Same density for every box, so the edge follows the cube root of the weight.
  const edge = (kg: number): number => 11 * Math.cbrt(kg);
  const side = edge(state.aid === "split" ? state.kg / 2 : state.kg);
  const box = (x: number, y: number, s: number, extra = ""): string =>
    `<rect ${extra} x="${(x - s / 2).toFixed(1)}" y="${(y - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="3" fill="var(--viz-b)" stroke="var(--surface)" stroke-width="1.5"/>`;
  const color = "var(--viz-a)";
  const cartX = HIP_X + 62;
  const scene = ev.rolling
    ? `${lifterSvg(HIP_X, 28, hipY + 4, "straight", color)}
      <path d="M${HIP_X + 40} ${hipY + 4}L${cartX} ${FLOOR_Y - 14}H${cartX + 46}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${cartX}" cy="${FLOOR_Y - 9}" r="9" fill="var(--ink)"/>${box(cartX + 8 + side / 2, FLOOR_Y - 17 - side / 2, side, "data-load")}`
    : `${state.aid === "two" ? `<g data-partner transform="translate(-20 -8)">${lifterSvg(HIP_X, state.cm + PARTNER_CM, loadY, state.back, "var(--viz-c)")}</g>` : ""}
      ${lifterSvg(HIP_X, state.cm, loadY, state.back, color)}
      ${box(loadX, loadY, side, "data-load")}
      ${state.aid === "split" ? box(Math.max(loadX + side + 10, HIP_X + 130), FLOOR_Y - side / 2, side) : ""}
      <line x1="${HIP_X}" y1="${hipY}" x2="${HIP_X}" y2="318" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 4"/>
      <line x1="${loadX}" y1="${loadY.toFixed(1)}" x2="${loadX}" y2="318" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 4"/>
      <line data-arm="${state.cm}" x1="${HIP_X}" y1="318" x2="${loadX}" y2="318" stroke="var(--accent)" stroke-width="4"/>
      <text x="${(HIP_X + loadX) / 2}" y="337" text-anchor="middle" class="svg-small-strong">${state.cm} cm</text>`;
  const bar = (y: number, name: string, nm: number, fill: string, tag: string, text: string): string =>
    `<text x="${BAR_X}" y="${y}" class="svg-small-strong">${esc(name)}</text>
    <rect x="${BAR_X}" y="${y + 9}" width="${(300).toFixed(0)}" height="26" rx="5" class="svg-track"/>
    <rect data-moment="${tag}" data-nm="${nm.toFixed(2)}" x="${BAR_X}" y="${y + 9}" width="${(nm * NM_PX).toFixed(1)}" height="26" rx="5" fill="${fill}"/>
    <text x="${BAR_X}" y="${y + 53}" class="svg-sub-tiny">${esc(text)}</text>`;
  const formula = (kg: number, cm: number, nm: number): string => `${loadForce(kg)} N · ${comma(cm / 100, 2)} m = ${Math.round(nm)} Nm`;
  const { start } = ev.scene;
  const now = ev.rolling ? "0 Nm, die Karre trägt" : formula(ev.kg, state.cm, ev.moment);
  return (
    svgFrame(
      356,
      `${ev.scene.label}: Lastmoment am unteren Rücken. Am Anfang ${formula(start.kg, start.cm, ev.startMoment)}, jetzt ${now}. ${ev.pill}`,
      `${svgHead("Lastmoment am unteren Rücken", ev.pill, ev.statusLevel)}
      <line x1="20" y1="${FLOOR_Y}" x2="340" y2="${FLOOR_Y}" stroke="var(--line)" stroke-width="3"/>
      ${scene}
      <circle cx="${HIP_X}" cy="${hipY}" r="6" fill="var(--warn)" stroke="var(--surface)" stroke-width="2"/>
      ${bar(78, "Am Anfang", ev.startMoment, "var(--muted)", "start", formula(start.kg, start.cm, ev.startMoment))}
      ${bar(162, "Jetzt", ev.moment, "var(--accent)", "now", now)}
      <text x="${BAR_X}" y="250" class="svg-small-strong">Kraft mal Abstand</text>
      ${textLines(BAR_X, 269, ["Der rote Punkt ist der untere Rücken. Je weiter", "die Last davon entfernt ist, desto stärker dreht", "sie dort. Dein eigener Oberkörper kommt beim", "Bücken noch dazu und ist hier nicht gerechnet."], "svg-sub-tiny")}`,
    ) +
    narrowValues([
      ["Am Anfang", formula(start.kg, start.cm, ev.startMoment)],
      ["Jetzt", now],
      ["Hebevorgänge", ev.rolling ? "keiner" : String(ev.lifts)],
    ])
  );
}

function leverSlots(state: LeverState, reached: Set<string>): LiveSlots {
  const ev = evaluateLever(state);
  return {
    svg: leverSvg(state),
    scene: startSceneHtml(ev.scene.text),
    kg: `${state.kg} kg`,
    cm: `${state.cm} cm`,
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

function leverHtml(state: LeverState, live: LiveSlots): string {
  return shell(
    "lever-bench",
    "HAUPTLABOR 4 · HEBEL- &amp; RÜCKEN-PRÜFSTAND",
    "Was macht die Last leichter?",
    "Verändere Abstand, Gewicht, Höhe und Hilfe und sieh, wie stark die Last am unteren Rücken dreht. Der Prüfstand rechnet nur Mechanik. Ob jemand Schmerzen bekommt, kann er nicht vorhersagen.",
    `<div class="lab-controls">${radios("lv", "caseId", "Welche Last?", LEVER_CASES, state.caseId, true)}</div>
    <div class="lab-label-card" data-lv-live="scene">${live.scene}</div>
    <div class="lab-figure" data-lv-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${slider("lv", "cm", "Waagerechter Abstand zum Körper", CM_MIN, CM_MAX, state.cm, `${state.cm} cm`, CM_STEP)}
      ${slider("lv", "kg", "Gewicht der ganzen Last", KG_MIN, KG_MAX, state.kg, `${state.kg} kg`)}
      ${radios("lv", "aid", "Welche Hilfe?", AIDS, state.aid)}
      ${radios("lv", "height", "Wo steht die Last?", HEIGHTS, state.height)}
      ${radios("lv", "back", "Und der Rücken?", BACKS, state.back)}</div>
    <div data-lv-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["lever-bench"])}. Gerechnet wird mit 9,81 N je Kilogramm, die Kraft auf ganze Newton gerundet.</p>
    <div data-lv-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Rendering and binding
// ---------------------------------------------------------------------------------------------------------------------

interface LabView {
  readonly prefix: string;
  readonly slots: (states: AllLabStates, reached: Set<string>) => LiveSlots;
  readonly html: (states: AllLabStates, live: LiveSlots) => string;
  /** Applies one input to the state of this lab. */
  readonly change: (states: AllLabStates, key: string, value: string) => void;
  readonly value: (states: AllLabStates, key: string) => string | number;
  readonly valueText?: (states: AllLabStates, key: string) => string;
}

const read = (state: object, key: string): string | number => (state as Record<string, string | number>)[key]!;

const VIEWS: Readonly<Record<LabKind, LabView>> = {
  "sleep-model": {
    prefix: "sm",
    slots: (s, reached) => sleepModelSlots(s.sleepModel, reached),
    html: (s, live) => sleepModelHtml(s.sleepModel, live),
    change: (s, key, value) => {
      s.sleepModel = changeSleepModel(s.sleepModel, key as SleepModelKey, value);
    },
    value: (s, key) => read(s.sleepModel, key),
    valueText: (s) => hourText(s.sleepModel.wake),
  },
  "sleep-guide": {
    prefix: SLEEP_VIEW.prefix,
    slots: (s, reached) => guideSlots(SLEEP_VIEW, s.sleepGuide, reached),
    html: (s, live) => guideHtml(SLEEP_VIEW, s.sleepGuide, live),
    change: (s, key, value) => {
      s.sleepGuide = changeGuide(SLEEP_GUIDE, s.sleepGuide, key as GuideKey, value);
    },
    value: (s, key) => read(s.sleepGuide, key),
  },
  "warning-guide": {
    prefix: WARNING_VIEW.prefix,
    slots: (s, reached) => guideSlots(WARNING_VIEW, s.warningGuide, reached),
    html: (s, live) => guideHtml(WARNING_VIEW, s.warningGuide, live),
    change: (s, key, value) => {
      s.warningGuide = changeGuide(WARNING_GUIDE, s.warningGuide, key as GuideKey, value);
    },
    value: (s, key) => read(s.warningGuide, key),
  },
  "week-budget": {
    prefix: "wb",
    slots: (s, reached) => weekSlots(s.week, reached),
    html: (s, live) => weekHtml(s.week, live),
    change: (s, key, value) => {
      s.week = changeWeek(s.week, key as "personId" | BlockKey, value);
    },
    value: (s, key) => read(s.week, key),
    valueText: (s, key) => daysText(s.week[key as BlockKey]),
  },
  "strength-planner": {
    prefix: "sp",
    slots: (s, reached) => strengthSlots(s.strength, reached),
    html: (s, live) => strengthHtml(s.strength, live),
    change: (s, key, value) => {
      s.strength = changeStrength(s.strength, key as StrengthKey, value);
    },
    value: (s, key) => read(s.strength, key),
    valueText: (s, key) => (key === "reps" ? repsText(s.strength.reps) : setsText(s.strength.sets)),
  },
  "lever-bench": {
    prefix: "lv",
    slots: (s, reached) => leverSlots(s.lever, reached),
    html: (s, live) => leverHtml(s.lever, live),
    change: (s, key, value) => {
      s.lever = changeLever(s.lever, key as LeverKey, value);
    },
    value: (s, key) => read(s.lever, key),
    valueText: (s, key) => (key === "kg" ? `${s.lever.kg} kg` : `${s.lever.cm} cm`),
  },
};

export function labHtml(kind: LabKind, states: AllLabStates): string {
  const view = VIEWS[kind];
  return view.html(states, view.slots(states, states.reachedGoals[kind]));
}

export function bindLab(kind: LabKind, root: HTMLElement, states: AllLabStates): void {
  const panel = root.querySelector<HTMLElement>(`[data-lab="${kind}"]`);
  if (!panel) return;
  const view = VIEWS[kind];
  const attribute = `data-${view.prefix}`;
  const updateSlots = liveSlotUpdater(panel, view.prefix, () => view.slots(states, states.reachedGoals[kind]));

  /** Brings every control in line with the state: a new case resets controls that stay in the document. */
  const syncControls = (): void => {
    panel.querySelectorAll<HTMLInputElement | HTMLSelectElement>(`[${attribute}]`).forEach((el) => {
      const value = view.value(states, el.getAttribute(attribute)!);
      if (el instanceof HTMLSelectElement) el.value = String(value);
      else if (el.type === "radio") el.checked = el.value === value;
      else {
        el.value = String(value);
        el.style.setProperty("--control-value", String(value));
        el.setAttribute("aria-valuetext", view.valueText!(states, el.getAttribute(attribute)!));
      }
    });
  };

  // Some choices are rebuilt for a new case, so the panel listens for all of them. A range slider fires "input" while
  // it moves and "change" at the end; only "input" counts for it.
  const listen = (event: "input" | "change"): void => {
    panel.addEventListener(event, (e) => {
      const el = e.target as HTMLInputElement | HTMLSelectElement;
      const key = el.getAttribute(attribute);
      if (!key || (el.type === "range") !== (event === "input")) return;
      view.change(states, key, el.value);
      updateSlots();
      syncControls();
    });
  };
  listen("input");
  listen("change");
}
