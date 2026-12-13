import { fmt } from "../exercises/format";
import {
  aufzugZustand,
  ebeneZustand,
  knautschZustand,
  kraefteplanZustand,
  reibungZustand,
  stoss2dZustand,
  stossZustand,
  STOSS_ARTEN,
} from "../models/dy";
import {
  area,
  arrow,
  dot,
  line,
  rect,
  type Figure,
  type Point,
  type Tone,
  type Values,
} from "./figure-kit";
import { kv, note } from "./output";

/**
 * Zeichnungen und Anzeigen der Etappe "Dynamik". Jede Zeichnung entsteht
 * aus denselben Funktionen wie die Aufgaben in src/exercises/dy.ts, damit die
 * Werte in der Zeichnung und die Werte in der Musterantwort nicht
 * auseinanderlaufen.
 */
const PI = Math.PI;
const rad = (grad: number): number => (grad * PI) / 180;
/** Länge eines Kraftpfeils in Pixeln, abhängig von der größten Kraft. */
const laenge = (f: number, fMax: number, basis = 14, spanne = 52): number =>
  basis + spanne * (fMax > 0 ? f / fMax : 0);
/** Ein Punkt mit Koordinaten, aus dem sich die Pfeile berechnen lassen. */
interface Punkt {
  x: number;
  y: number;
}
/** Text neben einem Pfeil, damit die Pfeile unterscheidbar bleiben. */
const hinweis = (
  x: number,
  y: number,
  inhalt: string,
  tone: Tone = "ink",
  anker: "start" | "middle" | "end" = "middle",
): string =>
  `<text x="${x}" y="${y}" text-anchor="${anker}" class="q-${tone}">${inhalt}</text>`;

const aufzugFigure = (v: Values): Figure => {
  const z = aufzugZustand(v.m, v.n, v.M, v.a);
  const shaftL = 150,
    shaftR = 330,
    top = 26,
    floor = 226,
    personX = 240,
    personTop = 168,
    mitte = (personTop + floor) / 2;
  let b = "";
  b += line(shaftL, top, shaftL, floor + 16, "mute", "thin");
  b += line(shaftR, top, shaftR, floor + 16, "mute", "thin");
  b += rect(shaftL, 112, shaftR - shaftL, floor - 112, "mute", "soft");
  b += line(shaftL, floor, shaftR, floor, "mute");
  b += rect(personX - 15, personTop, 30, floor - personTop, "ink");
  b += line(personX, top, personX, 112, "mute", "thin");
  b += arrow(personX, mitte, personX, mitte - 54, "f");
  b += arrow(personX, mitte, personX, mitte + 62, "f");
  b += arrow(personX, 112, personX, 44, "f");
  b += hinweis(personX + 10, mitte - 50, "F_N", "f", "start");
  b += hinweis(personX + 10, mitte + 58, "F_G", "f", "start");
  b += hinweis(personX + 10, 50, "F_S", "f", "start");
  if (v.a !== 0) {
    const dir = v.a > 0 ? 1 : -1;
    b += arrow(404, mitte, 404, mitte - dir * 54, "a");
    b += hinweis(404, mitte - dir * 60, "a", "a");
  }
  b += hinweis(404, mitte + 82, `Waage: ${fmt(z.anzeige, 1)} kg`, "ink");
  const richtung =
    v.a > 0 ? "nach oben" : v.a < 0 ? "nach unten" : "gleichmäßig";
  return {
    label: `Aufzug mit ${v.n} Personen zu je ${fmt(v.m, 0)} kg und ${fmt(v.M, 0)} kg Kabinenmaste, Bewegung ${richtung}: Gewichtskraft ${fmt(z.fG, 1)} N, Bodenkraft ${fmt(z.fN, 1)} N, Seilkraft ${fmt(z.fSeil, 1)} N, die Waage zeigt ${fmt(z.anzeige, 1)} kg.`,
    height: 290,
    body: b,
    legend: [
      ["f", "Kräfte"],
      ["a", "Beschleunigung"],
      ["mute", "Kabine"],
    ],
  };
};

