import { arrow, glyph } from "./figures";
import { GRADE_RULES, LIMITS } from "./data/rechtsstand";
import { svgIcon } from "./figures/icons";
import { MODULE_FILL } from "./figures/lb4";
import { floorPlan, pathLine, PATHS } from "./figures/plan";
import type { LabKind } from "./model/types";
import {
  AFTERWARDS,
  CALL_INITIAL,
  type CallKey,
  CALLS,
  type CallState,
  changeCall,
  evaluateCall,
  heardText,
  pressureAt,
  RULES,
  SENTENCE_COUNT,
  TACTICS,
} from "./models/call-lab";
import {
  AUTHORITIES,
  changeCompass,
  COMPASS_CASES,
  COMPASS_INITIAL,
  type CompassKey,
  type CompassState,
  evaluateCompass,
  SWITCHES,
  type SwitchId,
} from "./models/compass-lab";
import {
  changeSign,
  evaluateSign,
  SENTENCES,
  SIGN_INITIAL,
  SIGN_SCENES,
  type SignKey,
  type SignState,
  TEMPI,
  WAYS,
} from "./models/sign-lab";
import {
  changeGrade,
  evaluateGrade,
  GRADE_INITIAL,
  type GradeKey,
  gradeName,
  GRADE_REFS,
  type GradeRow,
  type GradeState,
  MODULES,
  PERSONS,
  pointsText,
  REASONS,
  VERSIONS,
} from "./models/grade-lab";
import {
  BLOCKS,
  changeLeave,
  evaluateLeave,
  FAMILIES,
  LEAVE_INITIAL,
  type LeaveKey,
  type LeaveState,
  PENSION_REFS,
  type SliderKey,
  SLIDERS,
  sliderText,
} from "./models/leave-lab";
import {
  changeHome,
  type Choice,
  evaluateHome,
  FALLS,
  GRIP,
  HOME_INITIAL,
  HOME_REFS,
  type HomeKey,
  type HomeState,
  RISKS,
  RUG,
  SPOTS,
} from "./models/home-lab";
import {
  BASE_WEEK,
  CARE_TASKS,
  changeScale,
  evaluateScale,
  HELPERS,
  PARTS,
  type PartId,
  type PersonId,
  SCALE_INITIAL,
  SCALE_REFS,
  type ScaleKey,
  type ScaleState,
  sideHours,
  TARGET,
  type TaskId,
  WEEK_HOURS,
} from "./models/scale-lab";
import { changeTalk, evaluateTalk, spoken, STEP_IDS, TALK_INITIAL, type TalkKey, TALKS, type TalkState, TRAITS } from "./models/talk-lab";
import { refsHtml } from "./refs";
import { esc } from "./workshop";

export interface AllLabStates {
  sign: SignState;
  compass: CompassState;
  call: CallState;
  talk: TalkState;
  grade: GradeState;
  leave: LeaveState;
  home: HomeState;
  scale: ScaleState;
  /** Reached goal ids per lab, kept across case switches and separate from the live verdict. */
  reachedGoals: Record<LabKind, Set<string>>;
}

export function initialLabStates(): AllLabStates {
  return {
    sign: { ...SIGN_INITIAL },
    compass: { ...COMPASS_INITIAL },
    call: { ...CALL_INITIAL },
    talk: { ...TALK_INITIAL },
    grade: { ...GRADE_INITIAL },
    leave: { ...LEAVE_INITIAL },
    home: { ...HOME_INITIAL },
    scale: { ...SCALE_INITIAL },
    reachedGoals: {
      "sign-guide": new Set<string>(),
      "care-compass": new Set<string>(),
      "call-bench": new Set<string>(),
      "talk-lab": new Set<string>(),
      "grade-lab": new Set<string>(),
      "leave-lab": new Set<string>(),
      "home-check": new Set<string>(),
      "load-scale": new Set<string>(),
    },
  };
}

