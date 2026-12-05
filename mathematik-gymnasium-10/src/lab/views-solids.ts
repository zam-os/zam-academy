import { coneSlant, sectorAngle } from "../curriculum/stage-5-raum";
import { cosine, sine } from "../curriculum/stage-3-sinus";
import {
  circle,
  dashedLine,
  ellipse,
  handle,
  line,
  open,
  path,
  polar,
  polygon,
  rect,
  sectorPath,
  text,
  type LabView,
  type Pt,
} from "./svg";
import { rail, railHandle, title } from "./view-helpers";

const edge = "lab-side-a";
const sectionFill = "lab-m10-section";
const p = (x: number, y: number): Pt => ({ x, y });

function coneDrawing(
  cx: number,
  by: number,
  r: number,
  height: number,
): string {
  const ty = by - height;
  const depth = r * 0.26;
  return (
    polygon([p(cx, ty), p(cx - r, by), p(cx + r, by)], "lab-fill-a") +
    ellipse(cx, by, r, depth, "lab-fill-b") +
    path(
      `M ${cx - r} ${by} A ${r} ${depth} 0 0 1 ${cx + r} ${by}`,
      "lab-dashed",
    ) +
    path(`M ${cx - r} ${by} A ${r} ${depth} 0 0 0 ${cx + r} ${by}`, edge) +
    line(cx - r, by, cx, ty, edge) +
    line(cx + r, by, cx, ty, edge) +
    dashedLine(cx, ty, cx, by) +
    line(cx, by, cx + r, by, "lab-side-b")
  );
}

function square(cx: number, cy: number, r: number): Pt[] {
  return [
    p(cx - r + 12, cy - r * 0.35),
    p(cx + r + 12, cy - r * 0.35),
    p(cx + r - 12, cy + r * 0.35),
    p(cx - r - 12, cy + r * 0.35),
  ];
}

function scaled(points: Pt[], center: Pt, ratio: number): Pt[] {
  return points.map(({ x, y }) =>
    p(center.x + ratio * (x - center.x), center.y + ratio * (y - center.y)),
  );
}

function pyramid(
  cx: number,
  cy: number,
  r: number,
  height: number,
  shift = 0,
): string {
  const base = square(cx, cy, r);
  const apex = p(cx + shift, cy - height);
  return (
    polygon(base, "lab-fill-b") +
    polygon([apex, base[1], base[2], base[3]], "lab-fill-a") +
    base
      .map(({ x, y }, i) =>
        (i === 0 ? dashedLine : line)(
          x,
          y,
          apex.x,
          apex.y,
          i === 0 ? "lab-dashed" : edge,
        ),
      )
      .join("") +
    line(base[1].x, base[1].y, base[2].x, base[2].y, edge) +
    line(base[2].x, base[2].y, base[3].x, base[3].y, edge) +
    dashedLine(base[0].x, base[0].y, base[3].x, base[3].y) +
    dashedLine(base[0].x, base[0].y, base[1].x, base[1].y)
  );
}

function pyramidNet(cx: number, cy: number, r: number, h: number): string {
  const s = coneSlant(r, h);
  const corners = [
    p(cx - r, cy - r),
    p(cx + r, cy - r),
    p(cx + r, cy + r),
    p(cx - r, cy + r),
  ];
  const tips = [
    p(cx, cy - r - s),
    p(cx + r + s, cy),
    p(cx, cy + r + s),
    p(cx - r - s, cy),
  ];
  return (
    corners
      .map((corner, index) =>
        polygon(
          [corner, corners[(index + 1) % 4], tips[index]],
          "lab-fill-a lab-side-a",
        ),
      )
      .join("") + rect(cx - r, cy - r, 2 * r, 2 * r, "lab-fill-b lab-side-b")
  );
}

const nets: LabView = {
  handles: { r: railHandle("r", 1, 8) },
  render({ r, h }) {
    const scale = 45 / Math.max(r, h, 5);
    const netScale = 48 / (r + coneSlant(r, h));
    const s = coneSlant(r, h),
      theta = sectorAngle(r, h);
    const sectorScale = 45 / s;
    return (
      open(
        "Schrägbilder und zugehörige Netze einer quadratischen Pyramide und eines geraden Kegels",
      ) +
      title("Schrägbild → Netz") +
      text(18, 53, "Pyramide", "lab-text-small") +
      text(18, 169, "Kegel", "lab-text-small") +
      pyramid(155, 125, r * scale, h * scale) +
      pyramidNet(368, 92, r * netScale, h * netScale) +
      coneDrawing(155, 239, r * scale, h * scale) +
      path(
        sectorPath(338, 220, s * sectorScale, 0, theta),
        "lab-fill-a lab-side-a",
      ) +
      circle(435, 222, r * sectorScale, "lab-fill-b lab-side-b") +
      text(338, 277, "Mantel", "lab-text-small", "middle") +
      text(435, 277, "Grundkreis", "lab-text-small", "middle") +
      rail("r", "Radius / halbe Grundkante in cm", r, 1, 8, 308) +
      "</svg>"
    );
  },
};

