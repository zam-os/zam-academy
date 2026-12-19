import { fmt } from "../exercises/format";
import type { ModelKind } from "../model/types";
import {
  centriSeries,
  centripetal,
  circular,
  curve,
  drehzahlWerte,
} from "../models/kb";
import {
  arrow,
  clamp,
  dot,
  frame,
  type Figure,
  line,
  n,
  onFrame,
  type Point,
  polar,
  rect,
  seconds,
  stroke,
  text,
  type Values,
} from "./figure-kit";
import { kv, note, table } from "./output";

/** The drawings of the models of this Etappe. */
export const figures: Partial<Record<ModelKind, (v: Values) => Figure>> = {
  circular: (v) => {
    const c = circular(v.r, v.T);
    const cx = 240,
      cy = 166;
    const R = 56 + 42 * Math.sqrt((v.r - 0.5) / 9.5);
    const rad = (v.phi * Math.PI) / 180;
    const [bx, by] = polar(cx, cy, R, v.phi);
    const [ix, iy] = polar(cx, cy, R / 2, v.phi);
    const lv = Math.min(92, 20 + 12 * Math.sqrt(c.v));
    const tx = bx - Math.sin(rad) * lv;
    const ty = by - Math.cos(rad) * lv;
    const li = lv / 2;
    const tix = ix - Math.sin(rad) * li;
    const tiy = iy - Math.cos(rad) * li;
    return {
      label: `Kreisbahn von oben mit Radius ${fmt(v.r)} m und Umlaufdauer ${fmt(v.T)} s. Der äußere Körper sitzt bei ${fmt(v.phi)}° und bewegt sich mit ${fmt(c.v)} m/s. Der innere Punkt hat dieselbe Winkelgeschwindigkeit, aber nur die halbe Bahngeschwindigkeit.`,
      height: 300,
      body:
        `<circle cx="${cx}" cy="${cy}" r="${n(R)}" class="ln q-mute dash thin"/>` +
        `<g class="spin" style="--turn:${seconds(clamp(v.T, 0.5, 12))};transform-origin:${cx}px ${cy}px">` +
        line(cx, cy, bx, by, "s") +
        line(cx, cy, ix, iy, "s", "thin") +
        arrow(bx, by, tx, ty, "v") +
        arrow(ix, iy, tix, tiy, "x") +
        dot(bx, by, 8, "acc", "body") +
        dot(ix, iy, 6, "x", "body") +
        text(
          tx - Math.sin(rad) * 12,
          ty - Math.cos(rad) * 12 + 5,
          "v",
          "v",
          "middle",
          "still",
        ) +
        text(
          tix - Math.sin(rad) * 12,
          tiy - Math.cos(rad) * 12 + 5,
          "v",
          "x",
          "middle",
          "still",
        ) +
        text(
          (cx + bx) / 2 - Math.sin(rad) * 13,
          (cy + by) / 2 - Math.cos(rad) * 13 + 5,
          "r",
          "s",
          "middle",
          "still",
        ) +
        `</g>` +
        dot(cx, cy, 3.5, "ink") +
        text(cx - 10, cy + 18, "M", "ink"),
      legend: [
        ["s", "Bahnradius r"],
        ["v", "Bahngeschwindigkeit v am äußeren Punkt"],
        ["x", "Punkt auf halbem Radius: halbe Bahngeschwindigkeit"],
      ],
      motion: "Ein Umlauf dauert so lange wie die eingestellte Umlaufdauer.",
    };
  },
  centripetal: (v) => {
    const c = centripetal(v.m, v.v, v.r);
    const cx = 240,
      cy = 168;
    const R = 60 + 40 * Math.sqrt((v.r - 0.5) / 4.5);
    const theta = 40;
    const rad = (theta * Math.PI) / 180;
    const [bx, by] = polar(cx, cy, R, theta);
    const lv = Math.min(78, 16 + 9 * v.v);
    const tx = bx - Math.sin(rad) * lv;
    const ty = by - Math.cos(rad) * lv;
    const lf = Math.min(R - 14, 18 + 7 * c.f);
    const fx = bx - Math.cos(rad) * lf;
    const fy = by + Math.sin(rad) * lf;
    const la = lf * 0.55;
    const ax = bx - Math.cos(rad) * la;
    const ay = by + Math.sin(rad) * la;
    return {
      label: `Kreisbahn von oben: Körper mit ${fmt(v.m)} kg auf einer Bahn mit Radius ${fmt(v.r)} m und Bahngeschwindigkeit ${fmt(v.v)} m/s. Die Zentripetalkraft ${fmt(c.f)} N und die Zentripetalbeschleunigung ${fmt(c.a)} m/s² zeigen zum Mittelpunkt, die Bahngeschwindigkeit liegt tangential zur Bahn.`,
      height: 300,
      body:
        `<circle cx="${cx}" cy="${cy}" r="${n(R)}" class="ln q-mute dash thin"/>` +
        `<g class="spin" style="--turn:${seconds(clamp((2 * Math.PI * v.r) / v.v, 1, 16))};transform-origin:${cx}px ${cy}px">` +
        line(cx, cy, bx, by, "mute", "thin") +
        arrow(bx, by, tx, ty, "v") +
        arrow(bx, by, fx, fy, "f") +
        arrow(bx, by, ax, ay, "a") +
        dot(bx, by, 8 + 5 * v.m, "acc", "body") +
        text(
          tx - Math.sin(rad) * 13,
          ty - Math.cos(rad) * 13 + 5,
          "v",
          "v",
          "middle",
          "still",
        ) +
        text(
          (bx + fx) / 2 + Math.sin(rad) * 16,
          (by + fy) / 2 + Math.cos(rad) * 16 + 5,
          "F_Z",
          "f",
          "middle",
          "still",
        ) +
        text(
          (bx + ax) / 2 - Math.sin(rad) * 16,
          (by + ay) / 2 - Math.cos(rad) * 16 + 5,
          "a_Z",
          "a",
          "middle",
          "still",
        ) +
        `</g>` +
        dot(cx, cy, 3.5, "ink") +
        text(cx - 10, cy + 18, "M", "ink"),
      legend: [
        ["v", "Bahngeschwindigkeit v, tangential zur Bahn"],
        ["f", "Zentripetalkraft F_Z, zum Mittelpunkt"],
        ["a", "Zentripetalbeschleunigung a_Z, zum Mittelpunkt"],
      ],
      motion:
        "Die Kraft zeigt in jedem Moment zur Mitte, die Geschwindigkeit bleibt tangential.",
    };
  },
  centriexp: (v) => {
    const rows = centriSeries(v.vary, v.noise);
    const which = Math.round(v.vary);
    const xLabel =
      which === 0
        ? "Masse m in kg"
        : which === 1
          ? "Radius r in m"
          : "Winkelgeschwindigkeit ω² in 1/s²";
    const maxX = Math.max(...rows.map((row) => row.plotX));
    const slope = rows[0].ideal / rows[0].plotX;
    const peak = Math.max(...rows.map((row) => row.f), slope * maxX);
    const fr = frame({
      top: 34,
      bottom: 204,
      x0: 0,
      x1: maxX,
      y0: 0,
      y1: peak * 1.15,
      xLabel,
      yLabel: "Radialkraft F in N",
      digits: 2,
    });
    const ideal: Point[] = [
      [0, 0],
      [maxX, slope * maxX],
    ];
    const points: Point[] = rows.map((row) => [row.plotX, row.f]);
    return {
      label: `Nachgebildete Messreihe zu F_Z = m · ω² · r: ${xLabel} auf der waagerechten Achse, Radialkraft in Newton auf der senkrechten Achse. Die Messpunkte liegen nahe an einer Geraden durch den Ursprung mit der Steigung ${fmt(slope, 3)}.`,
      height: 260,
      body:
        fr.axes +
        fr.plot(
          stroke(onFrame(fr, ideal), "mute", "thin") +
            onFrame(fr, points)
              .map(([px, py]) => dot(px, py, 5, "acc", "body"))
              .join(""),
        ),
      legend: [
        ["acc", "nachgebildete Messwerte"],
        ["mute", "Gerade durch den Ursprung: F = m · ω² · r"],
      ],
    };
  },
  curve: (v) => {
    const c = curve(v.m, v.v, v.r, v.mu);
    const cx = 240,
      cy = 158;
    const R = 92;
    const [bx, by] = polar(cx, cy, R, 0);
    const lv = Math.min(64, 16 + 0.5 * v.v);
    const scale = c.max > 0 ? 70 / c.max : 0;
    const lf = Math.min(R - 8, c.need * scale);
    return {
      label: `Kurvenfahrt von oben: Fahrzeug mit ${fmt(v.m)} kg bei ${fmt(v.v)} km/h auf einer Kurve mit Radius ${fmt(v.r)} m und Haftbeiwert ${fmt(v.mu)}. Nötig sind ${fmt(c.need)} N, möglich sind ${fmt(c.max)} N. ${c.safe ? "Die Reifen halten." : "Die Reifen rutschen."}`,
      height: 280,
      body:
        `<circle cx="${cx}" cy="${cy}" r="${n(R)}" class="ln q-mute dash thin"/>` +
        line(bx, by, bx - 70, by, "mute", "thin dash") +
        arrow(bx, by, bx, by - lv, "v") +
        arrow(bx, by, bx - lf, by, "f") +
        rect(bx - 10, by - 17, 20, 34, "acc", "body") +
        text(bx + 2, by - lv - 10, "v", "v", "middle", "still") +
        text(bx - lf / 2, by + 20, "F_Z", "f", "middle", "still") +
        text(bx - 70, by - 12, "F_R,max", "mute", "middle", "still") +
        text(
          cx,
          32,
          c.safe ? "Hält: Haftkraft reicht" : "Rutscht: Haftkraft reicht nicht",
          c.safe ? "ok" : "bad",
        ) +
        dot(cx, cy, 3.5, "ink") +
        text(cx + 8, cy + 16, "M", "ink"),
      legend: [
        ["v", "Bahngeschwindigkeit v, tangential zur Bahn"],
        ["f", "nötige Zentripetalkraft F_Z = m · v² / r"],
        ["mute", "größtmögliche Haftkraft μ · m · g"],
      ],
    };
  },
  drehzahl: (v) => {
    const d = drehzahlWerte(v.n, v.r, v.m);
    const cx = 240,
      cy = 160;
    const R = 58 + 46 * Math.sqrt((v.r - 0.05) / 0.55);
    const theta = 30;
    const rad = (theta * Math.PI) / 180;
    const [bx, by] = polar(cx, cy, R, theta);
    const lv = Math.min(70, 16 + 0.7 * d.v);
    const tx = bx - Math.sin(rad) * lv;
    const ty = by - Math.cos(rad) * lv;
    const lf = Math.min(R - 10, 20 + 12 * Math.log10(1 + d.f));
    const fx = bx - Math.cos(rad) * lf;
    const fy = by + Math.sin(rad) * lf;
    const over = v.n > v.nmax;
    return {
      label: `Rotierender Teil mit ${fmt(v.m)} kg im Abstand von ${fmt(v.r)} m zur Achse bei ${fmt(v.n)} 1/min. Die Winkelgeschwindigkeit beträgt ${fmt(d.omega)} 1/s, die Aufhängung muss ${fmt(d.f)} N aufnehmen. ${over ? "Die Drehzahl liegt über der Höchstdrehzahl von " + fmt(v.nmax) + " 1/min." : "Die Drehzahl liegt unter der Höchstdrehzahl von " + fmt(v.nmax) + " 1/min."}`,
      height: 300,
      body:
        `<circle cx="${cx}" cy="${cy}" r="${n(R)}" class="fl q-mute soft"/>` +
        `<circle cx="${cx}" cy="${cy}" r="${n(R)}" class="ln q-mute thin"/>` +
        `<g class="spin" style="--turn:${seconds(clamp(60 / v.n, 0.5, 20))};transform-origin:${cx}px ${cy}px">` +
        line(cx, cy, bx, by, "s") +
        arrow(bx, by, tx, ty, "v") +
        arrow(bx, by, fx, fy, "f") +
        dot(bx, by, 8, "acc", "body") +
        text(
          tx - Math.sin(rad) * 12,
          ty - Math.cos(rad) * 12 + 5,
          "v",
          "v",
          "middle",
          "still",
        ) +
        text(
          (bx + fx) / 2 + Math.sin(rad) * 16,
          (by + fy) / 2 + Math.cos(rad) * 16 + 5,
          "F_Z",
          "f",
          "middle",
          "still",
        ) +
        text(
          (cx + bx) / 2 - Math.sin(rad) * 14,
          (cy + by) / 2 - Math.cos(rad) * 14 + 5,
          "r",
          "s",
          "middle",
          "still",
        ) +
        `</g>` +
        dot(cx, cy, 3.5, "ink") +
        text(cx - 10, cy + 18, "M", "ink") +
        text(
          cx,
          30,
          over ? "Drehzahl über der Höchstdrehzahl" : "Drehzahl zulässig",
          over ? "bad" : "ok",
        ),
      legend: [
        ["v", "Bahngeschwindigkeit v am Rand"],
        ["f", "Kraft F_Z = m · ω² · r, die die Aufhängung aufnimmt"],
        ["s", "Radius r des rotierenden Teils"],
      ],
      motion:
        "Ein Umlauf dauert 60 / n Sekunden; die Belastung wächst mit dem Quadrat der Drehzahl.",
    };
  },
};

