import { stepIconSvg } from "./icons";
import type { ChartShape, LessonDiagram } from "./model/types";
import { esc } from "./workshop";

function wrapLines(text: string, maxChars: number, maxLines = 2): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  // If text still had remaining words, trim gracefully with ellipsis on last line
  const joined = lines.join(" ");
  if (joined.length < text.length && lines.length === maxLines) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length > maxChars - 1 ? `${last.slice(0, maxChars - 1)}…` : `${last}…`;
  }
  return lines;
}

function svgTextLines(
  x: number,
  y: number,
  text: string,
  maxChars: number,
  lineHeight: number,
  attrs: string,
  maxLines = 2,
): string {
  const lines = wrapLines(text, maxChars, maxLines);
  return `<text x="${x}" y="${y}" ${attrs}>${lines
    .map((line, idx) => `<tspan x="${x}" dy="${idx === 0 ? 0 : lineHeight}">${esc(line)}</tspan>`)
    .join("")}</text>`;
}

const LINE = "fill=\"none\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"";
const A = "var(--stage-accent)";
const B = "var(--accent)";
const C = "var(--focus)";
const badge = (n: number, x: number, y: number, color: string) =>
  `<circle class="part-box" cx="${x}" cy="${y}" r="11" fill="var(--surface)" stroke="${color}" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${n}</text>`;
