import { fmt } from "../exercises/format";
import type { Lesson, ModelKind } from "../model/types";
import {
  braking,
  collectorCurrent,
  collision,
  diodeCurrent,
  fallTime,
  induction,
  LABS,
  modelReady,
  modelValues,
  type ModelState,
  motion,
  remaining,
  throwing,
  transformer,
  type Values,
} from "../models";
import { esc } from "../workshop";
import { chart, fieldDiagram, flow, type Point, samples } from "./figures";

export { applyScenario, initialModelState, type ModelState } from "../models";

const value = (n: number, unit: string, digits = 3) =>
  `${fmt(n, digits)} ${unit}`;
function readings(rows: [label: string, reading: string][]): string {
  return `<div class="readouts"><dl>${rows
    .map(
      ([label, reading]) =>
        `<div><dt>${esc(label)}</dt><dd>${esc(reading)}</dd></div>`,
    )
    .join("")}</dl></div>`;
}

export function renderModelOutput(kind: ModelKind, v: Values): string {
  let picture: string;
  let rows: [string, string][];
  switch (kind) {
    case "field": {
      picture = fieldDiagram(v.source, v.flip);
      rows = [
        ["Außen", "Von N nach S"],
        ["Innen", "Von S nach N"],
        ["Kompass", "Tangente an die Feldlinie"],
      ];
      break;
    }
    case "motor": {
      const phi = (v.angle * Math.PI) / 180;
      const x = Math.cos(phi),
        y = Math.sin(phi);
      const force = v.commutator && x < 0 ? -1 : 1;
      const torque = Math.abs(x) < 1e-10 ? 0 : force * x;
      picture = chart(
        "Spule und Leiterkräfte",
        "waagrecht",
        "senkrecht",
        [-2, 2],
        [-2, 2],
        [
          {
            label: "Spule im Querschnitt",
            points: [
              [-x, -y],
              [x, y],
            ],
            dots: true,
          },
          {
            label: "Kräfte an den Leitern",
            points: [
              [x, y],
              [x, y + force * 0.65],
            ],
            arrow: true,
          },
          {
            label: "Kraft am zweiten Leiter",
            points: [
              [-x, -y],
              [-x, -y - force * 0.65],
            ],
            arrow: true,
          },
        ],
        `B zeigt nach rechts. ${torque ? "Das Kräftepaar hat einen Hebelarm." : "Die Kräfte verlaufen durch die Achse."}`,
      );
      rows = [
        [
          "Technischer Strom am ersten Leiter",
          force > 0 ? "Aus der Ebene ⊙" : "In die Ebene ⊗",
        ],
        ["Relatives Drehmoment", fmt(torque)],
        ["Lage", torque === 0 ? "Totlage" : "Hebelarm vorhanden"],
      ];
      break;
    }
    case "induction": {
      const u = induction(v.turns, v.speed, v.direction);
      picture = chart(
        "Ausschlag beim Vorbeibewegen",
        "Zeit (Modell)",
        "Spannung in V",
        [0, 2],
        [-2, 2],
        [
          {
            label: "Induktionsspannung",
            points: samples(0, 2, (t) => u * Math.exp(-10 * (t - 1) ** 2), 24),
          },
        ],
        `Spitzenwert ${value(u, "V")}.`,
      );
      rows = [
        ["Spitzenwert mit Polung", value(u, "V")],
        ["Bewegungsrichtung", v.direction ? "Heraus" : "Hinein"],
      ];
      break;
    }
    case "generator":
      picture = chart(
        "Flussänderung und Wechselspannung",
        "Zeit in s",
        "Normierte Werte",
        [0, 2],
        [-2, 2],
        [
          {
            label: "Magnetischer Fluss",
            points: samples(
              0,
              2,
              (t) => Math.cos(2 * Math.PI * v.frequency * t),
              80,
            ),
          },
          {
            label: "Induktionsspannung",
            points: samples(
              0,
              2,
              (t) => v.frequency * Math.sin(2 * Math.PI * v.frequency * t),
              80,
            ),
          },
        ],
        "Bei maximalem Fluss ist die Spannung momentan null.",
      );
      rows = [
        ["Induktionsspannung · Spitzenbetrag", fmt(v.frequency)],
        [
          "Periodendauer",
          v.frequency ? value(1 / v.frequency, "s") : "Keine Drehung",
        ],
      ];
      break;
    case "transformer": {
      const { u2, i1 } = transformer(12, 400, v.n2, v.i2);
      picture = flow(
        "Ideale Übersetzung",
        [
          "Primärspule · 400 Windungen",
          "Gemeinsamer magnetischer Fluss",
          `Sekundärspule · ${fmt(v.n2)} Windungen`,
        ],
        "Wechselspannung und gemeinsamer Kern",
      );
      rows = [
        ["Spannung primär → sekundär", `12 V → ${value(u2, "V")}`],
        ["Strom primär → sekundär", `${value(i1, "A")} → ${value(v.i2, "A")}`],
        ["Leistung auf beiden Seiten", value(u2 * v.i2, "W")],
      ];
      break;
    }
    case "vectors": {
      const total = 3 + v.px;
      picture = chart(
        "Impulspfeile addieren",
        "pₓ in kg·m/s",
        "pᵧ in kg·m/s",
        [-8, 8],
        [-8, 8],
        [
          {
            label: "Erster Impuls",
            points: [
              [0, 0],
              [3, 0],
            ],
            arrow: true,
          },
          {
            label: "Zweiter Impuls",
            points: [
              [3, 0],
              [total, v.py],
            ],
            arrow: true,
          },
          {
            label: "Gesamtimpuls",
            points: [
              [0, 0],
              [total, v.py],
            ],
            arrow: true,
          },
        ],
        `Die Summe ist (${fmt(total)}; ${fmt(v.py)}) kg·m/s.`,
      );
      rows = [
        ["Summe (x; y)", `(${fmt(total)}; ${fmt(v.py)}) kg·m/s`],
        ["Betrag", value(Math.hypot(total, v.py), "kg·m/s")],
      ];
      break;
    }
    case "collision": {
      const result = collision(2, v.mass, 3, v.v2, Boolean(v.elastic));
      const speeds = (first: number, second: number) =>
        `A: ${value(first, "m/s")} · B: ${value(second, "m/s")}`;
      picture = flow(
        "Geschwindigkeiten der Wagen",
        [
          speeds(3, v.v2),
          v.elastic ? "Elastischer Stoß" : "Wagen koppeln",
          speeds(result.u1, result.u2),
        ],
        "Vor dem Stoß, Stoßart, nach dem Stoß",
      );
      rows = [
        [
          "Gesamtimpuls vorher → nachher",
          `${value(result.p, "kg·m/s")} → ${value(result.after, "kg·m/s")}`,
        ],
        [
          "Bewegungsenergie vorher → nachher",
          `${value(result.e, "J")} → ${value(result.eAfter, "J")}`,
        ],
      ];
      break;
    }
    case "interaction":
      picture = flow(
        "Horizontale Wechselwirkung",
        [
          `A · 50 kg · ← ${value(v.f, "N")}`,
          "Kontakt",
          `B · ${value(v.m, "kg")} · ${value(v.f, "N")} →`,
        ],
        "Zwei gleich große Kräfte an verschiedenen Körpern in entgegengesetzte Richtungen",
        false,
      );
      rows = [
        ["Beschleunigung A", value(-v.f / 50, "m/s²")],
        ["Beschleunigung B", value(v.f / v.m, "m/s²")],
      ];
      break;
    case "motion": {
      const position = motion(v.v0, v.a, v.t);
      const xs = samples(0, 4, (t) => motion(v.v0, v.a, t).x);
      const vs = samples(0, 4, (t) => motion(v.v0, v.a, t).v);
      const domain = (pts: Point[]): [number, number] => {
        const numbers = pts.map((p) => p[1]);
        return [
          Math.min(-1, Math.floor(Math.min(...numbers))),
          Math.max(1, Math.ceil(Math.max(...numbers))),
        ];
      };
      picture =
        chart(
          "Ort über der Zeit",
          "t in s",
          "x in m",
          [0, 4],
          domain(xs),
          [
            { label: "Ort", points: xs },
            { label: "Messzeitpunkt", points: [[v.t, position.x]] },
          ],
          `Am markierten Zeitpunkt ist x = ${value(position.x, "m")}.`,
        ) +
        chart(
          "Geschwindigkeit über der Zeit",
          "t in s",
          "v in m/s",
          [0, 4],
          domain(vs),
          [
            { label: "Geschwindigkeit", points: vs },
            { label: "Messzeitpunkt", points: [[v.t, position.v]] },
          ],
          `Am markierten Zeitpunkt ist v = ${value(position.v, "m/s")}.`,
        );
      rows = [
        ["Ort bei t", value(position.x, "m")],
        ["Geschwindigkeit bei t", value(position.v, "m/s")],
        ["Beschleunigung", value(v.a, "m/s²")],
      ];
      break;
    }
    case "throw": {
      const time = fallTime(v.height),
        atLanding = throwing(v.speed, time);
      const points: Point[] = Array.from({ length: 7 }, (_, i) => {
        const { x, y } = throwing(v.speed, (time * i) / 6);
        return [x, y];
      });
      picture = chart(
        "Flugbahn mit sechs gleichen Zeitabständen",
        "x in m",
        "y nach unten in m",
        [0, 4.5],
        [0, 2.5],
        [{ label: "Ballposition", points, dots: true }],
        `Der Ball landet nach ${value(time, "s")} und ${value(atLanding.x, "m")} horizontaler Strecke.`,
        true,
      );
      rows = [
        ["Fallzeit", value(time, "s")],
        ["Reichweite", value(atLanding.x, "m")],
        [
          "Geschwindigkeit beim Auftreffen (x; y)",
          `(${fmt(atLanding.vx)}; ${fmt(atLanding.vy)}) m/s`,
        ],
      ];
      break;
    }
    case "braking": {
      const r = braking(v.speed / 3.6, v.reaction, v.a);
      const total = r.reactionDistance + r.brakingDistance;
      picture = `<figure class="physics-figure"><figcaption>Anteile am aktuellen Anhalteweg</figcaption><div class="stacked-distance" role="img" aria-label="Reaktionsweg ${value(r.reactionDistance, "m")}, Bremsweg ${value(r.brakingDistance, "m")}"><span style="width:${(100 * r.reactionDistance) / total}%"></span><span style="width:${(100 * r.brakingDistance) / total}%"></span></div><ul class="figure-key"><li><span class="color-0"></span>Reaktionsweg</li><li><span class="color-1"></span>Bremsweg</li></ul></figure>`;
      rows = [
        ["Reaktionsweg", value(r.reactionDistance, "m")],
        ["Bremsweg", value(r.brakingDistance, "m")],
        ["Anhalteweg", value(total, "m")],
      ];
      break;
    }
    case "shield": {
      const net = [
        [120, 4, 0, 0],
        [120, 112, 22, 5],
        [120, 119, 115, 49],
      ][v.radiation][v.material];
      picture = flow(
        "Geometrie der Modellmessung",
        [
          `${["α", "β⁻", "γ"][v.radiation]}-Quelle`,
          ["Luft", "Papier", "Kunststoff", "Dichtes Material"][v.material],
          "Zählrohr",
        ],
        "Quelle, Material, Detektor",
      );
      rows = [
        ["Hintergrund", "15 Impulse/min"],
        ["Bruttozählrate", value(net + 15, "Impulse/min")],
        ["Nettozählrate", value(net, "Impulse/min")],
      ];
      break;
    }
    case "decay": {
      const stages = [
        ["²²⁶₈₈Ra", "α-Teilchen abgegeben", "²²²₈₆Rn + ⁴₂He"],
        ["¹⁴₆C · ein Neutron (udd)", "d → u", "¹⁴₇N + Elektron + Antineutrino"],
        [
          "Angeregter Kern",
          "γ-Photon abgegeben",
          "Gleicher Kern bei geringerer Energie",
        ],
      ];
      picture = flow(
        "Kern vor und nach dem Übergang",
        stages[v.type],
        "Ausgangskern, Übergang, Produkte",
      );
      rows = [
        ["Änderung der Massenzahl ΔA", v.type === 0 ? "−4" : "0"],
        ["Änderung der Ordnungszahl ΔZ", ["−2", "+1", "0"][v.type]],
      ];
      break;
    }
    case "halfLife": {
      const activity = remaining(100, v.half, v.time);
      picture = chart(
        "Zerfallskurve",
        "t in min",
        "Rest in %",
        [0, 24],
        [0, 100],
        [
          {
            label: "Erwarteter Rest",
            points: samples(0, 24, (t) => remaining(100, v.half, t)),
          },
          { label: "Ablesepunkt", points: [[v.time, activity]] },
        ],
        `Bei ${value(v.time, "min")} bleiben ${value(activity, "%")}.`,
      );
      rows = [
        ["Erwarteter Rest", value(activity, "%")],
        ["Seit Start vergangene Halbwertszeiten", fmt(v.time / v.half, 2)],
      ];
      break;
    }
    case "reactor":
      picture = v.off
        ? flow(
            "Wärme nach der Abschaltung",
            ["Zerfallsprodukte", "Restwärme", "Kühlung"],
            "Kettenreaktion unterbrochen; Wärmeabfuhr weiterhin nötig.",
          )
        : flow(
            "Energie im Leistungsbetrieb",
            ["Spaltung", "Wärme", "Turbine", "Generator"],
            "Energiepfad von den Spaltprodukten zum Generator.",
          );
      rows = [
        ["Kettenreaktion", v.off ? "Unterbrochen" : "Stationär geregelt"],
        ["Wärmeabfuhr", "Weiter nötig"],
      ];
      break;
    case "diode": {
      const current = diodeCurrent(v.u);
      picture = chart(
        "U-I-Kennlinie der Modell-Diode",
        "U in V",
        "I in mA",
        [-0.5, 0.75],
        [-2, 25],
        [
          { label: "Kennlinie", points: samples(-0.5, 0.75, diodeCurrent, 50) },
          { label: "Arbeitspunkt", points: [[v.u, current]] },
        ],
        `Am Arbeitspunkt: ${value(v.u, "V")} und ${value(current, "mA")}.`,
      );
      rows = [
        ["Spannung U", value(v.u, "V")],
        ["Strom I", value(current, "mA")],
      ];
      break;
    }
    case "transistor": {
      const current = collectorCurrent(v.base, v.limit);
      picture = chart(
        "Kollektorstrom bei verändertem Basisstrom",
        "I_B in mA",
        "I_C in mA",
        [0, 0.2],
        [0, 12],
        [
          {
            label: "Modellkennlinie",
            points: [
              [0, 0],
              [v.limit / 100, v.limit],
              [0.2, v.limit],
            ],
          },
          { label: "Arbeitspunkt", points: [[v.base, current]] },
        ],
        `Am Arbeitspunkt fließen ${value(current, "mA")} im Lastkreis.`,
      );
      rows = [
        ["Kollektorstrom", value(current, "mA")],
        [
          "Zustand",
          !v.base
            ? "Sperre"
            : v.base * 100 >= v.limit
              ? "Sättigung"
              : "Aktiver Bereich",
        ],
      ];
      break;
    }
    case "eddy": {
      const k = 0.1 + (v.magnet ? (v.slit ? 0.04 : 0.12) : 0);
      picture = chart(
        "Zwei Drehzahlkurven im Vergleich",
        "t in s",
        "Drehzahl in U/min",
        [0, 12],
        [0, 120],
        [
          {
            label: "Kontrolllauf ohne Magnet",
            points: samples(0, 12, (t) => 120 * Math.exp(-0.1 * t)),
          },
          {
            label: "Gewählter Modellaufbau",
            points: samples(0, 12, (t) => 120 * Math.exp(-k * t)),
          },
        ],
        `Die Drehzahl halbiert sich im gewählten Aufbau nach ${value(Math.log(2) / k, "s")}.`,
      );
      rows = [
        ["Zeit bis halbe Drehzahl", value(Math.log(2) / k, "s")],
        [
          "Modellaufbau",
          v.magnet
            ? v.slit
              ? "Geschlitzte Scheibe mit Magnet"
              : "Durchgehende Scheibe mit Magnet"
            : "Ohne Magnet",
        ],
      ];
      break;
    }
  }
  return `<div class="model-output">${picture}${readings(rows)}</div>`;
}