/** Sources behind the feedback of each lab; the lesson lists them together with those of its text. */
export const LAB_REFS: Readonly<Record<LabKind, readonly string[]>> = {
  "sign-guide": [...new Set(SIGN_SCENES.flatMap((x) => x.refs))],
  "care-compass": [...new Set(COMPASS_CASES.flatMap((x) => x.refs))],
  "call-bench": [...new Set(CALLS.flatMap((x) => x.refs))],
  "talk-lab": [...new Set(TALKS.flatMap((x) => x.refs))],
  "grade-lab": GRADE_REFS,
  "leave-lab": [...new Set([...FAMILIES.flatMap((x) => x.refs), ...PENSION_REFS])],
  "home-check": HOME_REFS,
  "load-scale": SCALE_REFS,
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

const VERDICT_LEVEL = { right: "ok", caution: "caution", hazard: "hazard" } as const;
const VERDICT_MARK = { right: "✓ passt", caution: "noch nicht", hazard: "✕ passt nicht" } as const;

const STATUS_FILL: Record<Level, string> = {
  ok: 'class="svg-ok-fill" opacity="0.24"',
  hazard: 'class="svg-warn-fill" opacity="0.24"',
  caution: 'class="svg-highlight-row"',
};

/** Content for a persistent `role="status"` slot; screen readers announce changes inside it. */
const STATUS_CSS: Readonly<Record<Level, string>> = { ok: "lab-ok", caution: "lab-caution", hazard: "lab-issues" };

/** Box for a question of its own, apart from the verdict on the case. */
const sideHtml = (level: Level, text: string): string => `<div class="${STATUS_CSS[level]}" data-side>${esc(text)}</div>`;

/** Verdict on the case and, in a box with its own colour, on the side task of the lab. */
function statusHtml(level: Level, summary: string, notes: readonly string[], side: { readonly level: Level; readonly text: string } | null = null): string {
  const list = notes.length ? `<ul>${notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "";
  return `<div class="${STATUS_CSS[level]}"><strong>${esc(summary)}</strong>${list}</div>${side ? sideHtml(side.level, side.text) : ""}`;
}

/** Same values as in the SVG, shown as text on narrow screens where the SVG labels get tiny. */
function narrowValues(rows: readonly (readonly [string, string])[]): string {
  const list = rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  return `<dl class="lab-narrow-values">${list}</dl>`;
}

/** The titles of the sources would give the answer away, so they appear with the first decision. */
function basisHtml(ids: readonly string[], decided: boolean): string {
  return decided ? `Belege zu diesem Fall: ${refsHtml([...new Set(ids)])}` : "Die Belege erscheinen, sobald du entschieden hast.";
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

/** Numbered dot of one case, week or person: filled when solved, ringed when it is the current one. */
const solvedDot = (nr: number, cx: number, cy: number, done: boolean, current: boolean): string =>
  `<g data-case-dot="${nr}" data-done="${done}"><circle cx="${cx}" cy="${cy}" r="11" fill="${done ? "var(--success)" : "var(--surface)"}" stroke="${current ? "var(--accent)" : "var(--line)"}" stroke-width="${current ? 2.8 : 1.4}"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" class="${done ? "svg-badge-num" : "svg-sub"}">${nr}</text></g>`;

/** Breaks a sentence into lines of at most `max` characters for a picture. */
export function wrap(text: string, max: number): readonly string[] {
  const rows: string[] = [];
  for (const word of text.split(" ")) {
    const last = rows.at(-1);
    if (last !== undefined && last.length + word.length + 1 <= max) rows[rows.length - 1] = `${last} ${word}`;
    else rows.push(word);
  }
  return rows;
}

const caseSelect = (prefix: string, key: string, label: string, options: readonly { readonly id: string; readonly nr: number; readonly title: string }[], value: string): string =>
  `<label class="lab-span-full">${esc(label)}
    <select data-${prefix}="${key}">${options.map((x) => `<option value="${x.id}" ${x.id === value ? "selected" : ""}>${x.nr}. ${esc(x.title)}</option>`).join("")}</select>
  </label>`;

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 1 · signs and tempo
// ---------------------------------------------------------------------------------------------------------------------

const SIGN_PREFIX = "zl";
const zoneX = (i: number): number => 16 + i * 223;
const ZONE_W = 212;
const wayX = (i: number): number => 16 + i * 166.7;
const WAY_W = 158;

function signSvg(state: SignState): string {
  const ev = evaluateSign(state);
  const tempoIndex = TEMPI.findIndex((t) => t.id === state.tempo);
  const wayIndex = WAYS.findIndex((w) => w.id === state.way);
  const zones = TEMPI.map((t, i) => {
    const on = i === tempoIndex;
    const box = `x="${zoneX(i)}" y="124" width="${ZONE_W}" height="34" rx="8"`;
    return `<g data-zone="${t.id}" ${on ? `data-verdict="${ev.tempoRight ? "right" : "caution"}"` : ""}><rect ${box} class="svg-card"/>${on ? `<rect ${box} ${STATUS_FILL[ev.tempoRight ? "ok" : "caution"]}/>` : ""}
      <text x="${zoneX(i) + ZONE_W / 2}" y="145" text-anchor="middle" class="${on ? "svg-small-strong" : "svg-sub"}">${esc(t.label)}</text></g>`;
  }).join("");
  const ways = WAYS.map((w, i) => {
    const on = i === wayIndex;
    const box = `x="${wayX(i).toFixed(1)}" y="222" width="${WAY_W}" height="54" rx="8"`;
    const cx = (wayX(i) + WAY_W / 2).toFixed(1);
    return `<g data-way="${w.id}" ${on ? `data-verdict="${ev.way!.verdict}"` : ""}><rect ${box} class="svg-card"/>${on ? `<rect ${box} ${STATUS_FILL[VERDICT_LEVEL[ev.way!.verdict]]}/>` : ""}
      <text x="${cx}" y="244" text-anchor="middle" class="svg-small-strong">${esc(w.short[0])}</text>
      <text x="${cx}" y="263" text-anchor="middle" class="svg-sub">${esc(w.short[1])}</text></g>`;
  }).join("");
  const line =
    tempoIndex >= 0 && wayIndex >= 0
      ? arrow(zoneX(tempoIndex) + ZONE_W / 2, 160, Math.round(wayX(wayIndex) + WAY_W / 2), 219, ev.solvedNow ? "var(--success)" : "var(--accent)", 3)
      : "";
  const sheet = SENTENCES.map((s, i) => {
    const on = state.picked.includes(s.id);
    const level: Level = s.observation ? "ok" : "hazard";
    const box = `x="${262 + i * 38}" y="292" width="30" height="24" rx="6"`;
    return `<g data-sentence="${s.id}" data-picked="${on}"><rect ${box} class="svg-card"/>${on ? `<rect ${box} ${ev.sheet.checked ? STATUS_FILL[level] : STATUS_FILL.caution} stroke="var(--accent)" stroke-width="2"/>` : ""}<text x="${277 + i * 38}" y="308" text-anchor="middle" class="${on ? "svg-small-strong" : "svg-sub"}">${i + 1}</text></g>`;
  }).join("");
  const sheetText = ev.sheet.done ? "✓ gefunden" : ev.sheet.count === 0 ? "noch offen" : ev.sheet.checked ? "noch nicht" : `${ev.sheet.count} gewählt`;
  const tempoText = TEMPI[tempoIndex]?.label ?? "noch offen";
  const wayText = WAYS[wayIndex]?.label ?? "noch offen";

  return (
    svgFrame(
      366,
      `Fall ${ev.scene.nr}, ${ev.scene.title}. Tempo: ${tempoText}. Weg: ${wayText}. ${ev.pill}. Bogen: ${sheetText}. Gelöst: ${state.solved.length} von ${SIGN_SCENES.length}`,
      `${svgHead(`Fall ${ev.scene.nr}: ${ev.scene.title}`, ev.pill, ev.statusLevel)}
      <rect x="16" y="46" width="658" height="66" rx="10" class="svg-card"/>
      <text x="30" y="65" class="svg-sub">Erfundener Fall, ${esc(ev.scene.place)}</text>
      ${textLines(30, 84, wrap(ev.scene.text, 92), "svg-tiny", 17)}
      ${zones}
      ${arrow(16, 180, 674, 180, "var(--line)", 2.4)}
      <text x="18" y="200" class="svg-sub">schnell</text><text x="672" y="200" text-anchor="end" class="svg-sub">langsam</text>
      ${line}
      ${ways}
      <text x="20" y="308" class="svg-small-strong">Bogen: zwei reine Beobachtungen</text>
      ${sheet}
      <text x="674" y="308" text-anchor="end" class="svg-small-strong">${sheetText}</text>
      <text x="20" y="348" class="svg-sub">Gelöste Fälle:</text>
      ${SIGN_SCENES.map((x, i) => solvedDot(x.nr, 122 + i * 30, 344, state.solved.includes(x.id), x.id === state.sceneId)).join("")}`,
    ) +
    narrowValues([
      ["Tempo", tempoText],
      ["Weg", wayText],
      ["Bogen", sheetText],
      ["Gelöste Fälle", `${state.solved.length} von ${SIGN_SCENES.length}`],
    ])
  );
}

function signSlots(state: SignState, reached: Set<string>): LiveSlots {
  const ev = evaluateSign(state);
  return {
    svg: signSvg(state),
    scene: `<p style="margin:0"><strong>Fall ${ev.scene.nr}, ${esc(ev.scene.place)}:</strong> ${esc(ev.scene.text)}</p>`,
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes, ev.side),
    basis: basisHtml(ev.scene.refs, ev.way !== null),
    goals: goalsHtml(ev.goals, reached),
  };
}

function signHtml(state: SignState, live: LiveSlots): string {
  const p = SIGN_PREFIX;
  return shell(
    "sign-guide",
    "HAUPTLABOR 1 · ZEICHEN-LOTSE",
    "Wie schnell kam es, und was tust du?",
    "Zwölf erfundene Fälle, je zwei Entscheidungen. Dazu ein Bogen mit sechs Sätzen. Das Labor übt Entscheidungen und stellt keine Diagnose. Im echten Notfall rufst du an, statt zu üben.",
    `<div class="lab-controls">${caseSelect(p, "sceneId", "Fall wählen", SIGN_SCENES, state.sceneId)}</div>
    <div class="lab-label-card" data-${p}-live="scene">${live.scene}</div>
    <div class="lab-figure" data-${p}-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${radios(p, "tempo", "1. Wie schnell kam die Veränderung?", TEMPI, state.tempo)}
      ${radios(p, "way", "2. Was tust du?", WAYS, state.way)}
      <fieldset class="lab-choice lab-span-full"><legend>3. Welche zwei Sätze über Walter sind reine Beobachtungen?</legend>${SENTENCES.map(
        (s, i) => `<label class="lab-toggle">
        <input type="checkbox" value="ja" data-${p}="satz-${s.id}" ${state.picked.includes(s.id) ? "checked" : ""}/>
        <span>${i + 1}. ${esc(s.text)}</span>
      </label>`,
      ).join("")}</fieldset>
    </div>
    <div data-${p}-live="status" role="status">${live.status}</div>
    <p class="small" data-${p}-live="basis">${live.basis}</p>
    <div data-${p}-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 2 · who may decide
// ---------------------------------------------------------------------------------------------------------------------

const COMPASS_PREFIX = "vk";
const PIVOT = { x: 376, y: 172 } as const;
const targetY = (i: number): number => 50 + i * 49;

function compassSvg(state: CompassState): string {
  const ev = evaluateCompass(state);
  const answers = SWITCHES.map((s) => state[s.id]);
  // The first "ja" settles the question; the switches below it are not read any more.
  const settledAt = answers.indexOf("ja");
  const switches = SWITCHES.map((s, i) => {
    const y = 50 + i * 62;
    const skipped = settledAt >= 0 && i > settledAt;
    const value = answers[i]!;
    const bad = ev.wrongIds.includes(s.id);
    const good = ev.rightIds.includes(s.id);
    const box = `x="16" y="${y}" width="302" height="50" rx="9"`;
    const word = skipped ? "nicht mehr nötig" : value === "unselected" ? "noch offen" : value;
    return `<g data-switch="${s.id}" data-value="${skipped ? "skipped" : value}" data-wrong="${bad && !skipped}" data-right="${good && !skipped}">
      <rect ${box} class="svg-card" ${value === "unselected" || skipped ? 'stroke-dasharray="5 5"' : ""}/>
      ${!skipped && value !== "unselected" ? `<rect ${box} ${STATUS_FILL[bad ? "hazard" : good ? "ok" : "caution"]}/>` : ""}
      <text x="30" y="${y + 21}" class="svg-small-strong">${i + 1}. ${esc(s.short)}</text>
      <text x="30" y="${y + 39}" class="svg-sub">${esc(word)}${skipped ? "" : bad ? " · passt nicht zum Text" : good ? " · passt zum Text" : ""}</text>
    </g>${i ? arrow(167, y - 12, 167, y - 1, "var(--muted)", 1.6) : ""}`;
  }).join("");
  const index = AUTHORITIES.findIndex((a) => a.id === ev.authority);
  const targets = AUTHORITIES.map((a, i) => {
    const on = i === index;
    const y = targetY(i);
    const box = `x="444" y="${y}" width="230" height="42" rx="8"`;
    return `<g data-authority="${a.id}" data-on="${on}"><rect ${box} class="svg-card"/>${on ? `<rect ${box} ${STATUS_FILL[ev.needleRight ? "ok" : ev.wrongIds.length ? "hazard" : "caution"]}/>` : ""}
      <text x="456" y="${y + 18}" class="svg-small-strong">${esc(a.label)}</text><text x="456" y="${y + 34}" class="svg-sub">${esc(a.sub)}</text></g>`;
  }).join("");
  const goalPoint = index >= 0 ? { x: 440, y: targetY(index) + 21 } : { x: PIVOT.x, y: PIVOT.y - 44 };
  const angle = (Math.atan2(goalPoint.y - PIVOT.y, goalPoint.x - PIVOT.x) * 180) / Math.PI;
  const tone = index < 0 ? "var(--muted)" : ev.needleRight ? "var(--success)" : ev.wrongIds.length ? "var(--warn)" : "var(--accent)";
  const needle = `<circle cx="${PIVOT.x}" cy="${PIVOT.y}" r="40" class="svg-card"/>
    ${[0, 90, 180, 270].map((a) => `<path d="M0 -36V-30" transform="translate(${PIVOT.x} ${PIVOT.y}) rotate(${a})" stroke="var(--muted)" stroke-width="2"/>`).join("")}
    ${index >= 0 ? `<line x1="${PIVOT.x}" y1="${PIVOT.y}" x2="${goalPoint.x}" y2="${goalPoint.y}" stroke="${tone}" stroke-width="2" stroke-dasharray="4 4"/>` : ""}
    <g data-needle="${ev.authority ?? "open"}" transform="translate(${PIVOT.x} ${PIVOT.y}) rotate(${angle.toFixed(1)})"><path d="M30 0L0 -7L-22 0L0 7Z" fill="${tone}"/><circle r="4" fill="var(--surface)"/></g>`;
  const follow = ev.followUp;
  const followBox = 'x="16" y="308" width="658" height="46" rx="8"';
  const name = AUTHORITIES[index]?.label ?? "noch offen";

  return (
    svgFrame(
      398,
      `Lage ${ev.scene.nr}, ${ev.scene.title}. Die Nadel zeigt auf: ${name}. Außerdem: ${follow?.label ?? "noch offen."} ${ev.pill}. Gelöst: ${state.solved.length} von ${COMPASS_CASES.length}`,
      `${svgHead(`Lage ${ev.scene.nr}: ${ev.scene.title}`, ev.pill, ev.statusLevel)}
      ${switches}
      ${targets}
      ${needle}
      <g data-follow="${follow?.verdict ?? "open"}">
        <rect ${followBox} class="svg-card" ${follow ? "" : 'stroke-dasharray="5 5"'}/>
        ${follow ? `<rect ${followBox} ${STATUS_FILL[VERDICT_LEVEL[follow.verdict]]}/>` : ""}
        <text x="30" y="327" class="svg-small-strong">Was gilt hier außerdem?</text>
        ${follow ? `<text x="660" y="327" text-anchor="end" class="svg-small-strong">${VERDICT_MARK[follow.verdict]}</text>` : ""}
        <text x="30" y="345" class="${follow ? "svg-tiny" : "svg-sub"}">${esc(follow?.label ?? "noch offen")}</text>
      </g>
      <text x="20" y="380" class="svg-sub">Gelöste Lagen:</text>
      ${COMPASS_CASES.map((x, i) => solvedDot(x.nr, 130 + i * 30, 376, state.solved.includes(x.id), x.id === state.caseId)).join("")}`,
    ) +
    narrowValues([
      ["Die Nadel zeigt auf", name],
      ["Außerdem", follow?.label ?? "noch offen"],
      ["Gelöste Lagen", `${state.solved.length} von ${COMPASS_CASES.length}`],
    ])
  );
}

const YES_NO = [
  { id: "ja", label: "Ja" },
  { id: "nein", label: "Nein" },
] as const;

const compassFollowUps = (state: CompassState, selected = ""): string =>
  radios(COMPASS_PREFIX, "followUp", "Was gilt hier außerdem?", evaluateCompass(state).scene.followUps, selected, true);

function compassSlots(state: CompassState, reached: Set<string>): LiveSlots {
  const ev = evaluateCompass(state);
  return {
    svg: compassSvg(state),
    scene: `<p style="margin:0"><strong>Lage ${ev.scene.nr}:</strong> ${esc(ev.scene.text)}</p>`,
    // Depends on the case only: choosing an answer must not rebuild the radio button that has the focus.
    choices: compassFollowUps(state),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    basis: basisHtml(ev.scene.refs, ev.authority !== null),
    goals: goalsHtml(ev.goals, reached),
  };
}

function compassHtml(state: CompassState, live: LiveSlots): string {
  const p = COMPASS_PREFIX;
  return shell(
    "care-compass",
    "HAUPTLABOR 2 · VORSORGE-KOMPASS",
    "Vier Weichen, eine Nadel: Wer darf entscheiden?",
    "Lies die Lage und stell die Weichen von oben nach unten. Beim ersten Ja steht fest, wer am Zug ist. Der Kompass zeigt den Grundsatz und ersetzt keine Rechtsberatung.",
    `<div class="lab-controls">${caseSelect(p, "caseId", "Lage wählen", COMPASS_CASES, state.caseId)}</div>
    <div class="lab-label-card" data-${p}-live="scene">${live.scene}</div>
    <div class="lab-figure" data-${p}-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${SWITCHES.map((s, i) => radios(p, s.id, `${i + 1}. ${s.question}`, YES_NO, state[s.id as SwitchId])).join("")}
      <div class="lab-span-full" data-${p}-live="choices">${compassFollowUps(state, state.followUp)}</div>
    </div>
    <div data-${p}-live="status" role="status">${live.status}</div>
    <p class="small" data-${p}-live="basis">${live.basis}</p>
    <div data-${p}-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 3 · calls under pressure
// ---------------------------------------------------------------------------------------------------------------------

const CALL_PREFIX = "ap";
const PLOT = { x0: 60, base: 226, column: 78, unit: 36 } as const;

function callSvg(state: CallState): string {
  const ev = evaluateCall(state);
  const { x0, base, column, unit } = PLOT;
  const grid = TACTICS.map((_, i) => i + 1)
    .concat(0)
    .map((n) => `<line x1="${x0}" y1="${base - n * unit}" x2="${x0 + column * SENTENCE_COUNT}" y2="${base - n * unit}" class="svg-grid"/><text x="${x0 - 10}" y="${base - n * unit + 4}" text-anchor="end" class="svg-sub">${n}</text>`)
    .join("");
  const columns = ev.call.sentences
    .map((_, i) => {
      const nr = i + 1;
      const x = x0 + i * column + 14;
      const w = column - 28;
      const cx = x + w / 2;
      const heard = nr <= state.heard;
      const n = pressureAt(ev.call, nr).length;
      const label = `<text x="${cx}" y="${base + 18}" text-anchor="middle" class="${nr === state.heard ? "svg-small-strong" : "svg-sub"}">Satz ${nr}</text>`;
      if (!ev.revealed) {
        return `<g data-sentence="${nr}" data-state="${heard ? "heard" : "hidden"}">${heard ? `<rect x="${x}" y="${base - 10}" width="${w}" height="10" rx="3" fill="var(--viz-a)"/>` : `<text x="${cx}" y="${base - 10}" text-anchor="middle" class="svg-sub">?</text>`}${label}</g>`;
      }
      const height = n * unit;
      const bar = height
        ? `<rect x="${x}" y="${base - height}" width="${w}" height="${height}" rx="4" ${heard ? 'fill="var(--warn)"' : 'fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 4"'}/>`
        : `<rect x="${x}" y="${base - 4}" width="${w}" height="4" rx="2" fill="${heard ? "var(--success)" : "var(--line)"}"/>`;
      return `<g data-sentence="${nr}" data-state="${heard ? "heard" : "avoided"}" data-pressure="${n}">${bar}${label}</g>`;
    })
    .join("");
  const stopX = x0 + state.heard * column;
  const stop = state.heard
    ? `<g data-stop="${state.heard}"><line x1="${stopX}" y1="82" x2="${stopX}" y2="${base + 24}" stroke="var(--accent)" stroke-width="2.6"/>${glyph("phone", stopX, 64, "var(--accent)")}<text x="${stopX}" y="${base + 40}" text-anchor="middle" class="svg-small-strong">aufgelegt</text></g>`
    : "";
  const lamps = TACTICS.map((t, i) => {
    const y = 76 + i * 40;
    const on = ev.revealed && ev.tactics.includes(t.id);
    const box = `x="494" y="${y}" width="180" height="32" rx="8"`;
    return `<g data-lamp="${t.id}" data-on="${on}"><rect ${box} class="svg-card"/>${on ? `<rect ${box} ${STATUS_FILL.hazard}/>` : ""}
      <circle cx="511" cy="${y + 16}" r="6" fill="${on ? "var(--warn)" : "none"}" stroke="var(--muted)" stroke-width="1.4"/>
      <text x="526" y="${y + 20.5}" class="${on ? "svg-small-strong" : "svg-sub"}">${esc(t.label)}</text></g>`;
  }).join("");
  const current = ev.call.sentences[state.heard - 1];
  const ruleText = !ev.rule ? "noch offen" : ev.rule.verdict === "right" ? "✓ vollständig" : ev.rule.gap;
  const after = AFTERWARDS.find((x) => x.id === state.after)?.label ?? "noch offen";
  const count = ev.revealed ? `${ev.tactics.length} von ${TACTICS.length}` : "noch verdeckt";

  return (
    svgFrame(
      402,
      `Anruf ${ev.call.nr}, ${ev.call.title}. Aufgelegt: ${heardText(state.heard)}. Danach: ${after}. Druckmittel bis dahin: ${count}. ${ev.pill}. Gelöst: ${state.solved.length} von ${CALLS.length}`,
      `${svgHead(`Anruf ${ev.call.nr}: ${ev.call.title}`, ev.pill, ev.statusLevel)}
      <text x="20" y="58" class="svg-sub">Zahl der Druckmittel</text>
      ${grid}${columns}${stop}
      <text x="494" y="64" class="svg-small-strong">Druckmittel: ${count}</text>
      ${lamps}
      <rect x="16" y="282" width="658" height="50" rx="10" class="svg-card"/>
      <text x="30" y="301" class="svg-sub">${state.heard ? `Satz ${state.heard} von ${SENTENCE_COUNT}` : "Das Telefon klingelt"}</text>
      <text x="30" y="320" class="svg-tiny">${current ? `„${esc(current.text)}“` : "Stell den Regler auf den ersten Satz."}</text>
      <text x="20" y="356" class="svg-sub">Rückrufregel:</text><text x="118" y="356" class="svg-small-strong">${ruleText}</text>
      <text x="20" y="384" class="svg-sub">Gelöste Anrufe:</text>
      ${CALLS.map((x, i) => solvedDot(x.nr, 130 + i * 30, 380, state.solved.includes(x.id), x.id === state.callId)).join("")}`,
    ) +
    narrowValues([
      ["Aufgelegt", heardText(state.heard)],
      ["Druckmittel bis dahin", count],
      ["Rückrufregel", ruleText],
      ["Gelöste Anrufe", `${state.solved.length} von ${CALLS.length}`],
    ])
  );
}

function scriptHtml(state: CallState): string {
  const ev = evaluateCall(state);
  if (!state.heard) return `<p style="margin:0"><strong>Anruf ${ev.call.nr}:</strong> ${esc(ev.call.title)}. Das Telefon klingelt.</p>`;
  const names = (ids: readonly string[]): string => TACTICS.filter((t) => ids.includes(t.id)).map((t) => t.label).join(" · ");
  return `<p style="margin:0"><strong>Anruf ${ev.call.nr}, bis hierher gehört:</strong></p><ol class="lab-script">${ev.call.sentences
    .slice(0, state.heard)
    .map((s) => `<li>„${esc(s.text)}“${ev.revealed && s.tactics.length ? ` <strong>${esc(names(s.tactics))}</strong>` : ""}</li>`)
    .join("")}</ol>`;
}

function callSlots(state: CallState, reached: Set<string>): LiveSlots {
  const ev = evaluateCall(state);
  return {
    svg: callSvg(state),
    script: scriptHtml(state),
    heard: esc(heardText(state.heard)),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes, ev.side),
    basis: basisHtml(ev.call.refs, ev.revealed),
    goals: goalsHtml(ev.goals, reached),
  };
}

function callHtml(state: CallState, live: LiveSlots): string {
  const p = CALL_PREFIX;
  return shell(
    "call-bench",
    "HAUPTLABOR 3 · ANRUF-PRÜFSTAND",
    "Wann legst du auf?",
    "Sechs erfundene Anrufe, zwei davon echt. Hör Satz für Satz zu und leg auf, sobald dich jemand unter Druck setzt. Die Kurve zählt die Druckmittel und erscheint erst, wenn du entschieden hast.",
    `<div class="lab-controls">${caseSelect(p, "callId", "Anruf wählen", CALLS, state.callId)}
      <div class="lab-span-full">${slider(p, "heard", "Aufgelegt", 0, SENTENCE_COUNT, state.heard, heardText(state.heard))}</div>
    </div>
    <div class="lab-label-card" data-${p}-live="script">${live.script}</div>
    <div class="lab-figure" data-${p}-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${radios(p, "after", "Und dann?", AFTERWARDS, state.after)}
      ${radios(p, "rule", "Welche Rückrufregel ist vollständig?", RULES, state.rule)}
    </div>
    <div data-${p}-live="status" role="status">${live.status}</div>
    <p class="small" data-${p}-live="basis">${live.basis}</p>
    <div data-${p}-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 4 · talks with Walter
// ---------------------------------------------------------------------------------------------------------------------

const TALK_PREFIX = "gw";
const talkY = (i: number): number => 74 + i * 102;
const traitX = (i: number): number => 414 + i * 66;

function talkSvg(state: TalkState): string {
  const ev = evaluateTalk(state);
  const heads = TRAITS.map((t, i) => `<text x="${traitX(i) + 30}" y="62" text-anchor="middle" class="svg-small-strong">${t.label}</text>`).join("");
  const rows = ev.sentences
    .map((s, i) => {
      const y = talkY(i);
      const card = `x="16" y="${y}" width="388" height="76" rx="9"`;
      const lamps = TRAITS.map((t, k) => {
        const on = s?.traits.includes(t.id) ?? false;
        const level: Level = t.id === "pressure" ? "hazard" : s?.verdict === "right" ? "ok" : "caution";
        const box = `x="${traitX(k)}" y="${y}" width="60" height="76" rx="9"`;
        return `<g data-trait="${t.id}" data-on="${on}"><rect ${box} class="svg-card" ${s ? "" : 'stroke-dasharray="5 5"'}/>${on ? `<rect ${box} ${STATUS_FILL[level]}/><text x="${traitX(k) + 30}" y="${y + 43}" text-anchor="middle" class="svg-label">${t.id === "pressure" ? "!" : "✓"}</text>` : `<text x="${traitX(k) + 30}" y="${y + 43}" text-anchor="middle" class="svg-sub">${s ? "–" : ""}</text>`}</g>`;
      }).join("");
      const walter = ev.talk.steps[i]!.walter;
      return `${walter ? `<text x="30" y="${y - 9}" class="svg-sub">Walter: „${esc(walter)}“</text>` : ""}
        <g data-step="${i + 1}" ${s ? `data-verdict="${s.verdict}"` : ""}><rect ${card} class="svg-card" ${s ? "" : 'stroke-dasharray="5 5"'}/>${s ? `<rect ${card} ${STATUS_FILL[VERDICT_LEVEL[s.verdict]]}/>` : ""}
          <text x="30" y="${y + 19}" class="svg-small-strong">Kim, Satz ${i + 1}</text>${s ? `<text x="390" y="${y + 19}" text-anchor="end" class="svg-small-strong">${VERDICT_MARK[s.verdict]}</text>` : ""}
          ${s ? textLines(30, y + 37, wrap(spoken(s), 60), "svg-tiny", 16) : `<text x="30" y="${y + 44}" class="svg-sub">noch offen</text>`}</g>${lamps}`;
    })
    .join("");
  const pressureText = ev.sentences.some(Boolean) ? `${ev.pressure} von ${STEP_IDS.length} Sätzen` : "noch offen";

  return (
    svgFrame(
      406,
      `Gespräch ${ev.talk.nr}, ${ev.talk.title}. ${ev.sentences.map((s, i) => `Satz ${i + 1}: ${traitText(s)}`).join(". ")}. ${ev.pill}. Geführt: ${state.solved.length} von ${TALKS.length}`,
      `${svgHead(`Gespräch ${ev.talk.nr}: ${ev.talk.title}`, ev.pill, ev.statusLevel)}
      <text x="20" y="62" class="svg-sub">Was steckt in Kims Satz?</text>${heads}
      ${rows}
      <text x="20" y="387" class="svg-sub">Geführte Gespräche:</text>
      ${TALKS.map((x, i) => solvedDot(x.nr, 162 + i * 30, 383, state.solved.includes(x.id), x.id === state.talkId)).join("")}
      <text x="674" y="387" text-anchor="end" class="svg-small-strong">Druck: ${pressureText}</text>`,
    ) +
    narrowValues([
      ...ev.sentences.map((s, i) => [`Satz ${i + 1}`, traitText(s)] as const),
      ["Druck", pressureText],
      ["Geführte Gespräche", `${state.solved.length} von ${TALKS.length}`],
    ])
  );
}

function traitText(sentence: { readonly traits: readonly string[] } | undefined): string {
  if (!sentence) return "noch offen";
  return TRAITS.filter((t) => sentence.traits.includes(t.id)).map((t) => t.label).join(" · ") || "nichts davon";
}

const talkChoices = (state: TalkState, selected: Partial<TalkState> = {}): string => {
  const { talk } = evaluateTalk(state);
  return talk.steps
    .map((step, i) =>
      radios(
        TALK_PREFIX,
        STEP_IDS[i]!,
        `${i + 1}. ${i ? `Walter: „${step.walter}“ ${i === 1 ? "Was sagt Kim dazu?" : "Wie geht Kim aus dem Gespräch?"}` : "Womit fängt Kim an?"}`,
        step.sentences.map((s) => ({ id: s.id, label: spoken(s) })),
        selected[STEP_IDS[i]!],
        true,
      ),
    )
    .join("");
};

function talkSlots(state: TalkState, reached: Set<string>): LiveSlots {
  const ev = evaluateTalk(state);
  return {
    svg: talkSvg(state),
    scene: `<p style="margin:0"><strong>Gespräch ${ev.talk.nr}:</strong> ${esc(ev.talk.text)}</p>`,
    // Depends on the talk only: choosing a sentence must not rebuild the radio button that has the focus.
    choices: talkChoices(state),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    basis: basisHtml(ev.talk.refs, ev.sentences.some(Boolean)),
    goals: goalsHtml(ev.goals, reached),
  };
}

function talkHtml(state: TalkState, live: LiveSlots): string {
  const p = TALK_PREFIX;
  return shell(
    "talk-lab",
    "HAUPTLABOR 4 · GESPRÄCHSWERKSTATT",
    "Drei Sätze für Kim",
    "Vier erfundene Gespräche. Walters Antworten stehen fest, denn einen Satz, der sicher überzeugt, gibt es nicht. Du entscheidest, was Kim sagt. Das Bild zeigt, was in jedem Satz steckt.",
    `<div class="lab-controls">${caseSelect(p, "talkId", "Gespräch wählen", TALKS, state.talkId)}</div>
    <div class="lab-label-card" data-${p}-live="scene">${live.scene}</div>
    <div class="lab-figure" data-${p}-live="svg">${live.svg}</div>
    <div class="lab-controls"><div class="lab-span-full lab-steps" data-${p}-live="choices">${talkChoices(state, state)}</div></div>
    <div data-${p}-live="status" role="status">${live.status}</div>
    <p class="small" data-${p}-live="basis">${live.basis}</p>
    <div data-${p}-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 5 · from single points to a Pflegegrad
// ---------------------------------------------------------------------------------------------------------------------

const GRADE_PREFIX = "pr";
const WEIGHT_PLOT = { x0: 362, unit: 5.6 } as const;
const TOTAL_PLOT = { x0: 20, unit: 6.5, y: 286, h: 24 } as const;

function gradeSvg(state: GradeState): string {
  const ev = evaluateGrade(state);
  const { person, version, result } = ev;
  const { x0, unit } = WEIGHT_PLOT;
  const rows = MODULES.map((m, i) => {
    const y = 72 + i * 31;
    const row = result?.rows.find((r) => r.id === m.id);
    const boxes = [1, 2, 3, 4]
      .map((k) => `<rect x="${254 + k * 20}" y="${y + 4}" width="16" height="14" rx="3" ${row && k <= row.range ? `fill="${MODULE_FILL[m.id]}" ${row.counts ? "" : 'opacity="0.35"'}` : 'class="svg-track"'}/>`)
      .join("");
    const width = row ? row.weighted * unit : 0;
    const gain = state.extra === m.id && ev.gain ? ev.gain * unit : 0;
    const label = !row ? "offen" : row.counts ? pointsText(row.weighted) : `${pointsText(row.weighted)} · zählt nicht mit`;
    return `<g data-module="${m.id}" data-weighted="${row?.weighted ?? "open"}" data-counts="${row?.counts ?? "open"}"><text x="20" y="${y + 15}" class="${m.id === state.extra ? "svg-small-strong" : "svg-tiny"}">${m.label}</text>
      <text x="254" y="${y + 15}" text-anchor="end" class="svg-sub">${person.points[m.id]} von ${m.max}</text>${boxes}
      ${width ? `<rect x="${x0}" y="${y + 1}" width="${width.toFixed(1)}" height="20" rx="4" fill="${MODULE_FILL[m.id]}" ${row!.counts ? "" : 'opacity="0.35"'}/>` : `<rect x="${x0}" y="${y + 1}" width="2" height="20" class="svg-track"/>`}
      ${gain ? `<rect data-gain="${ev.gain}" x="${(x0 + width).toFixed(1)}" y="${y + 1}" width="${gain.toFixed(1)}" height="20" rx="4" fill="none" stroke="${MODULE_FILL[m.id]}" stroke-width="1.8" stroke-dasharray="4 3"/>` : ""}
      <text x="${(x0 + width + gain + 8).toFixed(1)}" y="${y + 15.5}" class="svg-small-strong">${label}${gain ? ` + ${pointsText(ev.gain!)}` : ""}</text></g>`;
  }).join("");

  const t = TOTAL_PLOT;
  const tx = (points: number): number => t.x0 + points * t.unit;
  const grades = version ? GRADE_RULES[version].grades : [];
  const thresholds = grades
    .map((lowest, i) => {
      const on = result!.grade === i + 1;
      return `<g data-threshold="${i + 1}" data-on="${on}">${on ? `<rect x="${tx(lowest)}" y="${t.y + 28}" width="${tx(grades[i + 1] ?? 100) - tx(lowest)}" height="36" rx="6" class="svg-highlight-row"/>` : ""}
        <line x1="${tx(lowest)}" y1="${t.y - 5}" x2="${tx(lowest)}" y2="${t.y + 32}" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="${tx(lowest) + 6}" y="${t.y + 43}" class="${on ? "svg-small-strong" : "svg-sub"}">Grad ${i + 1}</text><text x="${tx(lowest) + 6}" y="${t.y + 58}" class="svg-sub">ab ${pointsText(lowest)}</text></g>`;
    })
    .join("");
  let from = 0;
  const stack = (result?.rows ?? [])
    .filter((r) => r.counts && r.weighted)
    .map((r) => {
      const part = `<rect data-part="${r.id}" x="${tx(from).toFixed(1)}" y="${t.y}" width="${(r.weighted * t.unit).toFixed(1)}" height="${t.h}" fill="${MODULE_FILL[r.id]}" stroke="var(--surface)" stroke-width="1"/>`;
      from += r.weighted;
      return part;
    })
    .join("");
  const dayText = VERSIONS.find((v) => v.id === version)?.short ?? "noch offen";
  const moduleText = (r: GradeRow): string =>
    `${pointsText(r.weighted)} ${r.weighted === 1 ? "Punkt" : "Punkte"}${r.counts ? "" : ", zählt nicht mit"}${state.extra === r.id && ev.gain ? `, eine Stufe mehr: + ${pointsText(ev.gain)}` : ""}`;
  const moduleRows = MODULES.map((m, i) => [m.label, `${person.points[m.id]} von ${m.max}${result ? ` → ${moduleText(result.rows[i]!)}` : " → noch offen"}`] as const);
  const totalText = result ? pointsText(result.total) : "noch offen";
  const gradeText = result ? gradeName(result.grade) : "noch offen";

  return (
    svgFrame(
      398,
      `Beispielrechnung für ${person.title}. Antrag: ${dayText}. Einzelpunkte und gewichtete Punkte: ${moduleRows.map(([label, text]) => `${label} ${text.replace(" →", ",")}`).join("; ")}. Summe der gewichteten Punkte: ${totalText}. Ergebnis: ${gradeText}. Gelöst: ${state.solved.length} von ${PERSONS.length}`,
      `${svgHead(`Beispielrechnung: ${person.title}`, ev.pill, ev.statusLevel)}
      <text x="20" y="60" class="svg-sub">Bereich</text><text x="254" y="60" text-anchor="end" class="svg-sub">Einzelpunkte</text><text x="274" y="60" class="svg-sub">Stufe</text><text x="${x0}" y="60" class="svg-sub">gewichtete Punkte</text>
      ${rows}
      <text x="20" y="276" class="svg-small-strong">Summe: ${totalText}</text><text x="670" y="276" text-anchor="end" class="svg-sub">Antrag ${version ? dayText : "an welchem Tag?"}</text>
      <rect x="${t.x0}" y="${t.y}" width="${100 * t.unit}" height="${t.h}" rx="4" class="svg-track"/>
      <g data-total="${result?.total ?? "open"}">${stack}</g>
      ${thresholds}
      <text x="20" y="381" class="svg-sub">Entschieden:</text>
      ${PERSONS.map((x, i) => solvedDot(x.nr, 114 + i * 30, 377, state.solved.includes(x.id), x.id === state.personId)).join("")}`,
    ) +
    narrowValues([
      ["Antrag", dayText],
      ...moduleRows,
      ["Summe", totalText],
      ["Ergebnis der Beispielrechnung", gradeText],
      ["Entschieden", `${state.solved.length} von ${PERSONS.length}`],
    ])
  );
}

function gradeSlots(state: GradeState, reached: Set<string>): LiveSlots {
  const ev = evaluateGrade(state);
  return {
    svg: gradeSvg(state),
    scene: `<p style="margin:0"><strong>${esc(ev.person.title)}:</strong> ${esc(ev.person.text)} Die Einzelpunkte im Bild sind erfunden und passen zu dieser Beschreibung.</p>`,
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    answers: ev.answers.map((a) => sideHtml(a.level, a.text)).join(""),
    basis: basisHtml(GRADE_REFS, ev.version !== null),
    goals: goalsHtml(ev.goals, reached),
  };
}

function gradeHtml(state: GradeState, live: LiveSlots): string {
  const p = GRADE_PREFIX;
  return shell(
    "grade-lab",
    "HAUPTLABOR 5 · PFLEGEGRAD-RECHNER",
    "Wie aus Hilfe ein Pflegegrad wird",
    "Drei erfundene Personen. Das Labor rechnet mit den Tabellen des Gesetzes. Das Ergebnis ist eine Beispielrechnung und sagt nichts darüber, was bei deinen Eltern herauskommt.",
    `<div class="lab-controls">${caseSelect(p, "personId", "Person wählen", PERSONS, state.personId)}</div>
    <div class="lab-label-card" data-${p}-live="scene">${live.scene}</div>
    <div class="lab-figure" data-${p}-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${radios(p, "version", "1. Wann wird der Antrag gestellt?", VERSIONS, state.version)}
      ${radios(p, "changes", "2. Ändert der Stichtag den Pflegegrad dieser Person?", YES_NO, state.changes)}
    </div>
    <div data-${p}-live="status" role="status">${live.status}</div>
    <div class="lab-controls">
      ${radios(p, "extra", "3. Angenommen, in einem Bereich ist eine Stufe mehr Hilfe nötig. Wo zählt das am meisten?", MODULES, state.extra)}
      ${radios(p, "reason", "4. Warum kommt die Diagnose in der Rechnung nicht vor?", REASONS, state.reason)}
    </div>
    <div data-${p}-live="answers" role="status">${live.answers}</div>
    <p class="small" data-${p}-live="basis">${live.basis}</p>
    <div data-${p}-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 6 · leave from work and benefits
// ---------------------------------------------------------------------------------------------------------------------

const LEAVE_PREFIX = "fp";
const STAFF_MAX = 40;
const staffX = (n: number): number => 20 + Math.min(n, STAFF_MAX) * 16.25;
const blockX = (i: number): number => 16 + (i % 4) * 166.7;
const blockY = (i: number): number => 116 + Math.floor(i / 4) * 60;
const TRACK = { x0: 218, w: 310 } as const;

function leaveSvg(state: LeaveState): string {
  const ev = evaluateLeave(state);
  const { family } = ev;
  // The limits are "more than": the border lies between 15 and 16 and between 25 and 26 people.
  const borders = [0, LIMITS.pflegezeitStaff + 0.5, LIMITS.familienpflegezeitStaff + 0.5, STAFF_MAX];
  const zoneTexts = [`bis ${LIMITS.pflegezeitStaff}: nur mit Vereinbarung`, `über ${LIMITS.pflegezeitStaff}: Pflegezeit`, `über ${LIMITS.familienpflegezeitStaff}: auch Familienpflegezeit`];
  const zoneOf = borders.findIndex((_, i) => family.staff > borders[i]! && (i === 2 || family.staff < borders[i + 1]!));
  const zones = zoneTexts
    .map((text, i) => {
      const x = staffX(borders[i]!);
      const w = staffX(borders[i + 1]!) - x - 3;
      return `<g data-size-zone="${i}" data-on="${i === zoneOf}"><rect x="${x}" y="70" width="${w}" height="30" rx="7" class="${i === zoneOf ? "svg-highlight-row" : "svg-card"}"/><text x="${x + w / 2}" y="89.5" text-anchor="middle" class="${i === zoneOf ? "svg-tiny" : "svg-sub"}">${text}</text></g>`;
    })
    .join("");
  const mx = staffX(family.staff);
  const far = family.staff > STAFF_MAX;
  const marker = `<g data-staff="${family.staff}">${far ? `<path d="M656 54H670M665 49L671 54L665 59" fill="none" stroke="var(--accent)" stroke-width="2.4"/><text x="648" y="58" text-anchor="end" class="svg-small-strong">${family.staff} Beschäftigte</text>` : `<path d="M${mx} 69L${mx - 6} 60H${mx + 6}Z" fill="var(--accent)"/><text x="${mx}" y="56" text-anchor="middle" class="svg-small-strong">${family.staff} Beschäftigte</text>`}</g>`;
  const blocks = ev.blocks
    .map((b, i) => {
      const box = `x="${blockX(i).toFixed(1)}" y="${blockY(i)}" width="158" height="52" rx="9"`;
      const x = blockX(i) + 13;
      return `<g data-block="${b.id}" data-picked="${b.picked}" ${b.picked ? `data-fits="${b.fits}"` : ""}><rect ${box} class="svg-card" ${b.picked ? "" : 'stroke-dasharray="5 5"'}/>${b.picked ? `<rect ${box} ${STATUS_FILL[b.fits ? "ok" : "hazard"]}/><text x="${(blockX(i) + 146).toFixed(1)}" y="${blockY(i) + 22}" text-anchor="end" class="svg-label">${b.fits ? "✓" : "✕"}</text>` : ""}
        <text x="${x.toFixed(1)}" y="${blockY(i) + 22}" class="svg-small-strong">${esc(b.short[0])}</text><text x="${x.toFixed(1)}" y="${blockY(i) + 40}" class="svg-sub">${esc(b.short[1])}</text></g>`;
    })
    .join("");
  const pensionText = { open: "noch offen", paid: "ja", missing: "noch nicht" }[ev.pensionState];
  const pensionBox = `x="${blockX(7).toFixed(1)}" y="${blockY(7)}" width="158" height="52" rx="9"`;
  const scales = SLIDERS.map((s, i) => {
    const y = 246 + i * 32;
    const value = state[s.id];
    const limit = { care: LIMITS.pensionCareHours, days: LIMITS.pensionCareDays, work: LIMITS.pensionMaxWork }[s.id];
    const px = TRACK.w / s.max;
    const gap = s.id === "work" && ev.partTimeGap;
    const met = ev.pension.met[s.id] && !gap;
    // With the Familienpflegezeit the working week has a lower limit as well.
    const lower = s.id === "work" && ev.blocks.some((b) => b.id === "familienzeit" && b.picked && b.fits) ? LIMITS.minWorkHours : null;
    const mark = (n: number): string => `<line data-limit="${n}" x1="${(TRACK.x0 + n * px).toFixed(1)}" y1="${y - 4}" x2="${(TRACK.x0 + n * px).toFixed(1)}" y2="${y + 22}" stroke="var(--ink)" stroke-width="2"/>`;
    return `<g data-scale="${s.id}" data-value="${value}" data-met="${met}"><text x="20" y="${y + 13}" class="svg-tiny">${s.short}: ${sliderText(s.id, value)}</text>
      <rect x="${TRACK.x0}" y="${y + 1}" width="${TRACK.w}" height="16" rx="4" class="svg-track"/>
      ${value ? `<rect x="${TRACK.x0}" y="${y + 1}" width="${(value * px).toFixed(1)}" height="16" rx="4" fill="${ev.pensionState === "open" ? "var(--muted)" : met ? "var(--success)" : "var(--gold)"}"/>` : ""}
      ${mark(limit)}${lower === null ? "" : mark(lower)}
      <text x="674" y="${y + 13}" text-anchor="end" class="svg-sub">${lower === null ? s.rule : `${lower} bis ${limit} Stunden`}</text></g>`;
  }).join("");
  const chosen = ev.blocks.filter((b) => b.picked);
  const blockText = chosen.length ? chosen.map((b) => `${b.label}${b.fits ? "" : " (passt nicht)"}`).join(" · ") : "noch keine";

  return (
    svgFrame(
      382,
      `Familie ${family.nr}, ${family.title}. Betrieb: ${family.staff} Beschäftigte. Bausteine: ${blockText}. Rentenbeiträge: ${pensionText}. ${ev.pill}. Gelöst: ${state.solved.length} von ${FAMILIES.length}`,
      `${svgHead(`Familie ${family.nr}: ${family.title}`, ev.pill, ev.statusLevel)}
      ${zones}${marker}
      ${blocks}
      <g data-pension="${ev.pensionState}"><rect ${pensionBox} class="svg-card"/>${ev.pensionState === "open" ? "" : `<rect ${pensionBox} ${STATUS_FILL[ev.pensionState === "paid" ? "ok" : "caution"]}/>`}
        <text x="${(blockX(7) + 13).toFixed(1)}" y="${blockY(7) + 22}" class="svg-small-strong">Rentenbeiträge</text><text x="${(blockX(7) + 13).toFixed(1)}" y="${blockY(7) + 40}" class="svg-sub">${pensionText}</text></g>
      ${scales}
      <text x="20" y="364" class="svg-sub">Gelöste Familien:</text>
      ${FAMILIES.map((x, i) => solvedDot(x.nr, 136 + i * 30, 360, state.solved.includes(x.id), x.id === state.familyId)).join("")}`,
    ) +
    narrowValues([
      ["Betrieb", `${family.staff} Beschäftigte`],
      ["Bausteine", blockText],
      ["Rentenbeiträge", pensionText],
      ...(ev.partTimeGap ? [["Arbeitszeit", `zu wenig, mindestens ${LIMITS.minWorkHours} Stunden`] as const] : []),
      ["Gelöste Familien", `${state.solved.length} von ${FAMILIES.length}`],
    ])
  );
}

function leaveSlots(state: LeaveState, reached: Set<string>): LiveSlots {
  const ev = evaluateLeave(state);
  return {
    svg: leaveSvg(state),
    scene: `<p style="margin:0"><strong>Familie ${ev.family.nr}:</strong> ${esc(ev.family.text)}</p>`,
    ...Object.fromEntries(SLIDERS.map((s) => [s.id, sliderText(s.id, state[s.id])])),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes, ev.side),
    basis: basisHtml([...ev.family.refs, ...PENSION_REFS], state.picked.length > 0 || state.moved),
    goals: goalsHtml(ev.goals, reached),
  };
}

function leaveHtml(state: LeaveState, live: LiveSlots): string {
  const p = LEAVE_PREFIX;
  return shell(
    "leave-lab",
    "HAUPTLABOR 6 · FREISTELLUNGS- UND LEISTUNGSPLANER",
    "Welche Bausteine passen zu dieser Familie?",
    "Drei erfundene Familien mit verschieden großen Betrieben. Wähl alle Bausteine, die zur Lage und zum Wunsch passen. Mit den Reglern prüfst du, ob Rentenbeiträge fließen. Das Labor ersetzt keine Beratung.",
    `<div class="lab-controls">${caseSelect(p, "familyId", "Familie wählen", FAMILIES, state.familyId)}</div>
    <div class="lab-label-card" data-${p}-live="scene">${live.scene}</div>
    <div class="lab-figure" data-${p}-live="svg">${live.svg}</div>
    <div class="lab-controls">
      <fieldset class="lab-choice lab-span-full"><legend>1. Welche Bausteine passen?</legend>${BLOCKS.map(
        (b) => `<label class="lab-toggle">
        <input type="checkbox" value="ja" data-${p}="baustein-${b.id}" ${state.picked.includes(b.id) ? "checked" : ""}/>
        <span>${esc(b.label)}</span>
      </label>`,
      ).join("")}</fieldset>
      <p class="lab-question lab-span-full">2. Wie viel Pflege und wie viel Arbeit? So prüfst du die Rentenbeiträge.</p>
      ${SLIDERS.map((s) => slider(p, s.id, s.label, 0, s.max, state[s.id], sliderText(s.id, state[s.id]))).join("")}
    </div>
    <div data-${p}-live="status" role="status">${live.status}</div>
    <p class="small" data-${p}-live="basis">${live.basis}</p>
    <div data-${p}-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 7 · a round through Hilde's flat
// ---------------------------------------------------------------------------------------------------------------------

const HOME_PREFIX = "zc";
/** Pixels per fall: the longest bar (185 falls per 100 people and year) is 185 wide. */
const FALL_PX = 1;

function homeSvg(state: HomeState): string {
  const ev = evaluateHome(state);
  const judged = ev.risk !== null;
  const spots = SPOTS.map((s) => {
    const on = state.picked.includes(s.id);
    const fill = !on ? "var(--surface)" : s.daily ? "var(--success)" : "var(--warn)";
    return `<g data-spot="${s.id}" data-picked="${on}"><circle cx="${s.at[0]}" cy="${s.at[1]}" r="10.5" fill="${fill}" stroke="${on ? "var(--ink)" : "var(--accent)"}" stroke-width="1.8"/><text x="${s.at[0]}" y="${s.at[1] + 4}" text-anchor="middle" class="${on ? "svg-badge-num" : "svg-small-strong"}">${s.nr}</text></g>`;
  }).join("");
  const bar = (y: number, name: string, falls: number, color: string): string =>
    `<text x="462" y="${y}" class="svg-tiny">${name}</text><rect x="462" y="${y + 6}" width="185" height="14" rx="4" class="svg-track"/>${
      judged ? `<rect data-falls="${falls}" x="462" y="${y + 6}" width="${falls * FALL_PX}" height="14" rx="4" fill="${color}"/>` : ""
    }<text x="674" y="${y + 18}" text-anchor="end" class="svg-small-strong">${judged ? falls : "?"}</text>`;
  const answer = (x: number, name: string, c: Choice | null): string => {
    const box = `x="${x}" y="318" width="323" height="34" rx="9"`;
    return `<g data-answer="${name}" ${c ? `data-verdict="${c.verdict}"` : ""}><rect ${box} class="svg-card"/>${c ? `<rect ${box} ${STATUS_FILL[VERDICT_LEVEL[c.verdict]]}/>` : ""}<text x="${x + 14}" y="339" class="svg-small-strong">${name}</text><text x="${x + 309}" y="339" text-anchor="end" class="svg-tiny">${c ? c.short : "noch offen"}</text></g>`;
  };
  const chosen = ev.picked.length ? ev.picked.map((s) => s.nr).join(", ") : "noch keine";
  const riskText = ev.risk?.short ?? "noch offen";
  const fallsText = judged ? `rechnerisch ${FALLS.without} ohne und ${FALLS.with} mit Hausbesuch` : "noch offen";
  return (
    svgFrame(
      366,
      `Hildes Wohnung mit zwölf Stellen. Risiko: ${riskText}. Gewählte Stellen: ${chosen}. Stürze je 100 Personen und Jahr bei erhöhtem Risiko: ${fallsText}. ${ev.pill}. Läufer: ${ev.rug?.short ?? "noch offen"}. Haltegriff: ${ev.grip?.short ?? "noch offen"}`,
      `${svgHead("Hildes Wohnung und die täglichen Wege", ev.pill, ev.statusLevel)}
      <g transform="translate(16 46)">${floorPlan()}
        ${PATHS.map((x) => pathLine(x.id, 'stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 6" opacity="0.8"')).join("")}${spots}</g>
      <text x="452" y="60" class="svg-small-strong">Stürze je 100 Personen und Jahr</text>
      <g data-group="risk"><rect x="450" y="70" width="230" height="111" rx="9" class="${ev.known ? "svg-highlight-row" : "svg-card"}"/>
        <text x="462" y="90" class="svg-small-strong">Mit erhöhtem Risiko</text>
        ${bar(111, "ohne Hausbesuch", FALLS.without, "var(--viz-b)")}${bar(148, "mit Hausbesuch", FALLS.with, "var(--viz-c)")}</g>
      <g data-group="unselected"><rect x="450" y="188" width="230" height="66" rx="9" class="svg-card"/>
        <text x="462" y="208" class="svg-small-strong">Nicht nach Risiko ausgewählt</text>
        ${judged ? '<text x="462" y="226" class="svg-tiny">kein Rückgang nachgewiesen</text><text x="462" y="243" class="svg-sub">6 Studien, 3 780 Menschen</text>' : '<text x="462" y="226" class="svg-tiny">?</text>'}</g>
      ${textLines(452, 276, ["Geprüft wurde das ganze Paket.", "Keine Stelle hat hier eine eigene", "Wirkung."], "svg-sub", 16)}
      ${answer(16, "Der Läufer", ev.rug)}${answer(351, "Der Haltegriff", ev.grip)}`,
    ) +
    narrowValues([
      ["Hildes Risiko", riskText],
      ["Gewählte Stellen", chosen],
      ["Stürze bei erhöhtem Risiko, je 100 Personen und Jahr", fallsText],
      ["Nicht nach Risiko ausgewählt", judged ? "kein Rückgang nachgewiesen" : "noch offen"],
      ["Läufer", ev.rug?.short ?? "noch offen"],
      ["Haltegriff", ev.grip?.short ?? "noch offen"],
    ])
  );
}

function homeSlots(state: HomeState, reached: Set<string>): LiveSlots {
  const ev = evaluateHome(state);
  return {
    svg: homeSvg(state),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes),
    answers: ev.answers.map((a) => sideHtml(VERDICT_LEVEL[a.verdict], a.feedback)).join(""),
    basis: basisHtml(HOME_REFS, state.risk !== ""),
    goals: goalsHtml(ev.goals, reached),
  };
}

function homeHtml(state: HomeState, live: LiveSlots): string {
  const p = HOME_PREFIX;
  return shell(
    "home-check",
    "HAUPTLABOR 7 · ZUHAUSE-CHECK",
    "Ein Rundgang mit Hilde",
    "Hildes Wohnung ist erfunden, die Zahlen zu den Stürzen stammen aus einer Übersicht über Studien. Sie gelten für Gruppen und sagen nichts darüber, ob Hilde stürzt.",
    `<div class="lab-label-card"><p style="margin:0"><strong>Hildes Tag:</strong> Im Frühjahr ist Hilde im Flur gestolpert, seither ist der Gang unsicher. Morgens hilft eine Nachbarin beim Waschen. Nachts geht Hilde zweimal zur Toilette, holt in der Küche die Teller aus dem Schrank und sitzt nachmittags im Sessel. Ins Gästezimmer und in den Keller geht Hilde seit Jahren nicht mehr.</p></div>
    <div class="lab-figure" data-${p}-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${radios(p, "risk", "1. Wie hoch ist Hildes Sturzrisiko?", RISKS, state.risk, true)}
      <fieldset class="lab-choice lab-choice-pairs lab-span-full"><legend>2. Worüber sprecht ihr zuerst mit Hilde? Such drei Stellen auf den täglichen Wegen.</legend>${SPOTS.map(
        (s) => `<label class="lab-toggle">
        <input type="checkbox" value="ja" data-${p}="stelle-${s.id}" ${state.picked.includes(s.id) ? "checked" : ""}/>
        <span>${s.nr}. ${esc(s.label)}</span>
      </label>`,
      ).join("")}</fieldset>
    </div>
    <div data-${p}-live="status" role="status">${live.status}</div>
    <div class="lab-controls">
      ${radios(p, "rug", "3. „Der Läufer bleibt“, sagt Hilde. „Den hat deine Mutter ausgesucht.“ Was tut Renate?", RUG, state.rug, true)}
      ${radios(p, "grip", "4. „Ein Griff im Bad? Das sieht ja aus wie im Krankenhaus.“ Was tut Renate?", GRIP, state.grip, true)}
    </div>
    <div data-${p}-live="answers" role="status">${live.answers}</div>
    <p class="small" data-${p}-live="basis">${live.basis}</p>
    <div data-${p}-live="goals">${live.goals}</div>`,
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Hauptlabor 8 · one week on the scale
// ---------------------------------------------------------------------------------------------------------------------

const SCALE_PREFIX = "bw";
const PART_FILL: Readonly<Record<PartId, string>> = {
  care: "var(--viz-b)",
  work: "var(--viz-a)",
  home: "var(--muted)",
  sleep: "var(--viz-c)",
  free: "var(--gold)",
  kids: "var(--accent)",
};
const FULCRUM = { x: 345, y: 214 } as const;
const ARM = 150;
const HOUR_PX = 1.15;
/** Tilt of the beam in degrees, proportional to the difference in hours. */
const TILT = 0.15;
const WEEK_PX = 600 / WEEK_HOURS;

function scaleSvg(state: ScaleState): string {
  const ev = evaluateScale(state);
  const week = ev.weeks[state.view];
  const base = BASE_WEEK[state.view];
  const left = sideHours(week, "left");
  const right = sideHours(week, "right");
  const angle = (left - right) * TILT;
  const rad = (angle * Math.PI) / 180;
  const stack = (side: "left" | "right"): string => {
    const sign = side === "left" ? -1 : 1;
    const x = FULCRUM.x + sign * ARM * Math.cos(rad);
    let y = FULCRUM.y - 8 - sign * ARM * Math.sin(rad);
    // Labels keep a line's distance, also above a very thin block.
    let lastLabel = Number.POSITIVE_INFINITY;
    return PARTS.filter((p) => p.side === side)
      .map((p) => {
        const h = week[p.id] * HOUR_PX;
        y -= h;
        const ly = Math.min(y + h / 2 + 4, lastLabel - 15);
        lastLabel = ly;
        return `<rect data-part="${p.id}" data-hours="${week[p.id]}" x="${(x - 52).toFixed(1)}" y="${y.toFixed(1)}" width="104" height="${h.toFixed(1)}" fill="${PART_FILL[p.id]}" stroke="var(--surface)" stroke-width="${h ? 1 : 0}"/>
          <text x="${(x + sign * 60).toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${side === "left" ? "end" : "start"}" class="svg-tiny">${p.name}: ${week[p.id]}</text>`;
      })
      .join("");
  };
  const rows = (["alex", "sam"] as const)
    .map((id, k) => {
      const y = 276 + k * 34;
      let x = 74;
      const parts = PARTS.map((p) => {
        const hours = ev.weeks[id][p.id];
        const w = hours * WEEK_PX;
        const at = x;
        x += w;
        return `<rect data-week="${id}" data-hours="${hours}" x="${at.toFixed(2)}" y="${y}" width="${w.toFixed(2)}" height="24" fill="${PART_FILL[p.id]}"/>${hours >= 6 ? `<text x="${(at + w / 2).toFixed(1)}" y="${y + 16.5}" text-anchor="middle" class="svg-badge-num">${hours}</text>` : ""}`;
      }).join("");
      return `<text x="20" y="${y + 16.5}" class="${id === state.view ? "svg-small-strong" : "svg-sub"}">${BASE_WEEK[id].name}</text>${parts}`;
    })
    .join("");
  let lx = 74;
  const legend = PARTS.map((p) => {
    const at = lx;
    lx += 30 + p.name.length * 6.6;
    return `<rect x="${at.toFixed(1)}" y="348" width="11" height="11" rx="3" fill="${PART_FILL[p.id]}"/><text x="${(at + 16).toFixed(1)}" y="358" class="svg-sub">${p.name}</text>`;
  }).join("");
  const weekText = (id: PersonId): string => PARTS.map((p) => `${p.name} ${ev.weeks[id][p.id]}`).join(", ");
  return (
    svgFrame(
      374,
      `Waage für ${base.name}: links ${left} Stunden, rechts ${right} Stunden. Alex: ${weekText("alex")}. Sam: ${weekText("sam")}. Zusammen je ${WEEK_HOURS} Stunden. ${ev.pill}`,
      `${svgHead(`Eine Woche von ${base.name} in Stunden`, ev.pill, ev.statusLevel)}
      <path d="M${FULCRUM.x} ${FULCRUM.y}L${FULCRUM.x - 20} 252H${FULCRUM.x + 20}Z" fill="var(--muted)"/>
      <line data-beam="${angle.toFixed(2)}" x1="${(FULCRUM.x - (ARM + 58) * Math.cos(rad)).toFixed(1)}" y1="${(FULCRUM.y + (ARM + 58) * Math.sin(rad)).toFixed(1)}" x2="${(FULCRUM.x + (ARM + 58) * Math.cos(rad)).toFixed(1)}" y2="${(FULCRUM.y - (ARM + 58) * Math.sin(rad)).toFixed(1)}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
      ${stack("left")}${stack("right")}
      <text x="${FULCRUM.x}" y="66" text-anchor="middle" class="svg-small-strong">${left} : ${right}</text><text x="${FULCRUM.x}" y="83" text-anchor="middle" class="svg-sub">Stunden</text>
      ${rows}${legend}`,
    ) +
    narrowValues([
      ["Waage", `${base.name}: links ${left}, rechts ${right} Stunden`],
      ["Woche von Alex", weekText("alex")],
      ["Woche von Sam", weekText("sam")],
    ])
  );
}

function scaleSlots(state: ScaleState, reached: Set<string>): LiveSlots {
  const ev = evaluateScale(state);
  return {
    svg: scaleSvg(state),
    status: statusHtml(ev.statusLevel, ev.summary, ev.notes, ev.side),
    basis: basisHtml(SCALE_REFS, ev.moved),
    goals: goalsHtml(ev.goals, reached),
  };
}

function scaleHtml(state: ScaleState, live: LiveSlots): string {
  const p = SCALE_PREFIX;
  return shell(
    "load-scale",
    "HAUPTLABOR 8 · BELASTUNGSWAAGE",
    `${WEEK_HOURS} Stunden für alles`,
    `Eine erfundene Woche. Links liegen Beruf, Haushalt und Gerda, rechts Schlaf, freie Zeit und die Kinder. Das Modell nimmt an: Jede Stunde für Gerda geht zu gleichen Teilen von der rechten Seite ab. Die Waage zeigt Stunden und keine Belastung. Das Ziel von ${TARGET.sleep} Stunden Schlaf ist für die Übung gewählt, sieben Stunden je Nacht.`,
    `<div class="lab-figure" data-${p}-live="svg">${live.svg}</div>
    <div class="lab-controls">
      ${radios(p, "view", "Wessen Woche liegt auf der Waage?", [{ id: "alex", label: "Alex" }, { id: "sam", label: "Sam" }], state.view)}
      <p class="lab-question lab-span-full">Wer übernimmt welche Aufgabe für Gerda?</p>
      ${CARE_TASKS.map(
        (t) => `<label>${esc(t.label)} (${t.hours} Stunden)
        <select data-${p}="aufgabe-${t.id}">${HELPERS.map((h) => `<option value="${h.id}" ${state.who[t.id] === h.id ? "selected" : ""}>${esc(h.name)}</option>`).join("")}</select>
      </label>`,
      ).join("")}
    </div>
    <div data-${p}-live="status" role="status">${live.status}</div>
    <p class="small" data-${p}-live="basis">${live.basis}</p>
    <div data-${p}-live="goals">${live.goals}</div>`,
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
  "sign-guide": {
    prefix: SIGN_PREFIX,
    slots: (s, reached) => signSlots(s.sign, reached),
    html: (s, live) => signHtml(s.sign, live),
    change: (s, key, value) => {
      s.sign = changeSign(s.sign, key as SignKey, value);
    },
    value: (s, key) => (key.startsWith("satz-") ? (s.sign.picked.includes(key.slice(5)) ? "ja" : "nein") : read(s.sign, key)),
  },
  "care-compass": {
    prefix: COMPASS_PREFIX,
    slots: (s, reached) => compassSlots(s.compass, reached),
    html: (s, live) => compassHtml(s.compass, live),
    change: (s, key, value) => {
      s.compass = changeCompass(s.compass, key as CompassKey, value);
    },
    value: (s, key) => read(s.compass, key),
  },
  "call-bench": {
    prefix: CALL_PREFIX,
    slots: (s, reached) => callSlots(s.call, reached),
    html: (s, live) => callHtml(s.call, live),
    change: (s, key, value) => {
      s.call = changeCall(s.call, key as CallKey, value);
    },
    value: (s, key) => read(s.call, key),
    valueText: (s) => heardText(s.call.heard),
  },
  "talk-lab": {
    prefix: TALK_PREFIX,
    slots: (s, reached) => talkSlots(s.talk, reached),
    html: (s, live) => talkHtml(s.talk, live),
    change: (s, key, value) => {
      s.talk = changeTalk(s.talk, key as TalkKey, value);
    },
    value: (s, key) => read(s.talk, key),
  },
  "grade-lab": {
    prefix: GRADE_PREFIX,
    slots: (s, reached) => gradeSlots(s.grade, reached),
    html: (s, live) => gradeHtml(s.grade, live),
    change: (s, key, value) => {
      s.grade = changeGrade(s.grade, key as GradeKey, value);
    },
    value: (s, key) => read(s.grade, key),
  },
  "leave-lab": {
    prefix: LEAVE_PREFIX,
    slots: (s, reached) => leaveSlots(s.leave, reached),
    html: (s, live) => leaveHtml(s.leave, live),
    change: (s, key, value) => {
      s.leave = changeLeave(s.leave, key as LeaveKey, value);
    },
    value: (s, key) => (key.startsWith("baustein-") ? (s.leave.picked.includes(key.slice(9)) ? "ja" : "nein") : read(s.leave, key)),
    valueText: (s, key) => sliderText(key as SliderKey, s.leave[key as SliderKey]),
  },
  "home-check": {
    prefix: HOME_PREFIX,
    slots: (s, reached) => homeSlots(s.home, reached),
    html: (s, live) => homeHtml(s.home, live),
    change: (s, key, value) => {
      s.home = changeHome(s.home, key as HomeKey, value);
    },
    value: (s, key) => (key.startsWith("stelle-") ? (s.home.picked.includes(key.slice(7)) ? "ja" : "nein") : read(s.home, key)),
  },
  "load-scale": {
    prefix: SCALE_PREFIX,
    slots: (s, reached) => scaleSlots(s.scale, reached),
    html: (s, live) => scaleHtml(s.scale, live),
    change: (s, key, value) => {
      s.scale = changeScale(s.scale, key as ScaleKey, value);
    },
    value: (s, key) => (key === "view" ? s.scale.view : s.scale.who[key.slice(8) as TaskId]),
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
      else if (el.type === "radio" || el.type === "checkbox") el.checked = el.value === value;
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
      view.change(states, key, el.type === "checkbox" && !(el as HTMLInputElement).checked ? "nein" : el.value);
      updateSlots();
      syncControls();
    });
  };
  listen("input");
  listen("change");
}
