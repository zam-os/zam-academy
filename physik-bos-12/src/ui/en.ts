import { fmt } from "../exercises/format";
import type { ModelKind } from "../model/types";
import {
  arbeit,
  BILANZ_MAX,
  energiebilanz,
  energieformen,
  E_MAX,
  leistung,
  looping,
  STOSS_MAX,
  wirkungsgrad,
  xf,
  XF_WEG,
} from "../models/en";
import {
  area,
  arrow,
  clamp,
  dot,
  type Figure,
  frame,
  line,
  type Point,
  rect,
  stroke,
  text,
  type Values,
} from "./figure-kit";
import { kv, note, table } from "./output";

/** Ein Zickzack als Feder: je größer der Weg, desto stärker ist sie gestaucht. */
const coil = (cx: number, half: number, y: number): Point[] => {
  const points: Point[] = [];
  const steps = 8;
  for (let i = 0; i <= steps; i++)
    points.push([
      cx - half + (2 * half * i) / steps,
      y - (i % 2 === 0 ? 0 : 14),
    ]);
  return points;
};

/** Die Zeichnungen der Modelle dieser Etappe. */
export const figures: Partial<Record<ModelKind, (v: Values) => Figure>> = {
  energieformen: (v) => {
    const e = energieformen(v.m, v.v, v.h, v.D, v.x),
      groundY = 158,
      topY = 30,
      hPix = clamp((v.h / 10) * (groundY - topY), 0, groundY - topY),
      yBall = groundY - hPix,
      ballX = 110,
      coilX = 330,
      coilHalf = 42 - 30 * v.x,
      barX = 60,
      barY = 232,
      barH = 26,
      barMax = 380,
      scale = barMax / E_MAX,
      wKin = e.eKin * scale,
      wPot = e.ePot * scale,
      wSpann = e.eSpann * scale;
    const body =
      line(50, groundY, 230, groundY, "mute") +
      dot(ballX, yBall, 9, "e") +
      text(ballX, yBall - 16, "Körper", "ink") +
      arrow(ballX + 18, groundY, ballX + 18, yBall, "s", "dash thin") +
      text(
        ballX + 26,
        (groundY + yBall) / 2 + 5,
        `h = ${fmt(v.h)} m`,
        "s",
        "start",
      ) +
      line(250, groundY, 420, groundY, "mute") +
      stroke(coil(coilX, coilHalf, groundY), "x") +
      rect(coilX - 16, groundY - 40, 32, 26, "mute") +
      text(coilX, groundY - 48, `x = ${fmt(v.x)} m`, "x") +
      (wKin > 0 ? rect(barX, barY, wKin, barH, "e") : "") +
      (wPot > 0 ? rect(barX + wKin, barY, wPot, barH, "s") : "") +
      (wSpann > 0 ? rect(barX + wKin + wPot, barY, wSpann, barH, "x") : "") +
      line(
        barX,
        barY + barH + 6,
        barX + barMax,
        barY + barH + 6,
        "mute",
        "thin",
      ) +
      text(
        barX + barMax,
        barY + barH + 22,
        `E_ges = ${fmt(e.eGesamt)} J`,
        "ink",
        "end",
      );
    return {
      label: `Körper der Masse ${fmt(v.m)} Kilogramm ${fmt(v.h)} Meter über dem Boden mit ${fmt(v.v)} Meter pro Sekunde, dazu eine Feder mit der Härte ${fmt(v.D)} Newton pro Meter im Bereich ${fmt(v.x)} Meter. Der Balken zeigt die kinetische Energie ${fmt(e.eKin)} Joule, die Lageenergie ${fmt(e.ePot)} Joule und die Spannenergie ${fmt(e.eSpann)} Joule, zusammen ${fmt(e.eGesamt)} Joule.`,
      height: 300,
      body,
      legend: [
        ["e", "kinetische Energie"],
        ["s", "Lageenergie"],
        ["x", "Spannenergie"],
      ],
    };
  },
  arbeit: (v) => {
    const w = arbeit(v.F, v.s, v.phi),
      rad = (v.phi * Math.PI) / 180,
      dx = Math.cos(rad),
      dy = -Math.sin(rad),
      cx = 190,
      cy = 150,
      groundY = 205,
      len = 45 + (v.F / 2000) * 105,
      sPix = 50 + (v.s / 50) * 120,
      winkel: Point[] = [];
    for (let i = 0; i <= 20; i++) {
      const a = rad * (i / 20);
      winkel.push([cx + 28 * Math.cos(a), cy - 28 * Math.sin(a)]);
    }
    const body =
      line(40, groundY, 440, groundY, "mute") +
      rect(cx - 30, cy - 25, 60, 50, "mute") +
      text(cx, cy + 4, "Körper", "ink") +
      arrow(cx, groundY + 26, cx + sPix, groundY + 26, "s") +
      text(cx + sPix / 2, groundY + 46, `s = ${fmt(v.s)} m`, "s") +
      arrow(cx + dx * 30, cy + dy * 30, cx + dx * len, cy + dy * len, "f") +
      text(
        cx + dx * (len + 24),
        cy + dy * (len + 24),
        `F = ${fmt(v.F)} N`,
        "f",
      ) +
      (v.phi > 5 && v.phi < 175 ? stroke(winkel, "mute", "thin") : "") +
      text(cx - 44, cy - 30, `φ = ${fmt(v.phi)}°`, "ink", "end") +
      (v.phi > 3 && v.phi < 177
        ? line(cx + dx * 30, cy, cx + dx * len, cy, "x", "dash thin")
        : "");
    return {
      label: `Ein Körper wird mit ${fmt(v.F)} Newton über ${fmt(v.s)} Meter bewegt, der Winkel zwischen Kraft und Weg beträgt ${fmt(v.phi)} Grad. Die Kraftkomponente in Wegrichtung ist ${fmt(w.komponente)} Newton, die verrichtete Arbeit ${fmt(w.w)} Joule.`,
      height: 280,
      body,
      legend: [
        ["f", "Kraft"],
        ["s", "Weg"],
        ...(v.phi > 3 && v.phi < 177
          ? ([["x", "Kraftkomponente in Wegrichtung"]] as Array<["x", string]>)
          : []),
      ],
    };
  },
  xf: (v) => {
    const m = xf(v.D, v.x, v.m, v.a, v.k),
      frF = frame({
        top: 44,
        bottom: 152,
        x1: 1,
        y0: 0,
        y1: Math.max(v.D, 10),
        xLabel: "Auslenkung x in m",
        yLabel: "Feder: F = D · x in N",
      }),
      frA = frame({
        top: 222,
        bottom: 330,
        x1: XF_WEG,
        y0: 0,
        y1: Math.max(m.fAntriebEnd, 1),
        xLabel: "Weg s in m",
        yLabel: "Fahrzeug: F_A in N",
      }),
      federLinie = frF.plot(
        stroke(
          [
            [frF.x(0), frF.y(0)],
            [frF.x(1), frF.y(v.D)],
          ],
          "f",
        ) +
          area(
            [
              [frF.x(0), frF.y(0)],
              [frF.x(v.x), frF.y(v.D * v.x)],
              [frF.x(v.x), frF.y(0)],
            ],
            "e",
            "soft",
          ) +
          dot(frF.x(v.x), frF.y(v.D * v.x), 5, "e", "ring"),
      ),
      autoLinie = frA.plot(
        stroke(
          [
            [frA.x(0), frA.y(m.fAntrieb0)],
            [frA.x(XF_WEG), frA.y(m.fAntriebEnd)],
          ],
          "f",
        ) +
          area(
            [
              [frA.x(0), frA.y(0)],
              [frA.x(0), frA.y(m.fAntrieb0)],
              [frA.x(XF_WEG), frA.y(m.fAntriebEnd)],
              [frA.x(XF_WEG), frA.y(0)],
            ],
            "e",
            "soft",
          ),
      );
    return {
      label: `Links das Weg-Kraft-Diagramm einer Feder mit der Härte ${fmt(v.D)} Newton pro Meter: die Kraft steigt linear, die Fläche unter dem Graphen ist ${fmt(m.wFeder)} Joule. Rechts das Fahrzeug mit ${fmt(v.m)} Kilogramm, der Beschleunigung ${fmt(v.a)} Meter pro Sekunde Quadrat und dem Luftwiderstandskoeffizienten ${fmt(v.k)} Newton mal Sekunde Quadrat je Quadratmeter: die Antriebskraft wächst linear, die Fläche ist ${fmt(m.wAntrieb)} Joule.`,
      height: 400,
      body:
        frF.axes +
        federLinie +
        frA.axes +
        autoLinie +
        text(
          240,
          372,
          `Dreiecksfläche ${fmt(m.wFeder)} J und Trapezfläche ${fmt(m.wAntrieb)} J: die Fläche unter dem Graphen ist die Arbeit.`,
          "ink",
        ),
      legend: [
        ["f", "Kraft"],
        ["e", "Fläche unter dem Graphen (Arbeit)"],
      ],
    };
  },
  energiebilanz: (v) => {
    const b = energiebilanz(v.m, v.v0, v.h, v.mu, v.s),
      baseY = 268,
      maxH = 150,
      scale = maxH / BILANZ_MAX,
      kinH = b.eKin0 * scale,
      potH = b.ePot * scale,
      endKinH = b.eEnde * scale,
      verlustH = b.eVerlust * scale,
      leftX = 80,
      rightX = 300,
      barW = 70;
    const body =
      line(60, 96, 190, 66, "mute") +
      line(190, 66, 430, 66, "mute") +
      rect(112, 72, 22, 18, "mute") +
      arrow(140, 80, 186, 70, "v") +
      (kinH > 0 ? rect(leftX, baseY - kinH, barW, kinH, "e") : "") +
      (potH > 0 ? rect(leftX, baseY - kinH - potH, barW, potH, "s") : "") +
      (endKinH > 0 ? rect(rightX, baseY - endKinH, barW, endKinH, "e") : "") +
      (verlustH > 0
        ? rect(rightX, baseY - endKinH - verlustH, barW, verlustH, "x")
        : "") +
      line(leftX, baseY, leftX + barW, baseY, "mute", "thin") +
      line(rightX, baseY, rightX + barW, baseY, "mute", "thin") +
      text(leftX + barW / 2, baseY + 20, "am Anfang", "ink") +
      text(rightX + barW / 2, baseY + 20, "am Ende", "ink") +
      arrow(
        leftX + barW + 16,
        baseY - kinH - potH / 2,
        rightX - 12,
        baseY - endKinH - verlustH / 2,
        "x",
        "dash thin",
      ) +
      text(230, baseY - 150, `Reibungsarbeit ${fmt(b.wReib)} J`, "x");
    return {
      label: `Ein Körper der Masse ${fmt(v.m)} Kilogramm startet aus ${fmt(v.v0)} Meter pro Sekunde in ${fmt(v.h)} Meter Höhe und gleitet über ${fmt(v.s)} Meter waagerechte Bahn mit dem Reibungskoeffizienten ${fmt(v.mu)}. Die Energie beträgt am Anfang ${fmt(b.eStart)} Joule und am Ende ${fmt(b.eEnde)} Joule, die Reibungsarbeit ${fmt(b.wReib)} Joule.`,
      height: 300,
      body,
      legend: [
        ...(kinH > 0 || endKinH > 0
          ? ([["e", "kinetische Energie"]] as Array<["e", string]>)
          : []),
        ...(potH > 0 ? ([["s", "Lageenergie"]] as Array<["s", string]>) : []),
        ["x", "Verlust durch Reibung"],
      ],
    };
  },
  looping: (v) => {
    const l = looping(v.m1, v.v1, v.m2, v.v2, v.r),
      cx = 140,
      cy = 118,
      R = 24 + v.r * 5,
      track: Point[] = [];
    for (let i = 0; i <= 48; i++) {
      const a = (2 * Math.PI * i) / 48;
      track.push([cx + R * Math.cos(a), cy - R * Math.sin(a)]);
    }
    const eScale = 250 / STOSS_MAX,
      body =
        stroke(track, "mute") +
        line(cx - R - 24, cy - R, cx + R + 24, cy - R, "mute", "dash thin") +
        rect(cx - 13, cy - R + 4, 26, 16, "acc") +
        arrow(cx, cy + R + 16, cx + 82, cy + R + 16, "v") +
        text(cx + 41, cy + R + 36, `v_unten = ${fmt(v.v1)} m/s`, "v") +
        text(240, 52, `v_unten = ${fmt(v.v1)} m/s`, "v", "start") +
        text(
          240,
          74,
          l.erreichtOben
            ? `v_top = ${fmt(l.vTop)} m/s`
            : "höchster Punkt nicht erreicht",
          "v",
          "start",
        ) +
        text(240, 96, `v_min = ${fmt(l.vMin)} m/s`, "ink", "start") +
        text(240, 118, `F_N = ${fmt(l.fNorm)} N`, "f", "start") +
        text(
          240,
          140,
          l.haeltKontakt ? "hält die Schiene" : "verlässt die Schiene",
          l.haeltKontakt ? "ok" : "bad",
          "start",
        ) +
        text(240, 236, "Zentraler Zusammenstoß", "ink", "start") +
        rect(56, 252, 54, 24, "mute") +
        arrow(110, 264, 110 + (v.v1 / 40) * 70 + 8, 264, "v") +
        rect(196, 252, 54, 24, "mute") +
        arrow(250, 264, 250 + (v.v2 / 40) * 70 + 8, 264, "v") +
        text(83, 268, "1", "ink") +
        text(223, 268, "2", "ink") +
        arrow(300, 264, 330, 264, "mute", "thin") +
        rect(336, 252, 80, 24, "mute") +
        arrow(416, 264, 416 + (l.vNach / 40) * 60 + 8, 264, "v") +
        text(376, 268, "nachher", "ink") +
        text(112, 312, "E_kin vorher", "ink", "end") +
        rect(120, 300, l.eVor * eScale, 18, "e") +
        text(112, 340, "E_kin nachher", "ink", "end") +
        rect(120, 328, l.eNach * eScale, 18, "e") +
        text(
          120,
          368,
          `Verformungsarbeit ${fmt(l.verlust)} J: die kinetische Energie nimmt ab, der Impuls bleibt.`,
          "x",
          "start",
        );
    return {
      label: `Looping mit dem Radius ${fmt(v.r)} Meter: das Fahrzeug mit ${fmt(v.m1)} Kilogramm und ${fmt(v.v1)} Meter pro Sekunde braucht mindestens ${fmt(l.vMin)} Meter pro Sekunde, um oben die Schiene zu halten. Beim zentralen Zusammenstoß mit ${fmt(v.m2)} Kilogramm und ${fmt(v.v2)} Meter pro Sekunde ergeben sich ${fmt(l.vNach)} Meter pro Sekunde gemeinsame Geschwindigkeit und ${fmt(l.verlust)} Joule Verformungsarbeit.`,
      height: 390,
      body,
      legend: [
        ["v", "Geschwindigkeit"],
        ["f", "Normalkraft oben"],
        ["acc", "Fahrzeug"],
        ["e", "kinetische Energie"],
        ["x", "Verformungsarbeit"],
      ],
    };
  },
  leistung: (v) => {
    const l = leistung(v.w, v.t, v.n),
      baseY = 218,
      maxH = 140,
      scale = maxH / Math.max(l.pGesamt, 1),
      body =
        rect(56, 108, 96, 64, "mute") +
        text(104, 145, "Gerät", "ink") +
        arrow(152, 140, 226, 140, "e") +
        text(189, 128, `W = ${fmt(v.w)} kJ`, "e") +
        text(189, 162, `in t = ${fmt(v.t)} s`, "ink") +
        rect(300, baseY - l.p * scale, 54, l.p * scale, "e") +
        rect(380, baseY - l.pGesamt * scale, 54, l.pGesamt * scale, "one") +
        line(290, baseY, 450, baseY, "mute", "thin") +
        text(327, baseY + 20, "ein Gerät", "ink") +
        text(407, baseY + 20, `${fmt(v.n)} Geräte`, "ink") +
        text(
          240,
          268,
          `P = ${fmt(l.pKW)} kW je Gerät, ${fmt(l.pGesamt / 1000)} kW für alle Geräte.`,
          "ink",
        );
    return {
      label: `Ein Gerät verrichtet ${fmt(v.w)} Kilojoule in ${fmt(v.t)} Sekunden, das entspricht ${fmt(l.pKW)} Kilowatt. Bei ${fmt(v.n)} gleichen Geräten sind das ${fmt(l.pGesamt / 1000)} Kilowatt und ${fmt(l.eGesamtKwh)} Kilowattstunden.`,
      height: 290,
      body,
      legend: [
        ["e", "Arbeit und Leistung eines Geräts"],
        ["one", "Leistung aller Geräte"],
      ],
    };
  },
  wirkungsgrad: (v) => {
    const w = wirkungsgrad(v.e, v.eta1, v.eta2),
      body =
        rect(20, 64, 92, 58, "mute") +
        text(66, 88, "E_auf", "ink") +
        text(66, 108, `${fmt(v.e)} kJ`, "e") +
        arrow(112, 93, 138, 93, "e") +
        rect(140, 64, 92, 58, "mute") +
        text(186, 88, "Stufe 1", "ink") +
        text(186, 108, `η = ${fmt(v.eta1)} %`, "ink") +
        arrow(232, 93, 258, 93, "e") +
        rect(260, 64, 92, 58, "mute") +
        text(306, 88, "Stufe 2", "ink") +
        text(306, 108, `η = ${fmt(v.eta2)} %`, "ink") +
        arrow(352, 93, 378, 93, "e") +
        rect(380, 64, 92, 58, "mute") +
        text(426, 88, "E_nutz", "ink") +
        text(426, 108, `${fmt(w.eNutz)} kJ`, "e") +
        arrow(186, 122, 186, 160, "x") +
        text(186, 176, `− ${fmt(w.eVerlust1)} kJ`, "x") +
        arrow(306, 122, 306, 160, "x") +
        text(306, 176, `− ${fmt(w.eVerlust2)} kJ`, "x") +
        text(
          240,
          208,
          `Gesamtwirkungsgrad η = ${fmt(w.etaGesamt * 100, 1)} %: das sind ${fmt(w.eNutz)} kJ von ${fmt(v.e)} kJ.`,
          "ink",
        );
    return {
      label: `Energiekette aus zwei Stufen mit den Wirkungsgraden ${fmt(v.eta1)} und ${fmt(v.eta2)} Prozent. Von ${fmt(v.e)} Kilojoule bleiben ${fmt(w.eNutz)} Kilojoule nutzbar, der Gesamtwirkungsgrad ist ${fmt(w.etaGesamt * 100, 1)} Prozent.`,
      height: 230,
      body,
      legend: [
        ["e", "Energie"],
        ["x", "Verlustenergie"],
      ],
    };
  },
};