const kraefteplanFigure = (v: Values): Figure => {
  const z = kraefteplanZustand(v.m, v.fZ, v.alpha);
  const ground = 214,
    crateX = 186,
    crateW = 92,
    crateY = ground - 54,
    cx = crateX + crateW / 2,
    cy = crateY + 27,
    w = rad(v.alpha),
    anker = { x: crateX + crateW, y: crateY },
    hand = { x: anker.x + 95 * Math.cos(w), y: anker.y - 95 * Math.sin(w) };
  let b = "";
  b += line(40, ground, 440, ground, "mute");
  b += rect(crateX, crateY, crateW, 54, "mute", "soft");
  b += line(anker.x, anker.y, hand.x, hand.y, "mute", "thin");
  b += arrow(anker.x + 5, anker.y - 4, hand.x, hand.y, "f");
  b += hinweis(hand.x + 8, hand.y - 8, "F_Z", "f", "start");
  b += arrow(
    hand.x,
    hand.y,
    hand.x - 28 * Math.cos(w),
    hand.y + 28 * Math.sin(w),
    "mute",
  );
  b += hinweis(
    hand.x - 30 * Math.cos(w),
    hand.y + 30 * Math.sin(w),
    "F_Z'",
    "mute",
    "middle",
  );
  b += arrow(cx, cy, cx, cy + 56, "f");
  b += hinweis(cx + 9, cy + 52, "F_G", "f", "start");
  b += arrow(cx - 22, cy, cx - 22, cy - 54, "f");
  b += hinweis(cx - 30, cy - 50, "F_N", "f", "end");
  b += arrow(cx - 96, cy - 94, cx - 16, cy - 94, "a");
  b += hinweis(cx - 8, cy - 90, "a", "a", "start");
  return {
    label: `Kiste mit ${fmt(v.m, 0)} kg, die mit ${fmt(v.fZ, 0)} N unter ${fmt(v.alpha, 0)}° gezogen wird: Gewichtskraft ${fmt(z.fG, 1)} N, Normalkraft ${fmt(z.fN, 1)} N, waagerechte Zugkraft ${fmt(z.fX, 1)} N, Beschleunigung ${fmt(z.a, 2)} m/s².`,
    height: 280,
    body: b,
    legend: [
      ["f", "Kräfte am Körper"],
      ["mute", "Umgebung und Wechselwirkung"],
      ["a", "Beschleunigung"],
    ],
  };
};

const reibungFigure = (v: Values): Figure => {
  const z = reibungZustand(v.m, v.mu, v.fZ);
  const ground = 206,
    blockX = 190,
    blockW = 100,
    blockY = 150,
    cx = blockX + blockW / 2,
    cy = blockY + 28,
    fMax = Math.max(v.fZ, z.fR, 1);
  let b = "";
  b += line(40, ground, 440, ground, "mute");
  b += rect(blockX, blockY, blockW, 56, "mute", "soft");
  b += arrow(cx + 50, cy, cx + 50 + laenge(v.fZ, fMax, 16, 62), cy, "f");
  b += hinweis(
    cx + 56 + laenge(v.fZ, fMax, 16, 62),
    cy - 8,
    "F_Z",
    "f",
    "start",
  );
  b += arrow(cx - 50, cy, cx - 50 - laenge(z.fR, fMax, 16, 62), cy, "f");
  b += hinweis(cx - 56 - laenge(z.fR, fMax, 16, 62), cy - 8, "F_R", "f", "end");
  b += arrow(cx, cy, cx, cy + 40, "f");
  b += hinweis(cx + 9, cy + 38, "F_G", "f", "start");
  b += arrow(cx - 24, cy, cx - 24, cy - 40, "f");
  b += hinweis(cx - 32, cy - 36, "F_N", "f", "end");
  if (z.gleitet) {
    b += arrow(cx + 40, ground + 28, cx + 110, ground + 28, "v");
    b += hinweis(cx + 116, ground + 32, "v", "v", "start");
    b += hinweis(240, 42, "Der Körper rutscht", "ink");
  } else {
    b += hinweis(240, 42, "Der Körper bleibt in Ruhe", "ink");
  }
  return {
    label: `Kiste mit ${fmt(v.m, 0)} kg auf waagerechter Unterlage, Reibungsbeiwert ${fmt(v.mu, 2)}, Zugkraft ${fmt(v.fZ, 0)} N: Reibungsgrenze ${fmt(z.fRmax, 1)} N, wirkende Reibung ${fmt(z.fR, 1)} N, Beschleunigung ${fmt(z.a, 2)} m/s².`,
    height: 270,
    body: b,
    legend: [
      ["f", "Kräfte"],
      ["v", "Geschwindigkeit"],
      ["mute", "Unterlage"],
    ],
  };
};