export function controlValue(
  kind: ModelKind,
  key: string,
  amount: number,
): string {
  const unit = LABS[kind].controls.find((control) => control.key === key)?.unit;
  return unit ? value(amount, unit, 2) : fmt(amount);
}

export function renderModel(
  lesson: Lesson,
  seen: string[],
  state: ModelState,
): string {
  const kind = lesson.model!;
  const lab = LABS[kind];
  const values = modelValues(kind, state);
  return `<section class="panel exploration"><div class="panel-heading"><h2>Modelllabor</h2><span class="done-mark">${modelReady(kind, seen) ? "✓ Beide Vergleiche geöffnet" : `${seen.length} / ${lab.scenarios.length} Vergleiche geöffnet`}</span></div><p>${esc(lab.question)}</p><div class="scenario-buttons">${lab.scenarios.map((scenario) => `<button type="button" class="button secondary${seen.includes(scenario.id) ? " seen" : ""}" data-scenario="${scenario.id}" aria-pressed="${state.selected === scenario.id}">${seen.includes(scenario.id) ? "✓ " : ""}${esc(scenario.label)}</button>`).join("")}</div><div class="model-controls">${lab.controls
    .map((control) => {
      const { key, label, min, max, step, options } = control;
      return options
        ? `<fieldset class="control"><legend>${esc(label)}</legend><div class="segmented">${options.map((option, i) => `<button type="button" data-model-choice="${key}" data-value="${i}" aria-pressed="${values[key] === i}">${esc(option)}</button>`).join("")}</div></fieldset>`
        : `<label class="control"><span class="control-head"><span>${esc(label)}</span><output data-value-for="${key}">${esc(controlValue(kind, key, values[key]))}</output></span><input type="range" data-model-range="${key}" min="${min}" max="${max}" step="${step}" value="${values[key]}"></label>`;
    })
    .join(
      "",
    )}</div>${renderModelOutput(kind, values)}<p class="small model-note">${esc(lab.note)}</p></section>`;
}
