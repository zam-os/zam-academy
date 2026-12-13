import type { ModelKind } from "../model/types";
import { fmt } from "../exercises/format";
import {
  area,
  arrow,
  dot,
  type Figure,
  frame,
  line,
  onFrame,
  type Point,
  sample,
  span,
  stroke,
  text,
  ticks,
  type Tone,
  type Values,
} from "./figure-kit";
import { kv, note, table } from "./output";
import {
  ausgleichsGerade,
  begegnung,
  beschleunigtGeschwindigkeit,
  beschleunigtPosition,
  beschleunigtTabelle,
  diagrammFlaeche,
  diagrammPunkte,
  diagrammSteigung,
  diagrammWert,
  DIAGRAMM_ARTEN,
  fallDaten,
  fallMitLuft,
  fallOhneLuft,
  gleichfoermigTabelle,
  messReihe,
  proportionalitaetskonstante,
  sprintPunkte,
  sprintS,
  sprintTime,
  sprintV,
  sprintVmittel,
  STROBO_RADIUS,
  stroboSequence,
  wurfEndvektor,
  wurfFallzeit,
  wurfPunkte,
} from "../models/bw";

/** Achsenbereich eines Diagramms mit kleinster Höhe, damit nichts kollapiert. */
const bereich = (werte: number[], minHoehe = 1): [number, number] => {
  const lo = Math.min(...werte, 0);
  const hi = Math.max(...werte, 0);
  const spanne = Math.max(hi - lo, minHoehe);
  return [lo - 0.15 * spanne, hi + 0.15 * spanne];
};

/** Ein Zeitpunkt im Diagramm: senkrechte Marke mit Beschriftung. */
const marke = (
  fr: ReturnType<typeof frame>,
  t: number,
  wert: number,
  beschriftung: string,
  ton: "v" | "s" | "a" | "acc" | "x" | "mute",
): string =>
  line(fr.x(t), fr.y(wert), fr.x(t), fr.y(0), ton, "dash thin") +
  dot(fr.x(t), fr.y(wert), 5, ton, "ring") +
  text(fr.x(t), fr.y(0) + 14, beschriftung, ton);