const ebeneFigure = (v: Values): Figure => {
  const z = ebeneZustand(v.m, v.theta, v.mu, v.fAnt);
  const w = rad(v.theta),
    ox = 46,
    oy = 226,
    len = 296,
    dir = { x: Math.cos(w), y: -Math.sin(w) },
    nrm = { x: -Math.sin(w), y: -Math.cos(w) },
    mid = { x: ox + (len * dir.x) / 2, y: oy + (len * dir.y) / 2 },
    c = { x: mid.x + nrm.x * 13, y: mid.y + nrm.y * 13 },
    fMax = Math.max(z.fG, z.fN, z.fPar, z.fR, 1),
    ecke = (u: number, t: number): Punkt => ({
      x: c.x + dir.x * u + nrm.x * t,
      y: c.y + dir.y * u + nrm.y * t,
    });
  let b = "";
  b += line(30, oy, 450, oy, "mute", "thin");
  b += line(ox, oy, ox + len * dir.x, oy + len * dir.y, "mute", "thick");
  b += area(
    [ecke(-24, -12), ecke(24, -12), ecke(24, 12), ecke(-24, 12)].map(
      (p) => [p.x, p.y] as Point,
    ),
    "mute",
    "soft",
  );
  b += dot(ecke(-15, 12).x, ecke(-15, 12).y, 4.5, "ink");
  b += dot(ecke(15, 12).x, ecke(15, 12).y, 4.5, "ink");
  const lPar = laenge(z.fPar, fMax),
    lR = laenge(z.fR, fMax),
    lN = laenge(z.fN, fMax),
    lG = laenge(z.fG, fMax);
  b += arrow(c.x, c.y, c.x - lPar * dir.x, c.y - lPar * dir.y, "f");
  b += hinweis(
    c.x - (lPar + 14) * dir.x,
    c.y - (lPar + 14) * dir.y + 5,
    "F_par",
    "f",
  );
  b += arrow(c.x, c.y, c.x + lR * dir.x, c.y + lR * dir.y, "f");
  b += hinweis(
    c.x + (lR + 16) * dir.x,
    c.y + (lR + 16) * dir.y - 6,
    "F_R",
    "f",
  );
  b += arrow(c.x, c.y, c.x + lN * nrm.x, c.y + lN * nrm.y, "f");
  b += hinweis(c.x + (lN + 14) * nrm.x, c.y + (lN + 14) * nrm.y, "F_N", "f");
  b += arrow(c.x, c.y, c.x, c.y + lG, "f");
  b += hinweis(c.x + 10, c.y + lG - 4, "F_G", "f", "start");
  if (z.aAb > 0) {
    b += arrow(c.x, c.y + 16, c.x - 62 * dir.x, c.y + 16 - 62 * dir.y, "v");
  }
  return {
    label: `Wagen mit ${fmt(v.m, 0)} kg auf einer ${fmt(v.theta, 0)}°-Neigung, Reibungsbeiwert ${fmt(v.mu, 2)}, Motorkraft ${fmt(v.fAnt, 0)} N: Hangabtriebskraft ${fmt(z.fPar, 1)} N, Normalkraft ${fmt(z.fN, 1)} N, Reibung ${fmt(z.fR, 1)} N von höchstens ${fmt(z.fRmax, 1)} N, ${z.aAb > 0 ? `Beschleunigung bergab ${fmt(z.aAb, 2)} m/s²` : "der Wagen bleibt stehen"}.`,
    height: 300,
    body: b,
    legend: [
      ["f", "Kräfte"],
      ["v", "Bewegung"],
      ["mute", "Hang und Wagen"],
    ],
  };
};

