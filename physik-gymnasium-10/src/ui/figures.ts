import { fmt } from "../exercises/format";
import { esc } from "../workshop";

export type Point = readonly [number, number];
export interface Series {
  label: string;
  points: Point[];
  arrow?: boolean;
  dots?: boolean;
}
type Span = readonly [number, number];

export function samples(
  from: number,
  to: number,
  f: (x: number) => number,
  steps = 32,
): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / steps;
    return [x, f(x)];
  });
}

export function chart(
  title: string,
  xLabel: string,
  yLabel: string,
  x: Span,
  y: Span,
  series: Series[],
  description: string,
  yDown = false,
): string {
  const scale = ([lo, hi]: Span, value: number) =>
    (100 * (value - lo)) / (hi - lo);
  const position = ([a, b]: Point): Point => [
    scale(x, a),
    yDown ? scale(y, b) : 100 - scale(y, b),
  ];
  const axes = (value: number, bounds: Span) =>
    Math.min(bounds[1], Math.max(bounds[0], value));
  const [zeroX, zeroY] = position([axes(0, x), axes(0, y)]);
  const tick = (bounds: Span, j: number) =>
    fmt(bounds[0] + ((bounds[1] - bounds[0]) * j) / 2, 2);
  return `<figure class="physics-figure"><figcaption>${esc(title)}</figcaption><div role="img" aria-label="${esc(`${title}. ${xLabel}, ${yLabel}. ${description}`)}"><div class="plot-y-label">${esc(yLabel)}</div><div class="plot-grid"><span class="plot-axis" style="--zero-x:${zeroX}%;--zero-y:${zeroY}%"></span>
  ${series
    .map(({ points, arrow, dots }, i) => {
      const xy = points.map(position);
      return `<div class="series color-${i % 3}">${xy
        .slice(1)
        .map(([bx, by], j) => {
          const [ax, ay] = xy[j];
          // The rectangular wrapper uses percentage edges and a diagonal gradient, so
          // slopes and vector endpoints stay correct when the plot resizes.
          if (ax === bx && ay === by) return "";
          const left = Math.min(ax, bx),
            top = Math.min(ay, by);
          const vertical = ax === bx,
            horizontal = ay === by;
          let direction =
            (bx - ax) * (by - ay) > 0 ? "to top right" : "to bottom right";
          if (vertical) direction = "to right";
          if (horizontal) direction = "to bottom";
          return `<span class="plot-segment" style="left:${left}%;top:${top}%;width:${vertical ? "2px" : `${Math.abs(bx - ax)}%`};height:${horizontal ? "2px" : `${Math.abs(by - ay)}%`};--diagonal:${direction}"></span>`;
        })
        .join(
          "",
        )}${dots || xy.length === 1 ? xy.map(([a, b]) => `<span class="plot-point" style="left:${a}%;top:${b}%"></span>`).join("") : ""}${
        arrow && xy.length > 1
          ? (() => {
              const [a, b] = xy[xy.length - 1],
                [c, d] = xy[xy.length - 2];
              if (a === c && b === d) return "";
              const bearing = (Math.atan2(b - d, a - c) * 180) / Math.PI;
              return `<span class="plot-arrow" style="left:${a}%;top:${b}%;rotate:${bearing}deg"></span>`;
            })()
          : ""
      }</div>`;
    })
    .join(
      "",
    )}${[0, 1, 2].map((j) => `<span class="tick-y" style="top:${50 * (yDown ? j : 2 - j)}%">${tick(y, j)}</span><span class="tick-x" style="left:${50 * j}%">${tick(x, j)}</span>`).join("")}</div><div class="plot-x-label">${esc(xLabel)}</div></div>
  <ul class="figure-key">${series.map(({ label }, i) => `<li><span class="color-${i % 3}"></span>${esc(label)}</li>`).join("")}</ul></figure>`;
}

export function flow(
  title: string,
  nodes: string[],
  label: string,
  sequence = true,
): string {
  return `<figure class="physics-figure"><figcaption>${esc(title)}</figcaption><ol class="physics-flow${sequence ? " sequence" : ""}" aria-label="${esc(label)}">${nodes.map((node) => `<li>${esc(node)}</li>`).join("")}</ol></figure>`;
}

export function fieldDiagram(source: number, flip: number): string {
  const leftNorth = source === 2 || (source === 1 && !flip);
  const left = leftNorth ? "N" : "S",
    right = leftNorth ? "S" : "N";
  const direction = leftNorth ? "→" : "←",
    back = leftNorth ? "←" : "→";
  const caption = [
    "Stabmagnet",
    "Stromdurchflossene Spule",
    "Erdmagnetfeld · vereinfachter Dipol",
  ][source];
  const horizontal = source === 2 ? "landscape-earth" : "";
  const arcs = ["top", "bottom"]
    .flatMap((side) =>
      ["inner", "outer"].map(
        (size) =>
          `<div class="field-arc ${side} ${size}"><span>${direction}</span></div>`,
      ),
    )
    .join("");
  return `<figure class="physics-figure"><figcaption>${caption}</figcaption><div class="field-diagram ${horizontal}" role="img" aria-label="Magnetischer Nordpol ${leftNorth ? "links" : "rechts"}. Feldlinien verlaufen außen von Nord nach Süd und schließen sich innen.${source === 2 ? " Die gestrichelte geografische Achse ist gegen das Dipolfeld geneigt." : ""}">${source === 2 ? '<span class="geographic-axis">Geografisch N</span>' : ""}<div class="field-magnetic-axis"><div class="field-axis"><span class="pole pole-${left}">${left}</span><span class="field-source ${source === 1 ? "field-coil" : ""}">${back}</span><span class="pole pole-${right}">${right}</span></div>${arcs}</div></div></figure>`;
}
