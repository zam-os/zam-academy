import { fmt } from "../exercises/format";
import { LABS, atwood, flight, g } from "../models/labs";
import {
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
  "bw-schraeg": (angle) => {
    const { vx, vy, duration, range, height } = flight(12, angle);
    const fr = frame({
      left: 52,
      top: 38,
      bottom: 244,
      x1: 16,
      y0: 0,
      y1: 8,
      xLabel: "Weite in m",
      yLabel: "Höhe in m",
    });
    const path = (t: number) => vy * t - (g * t * t) / 2;
    const points = sample(0, duration, 80, path).map(
      ([t, y]): [number, number] => [vx * t, y],
    );
    const flashes = sample(
      0,
      Math.floor(duration * 5),
      Math.floor(duration * 5),
      (i) => path(i / 5),
    );
    const peak = fr.x(range / 2);
    return {
      height: 287,
      label: `Wurf unter ${angle} Grad. Scheitel bei ${fmt(height)} m Höhe, Landung bei ${fmt(range)} m.`,
      body:
        fr.axes +
        line(peak, fr.y(0), peak, fr.y(height), "e", "dash") +
        stroke(onFrame(fr, points), "acc") +
        flashes
          .map(([i, y]) => dot(fr.x((vx * i) / 5), fr.y(y), 4, "v"))
          .join("") +
        dot(fr.x(range), fr.y(0), 5, "e"),
      legend: [
        ["acc", "Flugbahn"],
        ["v", "Videopunkte alle 0,2 s"],
        ["e", "Scheitellot und Landepunkt"],
      ],
    };
  },
  "dy-atwood": (grams) => {
    const { acceleration, tension } = atwood(0.3, grams / 1000);
    const weight = (x: number, m: number) =>
      line(x, 58, x, 146, "ink") +
      rect(x - 29, 146, 58, 36, "acc") +
      text(x, 205, m + " g") +
      arrow(x - 43, 164, x - 43, 164 - 16 * tension, "v") +
      arrow(x + 43, 164, x + 43, 164 + (16 * m * g) / 1000, "f");
    return {
      height: 260,
      label: `Links 300 g, rechts ${grams} g. Gleiche Seilkraft an beiden Massen. Beschleunigung rechts abwärts ${fmt(acceleration)} m/s².`,
      body:
        dot(240, 58, 47, "mute", "orbit-guide") +
        dot(240, 58, 5, "ink") +
        weight(193, 300) +
        weight(287, grams) +
        (acceleration === 0
          ? text(400, 165, "a = 0")
          : arrow(392, 164, 392, 164 + 16 * acceleration, "a") +
            text(416, 168, "a", "a")),
      legend: [
        ["v", "Seilkraft"],
        ["f", "Gewichtskraft"],
        ["a", "Beschleunigung rechts (eigener Maßstab)"],
      ],
    };
  },
  "sw-resonator": (closed) => {
    const plot = diagram("sw-resonator", closed);
    // Air parcels oscillate along the pipe. Both modes use the same slow-motion scale.
    const parcels = Array.from({ length: 17 }, (_, i) => {
      const centre = 48 + 24 * i;
      const amplitude = 9 * Math.cos((Math.PI * i) / (closed ? 32 : 16));
      return (
        line(centre, 28, centre, 62, "mute", "thin") +
        `<circle class="fl q-s air-parcel" cx="${centre}" cy="45" r="5"
          style="--dx:${amplitude}px;--half:${closed ? 2 : 1}s"/>`
      );
    }).join("");
    return {
      ...plot,
      height: plot.height + 86,
      label: `Luftteilchen in einer ${closed ? "rechts geschlossenen" : "beidseitig offenen"} Pfeife. ${plot.label}`,
      body:
        line(35, 18, 444, 18, "ink") +
        line(35, 72, 444, 72, "ink") +
        (closed ? line(444, 18, 444, 72, "ink") : "") +
        parcels +
        `<g transform="translate(0 86)">${plot.body}</g>`,
      legend: [["s", "Luftteilchen in der Pfeife"], ...plot.legend],
      motion:
        "Zeitlupe bei Resonanz. Vergleiche die Bewegung der Luftteilchen an den Enden und in der Mitte.",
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
      label: `Schematische Wellenfronten hinter einer ${["schmalen", "mittleren", "breiten"][x]} Öffnung. ${x === 0 ? "Die Fronten breiten sich weit zu den Seiten aus." : x === 1 ? "Die Fronten sind leicht gekrümmt." : "Die Fronten bleiben in der Mitte fast eben."}`,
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
      label: `Elektrische Feldvektoren für ${["zwei positive Ladungen", "eine positive Ladung", "einen Dipol"][x]}. Die Pfeile zeigen die Kraftrichtung auf eine positive Probeladung.`,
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
};

export function labFigure(kind: string, values: Values): Figure {
  return scenes[kind]?.(values.x) ?? diagram(kind, values.x);
}