const stossFigure = (v: Values): Figure => {
  const z = stossZustand(v.m1, v.v1, v.m2, v.v2, v.art);
  const spur = 216,
    vMax = Math.max(
      Math.abs(v.v1),
      Math.abs(v.v2),
      Math.abs(z.v1),
      Math.abs(z.v2),
      1,
    ),
    l = (wert: number): number => 14 + 74 * (Math.abs(wert) / vMax);
  const körper = (x: number, tone: Tone): string =>
    rect(x, spur - 32, 36, 32, tone);
  let b = "";
  b += hinweis(125, 44, "vor dem Stoß", "ink");
  b += hinweis(350, 44, "nach dem Stoß", "ink");
  b += line(30, spur, 224, spur, "mute", "thin");
  b += line(246, spur, 452, spur, "mute", "thin");
  b += körper(58, "ink");
  b += körper(150, "ink");
  b += arrow(
    76,
    spur - 48,
    76 + Math.sign(v.v1 || 1) * l(v.v1),
    spur - 48,
    "v",
  );
  b += arrow(
    168,
    spur - 48,
    168 + Math.sign(v.v2 || 1) * l(v.v2),
    spur - 48,
    "v",
  );
  b += arrow(76, spur + 28, 76 + Math.sign(z.dp1 || 1) * 44, spur + 28, "f");
  b += arrow(168, spur + 28, 168 + Math.sign(z.dp2 || 1) * 44, spur + 28, "f");
  b += hinweis(76, spur + 46, "Δp1", "f");
  b += hinweis(168, spur + 46, "Δp2", "f");
  b += körper(276, "ink");
  b += körper(376, "ink");
  if (z.moeglich) {
    b += arrow(
      294,
      spur - 48,
      294 + Math.sign(z.v1 || 1) * l(z.v1),
      spur - 48,
      "v",
    );
    b += arrow(
      394,
      spur - 48,
      394 + Math.sign(z.v2 || 1) * l(z.v2),
      spur - 48,
      "v",
    );
    b += arrow(
      294,
      spur + 28,
      294 + Math.sign(z.dp1 || 1) * 44,
      spur + 28,
      "f",
    );
    b += arrow(
      394,
      spur + 28,
      394 + Math.sign(z.dp2 || 1) * 44,
      spur + 28,
      "f",
    );
    b += hinweis(294, spur + 46, "Δp1", "f");
    b += hinweis(394, spur + 46, "Δp2", "f");
  } else {
    b += hinweis(348, spur - 48, "nicht möglich", "ink");
  }
  b += hinweis(
    240,
    286,
    `Impuls gesamt vorher und nachher: ${fmt(z.pGes, 2)} kg·m/s`,
    "ink",
  );
  return {
    label: `Zwei Körper mit ${fmt(v.m1, 1)} kg und ${fmt(v.m2, 1)} kg stoßen mit ${fmt(v.v1, 0)} m/s und ${fmt(v.v2, 0)} m/s. Fall: ${STOSS_ARTEN[Math.round(v.art)] ?? "Gemeinsame Bewegung"}. ${z.moeglich ? `Danach ${fmt(z.v1, 2)} m/s und ${fmt(z.v2, 2)} m/s, Impulsänderungen ${fmt(z.dp1, 2)} und ${fmt(z.dp2, 2)} kg·m/s.` : `Mit diesen Werten nicht möglich: Die kinetische Energie würde von ${fmt(z.eVor, 2)} J auf ${fmt(z.eNach, 2)} J zunehmen.`}`,
    height: 300,
    body: b,
    legend: [
      ["v", "Geschwindigkeit"],
      ["f", "Impulsänderung"],
      ["ink", "Körper"],
      ["mute", "Bahn"],
    ],
  };
};

