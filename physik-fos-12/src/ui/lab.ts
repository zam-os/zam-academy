import { fmt } from "../exercises/format";
import { LABS, phase } from "../models/labs";
import {
  area,
  arrow,
  dot,
  type Figure,
  frame,
  line,
  onFrame,
  polar,
  rect,
  sample,
  stroke,
  text,
  type Tone,
  type Values,
} from "./figure-kit";
import { kv } from "./output";

const tones: Tone[] = ["acc", "f", "a"];
export function renderReadouts(kind: string, values: Values): string {
  const lab = LABS[kind];
  return kv(lab.readouts(values.x), "Aus dem Modell");
}

function diagram(kind: string, x: number): Figure {
  const lab = LABS[kind];
  const plot = lab.plot!(x);
  const curves = plot.series.map(({ at }) =>
    sample(plot.from, plot.to, 140, at),
  );
  // Keep the scale fixed when a slider modifies the same physical experiment.
  const comparable = [lab.input.min, lab.input.max]
    .map(lab.plot!)
    .filter(
      (other) =>
        plot.horizontal === other.horizontal &&
        plot.vertical === other.vertical,
    );
  const ys = [
    curves,
    ...comparable.map((other) =>
      other.series.map(({ at }) => sample(other.from, other.to, 140, at)),
    ),
  ]
    .flat(2)
    .map(([, y]) => y);
  const lo = Math.min(0, ...ys);
  const hi = Math.max(0, ...ys);
  const padding = (hi - lo || 1) * 0.06;
  const fr = frame({
    left: 62,
    top: 37,
    bottom: 191,
    x0: plot.from,
    x1: plot.to,
    y0: lo < 0 ? lo - padding : 0,
    y1: hi + padding,
    xLabel: plot.horizontal,
    yLabel: plot.vertical,
  });
  const marked = plot.cursor;
  const trace = curves
    .map((points, index) =>
      stroke(
        onFrame(fr, points),
        tones[index],
        index === 1 ? "dash" : index === 2 ? "thin" : "",
      ),
    )
    .join("");
  const cursor =
    marked === undefined
      ? ""
      : line(fr.x(marked), 37, fr.x(marked), 191, "mute", "dash thin") +
        plot.series
          .map(({ at }, i) =>
            dot(fr.x(marked), fr.y(at(marked)), 4.5, tones[i]),
          )
          .join("");
  const description = lab
    .readouts(x)
    .map(
      ([label, value]) =>
        `${label}: ${typeof value === "number" ? fmt(value, 3) : value}`,
    )
    .join(". ");
  return {
    height: 233,
    body: fr.axes + fr.plot(trace + cursor),
    label: `${plot.vertical}, aufgetragen über ${plot.horizontal}. ${description}`,
    legend: plot.series.map(({ label }, i) => [tones[i], label]),
  };
}

