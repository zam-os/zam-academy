import { arrow, glyph, type GlyphName, person } from "./figures";
import { svgIcon } from "./figures/icons";
import type { LabKind } from "./model/types";
import {
  changeFriction,
  EASY_LIMIT,
  evaluateFriction,
  FRICTION_INITIAL,
  FRICTION_TASKS,
  type FrictionChange,
  type FrictionState,
  type FrictionTask,
  type SliderKey,
  type SliderValue,
} from "./models/friction-lab";
import {
  changeHelp,
  evaluateHelp,
  HELP_CASES,
  HELP_INITIAL,
  type HelpCase,
  type HelpState,
  IMMEDIATE_OPTIONS,
} from "./models/help-lab";
import {
  changeLoad,
  evaluateLoad,
  LOAD_INITIAL,
  LOAD_PERSONS,
  type LoadPerson,
  type LoadState,
  pointsOf,
  pointsText,
  type RecoveryKey,
  TARGETS,
  type TaskKey,
} from "./models/load-lab";
import {
  changeMedia,
  evaluateMedia,
  EVENINGS,
  type Evening,
  MEDIA_GROUPS,
  MEDIA_INITIAL,
  type MediaKey,
  type MediaState,
  PULL_LIMIT,
  PULL_MAX,
} from "./models/media-lab";
import {
  type BlockId,
  changeMix,
  evaluateMix,
  type Experience,
  EXPERIENCES,
  MIX_BLOCKS,
  MIX_INITIAL,
  MIX_PERSONS,
  type MixState,
} from "./models/mix-lab";
import {
  changePlan,
  evaluatePlan,
  MANY_PLANS,
  MAX_PLANS,
  PLAN_FIELDS,
  PLAN_INITIAL,
  PLAN_PERSONS,
  type PlanField,
  type PlanPerson,
  type PlanState,
  TRIGGER_KIND_LABEL,
} from "./models/plan-lab";
import {
  changeRecovery,
  DAYS,
  type Direction,
  evaluateRecovery,
  RECOVERY_GROUPS,
  RECOVERY_INITIAL,
  type RecoveryResult,
  type RecoveryState,
} from "./models/recovery-lab";
import {
  changeRest,
  clock,
  evaluateRest,
  hoursText,
  LEGAL_REST,
  REST_CASES,
  REST_INITIAL,
  REST_LIMITS,
  type RestCase,
  type RestEvaluation,
  type RestKey,
  type RestState,
  restText,
  WAY_RANGE,
} from "./models/rest-lab";
import { EVIDENCE, refsHtml } from "./refs";
import { esc } from "./workshop";

export interface AllLabStates {
  recovery: RecoveryState;
  help: HelpState;
  friction: FrictionState;
  plan: PlanState;
  media: MediaState;
  mix: MixState;
  rest: RestState;
  load: LoadState;
  /** Reached goal ids per lab, kept across case switches and separate from the live verdict. */
  reachedGoals: Record<LabKind, Set<string>>;
}

export function initialLabStates(): AllLabStates {
  return {
    recovery: { ...RECOVERY_INITIAL },
    help: { ...HELP_INITIAL },
    friction: { ...FRICTION_INITIAL },
    plan: { ...PLAN_INITIAL },
    media: { ...MEDIA_INITIAL },
    mix: { ...MIX_INITIAL },
    rest: { ...REST_INITIAL },
    load: { ...LOAD_INITIAL },
    reachedGoals: {
      "recovery-model": new Set<string>(),
      "help-guide": new Set<string>(),
      "start-friction": new Set<string>(),
      "if-then-plan": new Set<string>(),
      "media-friction": new Set<string>(),
      "recovery-mix": new Set<string>(),
      "rest-planner": new Set<string>(),
      "load-balance": new Set<string>(),
    },
  };
}