/** Die drawings of the models of this Etappe. */
export const figures: Partial<Record<ModelKind, (v: Values) => Figure>> = {
  strobo: (v) => {
    const d = stroboSequence(v.dt, v.v, v.bahn === 1);
    const X0 = 74;
    const Y0 = 180;
    const maxX = Math.max(...d.punkte.map((p) => p.x), 0.2);
    const maxY = Math.max(...d.punkte.map((p) => p.y), 0.2);
    const k = Math.min(320 / maxX, 120 / maxY);
    const px = (x: number) => X0 + x * k;
    const py = (y: number) => Y0 - y * k;
    const punkte = d.punkte.map((p) => [px(p.x), py(p.y)] as Point);
    const letzter = d.punkte[d.punkte.length - 1];
    const theta = (v.v * letzter.t) / STROBO_RADIUS;
    const dirX = d.gekruemmt ? Math.cos(theta) : 1;
    const dirY = d.gekruemmt ? Math.sin(theta) : 0;
    const achse =
      line(X0, Y0, X0 + 350, Y0, "mute") +
      line(X0, Y0, X0, Y0 - 130, "mute") +
      arrow(X0 + 350, Y0, X0 + 362, Y0, "mute") +
      arrow(X0, Y0 - 130, X0, Y0 - 142, "mute") +
      text(X0 + 364, Y0 - 10, "x", "mute") +
      text(X0 - 10, Y0 - 144, "y", "mute") +
      text(X0 + 356, Y0 + 34, "x in m", "mute", "end");
    const skala = ticks(0, maxX, 4)
      .map(
        (tv) =>
          line(px(tv), Y0, px(tv), Y0 + 5, "mute") +
          text(px(tv), Y0 + 17, fmt(tv, 1), "mute"),
      )
      .join("");
    const messung =
      span(px(d.punkte[0].x), px(letzter.x), Y0, "x") +
      text(
        (px(d.punkte[0].x) + px(letzter.x)) / 2,
        Y0 - 14,
        `Δx = ${fmt(d.strecke, 2)} m`,
        "x",
      );
    const koerper = d.punkte
      .map((p, i) =>
        dot(
          px(p.x),
          py(p.y),
          i === 0 || i === d.punkte.length - 1 ? 5 : 4,
          "v",
        ),
      )
      .join("");
    const richtung = arrow(
      px(letzter.x),
      py(letzter.y),
      px(letzter.x) + 36 * dirX,
      py(letzter.y) - 36 * dirY,
      "v",
    );
    return {
      label: `Stroboskopbild mit ${d.punkte.length} Blitzen im Abstand von ${fmt(v.dt, 3)} s; ${d.gekruemmt ? "gekrümmte" : "gerade"} Bahn, Weg zwischen erstem und letztem Bild ${fmt(d.strecke, 2)} m, Betrag der mittleren Geschwindigkeit ${fmt(d.vMittel, 2)} m/s.`,
      height: 240,
      body: achse + skala + stroke(punkte, "s") + koerper + messung + richtung,
      legend: [
        ["s", "Bahn des Körpers"],
        ["v", "Stroboskopbild und Geschwindigkeit"],
        ["x", "gemessene Ortsänderung"],
        ["mute", "Koordinatensystem"],
      ],
    };
  },

  gleichfoermig: (v) => {
    const rows = gleichfoermigTabelle(v.x0, v.v, v.tMax);
    const [y0, y1] = bereich(
      rows.map((r) => r.x),
      2,
    );
    const fr = frame({
      top: 36,
      bottom: 200,
      x1: Math.max(v.tMax, 1),
      y0,
      y1,
      xLabel: "t in s",
      yLabel: "x in m",
    });
    const linie = stroke(
      onFrame(
        fr,
        sample(0, v.tMax, 24, (t) => v.x0 + v.v * t),
      ),
      "s",
    );
    const dt = 34 / Math.max(fr.x(1) - fr.x(0), 1e-6);
    const tm = v.tMax / 2;
    const steigung =
      line(
        fr.x(tm - dt),
        fr.y(v.x0 + v.v * (tm - dt)),
        fr.x(tm + dt),
        fr.y(v.x0 + v.v * (tm + dt)),
        "v",
        "thick",
      ) +
      dot(fr.x(tm), fr.y(v.x0 + v.v * tm), 4.5, "v", "ring") +
      text(
        fr.x(tm) + 40,
        fr.y(v.x0 + v.v * tm) - 14,
        `Steigung = ${fmt(v.v, 2)} m/s`,
        "v",
      );
    return {
      label: `Zeit-Ort-Diagramm einer gleichförmigen Bewegung: Startort ${fmt(v.x0, 1)} m, Geschwindigkeit ${fmt(v.v, 1)} m/s, nach ${fmt(v.tMax, 1)} s ist der Körper bei x = ${fmt(v.x0 + v.v * v.tMax, 2)} m.`,
      height: 250,
      body: fr.axes + fr.plot(linie + steigung),
      legend: [
        ["s", "Ortslinie x(t)"],
        ["v", "Steigung = Geschwindigkeit"],
      ],
    };
  },

  beschleunigt: (v) => {
    const rows = beschleunigtTabelle(v.x0, v.v0, v.a, v.tMax);
    const [x0, x1] = bereich(
      rows.map((r) => r.x),
      2,
    );
    const [v0, v1] = bereich(
      rows.map((r) => r.v),
      2,
    );
    const [a0, a1] = bereich(
      rows.map((r) => r.a),
      1,
    );
    const fx = frame({
      top: 34,
      bottom: 128,
      x1: Math.max(v.tMax, 1),
      y0: x0,
      y1: x1,
      xLabel: "t in s",
      yLabel: "x in m",
    });
    const fv = frame({
      top: 196,
      bottom: 290,
      x1: Math.max(v.tMax, 1),
      y0: v0,
      y1: v1,
      xLabel: "t in s",
      yLabel: "v in m/s",
    });
    const fa = frame({
      top: 358,
      bottom: 452,
      x1: Math.max(v.tMax, 1),
      y0: a0,
      y1: a1,
      xLabel: "t in s",
      yLabel: "a in m/s²",
    });
    const px = sample(0, v.tMax, 30, (t) =>
      beschleunigtPosition(v.x0, v.v0, v.a, t),
    );
    const pv = sample(0, v.tMax, 30, (t) =>
      beschleunigtGeschwindigkeit(v.v0, v.a, t),
    );
    const pa = sample(0, v.tMax, 4, () => v.a);
    return {
      label: `Die drei Diagramme einer konstant beschleunigten Bewegung: x₀ = ${fmt(v.x0, 1)} m, v₀ = ${fmt(v.v0, 1)} m/s, a = ${fmt(v.a, 2)} m/s²; nach ${fmt(v.tMax, 1)} s ist der Weg ${fmt(v.x0 + v.v0 * v.tMax + 0.5 * v.a * v.tMax * v.tMax, 2)} m und die Geschwindigkeit ${fmt(v.v0 + v.a * v.tMax, 2)} m/s.`,
      height: 500,
      body:
        fx.axes +
        fx.plot(stroke(onFrame(fx, px), "s")) +
        fv.axes +
        fv.plot(stroke(onFrame(fv, pv), "v")) +
        fa.axes +
        fa.plot(stroke(onFrame(fa, pa), "a")),
      legend: [
        ["s", "Weg im t-x-Diagramm"],
        ["v", "Geschwindigkeit im t-v-Diagramm"],
        ["a", "Beschleunigung im t-a-Diagramm"],
      ],
    };
  },

  diagramm: (v) => {
    const art = v.art === 1 ? 1 : v.art === 2 ? 2 : 0;
    const punkte = diagrammPunkte(art, v.v0, v.a, v.tMax);
    const [y0, y1] = bereich(
      punkte.map((p) => p.y),
      2,
    );
    const fr = frame({
      top: 36,
      bottom: 206,
      x1: Math.max(v.tMax, 1),
      y0,
      y1,
      xLabel: "t in s",
      yLabel: art === 0 ? "x in m" : art === 1 ? "v in m/s" : "a in m/s²",
    });
    const kurve = onFrame(
      fr,
      sample(0, v.tMax, 28, (t) => diagrammWert(art, v.v0, v.a, t)),
    );
    const dt = 36 / Math.max(fr.x(1) - fr.x(0), 1e-6);
    const tm = v.tMax / 2;
    const tangentPunkte = onFrame(fr, [
      [tm - dt, diagrammWert(art, v.v0, v.a, tm - dt)],
      [tm + dt, diagrammWert(art, v.v0, v.a, tm + dt)],
    ] as Point[]);
    const steigung = diagrammSteigung(art, v.v0, v.a, tm);
    const flaeche = diagrammFlaeche(art, v.v0, v.a, v.tMax);
    let extra = "";
    if (art === 1) {
      const flaechePunkte: Point[] = [
        ...kurve,
        [fr.x(v.tMax), fr.y(0)],
        [fr.x(0), fr.y(0)],
      ];
      extra =
        area(flaechePunkte, "s") +
        line(
          fr.x(tm - dt),
          fr.y(diagrammWert(art, v.v0, v.a, tm - dt)),
          fr.x(tm + dt),
          fr.y(diagrammWert(art, v.v0, v.a, tm + dt)),
          "a",
          "thick",
        ) +
        text(
          fr.x(v.tMax / 2),
          fr.y(0) - 8,
          `Fläche = ${fmt(flaeche, 2)} m (Weg)`,
          "s",
        ) +
        text(
          fr.x(tm + dt) + 6,
          fr.y(diagrammWert(art, v.v0, v.a, tm + dt)) - 10,
          `Steigung = ${fmt(steigung, 2)} m/s²`,
          "a",
          "start",
        );
    } else if (art === 2) {
      const flaechePunkte: Point[] = [
        ...kurve,
        [fr.x(v.tMax), fr.y(0)],
        [fr.x(0), fr.y(0)],
      ];
      extra =
        area(flaechePunkte, "v") +
        text(
          fr.x(v.tMax / 2),
          fr.y(0) - 8,
          `Fläche = ${fmt(flaeche, 2)} m/s (Geschwindigkeitsänderung)`,
          "v",
        );
    } else {
      extra =
        stroke(tangentPunkte, "v", "thick") +
        dot(
          fr.x(tm),
          fr.y(diagrammWert(art, v.v0, v.a, tm)),
          4.5,
          "v",
          "ring",
        ) +
        text(
          fr.x(tm) + 40,
          fr.y(diagrammWert(art, v.v0, v.a, tm)) - 14,
          `Steigung = ${fmt(steigung, 2)} m/s`,
          "v",
        );
    }
    const ton = art === 0 ? "s" : art === 1 ? "v" : "a";
    return {
      label: `${DIAGRAMM_ARTEN[art]} einer Bewegung mit v₀ = ${fmt(v.v0, 1)} m/s und a = ${fmt(v.a, 2)} m/s²; ${art === 1 ? `die Fläche unter dem Graphen ist der Weg ${fmt(flaeche, 2)} m` : art === 2 ? `die Fläche unter dem Graphen ist die Geschwindigkeitsänderung ${fmt(flaeche, 2)} m/s` : `die Steigung im Diagramm ist die Geschwindigkeit ${fmt(steigung, 2)} m/s`}.`,
      height: 260,
      body: fr.axes + fr.plot(stroke(kurve, ton) + extra),
      legend:
        art === 0
          ? ([
              ["s", "Ortslinie x(t)"],
              ["v", "Steigung = Geschwindigkeit"],
            ] as Array<[Tone, string]>)
          : art === 1
            ? ([
                ["v", "Geschwindigkeit"],
                ["s", "Fläche = Weg"],
                ["a", "Steigung = Beschleunigung"],
              ] as Array<[Tone, string]>)
            : ([
                ["a", "Beschleunigung"],
                ["v", "Fläche = Geschwindigkeitsänderung"],
              ] as Array<[Tone, string]>),
    };
  },

  sprint: (v) => {
    const t100 = sprintTime(v.vMax, v.tAnlauf);
    const tEnd = Math.max(t100 + v.tBrems + 1, 6);
    const rows = sprintPunkte(v.vMax, v.tAnlauf, v.tBrems, tEnd);
    const [v0, v1] = bereich(
      rows.map((r) => r.v),
      2,
    );
    const [s0, s1] = bereich(
      rows.map((r) => r.s),
      5,
    );
    const [a0, a1] = bereich(
      rows.map((r) => r.a),
      1,
    );
    const fv = frame({
      top: 34,
      bottom: 128,
      x1: tEnd,
      y0: v0,
      y1: v1,
      xLabel: "t in s",
      yLabel: "v in m/s",
    });
    const fs = frame({
      top: 196,
      bottom: 290,
      x1: tEnd,
      y0: s0,
      y1: s1,
      xLabel: "t in s",
      yLabel: "s in m",
    });
    const fa = frame({
      top: 358,
      bottom: 452,
      x1: tEnd,
      y0: a0,
      y1: a1,
      xLabel: "t in s",
      yLabel: "a in m/s²",
    });
    const vMittel = sprintVmittel(v.vMax, v.tAnlauf);
    const mittelLinie =
      line(fv.x(0), fv.y(vMittel), fv.x(t100), fv.y(vMittel), "mute", "dash") +
      text(
        fv.x(t100) + 6,
        fv.y(vMittel) - 8,
        `v̄ = ${fmt(vMittel, 2)} m/s`,
        "mute",
        "start",
      );
    const zielLinie =
      line(fs.x(0), fs.y(100), fs.x(tEnd), fs.y(100), "mute", "dash") +
      text(fs.x(tEnd) - 6, fs.y(100) - 8, "100 m", "mute", "end") +
      marke(fs, t100, 100, "Zieleinlauf", "acc");
    const tAchse = marke(
      fv,
      t100,
      rows.find((r) => r.t >= t100)?.v ?? v.vMax,
      "t = " + fmt(t100, 2) + " s",
      "acc",
    );
    return {
      label: `100-m-Sprint: Anlauf in ${fmt(v.tAnlauf, 2)} s auf ${fmt(v.vMax, 2)} m/s, Zieleinlauf nach ${fmt(t100, 2)} s, mittlere Geschwindigkeit ${fmt(vMittel, 2)} m/s; die Beschleunigung ist im Anlauf positiv, beim Laufen null und beim Abbremsen negativ.`,
      height: 500,
      body:
        fv.axes +
        fv.plot(
          stroke(
            onFrame(
              fv,
              sample(0, tEnd, 40, (t) =>
                sprintV(t, v.vMax, v.tAnlauf, v.tBrems),
              ),
            ),
            "v",
          ) +
            mittelLinie +
            tAchse,
        ) +
        fs.axes +
        fs.plot(
          stroke(
            onFrame(
              fs,
              sample(0, tEnd, 40, (t) =>
                sprintS(t, v.vMax, v.tAnlauf, v.tBrems),
              ),
            ),
            "s",
          ) + zielLinie,
        ) +
        fa.axes +
        fa.plot(
          stroke(
            onFrame(
              fa,
              sample(0, tEnd, 40, (t) => {
                const dv = sprintV(
                  Math.min(t + 0.05, tEnd),
                  v.vMax,
                  v.tAnlauf,
                  v.tBrems,
                );
                const vor = sprintV(
                  Math.max(t - 0.05, 0),
                  v.vMax,
                  v.tAnlauf,
                  v.tBrems,
                );
                return (dv - vor) / 0.1;
              }),
            ),
            "a",
          ),
        ),
      legend: [
        ["v", "Geschwindigkeit"],
        ["s", "Weg"],
        ["a", "Beschleunigung"],
        ["mute", "mittlere Geschwindigkeit und 100-m-Linie"],
        ["acc", "Zieleinlauf"],
      ],
    };
  },

  begegnung: (v) => {
    const d = begegnung(v.situation, v.vA, v.dv, v.abstand);
    const tEnd = d.zeit * 1.25;
    const [x0, x1] = bereich(
      d.punkte.map((p) => Math.min(p.a, p.b)),
      5,
    );
    const [x2, x3] = bereich(
      d.punkte.map((p) => Math.max(p.a, p.b)),
      5,
    );
    const fx = frame({
      top: 34,
      bottom: 150,
      x1: tEnd,
      y0: Math.min(x0, x2),
      y1: Math.max(x1, x3),
      xLabel: "t in s",
      yLabel: "x in m",
    });
    const fv = frame({
      top: 236,
      bottom: 352,
      x1: tEnd,
      y0: Math.min(0, d.a.v, d.b.v) - 1,
      y1: Math.max(0, d.a.v, d.b.v) + 1,
      xLabel: "t in s",
      yLabel: "v in m/s",
    });
    const linieA = stroke(
      onFrame(
        fx,
        sample(0, tEnd, 20, (t) => d.a.x0 + d.a.v * t),
      ),
      "v",
    );
    const linieB = stroke(
      onFrame(
        fx,
        sample(0, tEnd, 20, (t) => d.b.x0 + d.b.v * t),
      ),
      "x",
    );
    const begegnungMarker =
      dot(fx.x(d.zeit), fx.y(d.ort), 6, "acc", "ring") +
      text(fx.x(d.zeit), fx.y(d.ort) - 16, "Begegnung", "acc");
    const vLinien =
      line(fv.x(0), fv.y(d.a.v), fv.x(tEnd), fv.y(d.a.v), "v") +
      line(fv.x(0), fv.y(d.b.v), fv.x(tEnd), fv.y(d.b.v), "x");
    return {
      label: `Zwei Fahrzeuge auf gerader Straße: Fahrzeug A mit ${fmt(d.a.v, 1)} m/s, Fahrzeug B mit ${fmt(Math.abs(d.b.v), 1)} m/s, Anfangsabstand ${fmt(v.abstand, 0)} m; Begegnung nach ${fmt(d.zeit, 2)} s bei x = ${fmt(d.ort, 1)} m.`,
      height: 410,
      body:
        fx.axes +
        fx.plot(linieA + linieB + begegnungMarker) +
        fv.axes +
        fv.plot(vLinien),
      legend: [
        ["v", "Fahrzeug A"],
        ["x", "Fahrzeug B"],
        ["acc", "Begegnung bzw. Überholvorgang"],
      ],
    };
  },

  fall: (v) => {
    const d = fallDaten(v.hoehe, v.luft === 1, v.v0);
    const [y0, y1] = bereich(
      d.rows.map((r) => r.v),
      2,
    );
    const fr = frame({
      top: 34,
      bottom: 154,
      x1: Math.max(d.tFall, 0.5),
      y0,
      y1,
      xLabel: "t in s",
      yLabel: "v in m/s",
    });
    const kurve = stroke(
      onFrame(
        fr,
        sample(0, d.tFall, 26, (t) =>
          d.mitLuft ? fallMitLuft(v.v0, t).v : fallOhneLuft(v.v0, t).v,
        ),
      ),
      "v",
    );
    const impact =
      dot(fr.x(d.tFall), fr.y(d.vImpact), 5, "acc", "ring") +
      text(fr.x(d.tFall), fr.y(d.vImpact) - 12, "Aufprall", "acc");
    const ohneLinie = d.mitLuft
      ? stroke(
          onFrame(
            fr,
            sample(0, d.tFall, 26, (t) => fallOhneLuft(v.v0, t).v),
          ),
          "mute",
          "dash",
        )
      : "";
    const bodenY = 306;
    const startY = 236;
    const scene =
      line(150, startY, 150, bodenY, "mute") +
      line(110, bodenY, 260, bodenY, "s", "thick") +
      text(266, bodenY + 4, "Boden", "s", "start") +
      text(142, startY - 6, `${fmt(v.hoehe, 1)} m`, "mute", "end") +
      `<circle cx="150" cy="${(bodenY + startY) / 2}" r="7" class="fl q-acc body osc" style="--y0:0px;--amp:35px;--half:1.4s"/>` +
      arrow(150, bodenY - 2, 150, bodenY - 34, "v");
    return {
      label: `Fall aus ${fmt(v.hoehe, 1)} m Höhe ${d.mitLuft ? "mit" : "ohne"} Luftwiderstand, Anfangsgeschwindigkeit ${fmt(v.v0, 1)} m/s; der Körper trifft nach ${fmt(d.tFall, 2)} s mit ${fmt(d.vImpact, 2)} m/s auf dem Boden auf.`,
      height: 340,
      body: fr.axes + fr.plot(kurve + ohneLinie + impact) + scene,
      legend: [
        ["v", "Geschwindigkeit"],
        ["acc", "Aufprall und fallender Körper"],
        ["s", "Boden"],
        ...(d.mitLuft ? [["mute", "ohne Luftwiderstand"]] : []),
      ] as Array<[Tone, string]>,
      motion:
        "Der Körper läuft in Zeitlupe zwischen Starthöhe und Boden hin und her.",
    };
  },

  wurf: (v) => {
    const punkte = wurfPunkte(v.v0, v.hoehe, 26);
    const ende = wurfEndvektor(v.v0, v.hoehe);
    const X0 = 70;
    const Y0 = 262;
    const maxX = Math.max(...punkte.map((p) => p.x), 1);
    const maxY = Math.max(...punkte.map((p) => p.y), 1);
    const k = Math.min(330 / maxX, 180 / maxY);
    const px = (x: number) => X0 + x * k;
    const py = (y: number) => Y0 - y * k;
    const kurve = punkte.map((p) => [px(p.x), py(p.y)] as Point);
    const boden = punkte[punkte.length - 1];
    const achse =
      line(X0, Y0, X0 + 356, Y0, "mute") +
      line(X0, Y0, X0, Y0 - 190, "mute") +
      arrow(X0 + 356, Y0, X0 + 368, Y0, "mute") +
      arrow(X0, Y0 - 190, X0, Y0 - 202, "mute") +
      text(X0 + 370, Y0 - 10, "x", "mute") +
      text(X0 - 10, Y0 - 204, "y", "mute") +
      text(X0 - 8, py(punkte[0].y) + 4, `${fmt(v.hoehe, 1)} m`, "mute", "end");
    const vektor =
      arrow(px(boden.x), py(boden.y), px(boden.x) + 52, py(boden.y) + 26, "v") +
      text(
        px(boden.x) + 58,
        py(boden.y) + 28,
        `v = ${fmt(ende.v, 1)} m/s`,
        "v",
        "start",
      );
    const beschleunigung =
      arrow(
        px(boden.x) - 26,
        py(boden.y) - 6,
        px(boden.x) - 26,
        py(boden.y) - 46,
        "a",
      ) + text(px(boden.x) - 32, py(boden.y) - 44, "a = g", "a", "end");
    const reichweite =
      span(px(0), px(boden.x), Y0 + 26, "s") +
      text(
        (px(0) + px(boden.x)) / 2,
        Y0 + 42,
        `Reichweite = ${fmt(boden.x, 2)} m`,
        "s",
      );
    return {
      label: `Waagrechter Wurf mit ${fmt(v.v0, 1)} m/s aus ${fmt(v.hoehe, 1)} m Höhe; der Körper fliegt ${fmt(wurfFallzeit(v.hoehe), 2)} s, landet nach ${fmt(boden.x, 2)} m und trifft mit ${fmt(ende.v, 1)} m/s unter dem Winkel von ${fmt(ende.winkel, 1)}° auf.`,
      height: 330,
      body:
        achse +
        stroke(kurve, "s") +
        dot(px(0), py(punkte[0].y), 5, "v") +
        dot(px(boden.x), py(boden.y), 5, "v") +
        vektor +
        beschleunigung +
        reichweite,
      legend: [
        ["s", "Bahnkurve und Reichweite"],
        ["v", "Geschwindigkeitsvektor"],
        ["a", "Beschleunigungsvektor"],
        ["mute", "Koordinatensystem"],
      ],
    };
  },

  proportional: (v) => {
    const rows = messReihe(v.a, v.streuung, v.tMax);
    const [v0, v1] = bereich(
      rows.map((r) => r.v),
      1,
    );
    const [s0, s1] = bereich(
      rows.map((r) => r.s),
      1,
    );
    const fv = frame({
      top: 34,
      bottom: 150,
      x1: Math.max(v.tMax, 1),
      y0: v0,
      y1: v1,
      xLabel: "t in s",
      yLabel: "v in m/s",
    });
    const ft = frame({
      top: 236,
      bottom: 352,
      x1: Math.max(v.tMax * v.tMax, 1),
      y0: s0,
      y1: s1,
      xLabel: "t² in s²",
      yLabel: "s in m",
    });
    const messPunkte = rows
      .map((r) => dot(fv.x(r.t), fv.y(r.v), 4.5, "v", "ring"))
      .join("");
    const idealeLinie = stroke(
      onFrame(
        fv,
        sample(0, v.tMax, 2, (t) => v.a * t),
      ),
      "acc",
      "dash",
    );
    const transformiert = rows
      .map((r) => dot(ft.x(r.t2), ft.y(r.s), 4.5, "s", "ring"))
      .join("");
    const faktor = proportionalitaetskonstante(
      rows.map((r) => ({ x: r.t2, y: r.s })),
    );
    const ausgleich = ausgleichsGerade(rows.map((r) => ({ x: r.t, y: r.v })));
    const ausgleichLinie = stroke(
      onFrame(
        fv,
        sample(
          0,
          v.tMax,
          2,
          (t) => ausgleich.abschnitt + ausgleich.steigung * t,
        ),
      ),
      "x",
    );
    const faktorLinie = stroke(
      onFrame(
        ft,
        sample(0, v.tMax * v.tMax, 2, (x) => faktor * x),
      ),
      "x",
    );
    return {
      label: `Messreihe einer gleichmäßig beschleunigten Bewegung: ${rows.length} Messpunkte, Beschleunigung ${fmt(v.a, 2)} m/s², Streuung ${fmt(v.streuung, 0)} %; die Ausgleichsgerade im t-v-Diagramm hat die Steigung ${fmt(ausgleich.steigung, 2)} m/s², die transformierte Darstellung s über t² den Proportionalitätsfaktor ${fmt(faktor, 3)} m/s².`,
      height: 410,
      body:
        fv.axes +
        fv.plot(messPunkte + idealeLinie + ausgleichLinie) +
        ft.axes +
        ft.plot(transformiert + faktorLinie),
      legend: [
        ["v", "Messwerte der Geschwindigkeit"],
        ["s", "Messwerte des Weges"],
        ["x", "Ausgleichsgerade"],
        ["acc", "ideale Gerade v = a · t"],
      ],
    };
  },
};