const stoss2dFigure = (v: Values): Figure => {
  const z = stoss2dZustand(v.m1, v.v1, v.alpha, v.m2);
  const o = { x: 250, y: 175 },
    w = rad(v.alpha),
    p1 = { x: o.x - 95 * Math.cos(w), y: o.y + 95 * Math.sin(w) },
    skala = 96 / Math.max(Math.abs(z.p1), Math.abs(z.j), 1e-9),
    a = { x: o.x + skala * z.p1x, y: o.y - skala * z.p1y },
    b = { x: a.x - skala * z.j, y: a.y },
    jEnd = { x: o.x + skala * z.j, y: o.y };
  let r = "";
  r += hinweis(120, 44, "Situation", "ink");
  r += hinweis(350, 44, "Impulsdreieck", "ink");
  r += line(40, o.y, 452, o.y, "mute", "thin");
  r += line(o.x, o.y - 150, o.x, o.y + 42, "mute", "thin");
  r += hinweis(444, o.y - 8, "x", "mute", "end");
  r += hinweis(o.x + 12, 62, "y", "mute", "start");
  r += dot(p1.x, p1.y, 8, "ink");
  r += arrow(p1.x, p1.y, p1.x + 92 * Math.cos(w), p1.y - 92 * Math.sin(w), "v");
  r += dot(o.x, o.y, 8, "ink");
  r += arrow(o.x, o.y, a.x, a.y, "v");
  r += hinweis(a.x + 8, a.y - 8, "p1", "v", "start");
  r += arrow(a.x, a.y, b.x, b.y, "f");
  r += hinweis((a.x + b.x) / 2, (a.y + b.y) / 2 - 8, "−J", "f");
  r += arrow(o.x, o.y, b.x, b.y, "v");
  r += hinweis(b.x - 8, b.y - 10, "p1'", "v", "end");
  r += arrow(o.x, o.y, jEnd.x, jEnd.y, "f");
  r += hinweis(jEnd.x, jEnd.y + 22, "J", "f");
  r += hinweis(
    240,
    288,
    `Körper 1 danach: ${fmt(z.v1n, 2)} m/s unter ${fmt(z.winkel, 0)}° · Körper 2: ${fmt(z.v2n, 2)} m/s`,
    "ink",
  );
  return {
    label: `Körper 1 mit ${fmt(v.m1, 1)} kg trifft den ruhenden Körper 2 mit ${fmt(v.m2, 1)} kg unter ${fmt(v.alpha, 0)}° mit ${fmt(v.v1, 0)} m/s. Danach fliegt Körper 1 mit ${fmt(z.v1n, 2)} m/s unter ${fmt(z.winkel, 0)}°, Körper 2 mit ${fmt(z.v2n, 2)} m/s, der übertragene Impuls beträgt ${fmt(z.j, 2)} kg·m/s.`,
    height: 300,
    body: r,
    legend: [
      ["v", "Geschwindigkeit und Impuls"],
      ["f", "Impuls"],
      ["ink", "Körper"],
      ["mute", "Koordinatensystem"],
    ],
  };
};

const knautschFigure = (v: Values): Figure => {
  const z = knautschZustand(v.m, v.v, v.s);
  const road = 200,
    wallX = 336,
    carX = 150,
    carW = 120,
    l = 16 + 66 * (Math.abs(z.v) / 20);
  let b = "";
  b += line(40, road, 452, road, "mute", "thin");
  b += rect(wallX, road - 128, 18, 128, "mute");
  b += rect(carX, road - 52, carW, 52, "mute", "soft");
  b += dot(carX + 26, road + 2, 9, "ink");
  b += dot(carX + 94, road + 2, 9, "ink");
  b += arrow(60, road - 84, 60 + l, road - 84, "v");
  b += hinweis(60 + l / 2, road - 92, `v = ${fmt(v.v, 0)} km/h`, "v");
  b += arrow(carX + carW + 6, road - 22, carX + carW + 6 - 62, road - 22, "f");
  b += hinweis(carX + carW - 30, road - 30, "F_B", "f");
  b += line(carX + carW + 6, road + 24, wallX, road + 24, "s", "dash thin");
  b += hinweis(
    (carX + carW + wallX) / 2,
    road + 42,
    `s = ${fmt(v.s, 2)} m`,
    "s",
  );
  b += hinweis(60, road + 42, `a = ${fmt(z.a, 1)} m/s²`, "a");
  return {
    label: `Körper mit ${fmt(v.m, 0)} kg prallt mit ${fmt(v.v, 0)} km/h auf und wird über ${fmt(v.s, 2)} m abgebremst: mittlere Beschleunigung ${fmt(z.a, 1)} m/s², Bremskraft ${fmt(z.f / 1000, 1)} kN, Einwirkzeit ${fmt(z.t, 3)} s.`,
    height: 270,
    body: b,
    legend: [
      ["v", "Geschwindigkeit"],
      ["f", "Bremskraft"],
      ["s", "Bremsweg"],
      ["mute", "Wand und Wagen"],
    ],
  };
};