/** Three clickable plot elements per shape, in the coordinates of a 310 × 170 plot area. */
const SHAPES: Record<ChartShape, [string, string, string]> = {
  cross: [
    `<path d="M26,116 L300,46" stroke="${B}" ${LINE}/>${badge(1, 62, 107, B)}`,
    `<line x1="193" y1="73" x2="193" y2="152" stroke="${C}" stroke-dasharray="4 3" stroke-width="1.6"/>${badge(2, 193, 73, C)}`,
    `<path d="M26,152 L300,23" stroke="${A}" ${LINE}/>${badge(3, 264, 40, A)}`,
  ],
  process: [
    `<path d="M26,140 L300,28" stroke="${B}" ${LINE}/>${badge(1, 74, 120, B)}`,
    `<line x1="171" y1="81" x2="171" y2="152" stroke="${C}" stroke-dasharray="4 3" stroke-width="1.6"/>${badge(2, 171, 81, C)}`,
    `<path d="M26,104 L300,60" stroke="${A}" ${LINE}/>${badge(3, 262, 66, A)}`,
  ],
  wave: [
    `<path d="M26,128 C56,128 76,66 114,54" stroke="${B}" ${LINE}/>${badge(1, 74, 92, B)}`,
    `<path d="M114,54 C150,44 176,128 214,122" stroke="${A}" ${LINE}/>${badge(2, 164, 88, A)}`,
    `<path d="M214,122 C246,116 268,60 300,44" stroke="${C}" ${LINE}/>${badge(3, 256, 84, C)}`,
  ],
  kink: [
    `<path d="M26,126 L180,82" stroke="${B}" ${LINE}/>${badge(1, 92, 107, B)}`,
    `<line x1="180" y1="82" x2="180" y2="152" stroke="${C}" stroke-dasharray="4 3" stroke-width="1.6"/>${badge(2, 180, 82, C)}`,
    `<path d="M180,82 L300,22" stroke="${A}" ${LINE}/>${badge(3, 244, 50, A)}`,
  ],
  steps: [
    `<path d="M26,128 L92,128 L92,100 L158,100 L158,72 L224,72 L224,44 L300,44" stroke="${B}" ${LINE}/>${badge(1, 125, 100, B)}`,
    `<path class="part-box" d="M92,128 L158,100 L158,100 L92,100 Z M158,100 L224,72 L158,72 Z M224,72 L300,44 L224,44 Z M26,152 L92,128 L26,128 Z" fill="${C}" fill-opacity="0.35" stroke="none"/>${badge(2, 46, 138, C)}`,
    `<path d="M300,44 L186,44 L186,58 L120,58 L120,86 L54,86" stroke="${A}" stroke-dasharray="6 4" ${LINE}/>${badge(3, 152, 58, A)}`,
  ],
  ucurve: [
    `<path d="M40,28 Q78,108 150,118" stroke="${B}" ${LINE}/>${badge(1, 66, 74, B)}`,
    `<line x1="160" y1="118" x2="160" y2="152" stroke="${A}" stroke-dasharray="4 3" stroke-width="1.6"/>${badge(2, 160, 118, A)}`,
    `<path d="M170,118 Q242,108 290,28" stroke="${C}" ${LINE}/>${badge(3, 262, 74, C)}`,
  ],
  decline: [
    `<path d="M26,30 Q84,62 150,90" stroke="${B}" ${LINE}/>${badge(1, 70, 54, B)}`,
    `<line x1="26" y1="92" x2="306" y2="92" stroke="var(--muted)" stroke-width="1.3"/><text x="306" y="86" text-anchor="end" font-size="10" fill="var(--muted)">null</text>${badge(2, 156, 92, A)}`,
    `<path d="M162,95 Q226,118 300,130" stroke="var(--danger)" ${LINE}/>${badge(3, 240, 120, "var(--danger)")}`,
  ],
  market: [
    `<path d="M40,132 L290,32" stroke="${B}" ${LINE}/><path d="M40,32 L290,132" stroke="${A}" ${LINE}/><text x="292" y="28" text-anchor="end" font-size="10" fill="${B}">Angebot</text><text x="292" y="148" text-anchor="end" font-size="10" fill="${A}">Nachfrage</text>${badge(1, 165, 82, A)}`,
    `<path d="M90,52 L240,52" stroke="var(--danger)" ${LINE}/>${badge(2, 165, 52, "var(--danger)")}`,
    `<path d="M40,64 L212,132" stroke="${C}" stroke-dasharray="6 4" ${LINE}/>${badge(3, 104, 89, C)}`,
  ],
  growth: [
    `<path d="M26,36 C86,70 140,136 300,145" stroke="${C}" ${LINE}/>${badge(1, 60, 58, C)}`,
    `<path d="M26,124 C96,62 150,62 300,112" stroke="${B}" ${LINE}/>${badge(2, 150, 76, B)}`,
    `<path d="M26,138 C136,130 200,70 300,28" stroke="${A}" ${LINE}/>${badge(3, 254, 52, A)}`,
  ],
  gap: [
    `<path d="M26,84 L300,26" stroke="${A}" ${LINE}/>${badge(1, 230, 41, A)}`,
    `<path d="M26,84 L300,84" stroke="${B}" ${LINE}/>${badge(2, 230, 84, B)}`,
    `<path d="M26,84 L300,142" stroke="var(--danger)" ${LINE}/>${badge(3, 230, 127, "var(--danger)")}`,
  ],
};

