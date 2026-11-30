import { esc } from "../workshop";

export function svg(width: number, height: number, title: string, body: string): string {
  return `<svg class="figure-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

export function label(x: number, y: number, title: string, anchor = "middle"): string {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}">${esc(title)}</text>`;
}

export function arrow(x1: number, y1: number, x2: number, y2: number, tone = "signal"): string {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const point = (offset: number) =>
    `${Math.round(x2 - 8 * Math.cos(angle + offset))} ${Math.round(y2 - 8 * Math.sin(angle + offset))}`;
  return `<g class="${tone}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><path class="arrowhead" d="M${x2} ${y2}L${point(-0.48)}L${point(0.48)}Z"/></g>`;
}

type Step = [title: string, detail: string];

export function flow(steps: Step[], active = -1): string {
  return `<ol class="diagram-flow">${steps.map(([title, detail], index) => `<li${index === active ? ' aria-current="step"' : ""}><span class="flow-number" aria-hidden="true">${index + 1}</span><strong>${esc(title)}</strong><span>${esc(detail)}</span></li>`).join("")}</ol>`;
}

export function table(title: string, headings: string[], rows: string[][], active = -1): string {
  return `<div class="diagram-table"><table aria-label="${esc(title)}"><thead><tr>${headings.map((heading) => `<th scope="col">${esc(heading)}</th>`).join("")}</tr></thead><tbody>${rows.map(([head, ...cells], index) => `<tr${index === active ? ' aria-current="true"' : ""}><th scope="row">${esc(head)}</th>${cells.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

export function bars(title: string, rows: Array<[string, number]>, max: number): string {
  return `<div class="diagram-bars"><p>${esc(title)}</p><dl>${rows.map(([name, value]) => `<div><dt>${esc(name)}</dt><dd><span class="diagram-track" aria-hidden="true"><span style="--amount:${(100 * value) / max}%"></span></span><b>${value}</b></dd></div>`).join("")}</dl></div>`;
}

export function lineChart(
  title: string,
  xTitle: string,
  yTitle: string,
  xs: string[],
  ys: number[],
  ticks: number[],
  mode: "line" | "dots" | "bars" = "line",
): string {
  const scale = ticks[ticks.length - 1];
  const x = (i: number) => Math.round(110 + (440 * i) / (xs.length - 1));
  const y = (value: number) => Math.round(189 - (148 * value) / scale);
  const grid = ticks
    .map(
      (value) =>
        `<path class="guide" d="M69 ${y(value)}H594"/>${label(57, y(value) + 4, String(value), "end")}`,
    )
    .join("");
  const marks = ys
    .map((value, index) =>
      mode === "bars"
        ? `<rect class="mark-fill" x="${x(index) - 19}" y="${y(value)}" width="38" height="${189 - y(value)}" rx="3"/>`
        : `<circle class="mark-fill" cx="${x(index)}" cy="${y(value)}" r="6"/>`,
    )
    .join("");
  const line =
    mode === "line"
      ? `<polyline class="trend" points="${ys.map((value, i) => `${x(i)},${y(value)}`).join(" ")}"/>`
      : "";
  return svg(
    630,
    250,
    `${title}. ${yTitle}. ${xs.map((entry, i) => `${entry}: ${ys[i]}`).join(", ")}.`,
    `
    ${label(69, 24, yTitle, "start")}
    ${grid}<path class="axes" d="M69 34v155h525"/>
    ${line}${marks}
    ${xs.map((entry, i) => label(x(i), 210, entry)).join("")}
    ${label(594, 234, xTitle, "end")}`,
  );
}