/** Feste Zeichnung der Lektion ohne Modelllabor. */
const traegheitIllustration = (): Figure => {
  let b = "";
  b += line(40, 224, 452, 224, "mute", "thin");
  b += rect(146, 128, 224, 92, "mute", "soft");
  b += dot(196, 226, 12, "ink");
  b += dot(322, 226, 12, "ink");
  b += rect(300, 140, 14, 62, "mute");
  b += dot(268, 164, 9, "ink");
  b += line(268, 173, 258, 208, "ink", "thick");
  b += arrow(258, 190, 196, 190, "f");
  b += hinweis(226, 182, "F", "f");
  b += arrow(122, 104, 60, 104, "v");
  b += hinweis(90, 96, "v", "v");
  b += hinweis(240, 46, "Der Bus bremst, der Fahrgast fällt nach vorn", "ink");
  return {
    label:
      "Ein Bus bremst. Der Fahrgast kippt nach vorn, weil die Kraft des Sitzes ihn nach vorn beschleunigt, während der Bus abbremst.",
    height: 250,
    body: b,
    legend: [
      ["f", "Kraft auf den Fahrgast"],
      ["v", "Geschwindigkeit des Busses"],
      ["mute", "Bus und Sitz"],
    ],
  };
};

export const figures: Partial<Record<string, (v: Values) => Figure>> = {
  aufzug: aufzugFigure,
  kraefteplan: kraefteplanFigure,
  reibung: reibungFigure,
  ebene: ebeneFigure,
  stoss: stossFigure,
  stoss2d: stoss2dFigure,
  knautsch: knautschFigure,
};