const scenes: Record<string, (x: number) => Figure> = {
  "kb-umlauf": (x) => {
    const [ox, oy] = polar(220, 111, 87, x);
    const [ix, iy] = polar(220, 111, 43, x);
    const [tx, ty] = [
      ox - 54 * Math.sin(phase(x)),
      oy - 54 * Math.cos(phase(x)),
    ];
    const [rx, ry] = [
      ix - 29 * Math.sin(phase(x)),
      iy - 29 * Math.cos(phase(x)),
    ];
    return {
      height: 226,
      label: `Zwei Kreisbahnen. Winkel ${x} Grad, der äußere Geschwindigkeitsvektor ist länger.`,
      body:
        dot(220, 111, 87, "mute", "orbit-guide") +
        dot(220, 111, 43, "mute", "orbit-guide") +
        line(220, 111, ox, oy, "s", "dash") +
        dot(220, 111, 4, "ink") +
        dot(ox, oy, 6, "acc") +
        dot(ix, iy, 5, "acc") +
        arrow(ox, oy, tx, ty, "v") +
        arrow(ix, iy, rx, ry, "v") +
        text(451, 34, `φ = ${fmt(x)}°`, "ink", "end"),
      legend: [
        ["s", "Radius in Richtung des Ortsvektors"],
        ["v", "Tangentialgeschwindigkeit"],
      ],
    };
  },
  "sw-phase": (x) => {
    const plot = diagram("sw-phase", x);
    const [px, py] = polar(146, 66, 42, 90 + x);
    return {
      ...plot,
      height: plot.height + 130,
      body:
        dot(146, 66, 42, "mute", "orbit-guide") +
        line(88, 66, 204, 66, "mute", "thin") +
        line(146, 15, 146, 117, "mute", "thin") +
        arrow(146, 66, px, py, "acc") +
        line(px, py, 201, py, "acc", "dash thin") +
        arrow(201, 66, 201, py, "acc") +
        text(220, py + 4, "y(0)", "acc", "start") +
        text(258, 37, `φ₀ = ${fmt(x)}°`, "ink", "start") +
        `<g transform="translate(0 130)">${plot.body}</g>`,
      label: `Anfangszeiger und seine vertikale Projektion bei ${x} Grad. ${plot.label}`,
    };
  },
  "sw-interferenz": (x) => {
    const plot = diagram("sw-interferenz", x);
    const deg = (x / 0.4) * 360;
    const [px, py] = polar(160, 62, 42, deg);
    return {
      ...plot,
      height: plot.height + 126,
      body:
        dot(160, 62, 42, "mute", "orbit-guide") +
        arrow(160, 62, 202, 62, "acc") +
        arrow(202, 62, px + 42, py, "f") +
        arrow(160, 62, px + 42, py, "v") +
        text(282, 58, "Zeigeraddition", "ink", "start") +
        text(282, 80, `Δφ = ${fmt(deg)}°`, "ink", "start") +
        `<g transform="translate(0 126)">${plot.body}</g>`,
      label: `Zeigeraddition bei ${fmt(deg)} Grad Phasendifferenz. ${plot.label}`,
      legend: [
        ["acc", "Erster Beitrag / Amplitudenkurve"],
        ["f", "Zweiter Beitrag"],
        ["v", "Resultierende"],
      ],
    };
  },
  "sw-beugung": (x) => {
    const gap = [13, 30, 65][x];
    const fronts = [28, 57, 86, 115, 144]
      .map((offset) => {
        const curve = x === 0 ? 1 : x === 1 ? 0.65 : 0.3;
        const halfHeight = Math.min(85, gap + offset * curve);
        return stroke(
          sample(-1, 1, 32, (t) => 37 + offset - t ** 2 * offset * curve).map(
            ([t, dx]) => [190 + dx, 104 + halfHeight * t],
          ),
          "acc",
        );
      })
      .join("");
    return {
      height: 209,
      label: `Schematische Wellenfronten hinter einer ${["schmalen", "mittleren", "breiten"][x]} Öffnung.`,
      body:
        [45, 80, 115, 150].map((h) => line(h, 18, h, 190, "v")).join("") +
        rect(186, 15, 8, 89 - gap, "ink") +
        rect(186, 104 + gap, 8, 90 - gap, "ink") +
        fronts +
        arrow(358, 104, 423, 104, "e"),
      legend: [
        ["v", "Einfallende ebene Fronten"],
        ["acc", "Fronten hinter dem Spalt (schematisch)"],
        ["e", "Ausbreitungsrichtung"],
      ],
    };
  },
  "fe-feldlinien": (x) => {
    const charges: Array<[number, number]> =
      x === 1
        ? [[240, 1]]
        : [
            [155, 1],
            [325, x === 2 ? -1 : 1],
          ];
    let vectors = "";
    for (const y of [26, 63, 100, 137, 174]) {
      for (const px of [48, 96, 191, 240, 289, 384, 432]) {
        let ex = 0,
          ey = 0;
        for (const [cx, sign] of charges) {
          const dx = px - cx,
            dy = y - 100,
            distance = Math.hypot(dx, dy);
          if (distance < 12) continue;
          ex += (sign * dx) / distance ** 3;
          ey += (sign * dy) / distance ** 3;
        }
        const magnitude = Math.hypot(ex, ey);
        if (magnitude < 0.000005) {
          if (magnitude < 1e-10 && x === 0 && y === 100 && px === 240)
            vectors += text(px, y + 5, "E = 0");
          continue;
        }
        const factor = Math.min(22 / magnitude, 100000);
        vectors += arrow(
          px,
          y,
          px + factor * ex,
          y + factor * ey,
          "acc",
          "thin",
        );
      }
    }
    return {
      height: 202,
      label: `Elektrische Feldvektoren für ${["zwei positive Ladungen", "eine positive Ladung", "einen Dipol"][x]}.`,
      body:
        vectors +
        charges
          .map(
            ([cx, sign]) =>
              dot(cx, 100, 13, sign > 0 ? "f" : "v", "soft") +
              text(cx, 105, sign > 0 ? "+" : "−", "ink"),
          )
          .join(""),
      legend: [
        ["acc", "Richtung und schematischer Betrag der Feldstärke"],
        ["f", "Positive Ladung"],
        ["v", "Negative Ladung"],
      ],
    };
  },
  "wa-kreisprozess": (x) => {
    const fr = frame({
      top: 35,
      bottom: 194,
      x1: 4,
      y0: 0,
      y1: 500,
      xLabel: "Volumen in l",
      yLabel: "Druck in kPa",
      yTicks: [0, 100, 200, 300, 400, 500],
    });
    const [left, right, bottom, top] = [fr.x(1), fr.x(3), fr.y(100), fr.y(x)];
    const corners = onFrame(fr, [
      [1, x],
      [3, x],
      [3, 100],
      [1, 100],
      [1, x],
    ]);
    return {
      height: 232,
      label: `Rechteckiger Kreisprozess im Uhrzeigersinn, Arbeitsfläche ${(x - 100) * 2} Joule.`,
      body:
        fr.axes +
        area(corners, "acc") +
        arrow(left, top, right, top, "acc") +
        arrow(right, top, right, bottom, "acc") +
        arrow(right, bottom, left, bottom, "acc") +
        arrow(left, bottom, left, top, "acc"),
      legend: [["acc", "Fläche und Durchlaufrichtung"]],
    };
  },
  "fl-kontinuitaet": (x) => {
    const half = 54 * Math.sqrt(x / 8);
    const top = 93 - half,
      bottom = 93 + half;
    const tube: Array<[number, number]> = [
      [20, 39],
      [130, 39],
      [216, top],
      [448, top],
      [448, bottom],
      [216, bottom],
      [130, 147],
      [20, 147],
    ];
    const flow = [-0.65, 0, 0.65]
      .map((relative) =>
        stroke(
          [
            [26, 93 + relative * 54],
            [130, 93 + relative * 54],
            [216, 93 + relative * half],
            [443, 93 + relative * half],
          ],
          "v",
          "thin",
        ),
      )
      .join("");
    return {
      height: 190,
      label: `Rohr verengt sich von 8 auf ${x} Quadratzentimeter. Die Geschwindigkeit wächst von 1 auf ${fmt(8 / x)} Meter pro Sekunde.`,
      body:
        area(tube, "v") +
        stroke(tube, "acc") +
        flow +
        arrow(54, 93, 88, 93, "ink") +
        arrow(285, 93, 285 + (33 * 8) / x, 93, "ink") +
        text(76, 171, "8 cm²") +
        text(330, 171, `${x} cm²`),
      legend: [
        ["v", "Stromlinien (schematisch)"],
        ["ink", "Strömungstempo"],
      ],
    };
  },
};

export function labFigure(kind: string, values: Values): Figure {
  return scenes[kind]?.(values.x) ?? diagram(kind, values.x);
}