/** Die Anzeigen unter der Zeichnung mit den Zahlenwerten der Modelle. */
export const bodies: Partial<Record<ModelKind, (v: Values) => string>> = {
  energieformen: (v) => {
    const e = energieformen(v.m, v.v, v.h, v.D, v.x);
    return (
      kv(
        [
          ["Kinetische Energie in J", e.eKin],
          ["Lageenergie in J", e.ePot],
          ["Spannenergie in J", e.eSpann],
          ["Mechanische Energie gesamt in J", e.eGesamt],
        ],
        "Mechanische Energieformen",
      ) +
      `<p>Kinetische Energie ${fmt(e.eKin)} J, Lageenergie ${fmt(e.ePot)} J und Spannenergie ${fmt(e.eSpann)} J ergeben zusammen ${fmt(e.eGesamt)} J. Je nach Bewegung wandert Energie zwischen den drei Formen hin und her.</p>` +
      note(
        "Die Formeln gelten für Punktkörper. Die Lageenergie hängt am gewählten Bezugsniveau: Wird das Niveau höher gelegt, sinkt die Zahlenangabe, die Umwandlung bleibt dieselbe.",
      )
    );
  },
  arbeit: (v) => {
    const w = arbeit(v.F, v.s, v.phi);
    return (
      kv(
        [
          ["Kraftkomponente in Wegrichtung in N", w.komponente],
          ["Arbeit in J", w.w],
        ],
        "Arbeit als Skalarprodukt",
      ) +
      `<p>W = F · s · cos φ = <strong>${fmt(w.w)} J</strong>. Nur die Kraftkomponente in Wegrichtung beschleunigt den Körper; die übrige Kraft drückt ihn in die Senkrechte.</p>` +
      note(
        "Bei einem Winkel über 90 Grad wird die Arbeit negativ: Die Kraft wirkt gegen die Bewegung und nimmt dem Körper Energie. Die Reibungsarbeit beim Bremsen ist genau solche negative Arbeit.",
      )
    );
  },
  xf: (v) => {
    const m = xf(v.D, v.x, v.m, v.a, v.k);
    return (
      table(
        ["Fall", "Kraft am Ende", "Fläche unter dem Graphen"],
        [
          [
            "Feder: F(x) = D · x",
            `${fmt(m.fFederEnd)} N`,
            `${fmt(m.wFeder)} J`,
          ],
          [
            "Fahrzeug: F_A(x) = m · a + 2 · k · a · x",
            `${fmt(m.fAntriebEnd)} N`,
            `${fmt(m.wAntrieb)} J`,
          ],
        ],
        "Arbeit als Maßzahl des Flächeninhalts",
      ) +
      kv(
        [
          ["Antriebsarbeit als kinetische Energie in J", m.eKin],
          ["Antriebsarbeit als Reibungsarbeit in J", m.wReib],
        ],
        "Bilanz der Antriebsarbeit",
      ) +
      note(
        "Das Fahrzeug startet aus dem Stand und wird mit konstanter Nettobeschleunigung a beschleunigt. Deshalb gilt v² = 2 · a · s und der Luftwiderstand F_L = k · v² wächst linear mit dem Weg: Die Antriebskraft bildet eine Trapezfläche.",
      )
    );
  },
  energiebilanz: (v) => {
    const b = energiebilanz(v.m, v.v0, v.h, v.mu, v.s);
    return (
      kv(
        [
          ["Energie am Anfang in J", b.eStart],
          ["Energie am Ende in J", b.eEnde],
          ["Reibungsarbeit in J", b.wReib],
          ["Verlust in Wärme in J", b.eVerlust],
          ["Geschwindigkeit am Ende in m/s", b.vEnde],
        ],
        "Energiebilanz",
      ) +
      (b.bleibtStehen
        ? `<p>Die Reibungsarbeit ist größer als die vorhandene Energie: Der Körper bleibt stehen und die gesamte Energie geht als Wärme in die Umgebung.</p>`
        : `<p>Von ${fmt(b.eStart)} J bleiben am Ende ${fmt(b.eEnde)} J übrig; ${fmt(b.eVerlust)} J gehen als Reibungsarbeit in die Umgebung.</p>`) +
      note(
        "Der Verlust hängt vom Weg ab, nicht von der Geschwindigkeit: Ein längerer Weg kostet mehr Reibungsarbeit. Deshalb hängt die Endgeschwindigkeit über die Reibungsarbeit von der Strecke ab.",
      )
    );
  },
  looping: (v) => {
    const l = looping(v.m1, v.v1, v.m2, v.v2, v.r);
    return (
      kv(
        [
          ["Kleinste Einfahrgeschwindigkeit in m/s", l.vMin],
          ["Geschwindigkeit am höchsten Punkt in m/s", l.vTop],
          ["Normalkraft oben in N", l.fNorm],
        ],
        "Loopingfahrt",
      ) +
      kv(
        [
          ["Gemeinsame Geschwindigkeit nach dem Stoß in m/s", l.vNach],
          ["Kinetische Energie vorher in J", l.eVor],
          ["Kinetische Energie nachher in J", l.eNach],
          ["Verformungsarbeit in J", l.verlust],
        ],
        "Zentraler Zusammenstoß",
      ) +
      note(
        "Der Impuls bleibt beim Stoß erhalten, die kinetische Energie nicht: Die Differenz verformt die Karosserien und erwärmt sie. Beim Looping gilt die Energieerhaltung nur, solange die Schiene die Normalkraft aufbringen kann.",
      )
    );
  },
  leistung: (v) => {
    const l = leistung(v.w, v.t, v.n);
    return (
      kv(
        [
          ["Leistung eines Geräts in W", l.p],
          ["Leistung eines Geräts in kW", l.pKW],
          ["Leistung aller Geräte in kW", l.pGesamt / 1000],
          ["Energie je Gerät in kWh", l.eKwh],
          ["Energie aller Geräte in kWh", l.eGesamtKwh],
        ],
        "Leistung und Energie",
      ) +
      `<p>P = W / t = <strong>${fmt(l.pKW)} kW</strong> je Gerät. Fünfzehn Minuten dieser Leistung ergeben ${fmt(l.eKwh)} kWh.</p>` +
      note(
        "1 kWh sind 3600 kJ, also 3,6 Megajoule. Die Leistung sagt, wie schnell Arbeit verrichtet wird; die Energie sagt, wie viel Arbeit insgesamt verrichtet wurde.",
      )
    );
  },
  wirkungsgrad: (v) => {
    const w = wirkungsgrad(v.e, v.eta1, v.eta2);
    return (
      kv(
        [
          ["Wirkungsgrad gesamt in %", w.etaGesamt * 100],
          ["Nutzbare Energie in kJ", w.eNutz],
          ["Verlust in Stufe 1 in kJ", w.eVerlust1],
          ["Verlust in Stufe 2 in kJ", w.eVerlust2],
        ],
        "Energiebilanz der Kette",
      ) +
      `<p>η = ${fmt(v.eta1)} % · ${fmt(v.eta2)} % = <strong>${fmt(w.etaGesamt * 100, 1)} %</strong>. Von ${fmt(v.e)} kJ werden ${fmt(w.eNutz)} kJ genutzt, ${fmt(w.eVerlust)} kJ gehen als Wärme und Reibung verloren.</p>` +
      note(
        "Bei mehreren Stufen multipliziert man die einzelnen Wirkungsgrade, man addiert sie nicht. Die Kette ist immer schlechter als ihre beste Stufe.",
      )
    );
  },
};

