import { esc } from "../exercises/format";
import type { ConceptDiagram } from "../model/types";

/**
 * Renders a lesson's interactive 3-part inline SVG explorer ("Entdeckerbild").
 * Learners can click or focus (Tab + Enter/Space) any of the three groups to
 * highlight its role and read a concise explanation plus concrete example.
 */
export function renderConceptExplorerHtml(diagram: ConceptDiagram, activeIndex = 0): string {
  const safeIdx = Math.max(0, Math.min(2, activeIndex));
  const active = diagram.parts[safeIdx];
  const svg = buildConceptSvg(diagram, safeIdx);
  return `
    <figure class="concept-explorer" data-concept-explorer>
      <div class="concept-explorer-head">
        <span class="concept-kicker">Schaubild · Klicke auf einen Baustein</span>
        <strong class="concept-title">${esc(diagram.title)}</strong>
      </div>
      <div class="concept-svg-wrap">${svg}</div>
      <div class="concept-tabs" role="tablist" aria-label="${esc(diagram.title)}">
        ${diagram.parts
          .map(
            (part, idx) =>
              `<button type="button" role="tab" class="concept-tab ${idx === safeIdx ? "is-active" : ""}" aria-selected="${idx === safeIdx}" data-concept-idx="${idx}">${idx + 1}. ${esc(part.shortLabel)}</button>`,
          )
          .join("")}
      </div>
      <div class="concept-detail" aria-live="polite">
        <strong data-concept-heading>${esc(active.title)}</strong>
        <p data-concept-summary>${esc(active.summary)}</p>
        <p class="concept-example"><em>Beispiel:</em> <span data-concept-example>${esc(active.example)}</span></p>
      </div>
      <figcaption class="concept-caption">${esc(diagram.caption)}</figcaption>
    </figure>
  `;
}

/** Binds click and keyboard events inside a mounted concept explorer. */
export function bindConceptExplorer(root: HTMLElement, diagram: ConceptDiagram): void {
  const host = root.querySelector<HTMLElement>("[data-concept-explorer]");
  if (!host) return;
  const select = (index: number) => {
    const safeIdx = Math.max(0, Math.min(2, index));
    const part = diagram.parts[safeIdx];
    const svgWrap = host.querySelector<HTMLElement>(".concept-svg-wrap");
    if (svgWrap) {
      svgWrap.innerHTML = buildConceptSvg(diagram, safeIdx);
      wireSvgGroups();
    }
    host.querySelectorAll<HTMLButtonElement>("[data-concept-idx]").forEach((btn) => {
      const active = Number(btn.dataset.conceptIdx) === safeIdx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const heading = host.querySelector<HTMLElement>("[data-concept-heading]");
    const summary = host.querySelector<HTMLElement>("[data-concept-summary]");
    const example = host.querySelector<HTMLElement>("[data-concept-example]");
    if (heading) heading.textContent = part.title;
    if (summary) summary.textContent = part.summary;
    if (example) example.textContent = part.example;
  };

  const wireSvgGroups = () => {
    host.querySelectorAll<SVGGElement>("[data-concept-node]").forEach((node) => {
      const idx = Number(node.dataset.conceptNode);
      node.addEventListener("click", () => select(idx));
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select(idx);
        }
      });
    });
  };

  host.querySelectorAll<HTMLButtonElement>("[data-concept-idx]").forEach((btn) => {
    btn.addEventListener("click", () => select(Number(btn.dataset.conceptIdx)));
  });
  wireSvgGroups();
}