/** The readouts and notes of the models of this Etappe. */
export const bodies: Partial<Record<ModelKind, (v: Values) => string>> = {
  strobo: (v) => {
    const d = stroboSequence(v.dt, v.v, v.bahn === 1);
    return (
      kv(
        [
          ["Blitzabstand Δt", `${fmt(v.dt, 3)} s`],
          ["Betrag der Geschwindigkeit", `${fmt(v.v, 2)} m/s`],
          ["Ortsänderung erster zu letztem Bild", `${fmt(d.strecke, 3)} m`],
          ["Betrag der mittleren Geschwindigkeit", `${fmt(d.vMittel, 3)} m/s`],
          [
            "Betrag der momentanen Geschwindigkeit",
            `${fmt(d.vMomentan[0] ?? 0, 3)} m/s`,
          ],
        ],
        "Auswertung des Stroboskopbildes",
      ) +
      table(
        ["Bild", "t in s", "x in m", "y in m"],
        d.punkte.map((p, i) => [
          String(i + 1),
          fmt(p.t, 2),
          fmt(p.x, 3),
          fmt(p.y, 3),
        ]),
        "Abgelesene Orte aus dem Stroboskopbild",
      ) +
      note(
        d.gekruemmt
          ? "Auf der gekrümmten Bahn ist der Betrag der Geschwindigkeit überall gleich, ihre Richtung ändert sich aber. Der Betrag der mittleren Geschwindigkeit ist deshalb kleiner als der Betrag der momentanen Geschwindigkeit."
          : "Auf der geraden Bahn sind die Abstände zwischen den Punkten gleich groß, wenn die Blitze gleich lang dauern. Der Betrag der mittleren Geschwindigkeit stimmt dann mit dem Betrag der momentanen Geschwindigkeit überein.",
      )
    );
  },

  gleichfoermig: (v) => {
    const rows = gleichfoermigTabelle(v.x0, v.v, v.tMax);
    const letzter = rows[rows.length - 1];
    return (
      kv(
        [
          ["Startort x₀", `${fmt(v.x0, 1)} m`],
          ["Geschwindigkeit v", `${fmt(v.v, 2)} m/s`],
          ["Weg nach ${fmt(v.tMax, 1)} s", `${fmt(letzter.x - v.x0, 3)} m`],
          ["Ort nach ${fmt(v.tMax, 1)} s", `${fmt(letzter.x, 3)} m`],
        ],
        "Gleichförmige Bewegung",
      ) +
      note(
        "Die Gerade im t-x-Diagramm hat überall dieselbe Steigung. Diese Steigung ist die Geschwindigkeit; die mittlere Geschwindigkeit ist bei einer gleichförmigen Bewegung genauso groß wie die momentane.",
      )
    );
  },

  beschleunigt: (v) => {
    const rows = beschleunigtTabelle(v.x0, v.v0, v.a, v.tMax);
    const letzter = rows[rows.length - 1];
    return (
      kv(
        [
          ["Weg nach ${fmt(v.tMax, 1)} s", `${fmt(letzter.x - v.x0, 3)} m`],
          [
            "Geschwindigkeit nach ${fmt(v.tMax, 1)} s",
            `${fmt(letzter.v, 3)} m/s`,
          ],
          ["Beschleunigung a", `${fmt(v.a, 2)} m/s²`],
        ],
        "Konstant beschleunigte Bewegung",
      ) +
      note(
        "Die Steigung der Geraden im t-v-Diagramm ist die Beschleunigung. Aus dem Weg und der Endgeschwindigkeit lässt sich die Bewegungsgleichung zurückgewinnen.",
      )
    );
  },

  diagramm: (v) => {
    const art = v.art === 1 ? 1 : v.art === 2 ? 2 : 0;
    const flaeche = diagrammFlaeche(art, v.v0, v.a, v.tMax);
    const steigung = diagrammSteigung(art, v.v0, v.a, v.tMax / 2);
    return (
      kv(
        [
          ["Diagramm", DIAGRAMM_ARTEN[art]],
          ["Steigung", `${fmt(steigung, 3)} m/s`],
          [
            "Fläche unter dem Graphen",
            art === 1
              ? `${fmt(flaeche, 3)} m (Weg)`
              : art === 2
                ? `${fmt(flaeche, 3)} m/s (Geschwindigkeitsänderung)`
                : "keine Fläche, nur die Steigung zählt",
          ],
        ],
        "Was das Diagramm zeigt",
      ) +
      note(
        art === 0
          ? "Im Zeit-Ort-Diagramm ist die Steigung der Tangente die momentane Geschwindigkeit. Je steiler die Linie, desto größer die Geschwindigkeit."
          : art === 1
            ? "Im Zeit-Geschwindigkeits-Diagramm ist die Fläche unter dem Graphen der zurückgelegte Weg und die Steigung die Beschleunigung."
            : "Im Zeit-Beschleunigungs-Diagramm ist die Fläche unter dem Graphen die Geschwindigkeitsänderung. Eine waagerechte Linie bedeutet: konstante Beschleunigung.",
      )
    );
  },

  sprint: (v) => {
    const t100 = sprintTime(v.vMax, v.tAnlauf);
    const vMittel = sprintVmittel(v.vMax, v.tAnlauf);
    return (
      kv(
        [
          ["Anlaufzeit", `${fmt(v.tAnlauf, 2)} s`],
          ["Höchstgeschwindigkeit", `${fmt(v.vMax, 2)} m/s`],
          ["Zieleinlauf nach", `${fmt(t100, 2)} s`],
          ["mittlere Geschwindigkeit", `${fmt(vMittel, 2)} m/s`],
          ["Beschleunigung im Anlauf", `${fmt(v.vMax / v.tAnlauf, 2)} m/s²`],
        ],
        "100-m-Sprint",
      ) +
      note(
        "Die Beschleunigung ist nicht konstant: im Anlauf ist sie positiv, beim Lauf null, beim Abbremsen nach dem Zieleinlauf negativ. Die mittlere Geschwindigkeit entspricht der Höhe des Rechtecks, das dieselbe Fläche unter dem t-v-Graphen hat wie die Messkurve.",
      )
    );
  },

  begegnung: (v) => {
    const d = begegnung(v.situation, v.vA, v.dv, v.abstand);
    return (
      kv(
        [
          ["Geschwindigkeit Fahrzeug A", `${fmt(d.a.v, 2)} m/s`],
          ["Geschwindigkeit Fahrzeug B", `${fmt(Math.abs(d.b.v), 2)} m/s`],
          ["Anfangsabstand", `${fmt(v.abstand, 0)} m`],
          [
            v.situation === 1
              ? "Dauer des Überholvorgangs"
              : "Zeit bis zur Begegnung",
            `${fmt(d.zeit, 2)} s`,
          ],
          ["relativgeschwindigkeit", `${fmt(d.relativ, 2)} m/s`],
        ],
        v.situation === 1 ? "Überholvorgang" : "Begegnung",
      ) +
      note(
        v.situation === 1
          ? "Beim Überholvorgang fahren beide Fahrzeuge in dieselbe Richtung. Entscheidend ist die Relativgeschwindigkeit: nur sie verkleinert den Abstand."
          : "Bei der Begegnung fahren die Fahrzeuge aufeinander zu. Hier wirkt die Summe der beiden Geschwindigkeiten, weil sich der Abstand mit beiden verkleinert.",
      )
    );
  },

  fall: (v) => {
    const d = fallDaten(v.hoehe, v.luft === 1, v.v0);
    return (
      kv(
        [
          ["Fallhöhe", `${fmt(v.hoehe, 1)} m`],
          ["Anfangsgeschwindigkeit", `${fmt(v.v0, 2)} m/s`],
          ["Fallzeit", `${fmt(d.tFall, 3)} s`],
          ["Geschwindigkeit beim Aufprall", `${fmt(d.vImpact, 3)} m/s`],
          ["ohne Luftwiderstand: Fallzeit", `${fmt(d.tOhne, 3)} s`],
        ],
        "Fallbewegung",
      ) +
      note(
        d.mitLuft
          ? "Der Luftwiderstand bremst den Körper, die Beschleunigung wird kleiner und die Fallzeit länger. Die Geschwindigkeit nähert sich einer Grenzgeschwindigkeit."
          : "Ohne Luftwiderstand ist die Fallbeschleunigung konstant g = 9,81 m/s². Die Geschwindigkeit wächst linear, der Weg quadratisch mit der Zeit.",
      )
    );
  },

  wurf: (v) => {
    const ende = wurfEndvektor(v.v0, v.hoehe);
    return (
      kv(
        [
          ["Anfangsgeschwindigkeit", `${fmt(v.v0, 2)} m/s`],
          ["Absprunghöhe", `${fmt(v.hoehe, 2)} m`],
          ["Flugzeit", `${fmt(wurfFallzeit(v.hoehe), 3)} s`],
          ["Reichweite", `${fmt(v.v0 * wurfFallzeit(v.hoehe), 3)} m`],
          ["Aufprallgeschwindigkeit", `${fmt(ende.v, 3)} m/s`],
          ["Winkel unter der Horizontalen", `${fmt(ende.winkel, 2)}°`],
        ],
        "Waagrechter Wurf",
      ) +
      note(
        "Der waagrechte Wurf ist die Superposition zweier Bewegungen: einer gleichförmigen Bewegung in x-Richtung und einer fallenden Bewegung in y-Richtung. Die Bahnkurve ist eine Parabel.",
      )
    );
  },

  proportional: (v) => {
    const rows = messReihe(v.a, v.streuung, v.tMax);
    const ausgleich = ausgleichsGerade(rows.map((r) => ({ x: r.t, y: r.v })));
    const faktor = proportionalitaetskonstante(
      rows.map((r) => ({ x: r.t2, y: r.s })),
    );
    return (
      kv(
        [
          ["Beschleunigung a", `${fmt(v.a, 2)} m/s²`],
          ["Streuung der Messwerte", `${fmt(v.streuung, 0)} %`],
          [
            "Steigung der Ausgleichsgeraden",
            `${fmt(ausgleich.steigung, 3)} m/s²`,
          ],
          ["Proportionalitätsfaktor s über t²", `${fmt(faktor, 4)} m/s²`],
        ],
        "Auswertung der Messreihe",
      ) +
      table(
        ["t in s", "v in m/s", "s in m", "t² in s²"],
        rows.map((r) => [fmt(r.t, 2), fmt(r.v, 3), fmt(r.s, 3), fmt(r.t2, 2)]),
        "Messwerte der Reihe",
      ) +
      note(
        "Trägt man den Weg gegen t² auf, liegen die Messpunkte auf einer Geraden durch den Ursprung: der Weg ist proportional zum Quadrat der Zeit. Ohne Streuung liegen die Messpunkte exakt auf der Geraden v = a · t.",
      )
    );
  },
};

/** Fixed drawings of the lessons of this Etappe without a model lab. */
export const illustrations: Record<string, () => Figure> = {};