function renderDiagramSvg(d: LessonDiagram): string {
  const partAttr = (i: number) =>
    `class="diagram-part${i === 0 ? " is-active" : ""}" data-svg-part="${i}" tabindex="0" role="button" aria-label="${esc(d.parts[i].label)}"`;
  const open = (h: number) =>
    `<svg class="lesson-svg" viewBox="0 0 680 ${h}" role="group" aria-label="${esc(d.title)}"><rect width="680" height="${h}" rx="10" fill="var(--soft)" stroke="var(--soft-line)"/>`;
  /** The three labelled cards on the right of charts and grids. */
  const legend = () =>
    d.parts
      .map((p, i) => {
        const y = 18 + i * 64;
        return `<g ${partAttr(i)}><rect class="part-box" x="352" y="${y}" width="312" height="56" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="1.2"/><circle cx="374" cy="${y + 28}" r="12" fill="${A}" fill-opacity="0.2"/><text x="374" y="${y + 32}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">${i + 1}</text><text x="396" y="${y + 22}" font-size="12" font-weight="700" fill="var(--green)">${esc(p.label)}</text><text x="396" y="${y + 41}" font-size="11" fill="var(--ink)">${esc(p.short)}</text></g>`;
      })
      .join("");

  if (d.layout === "bars") {
    const weights = d.weights ?? [40, 35, 25];
    const max = Math.max(...weights, 1);
    return `${open(212)}${d.parts
      .map((p, i) => {
        const y = 34 + i * 60;
        return `<g ${partAttr(i)}><rect class="part-box" x="16" y="${y - 18}" width="648" height="54" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="1.2"/><text x="30" y="${y + 4}" font-size="12.5" font-weight="700" fill="var(--green)">${esc(p.label)}</text><text x="30" y="${y + 23}" font-size="11" fill="var(--muted)">${esc(p.metric)}</text><rect x="270" y="${y - 3}" width="240" height="24" rx="5" fill="var(--bar-track)"/><rect x="270" y="${y - 3}" width="${Math.max(8, Math.round((weights[i] / max) * 240))}" height="24" rx="5" fill="${[B, C, A][i]}" fill-opacity="0.82"/><text x="650" y="${y + 14}" text-anchor="end" font-size="12" font-weight="700" fill="var(--ink)">${esc(p.short)}</text></g>`;
      })
      .join("")}</svg>`;
  }
  if (d.layout === "chart") {
    const shape = SHAPES[d.shape ?? "cross"];
    return `${open(214)}<g transform="translate(14, 22)"><line x1="26" y1="152" x2="314" y2="152" stroke="var(--muted)" stroke-width="1.5"/><line x1="26" y1="152" x2="26" y2="12" stroke="var(--muted)" stroke-width="1.5"/><text x="312" y="172" text-anchor="end" font-size="11" fill="var(--muted)">${esc(d.xAxis ?? "Menge")}</text><text x="30" y="6" font-size="11" fill="var(--muted)">${esc(d.yAxis ?? "Wert")}</text>${shape.map((s, i) => `<g ${partAttr(i)}>${s}</g>`).join("")}</g>${legend()}</svg>`;
  }
  if (d.layout === "grid") {
    const cell = (c: number, r: number, zone: number) =>
      `<rect x="${64 + c * 88}" y="${18 + r * 54}" width="84" height="50" rx="5" fill="${[A, C, "var(--danger)"][zone]}" fill-opacity="${[0.4, 0.3, 0.22][zone]}"/>`;
    const zones: Array<Array<[number, number]>> = [
      [[2, 0], [1, 0], [2, 1]],
      [[0, 0], [1, 1], [2, 2]],
      [[0, 2], [0, 1], [1, 2]],
    ];
    const marks: Array<[number, number]> = [[282, 43], [194, 97], [106, 151]];
    return `${open(214)}${zones.map((z, i) => `<g ${partAttr(i)}>${z.map(([c, r]) => cell(c, r, i)).join("")}${badge(i + 1, marks[i][0], marks[i][1], [A, C, "var(--danger)"][i])}</g>`).join("")}<text x="64" y="202" font-size="11" fill="var(--muted)">${esc(d.xAxis ?? "")} →</text><text transform="translate(46 176) rotate(-90)" font-size="11" fill="var(--muted)">${esc(d.yAxis ?? "")} →</text>${legend()}</svg>`;
  }
  const card = (i: number, x: number, y: number) => {
    const p = d.parts[i];
    return `<g ${partAttr(i)}><rect class="part-box" x="${x}" y="${y}" width="196" height="150" rx="9" fill="var(--surface)" stroke="var(--line)" stroke-width="1.3"/><rect x="${x}" y="${y}" width="196" height="7" rx="3.5" fill="${[B, C, A][i]}" fill-opacity="0.85"/><circle cx="${x + 24}" cy="${y + 33}" r="13" fill="${[B, C, A][i]}" fill-opacity="0.22"/><text x="${x + 24}" y="${y + 37}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${i + 1}</text>${svgTextLines(x + 44, y + 31, p.label, 20, 14, 'font-size="12" font-weight="700" fill="var(--green)"', 2)}${svgTextLines(x + 14, y + 78, p.short, 27, 15, 'font-size="12" font-weight="650" fill="var(--ink)"', 2)}${svgTextLines(x + 14, y + 118, p.metric, 31, 14, 'font-size="11" fill="var(--muted)"', 2)}</g>`;
  };
  const arrow = `<defs><marker id="wb13-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L8 5 L0 9 z" fill="${A}"/></marker></defs>`;
  const link = (path: string) => `<path d="${path}" fill="none" stroke="${A}" stroke-width="2.2" marker-end="url(#wb13-arrow)"/>`;
  const xs = [16, 242, 468];
  const links = `${link("M214,91 L239,91")}${link("M440,91 L465,91")}`;
  if (d.layout === "cycle")
    return `${open(212)}${arrow}${links}${link("M566,168 L566,192 L114,192 L114,171")}<text x="340" y="206" text-anchor="middle" font-size="11" fill="var(--muted)">und wieder von vorn</text>${xs.map((x, i) => card(i, x, 16)).join("")}</svg>`;
  return `${open(182)}${d.layout === "flow" ? arrow + links : ""}${xs.map((x, i) => card(i, x, 16)).join("")}</svg>`;
}