function buildConceptSvg(diagram: ConceptDiagram, activeIndex: number): string {
  const [p0, p1, p2] = diagram.parts;
  const nodeCls = (i: number) => `concept-node ${i === activeIndex ? "is-active" : ""}`;

  if (diagram.layout === "layers") {
    const rows = [
      { y: 12, part: p0, i: 0 },
      { y: 58, part: p1, i: 1 },
      { y: 104, part: p2, i: 2 },
    ];
    return `<svg class="concept-svg" viewBox="0 0 460 152" role="img" aria-label="${esc(diagram.title)}">
      ${rows
        .map(
          ({ y, part, i }) => `
        <g class="${nodeCls(i)}" data-concept-node="${i}" role="button" tabindex="0" aria-label="${esc(part.title)}">
          <rect x="24" y="${y}" width="412" height="36" rx="8" class="concept-box"/>
          <circle cx="46" cy="${y + 18}" r="11" class="concept-badge"/>
          <text x="46" y="${y + 22}" text-anchor="middle" class="concept-num">${i + 1}</text>
          <text x="68" y="${y + 22}" class="concept-label">${esc(part.shortLabel)}</text>
        </g>`,
        )
        .join("")}
      <path d="M230 48v10M230 94v10" class="concept-connector"/>
    </svg>`;
  }

  if (diagram.layout === "cycle") {
    const coords = [
      { x: 155, y: 10, w: 150, part: p0, i: 0 },
      { x: 288, y: 94, w: 154, part: p1, i: 1 },
      { x: 18, y: 94, w: 154, part: p2, i: 2 },
    ];
    return `<svg class="concept-svg" viewBox="0 0 460 152" role="img" aria-label="${esc(diagram.title)}">
      <path d="M305 32 Q368 42 368 92" class="concept-connector" fill="none"/>
      <path d="M288 116 L174 116" class="concept-connector" fill="none"/>
      <path d="M92 92 Q92 42 153 32" class="concept-connector" fill="none"/>
      ${coords
        .map(
          ({ x, y, w, part, i }) => `
        <g class="${nodeCls(i)}" data-concept-node="${i}" role="button" tabindex="0" aria-label="${esc(part.title)}">
          <rect x="${x}" y="${y}" width="${w}" height="44" rx="10" class="concept-box"/>
          <text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" class="concept-step">Schritt ${i + 1}</text>
          <text x="${x + w / 2}" y="${y + 34}" text-anchor="middle" class="concept-label">${esc(part.shortLabel)}</text>
        </g>`,
        )
        .join("")}
    </svg>`;
  }

  if (diagram.layout === "hub") {
    const nodes = [
      { x: 14, y: 50, w: 130, part: p0, i: 0 },
      { x: 165, y: 36, w: 130, part: p1, i: 1 },
      { x: 316, y: 50, w: 130, part: p2, i: 2 },
    ];
    return `<svg class="concept-svg" viewBox="0 0 460 132" role="img" aria-label="${esc(diagram.title)}">
      <line x1="144" y1="74" x2="165" y2="66" class="concept-connector"/>
      <line x1="295" y1="66" x2="316" y2="74" class="concept-connector"/>
      ${nodes
        .map(
          ({ x, y, w, part, i }) => `
        <g class="${nodeCls(i)}" data-concept-node="${i}" role="button" tabindex="0" aria-label="${esc(part.title)}">
          <rect x="${x}" y="${y}" width="${w}" height="56" rx="10" class="concept-box"/>
          <text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" class="concept-step">${i === 1 ? "Zentrum" : `Bereich ${i + 1}`}</text>
          <text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" class="concept-label">${esc(part.shortLabel)}</text>
        </g>`,
        )
        .join("")}
    </svg>`;
  }

  if (diagram.layout === "balance") {
    const nodes = [
      { x: 16, y: 26, w: 134, part: p0, i: 0 },
      { x: 163, y: 74, w: 134, part: p1, i: 1 },
      { x: 310, y: 26, w: 134, part: p2, i: 2 },
    ];
    return `<svg class="concept-svg" viewBox="0 0 460 140" role="img" aria-label="${esc(diagram.title)}">
      <line x1="83" y1="76" x2="377" y2="76" class="concept-connector"/>
      <line x1="230" y1="76" x2="230" y2="60" class="concept-connector"/>
      ${nodes
        .map(
          ({ x, y, w, part, i }) => `
        <g class="${nodeCls(i)}" data-concept-node="${i}" role="button" tabindex="0" aria-label="${esc(part.title)}">
          <rect x="${x}" y="${y}" width="${w}" height="48" rx="9" class="concept-box"/>
          <text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" class="concept-step">${i + 1}</text>
          <text x="${x + w / 2}" y="${y + 36}" text-anchor="middle" class="concept-label">${esc(part.shortLabel)}</text>
        </g>`,
        )
        .join("")}
    </svg>`;
  }

  // Default: horizontal 3-step flow
  const cols = [
    { x: 12, part: p0, i: 0 },
    { x: 166, part: p1, i: 1 },
    { x: 320, part: p2, i: 2 },
  ];
  return `<svg class="concept-svg" viewBox="0 0 460 120" role="img" aria-label="${esc(diagram.title)}">
    <line x1="140" y1="60" x2="162" y2="60" class="concept-connector"/>
    <polygon points="164,60 156,55 156,65" class="concept-arrow"/>
    <line x1="294" y1="60" x2="316" y2="60" class="concept-connector"/>
    <polygon points="318,60 310,55 310,65" class="concept-arrow"/>
    ${cols
      .map(
        ({ x, part, i }) => `
      <g class="${nodeCls(i)}" data-concept-node="${i}" role="button" tabindex="0" aria-label="${esc(part.title)}">
        <rect x="${x}" y="22" width="128" height="76" rx="10" class="concept-box"/>
        <circle cx="${x + 22}" cy="44" r="10" class="concept-badge"/>
        <text x="${x + 22}" y="48" text-anchor="middle" class="concept-num">${i + 1}</text>
        <text x="${x + 64}" y="76" text-anchor="middle" class="concept-label">${esc(part.shortLabel)}</text>
      </g>`,
      )
      .join("")}
  </svg>`;
}
