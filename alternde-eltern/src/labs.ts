import { arrow, glyph } from "./figures";
import { svgIcon } from "./figures/icons";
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
import { refsHtml } from "./refs";
import { esc } from "./workshop";

export interface AllLabStates {
  sign: SignState;
  compass: CompassState;
  call: CallState;
  /** Reached goal ids per lab, kept across case switches and separate from the live verdict. */
  reachedGoals: Record<LabKind, Set<string>>;
}

export function initialLabStates(): AllLabStates {
  return {
    sign: { ...SIGN_INITIAL },
    compass: { ...COMPASS_INITIAL },
    call: { ...CALL_INITIAL },
    reachedGoals: {
      "sign-guide": new Set<string>(),
      "care-compass": new Set<string>(),
      "call-bench": new Set<string>(),
    },
  };
}

/** Sources behind the feedback of each lab; the lesson lists them together with those of its text. */
export const LAB_REFS: Readonly<Record<LabKind, readonly string[]>> = {
  "sign-guide": [...new Set(SIGN_SCENES.flatMap((x) => x.refs))],
  "care-compass": [...new Set(COMPASS_CASES.flatMap((x) => x.refs))],
  "call-bench": [...new Set(CALLS.flatMap((x) => x.refs))],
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

/** Verdict on the case and, in a box with its own colour, on the side task of the lab. */
function statusHtml(level: Level, summary: string, notes: readonly string[], side: { readonly level: Level; readonly text: string } | null = null): string {
  const list = notes.length ? `<ul>${notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "";
  return `<div class="${STATUS_CSS[level]}"><strong>${esc(summary)}</strong>${list}</div>${side ? `<div class="${STATUS_CSS[side.level]}" data-side>${esc(side.text)}</div>` : ""}`;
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
