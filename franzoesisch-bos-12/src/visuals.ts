import { esc } from "./format";
import type { Lesson } from "./model/types";

/** Crisp inline SVG icon per learning stage (no emoji or external icon font). */
export function stageIconSvg(lb: number, size = 20): string {
  const paths: Record<number, string> = {
    1: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7A2.5 2.5 0 0 1 17.5 15H11l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 12.5z"/><path d="M8 8h8M8 11h5"/>`,
    2: `<rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="8.5" y="13" width="7" height="7" rx="1.5"/><path d="M10 7.5h4M12 11v2"/>`,
    3: `<path d="M4 19V5h12a3 3 0 0 1 3 3v11H4z"/><path d="M8 9h7M8 13h5M4 15h15"/>`,
    4: `<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/>`,
    5: `<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h10M15.5 11.5h1.5v2h-1.5z"/>`,
    6: `<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2.2"/><path d="M9 2.5h6"/>`,
    7: `<path d="M3 19h18M5 19V9l7-5 7 5v10"/><path d="M9.5 19v-5h5v5M9.5 10.5h5"/>`,
  };
  const body = paths[lb] ?? paths[1];
  return `<svg class="stage-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

export function uiIconSvg(kind: "map" | "book" | "menu", size = 16): string {
  const paths: Record<typeof kind, string> = {
    map: `<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>`,
    book: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M8 7h8M8 11h6"/>`,
    menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,
  };
  return `<svg class="ui-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind]}</svg>`;
}

export interface StageBarDatum {
  lb: number;
  short: string;
  done: number;
  total: number;
}

/** Proportional thematic SVG banner on the Lernlandkarte (adapts to light & dark CSS tokens). */
export function heroBannerSvg(stages: StageBarDatum[], done: number, total: number): string {
  const pct = total ? Math.round((done / total) * 100) : 0;
  const radius = 34;
  const circ = Math.round(2 * Math.PI * radius * 10) / 10;
  const offset = Math.round(circ * (1 - (total ? done / total : 0)) * 10) / 10;
  const barAreaX = 232;
  const barWidth = 344;
  const stageColors = ["#c2410c", "#1d4ed8", "#7e22ce", "#15803d", "#0e7490", "#be123c", "#a16207"];

  const rows = stages
    .map((s, idx) => {
      const y = 24 + idx * 20;
      const ratio = s.total ? s.done / s.total : 0;
      const fillW = Math.max(ratio > 0 ? 6 : 0, Math.round(ratio * barWidth));
      const color = stageColors[idx % stageColors.length];
      return `<g>
        <text x="${barAreaX - 10}" y="${y + 9}" text-anchor="end" class="svg-label">${esc(s.short)}</text>
        <rect x="${barAreaX}" y="${y}" width="${barWidth}" height="10" rx="5" class="svg-track"/>
        ${fillW > 0 ? `<rect x="${barAreaX}" y="${y}" width="${fillW}" height="10" rx="5" fill="${color}"/>` : ""}
        <text x="${barAreaX + barWidth + 10}" y="${y + 9}" class="svg-val">${s.done}/${s.total}</text>
      </g>`;
    })
    .join("");

  return `<figure class="hero-visual" aria-label="Fortschritt in den sieben Lernbereichen von Französisch 12 BOS: ${done} von ${total} Lektionen abgeschlossen">
    <svg viewBox="0 0 640 176" class="hero-svg" role="img" aria-label="Übersicht der sieben Lernbereiche in Französisch 12 BOS">
      <rect x="0" y="0" width="640" height="4" rx="2" fill="#1d4ed8"/>
      <rect x="214" y="0" width="212" height="4" fill="var(--line)"/>
      <rect x="426" y="0" width="214" height="4" rx="2" fill="#be123c"/>
      <g transform="translate(54, 92)">
        <circle cx="0" cy="0" r="${radius}" class="svg-ring-bg" stroke-width="8" fill="none"/>
        <circle cx="0" cy="0" r="${radius}" class="svg-ring-fg" stroke-width="8" fill="none" stroke-dasharray="${circ}" stroke-dashoffset="${offset}" stroke-linecap="round" transform="rotate(-90)"/>
        <text x="0" y="-2" text-anchor="middle" class="svg-big">${pct} %</text>
        <text x="0" y="15" text-anchor="middle" class="svg-sub">${done}/${total}</text>
      </g>
      ${rows}
    </svg>
  </figure>`;
}

