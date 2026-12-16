import { esc, rich } from "../format";
import type { LessonDiagram } from "../model/types";

function clip(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

function diagramSvg(diagram: LessonDiagram, active: number): string {
  const [p0, p1, p2] = diagram.parts;
  const parts = [p0, p1, p2];

  if (diagram.kind === "timeline") {
    const xs = [104, 300, 496];
    return `<svg class="explorer-svg" viewBox="0 0 600 184" role="img" aria-label="${esc(diagram.title)}" xmlns="http://www.w3.org/2000/svg">
      <line class="svg-axis" x1="36" y1="98" x2="552" y2="98"/>
      <polygon class="svg-axis-head" points="548,90 568,98 548,106"/>
      <text class="svg-axis-tag" x="38" y="122">früher</text>
      <text class="svg-axis-tag" x="564" y="122" text-anchor="end">später / heute</text>
      ${parts
        .map((part, i) => {
          const x = xs[i];
          const isActive = i === active;
          return `<g class="svg-part ${isActive ? "is-active" : ""}" data-part="${i}" role="button" tabindex="0" aria-label="${esc(part.label)}">
            <rect class="svg-box" x="${x - 84}" y="14" width="168" height="58" rx="11"/>
            <text class="svg-title" x="${x}" y="37" text-anchor="middle">${esc(clip(part.label, 24))}</text>
            <text class="svg-cue" x="${x}" y="58" text-anchor="middle">${esc(clip(part.cue, 26))}</text>
            <line class="svg-stem" x1="${x}" y1="72" x2="${x}" y2="85"/>
            <circle class="svg-node" cx="${x}" cy="98" r="13"/>
            <text class="svg-num" x="${x}" y="103" text-anchor="middle">${i + 1}</text>
          </g>`;
        })
        .join("")}
      <text class="svg-caption-hint" x="300" y="166" text-anchor="middle">Klicke auf einen Abschnitt (1–3), um die Regel direkt anzuzeigen.</text>
    </svg>`;
  }

  if (diagram.kind === "transform") {
    const xs = [16, 214, 412];
    return `<svg class="explorer-svg" viewBox="0 0 600 176" role="img" aria-label="${esc(diagram.title)}" xmlns="http://www.w3.org/2000/svg">
      <path class="svg-arrow-line" d="M188 78 H206 M386 78 H404"/>
      <polygon class="svg-axis-head" points="203,72 213,78 203,84"/>
      <polygon class="svg-axis-head" points="401,72 411,78 401,84"/>
      ${parts
        .map((part, i) => {
          const x = xs[i];
          const isActive = i === active;
          const badge = i === 0 ? "Ausgangsform" : i === 1 ? "Umformung" : "Zielstruktur";
          return `<g class="svg-part ${isActive ? "is-active" : ""}" data-part="${i}" role="button" tabindex="0" aria-label="${esc(part.label)}">
            <rect class="svg-box ${i === 1 ? "svg-box-accent" : ""}" x="${x}" y="22" width="172" height="110" rx="12"/>
            <text class="svg-pill-tag" x="${x + 86}" y="44" text-anchor="middle">${i + 1} · ${badge}</text>
            <text class="svg-title" x="${x + 86}" y="74" text-anchor="middle">${esc(clip(part.label, 23))}</text>
            <text class="svg-cue" x="${x + 86}" y="104" text-anchor="middle">${esc(clip(part.cue, 26))}</text>
          </g>`;
        })
        .join("")}
      <text class="svg-caption-hint" x="300" y="158" text-anchor="middle">Wähle Schritt 1, 2 oder 3 für Beispiele und typische Fehlerquellen.</text>
    </svg>`;
  }

  if (diagram.kind === "register") {
    const ys = [14, 68, 122];
    const widths = [380, 444, 512];
    return `<svg class="explorer-svg" viewBox="0 0 600 186" role="img" aria-label="${esc(diagram.title)}" xmlns="http://www.w3.org/2000/svg">
      ${parts
        .map((part, i) => {
          const y = ys[i];
          const w = widths[i];
          const isActive = i === active;
          return `<g class="svg-part ${isActive ? "is-active" : ""}" data-part="${i}" role="button" tabindex="0" aria-label="${esc(part.label)}">
            <rect class="svg-box" x="44" y="${y}" width="${w}" height="44" rx="10"/>
            <circle class="svg-node" cx="68" cy="${y + 22}" r="12"/>
            <text class="svg-num" x="68" y="${y + 26}" text-anchor="middle">${i + 1}</text>
            <text class="svg-title" x="92" y="${y + 20}">${esc(clip(part.label, 28))}</text>
            <text class="svg-cue" x="92" y="${y + 37}">${esc(clip(part.cue, 42))}</text>
          </g>`;
        })
        .join("")}
      <text class="svg-caption-hint" x="300" y="179" text-anchor="middle">Wähle eine Stufe (1–3), um Funktion und Sprachbeispiel zu vergleichen.</text>
    </svg>`;
  }

  if (diagram.kind === "scale") {
    const values = parts.map((p, idx) => Math.max(5, Math.min(100, p.value ?? [25, 50, 75][idx])));
    const maxVal = Math.max(100, ...values);
    const barMax = 320;
    const ys = [26, 76, 126];
    return `<svg class="explorer-svg" viewBox="0 0 600 186" role="img" aria-label="${esc(diagram.title)}" xmlns="http://www.w3.org/2000/svg">
      <line class="svg-axis" x1="176" y1="14" x2="176" y2="162"/>
      ${parts
        .map((part, i) => {
          const y = ys[i];
          const val = values[i];
          const w = Math.max(18, Math.round((val / maxVal) * barMax));
          const isActive = i === active;
          return `<g class="svg-part ${isActive ? "is-active" : ""}" data-part="${i}" role="button" tabindex="0" aria-label="${esc(part.label)}">
            <text class="svg-title" x="166" y="${y + 15}" text-anchor="end">${esc(clip(part.label, 19))}</text>
            <text class="svg-cue" x="166" y="${y + 32}" text-anchor="end">${esc(clip(part.cue, 22))}</text>
            <rect class="svg-bar-track" x="176" y="${y + 4}" width="${barMax}" height="28" rx="7"/>
            <rect class="svg-bar-fill" x="176" y="${y + 4}" width="${w}" height="28" rx="7"/>
            <text class="svg-bar-val" x="${176 + w + 10}" y="${y + 23}">${val} %</text>
          </g>`;
        })
        .join("")}
      <text class="svg-caption-hint" x="300" y="179" text-anchor="middle">Maßstäblicher Vergleich — wähle einen Balken (1–3) für die Erläuterung.</text>
    </svg>`;
  }

  if (diagram.kind === "compare") {
    const xs = [18, 214, 410];
    return `<svg class="explorer-svg" viewBox="0 0 600 176" role="img" aria-label="${esc(diagram.title)}" xmlns="http://www.w3.org/2000/svg">
      <line class="svg-connector" x1="190" y1="78" x2="214" y2="78"/>
      <line class="svg-connector" x1="386" y1="78" x2="410" y2="78"/>
      ${parts
        .map((part, i) => {
          const x = xs[i];
          const isActive = i === active;
          return `<g class="svg-part ${isActive ? "is-active" : ""}" data-part="${i}" role="button" tabindex="0" aria-label="${esc(part.label)}">
            <rect class="svg-box" x="${x}" y="18" width="172" height="114" rx="12"/>
            <circle class="svg-node" cx="${x + 86}" cy="44" r="13"/>
            <text class="svg-num" x="${x + 86}" y="49" text-anchor="middle">${i + 1}</text>
            <text class="svg-title" x="${x + 86}" y="82" text-anchor="middle">${esc(clip(part.label, 23))}</text>
            <text class="svg-cue" x="${x + 86}" y="108" text-anchor="middle">${esc(clip(part.cue, 26))}</text>
          </g>`;
        })
        .join("")}
      <text class="svg-caption-hint" x="300" y="158" text-anchor="middle">Vergleiche die drei Schwerpunkte (1–3) per Klick oder Tastatur.</text>
    </svg>`;
  }

  // Default: "flow" (3-step process with arrows)
  const xs = [16, 214, 412];
  return `<svg class="explorer-svg" viewBox="0 0 600 176" role="img" aria-label="${esc(diagram.title)}" xmlns="http://www.w3.org/2000/svg">
    <path class="svg-arrow-line" d="M188 78 H206 M386 78 H404"/>
    <polygon class="svg-axis-head" points="203,72 213,78 203,84"/>
    <polygon class="svg-axis-head" points="401,72 411,78 401,84"/>
    ${parts
      .map((part, i) => {
        const x = xs[i];
        const isActive = i === active;
        return `<g class="svg-part ${isActive ? "is-active" : ""}" data-part="${i}" role="button" tabindex="0" aria-label="${esc(part.label)}">
          <rect class="svg-box" x="${x}" y="18" width="172" height="114" rx="12"/>
          <circle class="svg-node" cx="${x + 28}" cy="42" r="12"/>
          <text class="svg-num" x="${x + 28}" y="46" text-anchor="middle">${i + 1}</text>
          <text class="svg-pill-tag" x="${x + 48}" y="46">Schritt ${i + 1}</text>
          <text class="svg-title" x="${x + 86}" y="82" text-anchor="middle">${esc(clip(part.label, 23))}</text>
          <text class="svg-cue" x="${x + 86}" y="108" text-anchor="middle">${esc(clip(part.cue, 26))}</text>
        </g>`;
      })
      .join("")}
    <text class="svg-caption-hint" x="300" y="158" text-anchor="middle">Klicke auf einen Schritt (1–3) für die konkrete Umsetzung.</text>
  </svg>`;
}

export function explorerHtml(diagram: LessonDiagram, active = 0): string {
  const safeActive = Math.max(0, Math.min(2, active));
  const current = diagram.parts[safeActive];
  return `<figure class="explorer-box" id="lesson-explorer" aria-labelledby="explorer-heading">
    <div class="explorer-head">
      <span class="eyebrow">Entdeckerbild</span>
      <h2 id="explorer-heading">${esc(diagram.title)}</h2>
      <p class="small">${esc(diagram.caption)}</p>
    </div>
    <div id="explorer-svg-host">${diagramSvg(diagram, safeActive)}</div>
    <div class="explorer-tabs" role="group" aria-label="Teilbereiche des Schaubilds">
      ${diagram.parts
        .map(
          (part, i) =>
            `<button type="button" class="explorer-tab ${i === safeActive ? "active" : ""}" data-explorer-part="${i}" aria-pressed="${i === safeActive}"><span class="tab-no">${i + 1}</span> ${esc(part.label)}</button>`,
        )
        .join("")}
    </div>
    <div class="explorer-detail" id="explorer-detail" role="status" aria-live="polite">
      <strong>${safeActive + 1}. ${esc(current.label)}</strong> · <span class="explorer-cue" lang="fr">${esc(current.cue)}</span>
      <p>${rich(current.detail)}</p>
    </div>
  </figure>`;
}

/**
 * Live-updating proportional inline SVG meter inside every interactive workshop.
 * Reflects current user entries/answers immediately and proportionally.
 */
export function workshopMeterSvg(
  filled: number,
  total: number,
  state: "open" | "ok" | "retry",
  summary: string,
): string {
  const safeTotal = Math.max(1, total);
  const clamped = Math.max(0, Math.min(safeTotal, filled));
  const trackWidth = 390;
  const fillWidth = Math.round((clamped / safeTotal) * trackWidth);
  const pct = Math.round((clamped / safeTotal) * 100);
  const segStep = trackWidth / safeTotal;
  const ticks = Array.from({ length: Math.max(0, safeTotal - 1) }, (_, idx) => {
    const tx = Math.round(12 + segStep * (idx + 1));
    return `<line class="meter-tick" x1="${tx}" y1="10" x2="${tx}" y2="28"/>`;
  }).join("");
  return `<svg class="workshop-meter-svg state-${state}" viewBox="0 0 560 40" role="img" aria-label="${esc(summary)}" xmlns="http://www.w3.org/2000/svg">
    <rect class="meter-track" x="12" y="10" width="${trackWidth}" height="18" rx="9"/>
    ${fillWidth > 0 ? `<rect class="meter-fill" x="12" y="10" width="${Math.max(12, fillWidth)}" height="18" rx="9"/>` : ""}
    ${ticks}
    <text class="meter-text" x="416" y="24">${clamped}/${safeTotal} · ${pct} %</text>
  </svg>`;
}