/** Sources behind the feedback of each lab; the lesson lists them together with those of its text. */
export const LAB_REFS: Readonly<Record<LabKind, readonly string[]>> = {
  "recovery-model": RECOVERY_GROUPS.flatMap((g) => g.options.flatMap((o) => o.refs)),
  "help-guide": HELP_CASES.flatMap((x) => x.refs),
  "start-friction": ["mccrea-2008", "duckworth-2016", "milyavskaya-2017"],
  "if-then-plan": ["sheeran-2025", "wang-2021", "dalton-2012"],
  "media-friction": MEDIA_GROUPS.flatMap((g) => g.options.flatMap((o) => o.refs)),
  "recovery-mix": ["sonnentag-fritz-2007", "bennett-2018", "tenbrummelhuis-2012"],
  "rest-planner": ["arbzg-5", "arbzg-7", "arbzg-17", "komnet-fahrzeit", "thoerel-2022", "dvr-hellwach", "dguv-muedigkeit"],
  "load-balance": ["arbschg-4", "arbschg-17", "who-arbeit", "panagioti-2017"],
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

function slider(prefix: string, key: string, label: string, min: number, max: number, value: number, text: string, disabled = false): string {
  return `<label><span>${esc(label)}: <strong data-${prefix}-live="${key}">${esc(text)}</strong></span>
    <input type="range" min="${min}" max="${max}" step="1" value="${value}" aria-label="${esc(label)}" aria-valuetext="${esc(text)}" style="--control-value:${value};--attr-min:${min};--attr-max:${max}" data-${prefix}="${key}"${disabled ? " disabled" : ""}/>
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
// Hauptlabor 1a · recovery model
// ---------------------------------------------------------------------------------------------------------------------

const DIRECTION: Record<Direction, { readonly label: string; readonly color: string; readonly dash: string; readonly width: number }> = {
  helps: { label: "hilft", color: "var(--success)", dash: "", width: 4 },
  harms: { label: "schadet", color: "var(--warn)", dash: "", width: 4 },
  unclear: { label: "unklar", color: "var(--gold)", dash: "7 5", width: 3 },
  none: { label: "ändert nichts", color: "var(--muted)", dash: "2 6", width: 2.4 },
};

const DAY_LINES: Record<RecoveryState["day"], readonly string[]> = {
  calm: ["Ruhiger Tag"],
  busy: ["Stressiger Tag"],
  lasting: ["Seit Monaten", "hohe Last"],
};

/** Height of the sun over the horizon: a picture of the verdict, not a measured value. */
const SUN_Y: Record<RecoveryResult, number> = { open: 178, tips: 196, shaky: 172, relief: 164, stable: 138 };

function recoverySvg(state: RecoveryState): string {
  const ev = evaluateRecovery(state);
  const sunY = SUN_Y[ev.result];
  const sunFill = ev.result === "open" ? "none" : ev.result === "tips" ? "var(--muted)" : "var(--viz-b)";
  const loop =
    ev.result === "stable"
      ? { color: "var(--success)", text: "Kreislauf unterbrochen" }
      : ev.result === "relief"
        ? { color: "var(--gold)", text: "Die Last bleibt, der Kreislauf kommt zurück" }
        : ev.result === "tips"
          ? { color: "var(--warn)", text: "Kreislauf läuft weiter" }
          : { color: "var(--muted)", text: "Kreislauf" };
  const rows = ev.rows
    .map(({ key, row, option }, i) => {
      const y = 50 + i * 56;
      const d = option ? DIRECTION[option.direction] : null;
      return `<g data-row="${key}" data-direction="${option?.direction ?? "open"}">
        <rect x="160" y="${y}" width="206" height="48" rx="10" class="svg-card" ${option ? "" : 'stroke-dasharray="5 5"'}/>
        <text x="172" y="${y + 19}" class="svg-small-strong">${esc(row)}</text>
        <text x="172" y="${y + 37}" class="${option ? "svg-tiny" : "svg-sub"}">${esc(option?.short ?? "noch offen")}</text>
        ${
          d && option
            ? `${arrow(374, y + 24, 506, y + 24, d.color, d.width, d.dash)}
        <text x="436" y="${y + 16}" text-anchor="middle" class="svg-small-strong">${d.label}</text>
        <text x="436" y="${y + 41}" text-anchor="middle" class="svg-sub-tiny">${EVIDENCE[option.evidence].short}</text>`
            : `<line x1="374" y1="${y + 24}" x2="506" y2="${y + 24}" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 6"/>`
        }
      </g>`;
    })
    .join("");

  return (
    svgFrame(
      336,
      `Alex’ Abend, ${ev.day.short}: ${ev.rows.map((r) => `${r.row} ${r.option ? `${r.option.short}, ${DIRECTION[r.option.direction].label}` : "offen"}`).join("; ")}. Nächster Tag: ${ev.pill}`,
      `${svgHead("Alex’ Abend und der nächste Tag", ev.pill, ev.statusLevel)}
      <rect x="16" y="50" width="130" height="216" rx="12" class="svg-card"/>
      ${glyph("work", 81, 92, "var(--viz-a)")}
      ${DAY_LINES[state.day].map((t, i) => `<text x="81" y="${132 + i * 17}" text-anchor="middle" class="svg-small-strong">${t}</text>`).join("")}
      ${
        ev.headwind
          ? `<g data-headwind>${[0, 1, 2].map((i) => `<path d="M${124 - i * 6} ${190 + i * 11}H${46 + i * 8}" stroke="var(--viz-b)" stroke-width="3" stroke-linecap="round" fill="none"/>`).join("")}
        <text x="81" y="236" text-anchor="middle" class="svg-sub-tiny">Gegenwind: Abschalten</text><text x="81" y="250" text-anchor="middle" class="svg-sub-tiny">fällt schwerer</text></g>`
          : `<text x="81" y="236" text-anchor="middle" class="svg-sub-tiny">kein Gegenwind</text>`
      }
      ${rows}
      <rect x="512" y="50" width="162" height="216" rx="12" class="svg-card"/>
      <text x="593" y="76" text-anchor="middle" class="svg-label">Nächster Tag</text>
      <g data-sun="${ev.result}">
        <circle cx="593" cy="${sunY}" r="24" fill="${sunFill}" stroke="var(--viz-b)" stroke-width="2" ${ev.result === "open" ? 'stroke-dasharray="4 5"' : ""}/>
        ${
          ev.result === "stable"
            ? [-60, -30, 0, 30, 60]
                .map((deg) => {
                  const a = ((deg - 90) * Math.PI) / 180;
                  return `<line x1="${(593 + 31 * Math.cos(a)).toFixed(1)}" y1="${(sunY + 31 * Math.sin(a)).toFixed(1)}" x2="${(593 + 42 * Math.cos(a)).toFixed(1)}" y2="${(sunY + 42 * Math.sin(a)).toFixed(1)}" stroke="var(--viz-b)" stroke-width="3" stroke-linecap="round"/>`;
                })
                .join("")
            : ""
        }
        <rect x="514" y="188" width="158" height="46" fill="var(--surface)"/>
        <path d="M524 188H662" stroke="var(--muted)" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <text x="593" y="216" text-anchor="middle" class="svg-small-strong">${esc(ev.pill)}</text>
      <text x="593" y="250" text-anchor="middle" class="svg-sub-tiny">Bild ohne Messwert</text>
      <path d="M593 270V296Q593 308 581 308H${ev.result === "stable" ? 470 : 93}${ev.result === "stable" ? "" : "Q81 308 81 296V280"}" fill="none" stroke="${loop.color}" stroke-width="2.6" ${ev.result === "open" || ev.result === "stable" ? 'stroke-dasharray="6 6"' : ""}/>
      ${ev.result === "stable" ? `<path d="M462 299V317M454 299V317" stroke="${loop.color}" stroke-width="3" stroke-linecap="round"/>` : arrow(81, 290, 81, 270, loop.color, 2.6)}
      <text x="330" y="328" text-anchor="middle" class="svg-sub">${loop.text}</text>`,
    ) +
    narrowValues([
      ["Tag", ev.day.short],
      ...ev.rows.map((r): [string, string] => [
        r.row,
        r.option ? `${r.option.short}: ${DIRECTION[r.option.direction].label}` : "noch offen",
      ]),
      ["Nächster Tag", ev.pill],
    ])
  );
}

function recoverySlots(state: RecoveryState, reached: Set<string>): LiveSlots {
  const ev = evaluateRecovery(state);
  return {
    svg: recoverySvg(state),
    scene: `<p style="margin:0"><strong>${esc(ev.day.label)}:</strong> ${esc(ev.day.text)}</p>`,
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    basis: basisHtml(ev.rows.flatMap((r) => r.option?.refs ?? [])),
    goals: goalsHtml(ev.goals, reached),
  };
}

function recoveryHtml(state: RecoveryState, live: LiveSlots): string {
  return shell(
    "recovery-model",
    "HAUPTLABOR 1a · ERHOLUNGS-MODELL",
    "Alex’ Abend nach drei Arten von Tagen",
    "Stelle Alex’ Abend zusammen und wechsle dann den Tag. Deine Auswahl bleibt dabei stehen, so siehst du den Unterschied. Das Modell zeigt Richtungen und wie gut sie belegt sind, keine Messwerte.",
    `<div class="lab-controls">${radios("rm", "day", "Was für ein Tag war es?", DAYS, state.day, true)}</div>
    <div class="lab-label-card" data-rm-live="scene">${live.scene}</div>
    <div class="lab-figure" data-rm-live="svg">${live.svg}</div>
    <div class="lab-controls">${RECOVERY_GROUPS.map((g) => radios("rm", g.key, g.legend, g.options, state[g.key])).join("")}</div>
    <div data-rm-live="status" role="status">${live.status}</div>
    <p class="small" data-rm-live="basis">${live.basis}</p>
    <div data-rm-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 1b · help guide
// ---------------------------------------------------------------------------------------------------------------------

const VERDICT_LEVEL = { right: "ok", caution: "caution", hazard: "hazard" } as const;
const VERDICT_MARK = { right: "✓ passt", caution: "noch nicht", hazard: "✕ passt nicht" } as const;

function helpSvg(state: HelpState): string {
  const ev = evaluateHelp(state);
  const lanes = IMMEDIATE_OPTIONS.map((o, i) => {
    const y = 72 + i * 35;
    const on = state.immediate === o.id;
    const verdict = on ? ev.immediate!.verdict : null;
    return `<g data-lane="${o.id}" ${verdict ? `data-verdict="${verdict}"` : ""}>
      <rect x="292" y="${y}" width="382" height="29" rx="8" class="svg-card"/>
      ${verdict ? `<rect x="292" y="${y}" width="382" height="29" rx="8" ${STATUS_FILL[VERDICT_LEVEL[verdict]]}/>` : ""}
      <circle cx="310" cy="${y + 14.5}" r="6" fill="${on ? "var(--accent)" : "none"}" stroke="var(--muted)" stroke-width="1.6"/>
      <text x="326" y="${y + 19}" class="${on ? "svg-small-strong" : "svg-sub"}">${esc(o.short)}</text>
      ${verdict ? `<text x="662" y="${y + 19}" text-anchor="end" class="svg-small-strong">${VERDICT_MARK[verdict]}</text>` : ""}
    </g>`;
  }).join("");
  const follow = ev.followUp;

  return (
    svgFrame(
      352,
      `Fall ${ev.scene.nr}, ${ev.scene.title}: Sofortmaßnahme ${IMMEDIATE_OPTIONS.find((o) => o.id === state.immediate)?.short ?? "offen"}, danach ${follow?.label ?? "offen"}. ${ev.pill}. Gelöst: ${state.solved.length} von ${HELP_CASES.length}`,
      `${svgHead(`Fall ${ev.scene.nr}: ${ev.scene.title}`, ev.pill, ev.statusLevel)}
      <rect x="16" y="50" width="244" height="238" rx="12" class="svg-card"/>
      ${person(56, 122, 54, "var(--viz-a)")}${person(94, 122, 46, "var(--viz-c)")}
      <text x="122" y="98" class="svg-sub">Erfundener Fall</text>
      ${textLines(32, 156, ev.scene.lines, "svg-tiny", 20)}
      <text x="292" y="62" class="svg-small-strong">Was jetzt sofort?</text>
      ${lanes}
      ${arrow(483, 246, 483, 262, "var(--muted)", 2.4)}
      <g data-follow="${follow?.verdict ?? "open"}">
        <rect x="292" y="264" width="382" height="46" rx="8" class="svg-card" ${follow ? "" : 'stroke-dasharray="5 5"'}/>
        ${follow ? `<rect x="292" y="264" width="382" height="46" rx="8" ${STATUS_FILL[VERDICT_LEVEL[follow.verdict]]}/>` : ""}
        <text x="306" y="282" class="svg-small-strong">Was dann?</text>
        ${follow ? `<text x="662" y="282" text-anchor="end" class="svg-small-strong">${VERDICT_MARK[follow.verdict]}</text>` : ""}
        <text x="306" y="300" class="${follow ? "svg-tiny" : "svg-sub"}">${esc(follow?.label ?? "noch offen")}</text>
      </g>
      <text x="20" y="334" class="svg-sub">Gelöste Fälle:</text>
      ${HELP_CASES.map((x, i) => {
        const done = state.solved.includes(x.id);
        const cx = 122 + i * 30;
        return `<g data-case-dot="${x.nr}" data-done="${done}"><circle cx="${cx}" cy="330" r="11" fill="${done ? "var(--success)" : "var(--surface)"}" stroke="${x.id === state.caseId ? "var(--accent)" : "var(--line)"}" stroke-width="${x.id === state.caseId ? 2.8 : 1.4}"/><text x="${cx}" y="334" text-anchor="middle" class="${done ? "svg-badge-num" : "svg-sub"}">${x.nr}</text></g>`;
      }).join("")}`,
    ) +
    narrowValues([
      ["Jetzt sofort", IMMEDIATE_OPTIONS.find((o) => o.id === state.immediate)?.short ?? "noch offen"],
      ["Danach", follow?.label ?? "noch offen"],
      ["Gelöste Fälle", `${state.solved.length} von ${HELP_CASES.length}`],
    ])
  );
}

const helpChoices = (scene: HelpCase, selected = ""): string =>
  radios("hg", "followUp", "2. Was dann?", scene.followUps, selected);

function helpSlots(state: HelpState, reached: Set<string>): LiveSlots {
  const ev = evaluateHelp(state);
  return {
    svg: helpSvg(state),
    scene: `<p style="margin:0"><strong>Fall ${ev.scene.nr}:</strong> ${esc(ev.scene.text)}</p>`,
    // Depends on the case only: choosing an answer must not rebuild the radio button that has the focus.
    choices: helpChoices(ev.scene),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    basis: basisHtml(ev.scene.refs),
    goals: goalsHtml(ev.goals, reached),
  };
}

function helpHtml(state: HelpState, live: LiveSlots): string {
  const scene = HELP_CASES.find((x) => x.id === state.caseId)!;
  return shell(
    "help-guide",
    "HAUPTLABOR 1b · WARNZEICHEN- &amp; HILFE-LOTSE",
    "Zehn Fälle, zwei Entscheidungen",
    "Entscheide in jedem erfundenen Fall zweimal: Was muss jetzt sofort passieren, und was kommt danach? Das Labor übt Entscheidungen. Im echten Notfall rufst du die 112.",
    `<div class="lab-controls">
      <label class="lab-span-full">Fall wählen
        <select data-hg="caseId">${HELP_CASES.map((x) => `<option value="${x.id}" ${x.id === state.caseId ? "selected" : ""}>${x.nr}. ${esc(x.title)}</option>`).join("")}</select>
      </label>
    </div>
    <div class="lab-label-card" data-hg-live="scene">${live.scene}</div>
    <div class="lab-figure" data-hg-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${radios("hg", "immediate", "1. Was jetzt sofort?", IMMEDIATE_OPTIONS, state.immediate)}
      <div data-hg-live="choices">${helpChoices(scene, state.followUp)}</div>
    </div>
    <div data-hg-live="status" role="status">${live.status}</div>
    <p class="small" data-hg-live="basis">${live.basis}</p>
    <div data-hg-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 2a · start friction
// ---------------------------------------------------------------------------------------------------------------------

const FRICTION_FILL: Record<string, string> = {
  step: "var(--accent)",
  distance: "var(--viz-a)",
  prep: "var(--viz-b)",
  distraction: "var(--viz-c)",
};
/** One point of the threshold in pixels; the scale on the left uses the same factor. */
const POINT = 14;
const GROUND = 296;

function frictionSvg(state: FrictionState): string {
  const ev = evaluateFriction(state);
  let y = GROUND;
  const blocks = ev.step
    ? ev.rows
        .map((r) => {
          y -= r.points * POINT;
          return r.points
            ? `<rect data-block="${r.id}" data-points="${r.points}" x="236" y="${y}" width="96" height="${r.points * POINT - 1.5}" rx="3" fill="${FRICTION_FILL[r.id]}"/>`
            : "";
        })
        .join("")
    : `<rect data-block="open" x="236" y="${GROUND - 6 * POINT}" width="96" height="${6 * POINT}" rx="6" class="svg-card" stroke-dasharray="5 5"/><text x="284" y="${GROUND - 3 * POINT + 5}" text-anchor="middle" class="svg-sub">noch offen</text>`;
  const limitY = GROUND - EASY_LIMIT * POINT;
  const points = (n: number) => `${n} ${n === 1 ? "Punkt" : "Punkte"}`;

  return (
    svgFrame(
      330,
      `${ev.task.label}: ${ev.total === null ? "noch kein Schritt gewählt" : `Startschwelle ${points(ev.total)}, leicht bis ${EASY_LIMIT}`}. ${ev.rows.map((r) => `${r.label}: ${r.text}`).join("; ")}. ${ev.pill}`,
      `${svgHead(`Startschwelle: ${ev.task.label}`, ev.pill, ev.statusLevel)}
      <line x1="20" y1="${GROUND}" x2="344" y2="${GROUND}" stroke="var(--muted)" stroke-width="2.4"/>
      ${person(96, GROUND - 1, 78, "var(--viz-a)")}
      ${state.motivation ? `<g data-bubble><rect x="22" y="146" width="164" height="44" rx="12" class="svg-card"/><path d="M88 190L96 204L106 190Z" fill="var(--surface)" stroke="var(--line)" stroke-width="1.4"/><rect x="84" y="186" width="26" height="4" fill="var(--surface)"/><text x="104" y="165" text-anchor="middle" class="svg-small-strong">„Jetzt bin ich</text><text x="104" y="181" text-anchor="middle" class="svg-small-strong">motiviert!“</text></g>` : ""}
      ${[4, 8, 12, 15].map((n) => `<line x1="222" y1="${GROUND - n * POINT}" x2="230" y2="${GROUND - n * POINT}" stroke="var(--muted)" stroke-width="1.4"/><text x="217" y="${GROUND - n * POINT + 4}" text-anchor="end" class="svg-sub-tiny">${n}</text>`).join("")}
      ${blocks}
      <line data-limit="${EASY_LIMIT}" x1="232" y1="${limitY}" x2="344" y2="${limitY}" stroke="var(--success)" stroke-width="2.6" stroke-dasharray="7 5"/>
      <text x="20" y="316" class="svg-sub-tiny">Grüne Linie: bis ${EASY_LIMIT} Punkte ist der Start leicht</text>
      ${ev.total === null ? "" : `<text x="284" y="${GROUND - ev.total * POINT - 8}" text-anchor="middle" class="svg-label">${points(ev.total)}</text>`}
      ${ev.rows
        .map((r, i) => {
          const top = 56 + i * 56;
          return `<rect x="364" y="${top}" width="310" height="48" rx="10" class="svg-card"/>
        <rect x="376" y="${top + 11}" width="12" height="12" rx="3" fill="${FRICTION_FILL[r.id]}"/>
        <text x="396" y="${top + 21}" class="svg-small-strong">${esc(r.label)}</text>
        <text x="662" y="${top + 21}" text-anchor="end" class="svg-small-strong">${r.id === "step" && !ev.step ? "offen" : points(r.points)}</text>
        <text x="376" y="${top + 39}" class="svg-tiny">${esc(r.text)}</text>`;
        })
        .join("")}
      <text x="364" y="298" class="svg-sub">Erfundene Punkte: Das ist ein Denkmodell.</text>
      ${state.motivation ? `<text x="364" y="316" class="svg-small-strong" data-motivation>Vorsatz „motivierter sein“: 0 Punkte Unterschied</text>` : ""}`,
    ) +
    narrowValues([
      ...ev.rows.map((r): [string, string] => [r.label, r.id === "step" && !ev.step ? "noch offen" : `${r.text} (${points(r.points)})`]),
      ["Schwelle", ev.total === null ? "noch offen" : `${points(ev.total)}, leicht bis ${EASY_LIMIT}`],
    ])
  );
}

const frictionChoices = (task: FrictionTask, selected = ""): string =>
  radios("sf", "stepId", "1. Womit fängt es an?", task.steps, selected, true);

const SLIDERS: readonly { readonly key: SliderKey; readonly label: string }[] = [
  { key: "distance", label: "2. Weg zum Material" },
  { key: "prep", label: "3. Vorbereitung" },
  { key: "distraction", label: "4. Ablenkung" },
];

function frictionSlots(state: FrictionState, reached: Set<string>): LiveSlots {
  const ev = evaluateFriction(state);
  return {
    svg: frictionSvg(state),
    scene: `<p style="margin:0">${esc(ev.task.situation)}</p>`,
    choices: frictionChoices(ev.task),
    distance: esc(ev.task.texts.distance[state.distance]),
    prep: esc(ev.task.texts.prep[state.prep]),
    distraction: esc(ev.task.texts.distraction[state.distraction]),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

function frictionHtml(state: FrictionState, live: LiveSlots): string {
  const task = FRICTION_TASKS.find((t) => t.id === state.taskId)!;
  return shell(
    "start-friction",
    "HAUPTLABOR 2a · STARTSCHWELLEN-WERKSTATT",
    "Mach den Anfang leicht",
    "Wähle einen ersten Schritt und verändere die Umgebung, bis die Startschwelle nicht mehr über die grüne Linie ragt. Die Punkte sind erfunden. Sie zeigen nur, wo du ansetzen kannst.",
    `<div class="lab-controls">${radios("sf", "taskId", "Welche Aufgabe?", FRICTION_TASKS, state.taskId, true)}</div>
    <div class="lab-label-card" data-sf-live="scene">${live.scene}</div>
    <div class="lab-figure" data-sf-live="svg">${live.svg}</div>
    <div class="lab-controls" data-sf-live="choices">${frictionChoices(task, state.stepId)}</div>
    <div class="lab-controls">
      ${SLIDERS.map((s) => slider("sf", s.key, s.label, 0, 3, state[s.key], task.texts[s.key][state[s.key]])).join("")}
      <label class="lab-toggle lab-span-full"><input type="checkbox" data-sf="motivation" ${state.motivation ? "checked" : ""}/><span>Einfach motivierter sein</span></label>
    </div>
    <div data-sf-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["start-friction"])}</p>
    <div data-sf-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 2b · if-then plan
// ---------------------------------------------------------------------------------------------------------------------

const FIELD_MARK = { strong: "✓ trägt", weak: "wackelt", open: "offen" } as const;

function planSvg(state: PlanState): string {
  const ev = evaluatePlan(state);
  const box = (i: number, x: number, y: number, title: string): string => {
    const f = ev.fields[i]!;
    const pillFill = f.status === "open" ? 'class="svg-track"' : STATUS_FILL[f.status === "strong" ? "ok" : "caution"];
    const stroke = f.status === "weak" ? 'style="stroke:var(--gold);stroke-width:2.6"' : f.status === "open" ? 'stroke-dasharray="5 5"' : 'style="stroke:var(--success);stroke-width:2.2"';
    return `<g data-field="${f.key}" data-status="${f.status}">
      <rect x="${x}" y="${y}" width="308" height="118" rx="12" class="svg-card" ${stroke}/>
      <text x="${x + 16}" y="${y + 26}" class="svg-label">${title}</text>
      <rect x="${x + 214}" y="${y + 10}" width="82" height="24" rx="7" ${pillFill}/>
      <text x="${x + 255}" y="${y + 26}" text-anchor="middle" class="svg-small-strong">${FIELD_MARK[f.status]}</text>
      ${f.part ? textLines(x + 16, y + 56, f.part.lines, "svg-tiny", 20) : `<text x="${x + 16}" y="${y + 56}" class="svg-sub">Wähle unten einen Baustein.</text>`}
      ${i === 0 && ev.kind ? `<text x="${x + 16}" y="${y + 105}" class="svg-sub-tiny">Art: ${TRIGGER_KIND_LABEL[ev.kind]}</text>` : ""}
    </g>`;
  };

  return (
    svgFrame(
      318,
      `${ev.person.label}: ${ev.fields.map((f) => `${f.name} ${f.part ? `„${f.part.label}“, ${f.status === "strong" ? "trägt" : "wackelt"}` : "offen"}`).join("; ")}. ${state.plans} ${state.plans === 1 ? "Plan" : "Pläne"} gleichzeitig. ${ev.pill}`,
      `${svgHead(ev.person.label, ev.pill, ev.statusLevel)}
      ${box(0, 16, 50, "Wenn")}
      ${arrow(328, 109, 362, 109, "var(--accent)", 4)}
      ${box(1, 366, 50, "dann")}
      ${arrow(170, 170, 170, 186, "var(--muted)", 2.4)}
      ${box(2, 16, 188, "Falls etwas stört")}
      <g data-plans="${state.plans}">
        <rect x="366" y="188" width="308" height="118" rx="12" class="svg-card"/>
        <text x="382" y="214" class="svg-label">${state.plans} ${state.plans === 1 ? "Plan" : "Pläne"} gleichzeitig</text>
        ${Array.from({ length: MAX_PLANS }, (_, i) => {
          const on = i < state.plans;
          return `<rect ${on ? "data-plan-card" : ""} x="${382 + i * 35}" y="228" width="28" height="36" rx="5" fill="${on ? (i + 1 >= MANY_PLANS ? "var(--gold)" : "var(--accent)") : "none"}" stroke="${on ? "none" : "var(--line)"}" stroke-width="1.6"/>`;
        }).join("")}
        <text x="382" y="288" class="svg-sub">${ev.many ? "Kein Fehler. Vorsichtiger: 1 oder 2 zu Beginn" : "Eine gesicherte Obergrenze gibt es nicht"}</text>
      </g>`,
    ) +
    narrowValues([
      ...ev.fields.map((f): [string, string] => [f.name, f.part ? `${f.part.label} (${f.status === "strong" ? "trägt" : "wackelt"})` : "noch offen"]),
      ["Gleichzeitig", `${state.plans} ${state.plans === 1 ? "Plan" : "Pläne"}`],
    ])
  );
}

const planChoices = (p: PlanPerson, state?: PlanState): string =>
  PLAN_FIELDS.map((f) => radios("ip", f.key, f.legend, p.parts[f.key], state?.[f.key as PlanField] ?? "", true)).join("");

const plansText = (n: number): string => (n === 1 ? "1 Plan" : `${n} Pläne`);

function planSlots(state: PlanState, reached: Set<string>): LiveSlots {
  const ev = evaluatePlan(state);
  return {
    svg: planSvg(state),
    scene: `<p style="margin:0">${esc(ev.person.wish)}</p>`,
    choices: planChoices(ev.person),
    plans: plansText(state.plans),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

function planHtml(state: PlanState, live: LiveSlots): string {
  const p = PLAN_PERSONS.find((x) => x.id === state.personId)!;
  return shell(
    "if-then-plan",
    "HAUPTLABOR 2b · WENN-DANN-PLAN-WERKSTATT",
    "Baue Pläne, die auch eine Störung aushalten",
    "Setze aus Bausteinen einen Plan zusammen. Die Rückmeldung nennt dir das Feld, das noch wackelt.",
    `<div class="lab-controls">${radios("ip", "personId", "Für wen ist der Plan?", PLAN_PERSONS, state.personId, true)}</div>
    <div class="lab-label-card" data-ip-live="scene">${live.scene}</div>
    <div class="lab-figure" data-ip-live="svg">${live.svg}</div>
    <div class="lab-controls" data-ip-live="choices">${planChoices(p, state)}</div>
    <div class="lab-controls">${slider("ip", "plans", "4. So viele Pläne startet die Person gleichzeitig", 1, MAX_PLANS, state.plans, plansText(state.plans))}</div>
    <div data-ip-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["if-then-plan"])}</p>
    <div data-ip-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 3 · media friction
// ---------------------------------------------------------------------------------------------------------------------

const PULL_FILL = { place: "var(--viz-a)", brake: "var(--viz-b)", alerts: "var(--viz-c)" } as const;
/** One point of pull in pixels; the scale below the bar uses the same factor. */
const PULL_PX = 44;
const PULL_X0 = 20;
/** Where Sam stands between the phone (left) and the alternative (right). */
const SAM_PHONE = 180;
const SAM_MIDDLE = 345;
const SAM_ALTERNATIVE = 500;

function samX(total: number | null, ready: boolean | undefined): number {
  if (total === null || ready === undefined) return SAM_MIDDLE;
  const start = ready ? SAM_ALTERNATIVE : SAM_MIDDLE;
  return Math.round(start - (total / PULL_MAX) * (start - SAM_PHONE));
}

function mediaSvg(state: MediaState): string {
  const ev = evaluateMedia(state);
  let x = PULL_X0;
  const blocks = ev.rows
    .map((r) => {
      const w = (r.option?.pull ?? 0) * PULL_PX;
      const rect = w ? `<rect data-block="${r.id}" data-points="${r.option!.pull}" x="${x}" y="196" width="${w - 1.5}" height="34" rx="4" fill="${PULL_FILL[r.id]}"/>` : "";
      x += w;
      return rect;
    })
    .join("");
  const limitX = PULL_X0 + PULL_LIMIT * PULL_PX;
  const sam = samX(ev.total, ev.alternative?.ready);
  const alternative: GlyphName | null = ev.alternative ? (ev.alternative.id === "guitar" ? "star" : ev.alternative.id === "none" ? null : "book") : null;
  const points = (n: number) => `${n} ${n === 1 ? "Punkt" : "Punkte"}`;
  const arrives = (v: boolean | null) => (v === null ? "offen" : v ? "✓ kommt an" : "✕ kommt nicht an");
  const place = ev.rows[0].option;

  return (
    svgFrame(
      320,
      `${ev.evening.label}: ${ev.rows.map((r) => `${r.label}: ${r.option ? `${r.option.label}, ${points(r.option.pull)}` : "noch offen"}`).join("; ")}. Alternative: ${ev.alternative?.label ?? "noch offen"}. ${ev.reach.map((r) => `${r.name}: ${arrives(r.arrives)}`).join("; ")}. ${ev.pill}`,
      `${svgHead("Wohin zieht es Sam?", ev.pill, ev.statusLevel)}
      <line x1="150" y1="142" x2="540" y2="142" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/>
      <rect x="16" y="50" width="134" height="112" rx="12" class="svg-card"/>${glyph("phone", 83, 88, "var(--viz-b)")}
      <text x="83" y="129" text-anchor="middle" class="svg-small-strong">Handy</text><text x="83" y="149" text-anchor="middle" class="svg-sub">${esc(place?.short ?? "wo?")}</text>
      <rect x="540" y="50" width="134" height="112" rx="12" class="svg-card" ${ev.alternative?.ready ? 'style="stroke:var(--success);stroke-width:2.4"' : 'stroke-dasharray="5 5"'}/>
      ${alternative ? glyph(alternative, 607, 88, ev.alternative!.ready ? "var(--success)" : "var(--muted)") : `<text x="607" y="97" text-anchor="middle" class="svg-label">?</text>`}
      <text x="607" y="129" text-anchor="middle" class="svg-small-strong">Alternative</text><text x="607" y="149" text-anchor="middle" class="svg-sub">${esc(ev.alternative?.short ?? "welche?")}</text>
      <g data-sam="${sam}">${person(sam, 140, 74, "var(--viz-a)")}${ev.result === "empty" ? `<text x="${sam + 26}" y="78" class="svg-label">„Und jetzt?“</text>` : ""}</g>
      <text x="${PULL_X0}" y="186" class="svg-small-strong">Zug zum Handy${ev.total === null ? ": noch offen" : `: ${points(ev.total)}`}</text>
      <rect x="${PULL_X0}" y="196" width="${PULL_MAX * PULL_PX}" height="34" rx="4" class="svg-track"/>
      ${blocks}
      <line data-limit="${PULL_LIMIT}" x1="${limitX}" y1="190" x2="${limitX}" y2="238" stroke="var(--success)" stroke-width="3" stroke-dasharray="7 4"/>
      ${[0, 3, 6, 9].map((n) => `<text x="${PULL_X0 + n * PULL_PX}" y="252" text-anchor="${n === 0 ? "start" : "middle"}" class="svg-sub-tiny">${n}</text>`).join("")}
      ${ev.rows
        .map(
          (r, i) => `<rect x="${PULL_X0 + i * 140}" y="266" width="12" height="12" rx="3" fill="${PULL_FILL[r.id]}"/>
        <text x="${PULL_X0 + 18 + i * 140}" y="277" class="svg-small-strong">${r.label}: ${r.option ? r.option.pull : "offen"}</text>`,
        )
        .join("")}
      <text x="${PULL_X0}" y="304" class="svg-sub-tiny">Grüne Linie: bis ${PULL_LIMIT} Punkte. Die Punkte sind erfunden.</text>
      <rect x="440" y="180" width="234" height="124" rx="12" class="svg-card"/>
      <text x="456" y="205" class="svg-label">Kommt Wichtiges an?</text>
      ${ev.reach
        .map(
          (r, i) => `<text x="456" y="${234 + i * 36}" class="svg-small-strong">${esc(r.name)}</text>
        <text data-arrives="${r.arrives}" x="662" y="${234 + i * 36}" text-anchor="end" class="svg-tiny" ${r.arrives === false ? 'style="fill:var(--warn);font-weight:700"' : ""}>${arrives(r.arrives)}</text>`,
        )
        .join("")}`,
    ) +
    narrowValues([
      ...ev.rows.map((r): [string, string] => [r.label, r.option ? `${r.option.short} (${points(r.option.pull)})` : "noch offen"]),
      ["Zug zum Handy", ev.total === null ? "noch offen" : `${points(ev.total)}, Linie bei ${PULL_LIMIT}`],
      ["Alternative", ev.alternative?.short ?? "noch offen"],
      ...ev.reach.map((r): [string, string] => [r.name, arrives(r.arrives)]),
    ])
  );
}

function mediaSlots(state: MediaState, reached: Set<string>): LiveSlots {
  const ev = evaluateMedia(state);
  return {
    svg: mediaSvg(state),
    scene: `<p style="margin:0">${esc(ev.evening.situation)}</p>`,
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    basis: basisHtml(ev.refs),
    goals: goalsHtml(ev.goals, reached),
  };
}

function mediaHtml(state: MediaState, live: LiveSlots): string {
  return shell(
    "media-friction",
    "HAUPTLABOR 3 · HANDY- &amp; REIBUNGS-PRÜFSTAND",
    "Bremse das Handy und öffne einen anderen Weg",
    "Richte Sams Abend ein: Das Handy soll weniger ziehen, etwas anderes soll bereitliegen, und wichtige Anrufe müssen durchkommen.",
    `<div class="lab-controls">${radios("mf", "eveningId", "Welcher Abend?", EVENINGS as readonly Evening[], state.eveningId, true)}</div>
    <div class="lab-label-card" data-mf-live="scene">${live.scene}</div>
    <div class="lab-figure" data-mf-live="svg">${live.svg}</div>
    <div class="lab-controls">${MEDIA_GROUPS.map((g) => radios("mf", g.key, g.legend, g.options, state[g.key])).join("")}</div>
    <div data-mf-live="status" role="status">${live.status}</div>
    <p class="small" data-mf-live="basis">${live.basis}</p>
    <div data-mf-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 4 · recovery mix
// ---------------------------------------------------------------------------------------------------------------------

/** One minute of the evening in pixels. */
const MIX_PX = 2.2;
const MIX_X0 = 20;
const EXPERIENCE_LOOK: Record<Experience, { readonly glyph: GlyphName; readonly color: string }> = {
  detachment: { glyph: "moon", color: "var(--viz-a)" },
  relaxation: { glyph: "cup", color: "var(--success)" },
  mastery: { glyph: "star", color: "var(--viz-b)" },
  control: { glyph: "choice", color: "var(--viz-c)" },
};

function mixSvg(state: MixState): string {
  const ev = evaluateMix(state);
  const available = ev.person.minutes * MIX_PX;
  let x = MIX_X0;
  const segments = ev.blocks
    .map((b) => {
      const w = b.minutes * MIX_PX;
      const over = x + w > MIX_X0 + available + 0.01;
      const g = `<rect data-block="${b.id}" data-minutes="${b.minutes}" ${over ? "data-over" : ""} x="${x.toFixed(1)}" y="66" width="${(w - 1.5).toFixed(1)}" height="40" rx="5" fill="${over ? "var(--warn)" : "var(--accent)"}"/><text x="${(x + w / 2).toFixed(1)}" y="91" text-anchor="middle" class="svg-on-fill">${b.nr}</text>`;
      x += w;
      return g;
    })
    .join("");
  const end = MIX_X0 + available;
  const pips = Math.max(ev.person.energy, ev.effort);
  const force = (n: number) => (n === 1 ? "1 Punkt" : `${n} Punkten`);

  return (
    svgFrame(
      318,
      `${ev.person.evening}: ${ev.blocks.length ? ev.blocks.map((b) => `${b.label}, ${b.minutes} Minuten`).join("; ") : "noch kein Baustein"}. Geplant ${ev.minutes} von ${ev.person.minutes} Minuten, Kraft ${ev.effort} von ${ev.person.energy}. Erfahrungen: ${ev.blocks.length ? EXPERIENCES.filter((e) => ev.given.has(e.id)).map((e) => e.label).join(", ") || "keine" : "noch offen"}. Gesucht: ${ev.need.label}. ${ev.pill}`,
      `${svgHead(`${ev.person.evening}: ${ev.person.minutes} Minuten`, ev.pill, ev.statusLevel)}
      <rect data-available="${ev.person.minutes}" x="${MIX_X0}" y="66" width="${available.toFixed(1)}" height="40" rx="5" class="svg-track"/>
      ${segments}
      ${ev.free && ev.blocks.length ? `<rect data-free="${ev.free}" x="${x.toFixed(1)}" y="67" width="${(end - x).toFixed(1)}" height="38" rx="5" fill="none" stroke="var(--success)" stroke-width="2" stroke-dasharray="6 5"/>` : ""}
      <line x1="${end}" y1="54" x2="${end}" y2="114" stroke="var(--ink)" stroke-width="2.4"/><text x="${end + 6}" y="60" class="svg-sub-tiny">Schlafenszeit</text>
      <text x="${MIX_X0}" y="130" class="svg-tiny">${ev.blocks.length ? `Geplant: ${ev.minutes} Minuten. ${ev.minutes > ev.person.minutes ? `${ev.minutes - ev.person.minutes} Minuten zu viel` : `Frei: ${ev.free} Minuten`}` : "Noch nichts geplant"}</text>
      <text x="${MIX_X0}" y="163" class="svg-small-strong">Kraft</text>
      ${Array.from({ length: pips }, (_, i) => {
        const used = i < ev.effort;
        const over = i >= ev.person.energy;
        return `<circle ${used ? "data-pip" : ""} ${over ? "data-pip-over" : ""} cx="${76 + i * 26}" cy="158" r="9" fill="${over ? "var(--warn)" : used ? "var(--gold)" : "none"}" stroke="${over ? "var(--warn)" : "var(--gold)"}" stroke-width="2"/>`;
      }).join("")}
      <text x="${76 + pips * 26}" y="163" class="svg-tiny">${ev.effort > ev.person.energy ? `gebraucht ${ev.effort}, vorhanden ${ev.person.energy}` : `gebraucht ${ev.effort} von ${force(ev.person.energy)}`}</text>
      ${EXPERIENCES.map((e, i) => {
        const left = 16 + i * 166.5;
        const on = ev.given.has(e.id);
        const look = EXPERIENCE_LOOK[e.id];
        const needed = e.id === ev.need.id;
        return `<g data-experience="${e.id}" data-on="${on}">
        <rect x="${left}" y="196" width="159" height="106" rx="12" class="svg-card" ${on ? `style="stroke:${look.color};stroke-width:2.6"` : 'stroke-dasharray="5 5"'}/>
        ${on ? `<circle cx="${left + 79.5}" cy="226" r="24" fill="${look.color}" opacity="0.18"/>` : ""}${glyph(look.glyph, left + 79.5, 226, on ? look.color : "var(--muted)")}
        <text x="${left + 79.5}" y="268" text-anchor="middle" class="svg-small-strong">${e.label}</text>
        <text x="${left + 79.5}" y="289" text-anchor="middle" class="svg-sub">${on ? "✓ dabei" : ev.blocks.length ? "nicht dabei" : "noch offen"}</text>
        ${needed ? `<rect x="${left + 32}" y="183" width="95" height="22" rx="11" fill="var(--ink)"/><text x="${left + 79.5}" y="198" text-anchor="middle" style="fill:var(--surface);font-size:12px;font-weight:700">fehlte heute</text>` : ""}</g>`;
      }).join("")}`,
    ) +
    narrowValues([
      ["Zeit", ev.blocks.length ? `${ev.minutes} von ${ev.person.minutes} Minuten geplant` : `noch offen, da sind ${ev.person.minutes} Minuten`],
      ["Kraft", ev.blocks.length ? `${ev.effort} von ${force(ev.person.energy)}` : `noch offen, vorhanden ${ev.person.energy}`],
      ["Fehlte heute", ev.need.label],
      ["Dabei", ev.blocks.length ? EXPERIENCES.filter((e) => ev.given.has(e.id)).map((e) => e.label).join(", ") || "keine der vier" : "noch offen"],
    ])
  );
}

function mixSlots(state: MixState, reached: Set<string>): LiveSlots {
  const ev = evaluateMix(state);
  return {
    svg: mixSvg(state),
    scene: `<p style="margin:0">${esc(ev.person.situation)}</p>`,
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

const effortText = (n: number): string => (n === 0 ? "kostet kaum Kraft" : `Kraft ${n}`);

function mixHtml(state: MixState, live: LiveSlots): string {
  return shell(
    "recovery-mix",
    "HAUPTLABOR 4 · ERHOLUNGS-MIX-PLANER",
    "Was hat heute gefehlt?",
    "Stell für Alex, Kim und Toni einen Abend zusammen. Er soll geben, was der Tag nicht hatte, und in Zeit und Kraft passen. Minuten und Kraftpunkte sind Beispiele.",
    `<div class="lab-controls">${radios("mx", "personId", "Wessen Abend?", MIX_PERSONS, state.personId, true)}</div>
    <div class="lab-label-card" data-mx-live="scene">${live.scene}</div>
    <div class="lab-figure" data-mx-live="svg">${live.svg}</div>
    <div class="lab-controls"><fieldset class="lab-choice lab-span-full"><legend>Bausteine für den Abend</legend>${MIX_BLOCKS.map(
      (b) => `<label class="lab-toggle"><input type="checkbox" data-mx="${b.id}" ${state[b.id] ? "checked" : ""}/><span>${b.nr} · ${esc(b.label)} (${b.minutes} Min., ${effortText(b.effort)})</span></label>`,
    ).join("")}</fieldset></div>
    <div data-mx-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["recovery-mix"])}. Welche Erfahrung ein Baustein gibt, ist hier vereinfacht.</p>
    <div data-mx-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 5 · rest period, message and way home
// ---------------------------------------------------------------------------------------------------------------------

/** One hour in pixels; the axis runs from 16:00 to 12:00 of the next day. */
const REST_PX = 32;
const REST_X0 = 25;
const REST_AXIS = 20;
const restX = (hours: number): number => REST_X0 + hours * REST_PX;

const restCards = (ev: RestEvaluation): readonly { readonly title: string; readonly text: string; readonly glyph: GlyphName; readonly level: Level | null }[] => [
  {
    title: "Nachricht",
    text: ev.messageAt === null ? "keine" : `um ${clock(ev.messageAt)}`,
    glyph: "phone",
    level: ev.messageAt === null ? "ok" : "caution",
  },
  {
    title: ev.scene.topic,
    text: ev.option?.short ?? "noch offen",
    glyph: ev.scene.id === "toni" ? "moon" : "work",
    level: !ev.option ? null : ev.option.id === "drive" ? "hazard" : ev.option.id === "open" ? "caution" : "ok",
  },
];

function restSvg(state: RestState): string {
  const ev = evaluateRest(state);
  const [from, to] = [restX(ev.endAt), restX(ev.startAt)];
  const legal = restX(ev.endAt + LEGAL_REST);
  const wayPx = (ev.ways / 2) * REST_PX;
  const mark = ev.messageAt === null ? null : restX(ev.messageAt);
  const work = (x: number, w: number, y: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="30" rx="4" class="svg-track"/>`;
  const end = restX(REST_AXIS);

  return (
    svgFrame(
      316,
      `${ev.scene.night}: Arbeitsende ${clock(ev.endAt)}, nächster Beginn ${clock(ev.startAt)}, Ruhezeit ${hoursText(ev.rest)}, zu Hause bleiben ${hoursText(ev.left)}. ${restCards(ev).map((c) => `${c.title}: ${c.text}`).join(". ")}. ${ev.pill}`,
      `${svgHead(ev.scene.night, ev.pill, ev.statusLevel)}
      <text x="${REST_X0}" y="62" class="svg-small-strong">Ruhezeit: ${hoursText(ev.rest)}</text>
      ${work(REST_X0, from - REST_X0, 70)}${work(to, end - to, 70)}
      <rect data-rest="${ev.rest}" x="${from}" y="70" width="${to - from}" height="30" rx="4" fill="${ev.rest < LEGAL_REST ? "var(--viz-a)" : "var(--success)"}"/>
      ${ev.rest < LEGAL_REST ? `<rect data-missing="${LEGAL_REST - ev.rest}" x="${to}" y="71" width="${legal - to}" height="28" rx="4" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="2" stroke-dasharray="6 4"/>` : ""}
      <line data-legal="${LEGAL_REST}" x1="${legal}" y1="66" x2="${legal}" y2="106" stroke="var(--ink)" stroke-width="2.6"/>
      <text x="${legal}" y="60" text-anchor="middle" class="svg-tiny">elf Stunden: ${clock(ev.endAt + LEGAL_REST)}</text>
      <text x="${REST_X0}" y="128" class="svg-small-strong">Davon zu Hause: ${hoursText(ev.left)}</text>
      ${work(REST_X0, from - REST_X0, 136)}${work(to, end - to, 136)}
      <rect data-left="${ev.left}" x="${from + wayPx}" y="136" width="${to - from - 2 * wayPx}" height="30" rx="4" fill="var(--accent)"/>
      ${wayPx ? [from, to - wayPx].map((x) => `<rect data-way="${ev.ways / 2}" x="${x}" y="136" width="${wayPx}" height="30" rx="2" fill="var(--viz-b)"/>`).join("") : ""}
      ${mark === null ? "" : `<g data-message="${ev.messageAt}"><line x1="${mark}" y1="132" x2="${mark}" y2="172" stroke="var(--warn)" stroke-width="3"/><circle cx="${mark}" cy="151" r="10" fill="var(--warn)"/><text x="${mark}" y="155" text-anchor="middle" class="svg-on-fill">!</text></g>`}
      ${Array.from({ length: REST_AXIS / 2 + 1 }, (_, i) => `<line x1="${restX(i * 2)}" y1="176" x2="${restX(i * 2)}" y2="182" stroke="var(--muted)" stroke-width="1.5"/><text x="${restX(i * 2)}" y="195" text-anchor="middle" class="svg-sub-tiny">${(16 + i * 2) % 24}</text>`).join("")}
      <rect x="${REST_X0}" y="206" width="12" height="12" rx="3" class="svg-track"/><text x="${REST_X0 + 18}" y="216" class="svg-sub">Arbeit</text>
      <rect x="${REST_X0 + 80}" y="206" width="12" height="12" rx="3" fill="var(--viz-b)"/><text x="${REST_X0 + 98}" y="216" class="svg-sub">Weg</text>
      <circle cx="${REST_X0 + 151}" cy="212" r="6" fill="var(--warn)"/><text x="${REST_X0 + 164}" y="216" class="svg-sub">Nachricht</text>
      <text x="${end}" y="216" text-anchor="end" class="svg-sub">Uhrzeit</text>
      ${restCards(ev)
        .map((c, i) => {
          const x = 16 + i * 334;
          const color = c.level === null ? "var(--muted)" : c.level === "ok" ? "var(--success)" : c.level === "hazard" ? "var(--warn)" : "var(--gold)";
          return `<g data-card="${c.level ?? "open"}"><rect x="${x}" y="232" width="324" height="68" rx="12" class="svg-card" ${c.level === null ? 'stroke-dasharray="5 5"' : `style="stroke:${color};stroke-width:2.6"`}/>${glyph(c.glyph, x + 34, 266, color)}
        <text x="${x + 66}" y="261" class="svg-small-strong">${esc(c.title)}</text><text x="${x + 66}" y="282" class="svg-tiny">${esc(c.text)}</text></g>`;
        })
        .join("")}`,
    ) +
    narrowValues([
      ["Arbeitsende", clock(ev.endAt)],
      ["Nächster Beginn", clock(ev.startAt)],
      ["Ruhezeit", hoursText(ev.rest)],
      ["Elf Stunden um", clock(ev.endAt + LEGAL_REST)],
      ["Davon zu Hause", hoursText(ev.left)],
      ...restCards(ev).map((c): [string, string] => [c.title, c.text]),
    ])
  );
}

const REST_SLIDERS = [
  { key: "end", label: "Arbeitsende" },
  { key: "start", label: "Beginn am nächsten Tag" },
  { key: "way", label: "Weg für eine Strecke" },
  { key: "message", label: "Nachricht nach Arbeitsende" },
] as const;

/** Smallest value of a slider, and whether the case uses it at all: Alex has no way home. */
const restBounds = (state: RestState, key: string): SliderBounds => {
  if (key !== "way") return { min: 0, disabled: false };
  const [min, max] = WAY_RANGE[state.caseId];
  return { min, disabled: max === 0 };
};

const restChoices = (scene: RestCase, selected = ""): string => radios("rp", "choice", scene.question, scene.options, selected, true);

function restSlots(state: RestState, reached: Set<string>): LiveSlots {
  const ev = evaluateRest(state);
  return {
    svg: restSvg(state),
    scene: startSceneHtml(ev.scene.situation),
    ...Object.fromEntries(REST_SLIDERS.map((s) => [s.key, restText(state, s.key)])),
    // Depends on the case only: choosing an answer must not rebuild the radio button that has the focus.
    choices: restChoices(ev.scene),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

function restHtml(state: RestState, live: LiveSlots): string {
  const scene = REST_CASES.find((x) => x.id === state.caseId)!;
  return shell(
    "rest-planner",
    "HAUPTLABOR 5 · FEIERABEND-, RUHEZEIT- &amp; HEIMWEG-PLANER",
    "Wie viel Ruhe liegt zwischen zwei Arbeitstagen?",
    "Verschiebe Arbeitsende und Arbeitsbeginn wie bei einem neuen Dienstplan. Der obere Balken zeigt die Ruhezeit nach dem Gesetz, der untere, was davon zu Hause bleibt.",
    `<div class="lab-controls">${radios("rp", "caseId", "Welcher Fall?", REST_CASES, state.caseId, true)}</div>
    <div class="lab-label-card" data-rp-live="scene">${live.scene}</div>
    <div class="lab-figure" data-rp-live="svg">${live.svg}</div>
    <div class="lab-controls">${REST_SLIDERS.map((s) => {
      const { min, disabled } = restBounds(state, s.key);
      return slider("rp", s.key, s.label, min, REST_LIMITS[s.key], state[s.key], restText(state, s.key), disabled);
    }).join("")}</div>
    <div class="lab-controls" data-rp-live="choices">${restChoices(scene, state.choice)}</div>
    <div data-rp-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["rest-planner"])}. Das Labor rechnet nur die Zeiten aus und ersetzt keine Rechtsberatung.</p>
    <div data-rp-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 6 · load and strength
// ---------------------------------------------------------------------------------------------------------------------

/** Every point is a field of the same size, so areas on both sides can be compared. */
const POINT_W = 30;
const POINT_H = 20;
const BEAM_Y = 214;
const PIVOT_X = 205;
const ARM = 105;
/** The beam drops four pixels per point too many, at most six points. */
const TILT = 4;

function loadSvg(state: LoadState): string {
  const ev = evaluateLoad(state);
  const drop = Math.max(0, ev.load - ev.strength) * TILT;
  const [leftY, rightY] = [BEAM_Y + drop, BEAM_Y - drop];
  const stack = (cx: number, base: number, rows: readonly { readonly points: number; readonly text: string; readonly fill: string; readonly attr: string }[]): string =>
    rows
      .map((r, i) => {
        const w = r.points * POINT_W;
        const y = base - (i + 1) * POINT_H;
        return `<rect ${r.attr} data-points="${r.points}" x="${cx - w / 2}" y="${y}" width="${w - 1.5}" height="${POINT_H - 1.5}" rx="4" fill="${r.fill}"/><text x="${cx}" y="${y + 14}" text-anchor="middle" class="svg-on-fill">${esc(r.text)}</text>`;
      })
      .join("");
  const loadRows = [
    ...ev.fixed.map((f) => ({ points: f.points, text: f.title, fill: "var(--muted)", attr: "data-fixed" })),
    ...ev.tasks.filter((t) => t.points > 0).map((t) => ({ points: t.points, text: String(t.task.nr), fill: "var(--viz-b)", attr: `data-task="${t.task.nr}"` })),
  ];
  const strengthRows = [
    ...["", "Tragkraft", ""].map((text) => ({ points: 3, text, fill: "var(--viz-a)", attr: "data-strength" })),
    ...ev.recovery.map(() => ({ points: 1, text: "+", fill: "var(--success)", attr: "data-recovery" })),
  ];
  const pan = (cx: number, y: number): string => `<rect x="${cx - 66}" y="${y}" width="132" height="7" rx="3" fill="var(--ink)"/>`;

  return (
    svgFrame(
      376,
      `${ev.person.week}: Last ${ev.load}, Tragkraft ${ev.strength}. ${ev.pill}. ${TARGETS.map((t) => `${t.label}: ${ev.moved.filter((m) => m.option.to === t.id).map((m) => m.task.title).join(", ") || "nichts"}`).join(". ")}`,
      `${svgHead(ev.person.week, ev.pill, ev.statusLevel)}
      <path d="M${PIVOT_X} ${BEAM_Y + 6}L${PIVOT_X - 24} 266H${PIVOT_X + 24}Z" fill="var(--muted)"/>
      <line data-tilt="${drop}" x1="${PIVOT_X - ARM}" y1="${leftY + 4}" x2="${PIVOT_X + ARM}" y2="${rightY + 4}" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
      ${pan(PIVOT_X - ARM, leftY)}${pan(PIVOT_X + ARM, rightY)}
      ${stack(PIVOT_X - ARM, leftY, loadRows)}${stack(PIVOT_X + ARM, rightY, strengthRows)}
      <text x="${PIVOT_X - ARM}" y="284" text-anchor="middle" class="svg-label">Last: ${ev.load}</text>
      <text x="${PIVOT_X + ARM}" y="284" text-anchor="middle" class="svg-label">Tragkraft: ${ev.strength}</text>
      ${TARGETS.map((t, i) => {
        const y = 52 + i * 78;
        const moved = ev.moved.filter((m) => m.option.to === t.id);
        return `<g data-target="${t.id}"><rect x="408" y="${y}" width="266" height="70" rx="12" class="svg-card" ${moved.length ? 'style="stroke:var(--success);stroke-width:2.6"' : 'stroke-dasharray="5 5"'}/>
        <text x="424" y="${y + 23}" class="svg-small-strong">${t.label}</text>
        ${moved
          .map((m, j) => `<rect data-moved="${m.moved}" x="${424 + j * (3 * POINT_W + 6)}" y="${y + 36}" width="${m.moved * POINT_W - 1.5}" height="${POINT_H - 1.5}" rx="4" fill="var(--success)"/><text x="${424 + j * (3 * POINT_W + 6) + (m.moved * POINT_W) / 2}" y="${y + 50}" text-anchor="middle" class="svg-on-fill">${m.task.nr}</text>`)
          .join("")}${moved.length ? "" : `<text x="424" y="${y + 50}" class="svg-sub">noch nichts</text>`}</g>`;
      }).join("")}
      ${ev.days
        .map((d, i) => {
          const x = 16 + i * 94.5;
          const cells = [...Array.from({ length: d.fixed }, () => 0), ...d.tasks];
          return `<g data-weekday="${d.label}"><rect x="${x}" y="300" width="90" height="60" rx="8" class="svg-card"/><text x="${x + 10}" y="318" class="svg-small-strong">${d.label}</text>
        ${cells.map((nr, j) => `<rect data-cell x="${x + 10 + j * 20}" y="329" width="18" height="20" rx="3" fill="${nr ? "var(--viz-b)" : "var(--muted)"}"/>${nr ? `<text x="${x + 19 + j * 20}" y="343" text-anchor="middle" class="svg-on-fill">${nr}</text>` : ""}`).join("")}
        ${d.recovery ? `<circle data-rest-day cx="${x + 73}" cy="315" r="9" fill="var(--success)"/><text x="${x + 73}" y="319" text-anchor="middle" class="svg-on-fill">+</text>` : ""}</g>`;
        })
        .join("")}`,
    ) +
    narrowValues([
      ["Last", `${ev.load} (fest: ${ev.fixed.reduce((sum, f) => sum + f.points, 0)})`],
      ["Tragkraft", `${ev.strength} (Erholung: +${ev.recovery.length})`],
      ["Ergebnis", ev.pill],
      ...TARGETS.map((t): [string, string] => [
        t.label,
        ev.moved
          .filter((m) => m.option.to === t.id)
          .map((m) => `${m.task.title} (${pointsText(m.moved)})`)
          .join(", ") || "noch nichts",
      ]),
    ])
  );
}

const loadTasks = (p: LoadPerson, state?: LoadState): string =>
  p.tasks
    .map((t) => radios("wl", t.key, `${t.nr} · ${t.title} (${pointsText(pointsOf(t.options[0]!.days))})`, t.options, state?.[t.key] ?? "keep"))
    .join("") +
  `<fieldset class="lab-choice lab-span-full"><legend>Erholungszeiten (je +1 Tragkraft)</legend>${p.recovery
    .map(
      (r) =>
        `<label class="lab-toggle"><input type="checkbox" data-wl="${r.key}" ${state?.[r.key] ? "checked" : ""}/><span>${esc(r.label)}</span></label>`,
    )
    .join("")}</fieldset>`;

function loadSlots(state: LoadState, reached: Set<string>): LiveSlots {
  const ev = evaluateLoad(state);
  return {
    svg: loadSvg(state),
    scene: startSceneHtml(ev.person.situation),
    // Depends on the person only, like the start of a new person: every task is kept, no recovery is planned.
    choices: loadTasks(ev.person),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    goals: goalsHtml(ev.goals, reached),
  };
}

function loadHtml(state: LoadState, live: LiveSlots): string {
  return shell(
    "load-balance",
    "HAUPTLABOR 6 · BELASTUNGS-WAAGE &amp; WOCHEN-PLANER",
    "Was muss weg, damit die Woche trägt?",
    "Links liegt die Last der Woche, rechts die Tragkraft. Entscheide bei jeder Aufgabe, ob sie bleibt oder wohin sie geht, und trag Erholung ein. Die Punkte sind erfunden.",
    `<div class="lab-controls">${radios("wl", "personId", "Wessen Woche?", LOAD_PERSONS, state.personId, true)}</div>
    <div class="lab-label-card" data-wl-live="scene">${live.scene}</div>
    <div class="lab-figure" data-wl-live="svg">${live.svg}</div>
    <div class="lab-controls" data-wl-live="choices">${loadTasks(LOAD_PERSONS.find((p) => p.id === state.personId)!, state)}</div>
    <div data-wl-live="status" role="status">${live.status}</div>
    <p class="small">Belege: ${refsHtml(LAB_REFS["load-balance"])}. Wie viel Erholung und Aufgaben wirklich wiegen, ist bei jedem Menschen anders.</p>
    <div data-wl-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Rendering and binding
// ---------------------------------------------------------------------------------------------------------------------

interface SliderBounds {
  readonly min: number;
  readonly disabled: boolean;
}

interface LabView {
  readonly prefix: string;
  readonly slots: (states: AllLabStates, reached: Set<string>) => LiveSlots;
  readonly html: (states: AllLabStates, live: LiveSlots) => string;
  /** Applies one input to the state of this lab. */
  readonly change: (states: AllLabStates, key: string, value: string | boolean) => void;
  readonly value: (states: AllLabStates, key: string) => string | number | boolean;
  readonly valueText?: (states: AllLabStates, key: string) => string;
  /** Only for sliders whose range depends on the case. */
  readonly bounds?: (states: AllLabStates, key: string) => SliderBounds;
}

const read = (state: object, key: string): string | number | boolean =>
  (state as Record<string, string | number | boolean>)[key]!;

const VIEWS: Readonly<Record<LabKind, LabView>> = {
  "recovery-model": {
    prefix: "rm",
    slots: (s, reached) => recoverySlots(s.recovery, reached),
    html: (s, live) => recoveryHtml(s.recovery, live),
    change: (s, key, value) => {
      s.recovery = changeRecovery(s.recovery, key as keyof RecoveryState, String(value));
    },
    value: (s, key) => read(s.recovery, key),
  },
  "help-guide": {
    prefix: "hg",
    slots: (s, reached) => helpSlots(s.help, reached),
    html: (s, live) => helpHtml(s.help, live),
    change: (s, key, value) => {
      s.help = changeHelp(s.help, key as "caseId" | "immediate" | "followUp", String(value));
    },
    value: (s, key) => read(s.help, key),
  },
  "start-friction": {
    prefix: "sf",
    slots: (s, reached) => frictionSlots(s.friction, reached),
    html: (s, live) => frictionHtml(s.friction, live),
    change: (s, key, value) => {
      const change = SLIDERS.some((x) => x.key === key) ? { key, value: Number(value) as SliderValue } : { key, value };
      s.friction = changeFriction(s.friction, change as FrictionChange);
    },
    value: (s, key) => read(s.friction, key),
    valueText: (s, key) =>
      FRICTION_TASKS.find((t) => t.id === s.friction.taskId)!.texts[key as SliderKey][s.friction[key as SliderKey]],
  },
  "if-then-plan": {
    prefix: "ip",
    slots: (s, reached) => planSlots(s.plan, reached),
    html: (s, live) => planHtml(s.plan, live),
    change: (s, key, value) => {
      s.plan = changePlan(s.plan, key as "personId" | PlanField | "plans", String(value));
    },
    value: (s, key) => read(s.plan, key),
    valueText: (s) => plansText(s.plan.plans),
  },
  "media-friction": {
    prefix: "mf",
    slots: (s, reached) => mediaSlots(s.media, reached),
    html: (s, live) => mediaHtml(s.media, live),
    change: (s, key, value) => {
      s.media = changeMedia(s.media, key as "eveningId" | MediaKey, String(value));
    },
    value: (s, key) => read(s.media, key),
  },
  "recovery-mix": {
    prefix: "mx",
    slots: (s, reached) => mixSlots(s.mix, reached),
    html: (s, live) => mixHtml(s.mix, live),
    change: (s, key, value) => {
      s.mix = changeMix(s.mix, key as "personId" | BlockId, value);
    },
    value: (s, key) => read(s.mix, key),
  },
  "rest-planner": {
    prefix: "rp",
    slots: (s, reached) => restSlots(s.rest, reached),
    html: (s, live) => restHtml(s.rest, live),
    change: (s, key, value) => {
      s.rest = changeRest(s.rest, key as RestKey, String(value));
    },
    value: (s, key) => read(s.rest, key),
    valueText: (s, key) => restText(s.rest, key),
    bounds: (s, key) => restBounds(s.rest, key),
  },
  "load-balance": {
    prefix: "wl",
    slots: (s, reached) => loadSlots(s.load, reached),
    html: (s, live) => loadHtml(s.load, live),
    change: (s, key, value) => {
      s.load = changeLoad(s.load, key as "personId" | TaskKey | RecoveryKey, value);
    },
    value: (s, key) => read(s.load, key),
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
      else if (el.type === "checkbox") el.checked = value === true;
      else {
        const bounds = view.bounds?.(states, el.getAttribute(attribute)!);
        if (bounds) {
          // Before the value: the browser would push a smaller value up to the old minimum.
          el.min = String(bounds.min);
          el.style.setProperty("--attr-min", String(bounds.min));
          el.disabled = bounds.disabled;
        }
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
      view.change(states, key, el.type === "checkbox" ? (el as HTMLInputElement).checked : el.value);
      updateSlots();
      syncControls();
    });
  };
  listen("input");
  listen("change");
}