/** Feste Zeichnung der Lektion ohne Modell: effiziente Energienutzung. */
export const illustrations: Record<string, () => Figure> = {
  "en-effizienz": () => {
    const box = (x: number, title: string, subtitle: string) =>
      rect(x, 60, 108, 62, "mute") +
      text(x + 54, 88, title, "ink") +
      text(x + 54, 108, subtitle, "ink");
    const body =
      box(20, "Energiequelle", "z. B. Kraftstoff") +
      arrow(128, 91, 174, 91, "e") +
      box(176, "Transport", "Leitung, Tank") +
      arrow(284, 91, 330, 91, "e") +
      box(332, "Umwandlung", "Motor, Wärme") +
      arrow(332, 122, 332, 168, "x", "dash thin") +
      text(332, 186, "Verlust: Wärme und Reibung", "x") +
      text(
        240,
        226,
        "Jede Stufe kostet einen Teil der Energie: effizient nutzen heißt, die Verluste klein zu halten.",
        "ink",
      );
    return {
      label:
        "Schema der Energienutzung: Energiequelle, Transport und Umwandlung führen zur Nutzung. An der Umwandlung geht ein Teil der Energie als Wärme und Reibung verloren, effiziente Nutzung verkleinert diesen Verlust.",
      height: 250,
      body,
      legend: [
        ["e", "Energiefluss"],
        ["x", "Verlust"],
      ],
    };
  },
};