const rotation: LabView = {
  handles: { turn: railHandle("turn", 0, 360) },
  render({ shape, turn, r, h }) {
    const cx = 302,
      cy = 146;
    const radial = ((shape === 2 ? 80 : 65) * r) / 8 + 22;
    const vertical = shape === 2 ? radial : 40 + (105 * h) / 12;
    const top = cy - vertical / 2,
      base = cy + vertical / 2;
    const upperRadius = shape === 1 ? 0 : radial;
    const start =
      shape === 2
        ? path(
            `M ${cx} ${cy - radial} A ${radial} ${radial} 0 0 1 ${cx} ${cy + radial} Z`,
            "lab-fill-a lab-side-a",
          )
        : polygon(
            [
              p(cx, top),
              p(cx + upperRadius, top),
              p(cx + radial, base),
              p(cx, base),
            ],
            "lab-fill-a lab-side-a",
          );
    const factor = cosine(turn);
    const moving =
      shape === 2
        ? path(
            `M ${cx} ${cy - radial} A ${Math.max(0.1, Math.abs(factor * radial))} ${radial} 0 0 ${factor >= 0 ? 1 : 0} ${cx} ${cy + radial}`,
            "lab-side-b",
          )
        : line(
            cx + upperRadius * factor,
            top - upperRadius * sine(turn) * 0.22,
            cx + radial * factor,
            base - radial * sine(turn) * 0.22,
            "lab-side-b",
          ) +
          line(
            cx,
            base,
            cx + radial * factor,
            base - radial * sine(turn) * 0.22,
            "lab-side-b",
          );
    const outline =
      shape === 2
        ? circle(cx, cy, radial, "lab-dashed")
        : ellipse(cx, base, radial, radial * 0.22, "lab-dashed") +
          line(cx - upperRadius, top, cx - radial, base, "lab-dashed") +
          (shape === 0
            ? ellipse(cx, top, radial, radial * 0.22, "lab-dashed")
            : "");
    return (
      open("Drehung der ebenen Ausgangsfläche um ihre senkrechte Achse") +
      title(
        [
          "Vom Rechteck zum Zylinder",
          "Vom Dreieck zum Kegel",
          "Vom Halbkreis zur Kugel",
        ][shape],
      ) +
      outline +
      start +
      moving +
      dashedLine(cx, 40, cx, 260) +
      text(40, 100, "Blau: Startfigur", "lab-text-a") +
      text(40, 131, "Orange: Drehung", "lab-text-b") +
      text(40, 162, `Winkel: ${turn}°`, "lab-text-small") +
      rail("turn", "Drehwinkel", turn, 0, 360, 295) +
      "</svg>"
    );
  },
};

function prism(
  cx: number,
  cy: number,
  r: number,
  h: number,
  shift: number,
): string {
  const base = square(cx, cy, r);
  const top = base.map((point) => p(point.x + shift, point.y - h));
  return (
    polygon(base, "lab-fill-b") +
    polygon(top, "lab-fill-a lab-side-a") +
    top
      .map((point, index) =>
        line(
          base[index].x,
          base[index].y,
          point.x,
          point.y,
          index === 0 ? "lab-dashed" : edge,
        ),
      )
      .join("")
  );
}

const slices: LabView = {
  handles: {
    height: { y: "height", drag: (p) => ({ height: (225 - p.y) / 1.55 }) },
  },
  render({ height, offset, shape }) {
    const y = 225 - height * 1.55;
    const bodies = [0, offset]
      .map((shift, index) => {
        const cx = index === 0 ? 132 : 355,
          r = 51;
        const cutX = cx + (shift * height) / 100;
        const cut = square(cutX, y, r);
        const outline =
          shape === 0
            ? prism(cx, 225, r, 155, shift)
            : pyramid(cx, 225, r, 155, shift);
        const section =
          shape === 0 ? cut : scaled(cut, p(cutX, y), 1 - height / 100);
        return outline + polygon(section, sectionFill);
      })
      .join("");
    return (
      open(
        "Zwei gleich hohe Körper mit parallel zur Grundfläche liegenden Schnitten auf derselben Höhe",
      ) +
      title(
        shape === 0
          ? "Prismen mit gleichen Schnitten"
          : "Schnitte durch zwei Pyramiden",
      ) +
      line(24, y, 493, y, "lab-dashed") +
      bodies +
      handle("height", 484, y, "Schnitthöhe") +
      text(130, 270, "Gerader Körper", "lab-text-small", "middle") +
      text(355, 270, "Verschiebbarer Körper", "lab-text-small", "middle") +
      text(260, 302, `Schnitthöhe: ${height} %`, "lab-text-small", "middle") +
      "</svg>"
    );
  },
};