export interface ExplorerPart {
  step: string;
  heading: string;
  chip: string;
  detail: string;
}

const STAGE_TRIPLE: Record<number, [string, string, string]> = {
  1: ["1 · Verstehen & Fokus", "2 · Sprachmittel", "3 · Anwendung"],
  2: ["1 · Form & Regel", "2 · Einsatz im Satz", "3 · Kontrollblick"],
  3: ["1 · Wortfeld", "2 · Wendung & Nuance", "3 · Strategie"],
  4: ["1 · Kulturraum", "2 · Perspektive", "3 · Begegnung"],
  5: ["1 · Text & Medium", "2 · Struktur & Form", "3 · Produktion"],
  6: ["1 · Diagnose", "2 · Methode", "3 · Transfer"],
  7: ["1 · Thema & Kontext", "2 · Wortschatz", "3 · Position"],
};

function clip(text: string, max: number): string {
  const clean = text.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.55 ? cut.slice(0, lastSpace) : cut).trimEnd()} …`;
}

/** Builds three focusable didactic explorer parts directly from each lesson's real content. */
export function lessonExplorerParts(lesson: Lesson): [ExplorerPart, ExplorerPart, ExplorerPart] {
  const [s1, s2, s3] = STAGE_TRIPLE[lesson.lb] ?? STAGE_TRIPLE[1];
  const t0 = lesson.terms[0];
  const t1 = lesson.terms[1];
  const ex = lesson.examples?.[0];
  const p0 = lesson.paragraphs[0] ?? lesson.intro;
  const p1 = lesson.paragraphs[1] ?? lesson.paragraphs[0] ?? lesson.intro;

  const part1: ExplorerPart = {
    step: s1,
    heading: clip(t0 ? t0.term : lesson.title, 26),
    chip: t0 ? "Schlüsselbegriff" : "Kernprinzip",
    detail: t0 ? `${t0.term}: ${t0.text}` : p0,
  };
  const part2: ExplorerPart = {
    step: s2,
    heading: clip(t1 ? t1.term : ex ? ex.title : "Muster im Kontext", 26),
    chip: t1 ? "Struktur" : "Beispiel",
    detail: t1 ? `${t1.term}: ${t1.text}` : ex ? `${ex.title} – ${ex.analysis}` : p1,
  };
  const part3: ExplorerPart = {
    step: s3,
    heading: clip(ex && t1 ? ex.title : "Merkregel für BOS 12", 26),
    chip: "Sicher anwenden",
    detail: lesson.takeaway,
  };
  return [part1, part2, part3];
}

/** Interactive 3-part SVG explorer schematic for every lesson (focusable nodes + live detail panel). */
export function lessonExplorerHtml(lesson: Lesson, active = 0): string {
  const parts = lessonExplorerParts(lesson);
  const idx = active >= 0 && active < 3 ? active : 0;
  const boxes = [
    { x: 16, cx: 118 },
    { x: 258, cx: 360 },
    { x: 500, cx: 602 },
  ];
  const nodes = parts
    .map((part, i) => {
      const { x, cx } = boxes[i];
      const isSelected = i === idx;
      return `<g class="exp-node ${isSelected ? "active" : ""}" data-exp="${i}" role="button" tabindex="0" aria-pressed="${isSelected}" aria-label="${esc(part.step)}: ${esc(part.heading)}">
        <rect x="${x}" y="22" width="204" height="114" rx="14" class="exp-box"/>
        <rect x="${x + 12}" y="34" width="180" height="22" rx="11" class="exp-pill"/>
        <text x="${cx}" y="49" text-anchor="middle" class="exp-step">${esc(part.step)}</text>
        <text x="${cx}" y="82" text-anchor="middle" class="exp-head">${esc(clip(part.heading, 25))}</text>
        <text x="${cx}" y="114" text-anchor="middle" class="exp-chip">${esc(part.chip)}</text>
      </g>`;
    })
    .join("");

  return `<section class="lesson-visual" id="lesson-visual" aria-label="Interaktives Schaubild zur Lektion">
    <div class="visual-head">
      <span class="eyebrow">Schaubild · 3 Schritte zum Kernzusammenhang</span>
      <div class="exp-tabs" role="group" aria-label="Teilbereich im Schaubild wählen">
        ${parts
          .map(
            (part, i) =>
              `<button type="button" class="exp-tab ${i === idx ? "active" : ""}" data-exp-btn="${i}" aria-pressed="${i === idx}">${esc(part.step)}</button>`,
          )
          .join("")}
      </div>
    </div>
    <svg viewBox="0 0 720 156" class="explorer-svg" role="group" aria-label="Dreiteiliges Entdeckerbild: ${esc(lesson.title)}">
      <defs>
        <marker id="exp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--c)"/>
        </marker>
      </defs>
      <line x1="222" y1="79" x2="254" y2="79" stroke="var(--c)" stroke-width="2.5" marker-end="url(#exp-arrow)"/>
      <line x1="464" y1="79" x2="496" y2="79" stroke="var(--c)" stroke-width="2.5" marker-end="url(#exp-arrow)"/>
      ${nodes}
    </svg>
    <div class="exp-detail" id="exp-detail" role="status" aria-live="polite">
      <strong>${esc(parts[idx].step)} · ${esc(parts[idx].heading)}</strong>
      <p>${esc(parts[idx].detail.replace(/\*\*/g, ""))}</p>
    </div>
  </section>`;
}

export interface WorkshopMeterState {
  total: number;
  filled: number;
  checked?: boolean;
  correct?: number;
  label: string;
}

/** Live-updating proportional SVG status bar inside every interactive workshop. */
export function workshopMeterSvg(state: WorkshopMeterState): string {
  const total = Math.max(1, state.total);
  const filled = Math.max(0, Math.min(total, state.filled));
  const correct = state.checked ? Math.max(0, Math.min(total, state.correct ?? 0)) : 0;
  const wrong = state.checked ? Math.max(0, total - correct) : 0;
  const trackX = 12;
  const trackW = 456;
  const filledW = Math.round((filled / total) * trackW);
  const correctW = Math.round((correct / total) * trackW);
  const wrongW = state.checked ? Math.max(0, trackW - correctW) : 0;

  const statusText = state.checked
    ? `${correct} von ${total} richtig${wrong ? ` · ${wrong} prüfen` : " · gelöst"}`
    : `${filled} von ${total} ${state.label}`;

  return `<div class="workshop-visual" id="workshop-visual" aria-live="polite">
    <svg viewBox="0 0 720 44" class="meter-svg" role="img" aria-label="Werkstatt-Status: ${esc(statusText)}">
      <rect x="${trackX}" y="15" width="${trackW}" height="14" rx="7" class="svg-track"/>
      ${
        state.checked
          ? `${correctW > 0 ? `<rect x="${trackX}" y="15" width="${correctW}" height="14" rx="7" fill="var(--ok)"/>` : ""}
             ${wrongW > 0 ? `<rect x="${trackX + correctW}" y="15" width="${wrongW}" height="14" rx="7" fill="var(--bad)" opacity="0.65"/>` : ""}`
          : filledW > 0
            ? `<rect x="${trackX}" y="15" width="${filledW}" height="14" rx="7" fill="var(--c)"/>`
            : ""
      }
      <text x="${trackX + trackW + 14}" y="26" class="svg-val">${esc(statusText)}</text>
    </svg>
  </div>`;
}