/** The readouts and notes of the models of this Etappe. */
export const bodies: Partial<Record<ModelKind, (v: Values) => string>> = {
  circular: (v) => {
    const c = circular(v.r, v.T);
    return (
      kv(
        [
          ["Umlaufdauer T", `${fmt(v.T)} s`],
          ["Frequenz f", `${fmt(c.f)} Hz`],
          ["Winkelgeschwindigkeit ω", `${fmt(c.omega)} 1/s`],
          ["Bahnradius r", `${fmt(v.r)} m`],
          ["Bahngeschwindigkeit v außen", `${fmt(c.v)} m/s`],
          ["Bahngeschwindigkeit v auf halbem Radius", `${fmt(c.v / 2)} m/s`],
          [
            "Drehwinkel φ",
            `${fmt(v.phi)}° = ${fmt((v.phi * Math.PI) / 180)} rad`,
          ],
        ],
        "Kreisbewegung mit konstanter Winkelgeschwindigkeit",
      ) +
      note(
        "Alle Punkte der Scheibe überstreichen in gleicher Zeit denselben Winkel, sie haben also dieselbe Winkelgeschwindigkeit ω. Die Bahngeschwindigkeit wächst mit dem Abstand von der Achse: v = ω · r. Ihre Richtung ist immer tangential zur Bahn, deshalb ist auch die gleichförmige Kreisbewegung eine beschleunigte Bewegung.",
      )
    );
  },
  centripetal: (v) => {
    const c = centripetal(v.m, v.v, v.r);
    return (
      kv(
        [
          ["Winkelgeschwindigkeit ω", `${fmt(c.omega)} 1/s`],
          ["Zentripetalbeschleunigung a_Z", `${fmt(c.a)} m/s²`],
          ["Zentripetalkraft F_Z", `${fmt(c.f)} N`],
          [
            "a_Z in Vielfachen der Erdbeschleunigung",
            `${fmt(c.a / 9.81)}-fach`,
          ],
        ],
        "Kreisbewegung mit Zentripetalkraft",
      ) +
      note(
        "F_Z = m · v² / r = m · ω² · r zeigt immer zum Mittelpunkt. Welche Kraft wirkt, hängt von der Situation ab: Schnur, Seil, Haftkraft, Gewichtskraft oder Gravitation. Die Zentrifugalkraft ist eine Scheinkraft im mitbewegten Bezugssystem und keine zusätzliche Kraft.",
      )
    );
  },
  centriexp: (v) => {
    const rows = centriSeries(v.vary, v.noise);
    const which = Math.round(v.vary);
    const unit = which === 0 ? "kg" : which === 1 ? "m" : "1/s";
    const quotientHead =
      which === 0
        ? "F / m in N/kg"
        : which === 1
          ? "F / r in N/m"
          : "F / ω² in kg · m";
    return (
      table(
        [
          "Variierte Größe",
          "r in m",
          "ω in 1/s",
          "a_Z in m/s²",
          "F in N",
          quotientHead,
        ],
        rows.map((row) => [
          `${fmt(row.x)} ${unit}`,
          row.r,
          row.omega,
          row.a,
          row.f,
          row.quotient,
        ]),
        "Nachgebildete Messreihe: die Messung selbst gehört in den Unterricht",
      ) +
      note(
        "Die Messwerte sind nachgebildet; gemessen wird im Unterricht. Variiert wird immer nur eine Größe, die anderen bleiben fest. Der Quotient in der letzten Spalte bleibt trotz der Streuung nahezu gleich: Das ist das Kennzeichen der direkten Proportionalität. Trage F über ω², F über r oder F über m auf, dann liegt jede Messreihe nahe an einer Geraden durch den Ursprung.",
      )
    );
  },
  curve: (v) => {
    const c = curve(v.m, v.v, v.r, v.mu);
    return (
      kv(
        [
          ["Geschwindigkeit v", `${fmt(v.v)} km/h = ${fmt(c.v)} m/s`],
          ["Kurvenradius r", `${fmt(v.r)} m`],
          ["Haftbeiwert μ", `${fmt(v.mu)}`],
          ["nötige Zentripetalkraft F_Z", `${fmt(c.need)} N`],
          ["größtmögliche Haftkraft μ · m · g", `${fmt(c.max)} N`],
          ["maximale Geschwindigkeit v_max", `${fmt(c.vMaxKmh)} km/h`],
          ["Ergebnis", c.safe ? "Die Reifen halten" : "Die Reifen rutschen"],
        ],
        "Kurvenfahrt und Haftkraft",
      ) +
      note(
        "Die Masse kürzt sich aus F_Z = m · v² / r und F_R,max = μ · m · g heraus: Ob ein Fahrzeug rutscht, hängt nur von der Geschwindigkeit, dem Kurvenradius und dem Haftbeiwert ab. Der Haftbeiwert hängt vom Zustand der Fahrbahn ab: trocken, nass, mit Laub oder im Winter.",
      )
    );
  },
  drehzahl: (v) => {
    const d = drehzahlWerte(v.n, v.r, v.m);
    const over = v.n > v.nmax;
    return (
      kv(
        [
          ["Drehzahl n", `${fmt(v.n)} 1/min`],
          ["zulässige Höchstdrehzahl", `${fmt(v.nmax)} 1/min`],
          ["Winkelgeschwindigkeit ω", `${fmt(d.omega)} 1/s`],
          ["Bahngeschwindigkeit am Rand", `${fmt(d.v)} m/s`],
          ["Radialbeschleunigung a_Z", `${fmt(d.a)} m/s²`],
          ["Kraft auf die Aufhängung F_Z", `${fmt(d.f)} N`],
          [
            "Zustand",
            over ? "Drehzahl über der Höchstdrehzahl" : "Drehzahl zulässig",
          ],
        ],
        "Belastung eines rotierenden Teils",
      ) +
      note(
        "F_Z = m · ω² · r: Die Belastung wächst mit dem Quadrat der Drehzahl, mit dem Radius und mit der Masse. Deshalb ist eine Höchstdrehzahl aus der Festigkeit des Bauteils abgeleitet und keine Willkür. Die Fliehkraft ist keine zusätzliche Kraft, sondern die nach außen gerichtete Belastung durch die Trägheit des Teils.",
      )
    );
  },
};

/** Fixed drawings of the lessons of this Etappe without a model lab. */
export const illustrations: Record<string, () => Figure> = {};