const cone: LabView = {
  handles: { sides: railHandle("sides", 3, 32) },
  render({ r, h, sides }) {
    const radius = 77;
    const points = Array.from({ length: sides }, (_, i) =>
      polar(382, 148, radius, (360 * i) / sides),
    );
    const theta = sectorAngle(r, h);
    return (
      open(
        "Kegelmantelsektor und Kreis mit einbeschriebenem regelmäßigen Vieleck",
      ) +
      title("Abrollen und Annähern") +
      path(sectorPath(90, 150, 53, 0, theta), "lab-fill-a lab-side-a") +
      circle(205, 194, (53 * r) / coneSlant(r, h), "lab-fill-b lab-side-b") +
      circle(382, 148, radius, "lab-ghost") +
      polygon(points, "lab-fill-ok lab-side-ok") +
      text(90, 234, "Mantel", "lab-text-small", "middle") +
      text(205, 260, "Grundkreis", "lab-text-small", "middle") +
      text(382, 57, "Grundflächen", "lab-text-small", "middle") +
      text(382, 247, `Vieleck mit ${sides} Ecken`, "lab-text-ok", "middle") +
      rail("sides", "Ecken", sides, 3, 32, 306) +
      "</svg>"
    );
  },
};

const sphere: LabView = {
  handles: { z: { y: "z", drag: (p) => ({ z: (207 - p.y) / 0.96 }) } },
  render({ z }) {
    const ratio = z / 100,
      y = 207 - 96 * ratio;
    const radius = 96,
      cut = radius * Math.sqrt(1 - ratio * ratio);
    const coneCut = radius * ratio;
    return (
      open(
        "Querschnitt einer Halbkugel und gleich großer Zylinderquerschnitt abzüglich des Kegels",
      ) +
      title("Cavalieri: Schnitte auf gleicher Höhe") +
      path("M 44 207 A 96 96 0 0 1 236 207 Z", "lab-fill-a lab-side-a") +
      rect(284, 111, 192, 96, "lab-fill-a lab-side-a") +
      polygon(
        [p(284, 111), p(476, 111), p(380, 207)],
        "lab-fill-b lab-side-b",
      ) +
      dashedLine(30, y, 490, y) +
      line(140 - cut, y, 140 + cut, y, "lab-m10-section-line") +
      line(284, y, 380 - coneCut, y, "lab-m10-section-line") +
      line(380 + coneCut, y, 476, y, "lab-m10-section-line") +
      handle("z", 254, y, "Höhe der Schnittebene") +
      text(140, 238, "Halbkugel", "lab-text-small", "middle") +
      text(380, 238, "Zylinder ohne Kegel", "lab-text-small", "middle") +
      text(
        260,
        290,
        "Kreisfläche = Zylinderfläche − Kegelschnitt",
        "lab-text-small",
        "middle",
      ) +
      "</svg>"
    );
  },
};

const section: LabView = {
  handles: {
    z: {
      y: "z",
      drag: (p, { h }) => ({
        z: 100 + ((p.y - 224) * 100) / (14 * h),
      }),
    },
  },
  render({ r, h, z }) {
    const ty = 224 - 14 * h;
    const y = ty + ((224 - ty) * z) / 100;
    const width = 14 * r;
    const cut = (width * z) / 100;
    return (
      open(
        "Kegel mit parallelem Schnitt und markierten Radien ähnlicher Dreiecke",
      ) +
      title("Paralleler Schnitt: Radien und Höhen") +
      coneDrawing(225, 224, width, 224 - ty) +
      (cut
        ? ellipse(225, y, cut, cut * 0.26, sectionFill)
        : circle(225, y, 3, "lab-point-ok")) +
      line(225, y, 225 + cut, y, "lab-m10-section-line") +
      handle("z", 350, y, "Abstand des Schnitts von der Spitze") +
      line(225 + cut, y, 342, y, "lab-dashed") +
      text(
        225,
        270,
        `Grundradius: ${r} cm · Höhe: ${h} cm`,
        "lab-text-small",
        "middle",
      ) +
      text(
        225,
        300,
        `Schnitt bei ${z} % der Höhe von oben`,
        "lab-text-small",
        "middle",
      ) +
      "</svg>"
    );
  },
};

export const SOLID_VIEWS: Record<string, LabView> = {
  nets,
  rotation,
  slices,
  cone,
  sphere,
  section,
};