export const bodies: Partial<Record<string, (v: Values) => string>> = {
  aufzug: (v) => {
    const z = aufzugZustand(v.m, v.n, v.M, v.a);
    return (
      kv(
        [
          ["Gewichtskraft der Person F_G", z.fG],
          ["Bodenkraft auf die Person F_N", z.fN],
          ["Masse aus Kabine und Personen", z.masse],
          ["Gewichtskraft der ganzen Last", z.fLast],
          ["Seilkraft F_S", z.fSeil],
          ["Wägewert der Waage", z.anzeige],
        ],
        "Aufzug",
      ) +
      note(
        "Die Waage misst die Bodenkraft, nicht die Gewichtskraft. Nach oben beschleunigt zeigt sie mehr, nach unten beschleunigt weniger als die ruhende Masse.",
      )
    );
  },
  kraefteplan: (v) => {
    const z = kraefteplanZustand(v.m, v.fZ, v.alpha);
    return (
      kv(
        [
          ["Gewichtskraft F_G", z.fG],
          ["Normalkraft F_N", z.fN],
          ["Waagerechte Zugkraft F_Z, waagerecht", z.fX],
          ["Resultierende Kraft", z.fRes],
          ["Beschleunigung", z.a],
        ],
        "Kräfteplan",
      ) +
      note(
        "Reibung ist hier nicht berücksichtigt. Zieht der Winkel die Kiste vom Boden, wird die Normalkraft kleiner und die Kiste hebt ab.",
      )
    );
  },
  reibung: (v) => {
    const z = reibungZustand(v.m, v.mu, v.fZ);
    return (
      kv(
        [
          ["Gewichtskraft F_G", z.fG],
          ["Normalkraft F_N", z.fN],
          ["Reibungsgrenze μ · F_N", z.fRmax],
          ["Wirkende Reibungskraft F_R", z.fR],
          ["Resultierende Kraft", z.fRes],
          ["Beschleunigung", z.a],
        ],
        "Reibung",
      ) +
      note(
        "Die Reibungskraft hängt von der Normalkraft und vom Reibungsbeiwert ab, nicht von der Größe der Berührungsfläche. Im Modell gilt die Reibungsgrenze μ · F_N; die Haftreibung ist in der Praxis größer.",
      )
    );
  },
  ebene: (v) => {
    const z = ebeneZustand(v.m, v.theta, v.mu, v.fAnt);
    return (
      kv(
        [
          ["Gewichtskraft F_G", z.fG],
          ["Normalkraft F_N", z.fN],
          ["Hangabtriebskraft F_par", z.fPar],
          ["Reibungsgrenze μ · F_N", z.fRmax],
          ["Reibungskraft F_R ohne Antrieb", z.fR],
          ["Beschleunigung bergab ohne Antrieb", z.aAb],
          ["Motorkraft für Bergauffahrt mindestens", z.fAntMin],
          ["Beschleunigung bergauf mit eingestellter Motorkraft", z.aAuf],
        ],
        "Geneigte Ebene",
      ) +
      note(
        "Die Hangabtriebskraft wirkt parallel zum Hang, die Normalkraft senkrecht dazu. Bergab beschleunigt der Wagen nur, wenn die Hangabtriebskraft größer ist als die Reibungsgrenze μ · F_N; sonst bleibt er stehen, und die Haftreibung hält ihn mit genau der Kraft, die nötig ist.",
      )
    );
  },
  stoss: (v) => {
    const z = stossZustand(v.m1, v.v1, v.m2, v.v2, v.art);
    return (
      kv(
        [
          ["Impuls Körper 1 vorher", z.p1],
          ["Impuls Körper 2 vorher", z.p2],
          ["Gesamtimpuls", z.pGes],
          ["Geschwindigkeit Körper 1 danach", z.v1],
          ["Geschwindigkeit Körper 2 danach", z.v2],
          ["Impulsänderung Körper 1", z.dp1],
          ["Impulsänderung Körper 2", z.dp2],
          ["Mittlere Stoßkraft", z.fMittel],
          ["Kinetische Energie vorher", z.eVor],
          ["Kinetische Energie nachher", z.eNach],
          ["Fall physikalisch möglich", z.moeglich ? "ja" : "nein"],
        ],
        "Eindimensionaler Stoß",
      ) +
      note(
        z.moeglich
          ? `Für die Rechnung gilt der Fall "${STOSS_ARTEN[Math.round(v.art)] ?? "Gemeinsame Bewegung"}". Die beiden Impulsänderungen sind stets gleich groß und entgegengesetzt; die Stoßdauer beträgt im Modell 0,05 s. Die kinetische Energie nimmt ab oder bleibt gleich.`
          : `Der Fall "${STOSS_ARTEN[Math.round(v.art)] ?? "Gemeinsame Bewegung"}" ist mit diesen Werten nicht möglich: Die kinetische Energie würde von ${fmt(z.eVor, 2)} J auf ${fmt(z.eNach, 2)} J zunehmen, und das kann ein Stoß nicht. Die Impulserhaltung allein legt die Geschwindigkeiten nicht fest. Wähle andere Werte oder die gemeinsame Bewegung.`,
      )
    );
  },
  stoss2d: (v) => {
    const z = stoss2dZustand(v.m1, v.v1, v.alpha, v.m2);
    return (
      kv(
        [
          ["Impuls Körper 1 vorher", z.p1],
          ["Impuls Körper 2 nach dem Stoß", z.p2n],
          ["Geschwindigkeit Körper 1 danach", z.v1n],
          ["Richtung von Körper 1 danach", z.winkel],
          ["Geschwindigkeit Körper 2 danach", z.v2n],
          ["Mittlere Stoßkraft", z.fMittel],
        ],
        "Zweidimensionaler Stoß",
      ) +
      note(
        "Zusätzlich zur Impulserhaltung wird ein elastischer Stoß ohne Reibung angenommen. Der Impuls auf Körper 2 liegt auf der Verbindungslinie; das Impulsdreieck rechts zeigt, wie sich die Richtung von Körper 1 ändert.",
      )
    );
  },
  knautsch: (v) => {
    const z = knautschZustand(v.m, v.v, v.s);
    return (
      kv(
        [
          ["Geschwindigkeit", z.v],
          ["Mittlere Beschleunigung", z.a],
          ["Bremskraft", z.f],
          ["Einwirkzeit", z.t],
          ["Betrag des Impulses", z.dp],
        ],
        "Aufprall",
      ) +
      note(
        "Die gleiche Geschwindigkeitsänderung über einen längeren Weg dauert länger und erzeugt eine kleinere Kraft. Genau das leisten Knautschzone, Aufpralldämpfer und die Polsterung im Helm.",
      )
    );
  },
};

export const illustrations: Record<string, () => Figure> = {
  "dy-traegheit": traegheitIllustration,
};