export function diagramHtml(d: LessonDiagram): string {
  return `<section class="panel diagram-panel" aria-label="Interaktives Schaubild">
    <div class="eyebrow">${stepIconSvg("diagram")} Schaubild · Kernzusammenhang erkunden</div>
    <h3>${esc(d.title)}</h3>
    ${renderDiagramSvg(d)}
    <div class="diagram-tabs" role="tablist" aria-label="Teile des Schaubilds">
      ${d.parts
        .map(
          (p, i) =>
            `<button type="button" class="diagram-tab${i === 0 ? " is-active" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-diagram-tab="${i}">${i + 1}. ${esc(p.label)}</button>`,
        )
        .join("")}
    </div>
    <div id="diagram-detail" class="diagram-detail" aria-live="polite">
      <strong>${esc(d.parts[0].label)} (${esc(d.parts[0].short)}):</strong> ${esc(d.parts[0].detail)}
    </div>
  </section>`;
}

export function bindDiagram(d: LessonDiagram) {
  const detail = document.querySelector<HTMLElement>("#diagram-detail");
  if (!detail) return;
  const selectPart = (idx: number) => {
    const part = d.parts[idx];
    if (!part) return;
    document.querySelectorAll<HTMLElement>("[data-diagram-tab]").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === idx);
      btn.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    document.querySelectorAll<SVGElement>("[data-svg-part]").forEach((g) => {
      const pIdx = Number(g.getAttribute("data-svg-part"));
      g.classList.toggle("is-active", pIdx === idx);
    });
    detail.innerHTML = `<strong>${esc(part.label)} (${esc(part.short)}):</strong> ${esc(part.detail)}`;
  };
  document.querySelectorAll<HTMLElement>("[data-diagram-tab]").forEach((btn) => {
    btn.addEventListener("click", () => selectPart(Number(btn.dataset.diagramTab ?? 0)));
  });
  document.querySelectorAll<SVGElement>("[data-svg-part]").forEach((g) => {
    g.addEventListener("click", () => selectPart(Number(g.getAttribute("data-svg-part") ?? 0)));
    g.addEventListener("keydown", (e) => {
      const ke = e as KeyboardEvent;
      if (ke.key === "Enter" || ke.key === " ") {
        ke.preventDefault();
        selectPart(Number(g.getAttribute("data-svg-part") ?? 0));
      }
    });
  });
}
