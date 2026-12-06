import { fmt } from "../exercises/format";
import type { ModelKind } from "../model/types";
import {
  ablesung,
  ausgleichsgerade,
  maxFehler,
  messReihe,
  messSerie,
  regression,
  videoWerte,
} from "../models/ex";
import {
  arrow,
  clamp,
  dot,
  type Figure,
  frame,
  line,
  onFrame,
  type Point,
  rect,
  span,
  stroke,
  text,
  type Values,
} from "./figure-kit";
import { kv, note, table } from "./output";

/** Achsen und Achsenbezeichnungen der Ausgleichsgeraden. */
const ACHSEN: Record<number, { x: string; y: string }> = {
  0: { x: "Zeit t in s", y: "Weg s in m" },
  1: { x: "Zeit t in s", y: "Geschwindigkeit v in m/s" },
  2: { x: "Zeitquadrat t² in s²", y: "Weg s in m" },
};

/** Die Polynomangabe einer Regression, ohne überflüssige Nullen. */
const polynom = (coeff: number[]): string => {
  const glieder = coeff.map((wert, i) => {
    const faktor = i === 0 ? "" : i === 1 ? " · t" : ` · t${"²".repeat(i - 1)}`;
    return `${fmt(wert, 3)} m${faktor}`;
  });
  return `s(t) = ${glieder.join(" + ")}`;
};

/** Die Zeichnungen der Modelle dieser Etappe. */
export const figures: Partial<Record<ModelKind, (v: Values) => Figure>> = {
  ausgleich: (v) => {
    const punkte = messReihe(v.achse, v.tmax, v.rauschen, v.v0, v.a),
      gerade = ausgleichsgerade(punkte),
      achsen = ACHSEN[Math.round(v.achse)] ?? ACHSEN[0]!,
      maxX = Math.max(...punkte.map((p) => p.x)),
      maxY = Math.max(...punkte.map((p) => p.y)),
      minY = Math.min(...punkte.map((p) => p.y)),
      y0 = Math.min(0, minY),
      y1 = Math.max(maxY * 1.15, y0 + 1),
      fr = frame({
        top: 34,
        bottom: 204,
        x0: 0,
        x1: maxX,
        y0,
        y1,
        xLabel: achsen.x,
        yLabel: achsen.y,
        digits: 2,
      }),
      linie: Point[] = [
        [0, gerade.intercept],
        [maxX, gerade.intercept + gerade.slope * maxX],
      ];
    return {
      label: `Nachgebildete Messreihe mit ${punkte.length} Messpunkten, ${achsen.x} auf der waagerechten und ${achsen.y} auf der senkrechten Achse. Die Ausgleichsgerade hat die Steigung ${fmt(gerade.slope, 3)} und den Abschnitt ${fmt(gerade.intercept, 3)}. ${gerade.durchUrsprung ? "Sie geht durch den Ursprung, die Proportionalitätskonstante ist also die Steigung." : "Sie schneidet die Achsen nicht im Ursprung."} Die größte Abweichung der Punkte von der Geraden beträgt ${fmt(gerade.streuung * 100, 1)} % der Spannweite.`,
      height: 260,
      body:
        fr.axes +
        fr.plot(
          stroke(onFrame(fr, linie), "mute") +
            punkte
              .map((p) => dot(fr.x(p.x), fr.y(p.y), 5, "acc", "body"))
              .join(""),
        ) +
        text(
          456,
          28,
          gerade.durchUrsprung
            ? `k = ${fmt(gerade.slope, 3)} · Gerade durch den Ursprung`
            : `Steigung ${fmt(gerade.slope, 3)} · Abschnitt ${fmt(gerade.intercept, 3)}`,
          gerade.durchUrsprung ? "ok" : "bad",
          "end",
        ),
      legend: [
        ["acc", "nachgebildete Messwerte"],
        ["mute", "Ausgleichsgerade durch die Messpunkte"],
      ],
    };
  },
  messgeraet: (v) => {
    const g = ablesung(v.wert, v.bereich, v.teilung, v.letzter),
      left = 60,
      right = 420,
      y = 140,
      spanPx = right - left,
      teilstriche: string[] = [],
      skala = (wert: number) => left + (wert / v.bereich) * spanPx;
    const teiler = Math.round(v.bereich / v.teilung);
    for (let i = 0; i <= teiler; i++)
      teilstriche.push(
        line(skala((i * v.bereich) / teiler), y, skala((i * v.bereich) / teiler), y + 8, "mute", "thin"),
      );
    for (let i = 0; i <= 4; i++) {
      const wert = (v.bereich * i) / 4;
      teilstriche.push(
        line(skala(wert), y - 6, skala(wert), y + 13, "mute") +
          text(skala(wert), y + 28, `${fmt(wert)} N`, "ink", "middle"),
      );
    }
    const px = skala(g.zeiger),
      half = (g.analogUnsicherheit / v.bereich) * spanPx;
    return {
      label: `Analoger Kraftmesser mit dem Messbereich von ${fmt(v.bereich)} N und einer Teilung von ${fmt(v.teilung)} N. Der Zeiger steht bei ${fmt(g.zeiger)} N; abgelesen wird ${fmt(g.analog)} N mit einer Ableseunsicherheit von plus oder minus ${fmt(g.analogUnsicherheit)} N. Das digitale Gerät mit dem letzten Stellenwert ${fmt(v.letzter)} N zeigt ${fmt(g.digital, 3)} N.`,
      height: 300,
      body:
        text(240, 28, "Analoger Kraftmesser", "ink") +
        (g.ueberBereich
          ? text(240, 54, "Wert liegt außerhalb des Messbereichs", "bad")
          : "") +
        teilstriche.join("") +
        arrow(px, y - 56, px, y - 4, "f") +
        text(px, y - 64, `${fmt(g.zeiger)} N`, "f") +
        span(px - half, px + half, y + 44, "x") +
        text(px, y + 62, "± halbe Teilung", "x") +
        rect(150, 218, 180, 44, "acc", "body") +
        text(240, 246, `${fmt(g.digital, 3)} N`, "ink") +
        text(240, 286, "Digitales Gerät", "ink"),
      legend: [
        ["f", "Zeigerstand des analogen Geräts"],
        ["x", "Ableseunsicherheit: die halbe Teilung"],
        ["acc", "Anzeige des digitalen Geräts"],
        ["mute", "Skala mit Teilstrichen"],
      ],
    };
  },
  unsicherheit: (v) => {
    const r = maxFehler(v.art, v.a, v.da, v.b, v.db),
      mitte = 240,
      y = 140,
      halb = clamp(r.relativ, 0.02, 0.45) * 320,
      einheit = v.art === 1 ? "m/s" : "m·s";
    return {
      label: `${v.art === 1 ? "Quotient" : "Produkt"} aus a = ${fmt(v.a)} m und b = ${fmt(v.b)} s mit den Unsicherheiten ${fmt(v.da)} m und ${fmt(v.db)} s. Das Ergebnis ist ${fmt(r.x)} m${v.art === 1 ? "/s" : "·s"}, die maximale Abweichung ${fmt(r.dx, 3)} m${v.art === 1 ? "/s" : "·s"}, also ${fmt(r.relativ * 100, 1)} % des Messwerts. Der kleinste mögliche Wert ist ${fmt(r.min, 3)}, der größte ${fmt(r.max, 3)}.`,
      height: 250,
      body:
        text(240, 34, "Messwert mit maximaler Abweichung", "ink") +
        line(60, y, 420, y, "mute", "thin") +
        rect(mitte - halb, y - 16, 2 * halb, 32, "acc", "soft") +
        line(mitte, y - 34, mitte, y + 34, "f") +
        dot(mitte, y, 7, "f", "body") +
        text(mitte, y - 44, `${fmt(r.x)} m${v.art === 1 ? "/s" : "·s"}`, "f") +
        text(mitte - halb, y + 52, `${fmt(r.min, 3)} ${einheit}`, "acc") +
        text(mitte + halb, y + 52, `${fmt(r.max, 3)} ${einheit}`, "acc") +
        text(240, y + 78, `maximale Abweichung ${fmt(r.dx, 3)} · ${fmt(r.relativ * 100, 1)} %`, "ink"),
      legend: [
        ["acc", "Bereich der maximalen Abweichung"],
        ["f", "Messwert"],
        ["mute", "Zahlenachse"],
      ],
    };
  },
  regression: (v) => {
    const punkte = messSerie(v.a, v.rate, v.dauer, v.rauschen),
      degree = Math.round(v.kurve) + 1,
      fit = regression(punkte, degree),
      maxY = Math.max(...punkte.map((p) => p.y)),
      y1 = Math.max(maxY * 1.15, 1),
      fr = frame({
        top: 44,
        bottom: 196,
        x0: 0,
        x1: v.dauer,
        y0: 0,
        y1,
        xLabel: "Zeit t in s",
        yLabel: "Weg s in m",
        digits: 2,
      }),
      schritt = Math.max(1, Math.round(punkte.length / 40)),
      kurve: Point[] = Array.from({ length: 41 }, (_, i) => {
        const t = (v.dauer * i) / 40;
        let wert = 0;
        for (let k = 0; k < fit.coeff.length; k++) wert += fit.coeff[k]! * t ** k;
        return [t, wert];
      });
    return {
      label: `Nachgebildete digitale Messwerterfassung: ${punkte.length} Messwerte eines aus der Ruhe gleichmäßig beschleunigten Körpers, aufgetragen über der Zeit. Angepasst ist eine Kurve vom Grad ${degree} mit ${polynom(fit.coeff)}. Das Bestimmtheitsmaß beträgt ${fmt(fit.r2, 3)}; die größte Abweichung der Messpunkte von der Kurve ist ${fmt(fit.abweichung, 3)} m.`,
      height: 270,
      body:
        fr.axes +
        fr.plot(
          stroke(onFrame(fr, kurve), "mute") +
            punkte
              .filter((_, i) => i % schritt === 0)
              .map((p) => dot(fr.x(p.t), fr.y(p.y), 3.5, "acc", "body"))
              .join(""),
        ) +
        text(456, 26, polynom(fit.coeff), "ink", "end") +
        text(
          240,
          252,
          `Bestimmtheitsmaß ${fmt(fit.r2, 3)} · ${punkte.length} Messwerte`,
          "ink",
        ),
      legend: [
        ["acc", "erfasste Messwerte mit Rauschen"],
        ["mute", "eingepasste Regressionskurve"],
      ],
    };
  },
  videoanalyse: (v) => {
    const w = videoWerte(v.v0, v.winkel, v.fps, v.massstab, v.punkt),
      fr = frame({
        top: 34,
        bottom: 214,
        x0: 0,
        x1: Math.max(w.weite, 1),
        y0: 0,
        y1: Math.max(w.hoehe * 1.15, 1),
        xLabel: "Weg x in m",
        yLabel: "Höhe y in m",
        digits: 2,
      }),
      schritt = Math.max(1, Math.round(w.bilder.length / 40)),
      punkt = w.bilder[w.index]!,
      px = fr.x(punkt.x),
      py = fr.y(punkt.y),
      laengeV = 34,
      laengeA = 26,
      laengeF = 46;
    const vx = w.vx,
      vy = w.vy,
      betrag = Math.hypot(vx, vy) || 1;
    const tx = px + (vx / betrag) * laengeV,
      ty = py - (vy / betrag) * laengeV;
    return {
      label: `Nachgebildeter Film eines schiefen Wurfes mit ${fmt(v.v0)} m/s im Winkel ${fmt(v.winkel)} Grad, aufgenommen mit ${fmt(v.fps)} Bildern pro Sekunde und einem Längenmaßstab von ${fmt(v.massstab, 3)} m je Bildpunkt. Ausgewertet ist Bild ${w.index} bei ${fmt(w.t, 3)} s: Ort ${fmt(w.x, 2)} m und ${fmt(w.y, 2)} m, Geschwindigkeit ${fmt(w.v, 2)} m/s, Beschleunigung ${fmt(w.a, 2)} m/s², Kraft auf den Ball ${fmt(w.f, 2)} N.`,
      height: 300,
      body:
        fr.axes +
        fr.plot(
          stroke(
            onFrame(
              fr,
              w.bilder.map((b) => [b.x, b.y]),
            ),
            "s",
            "thin",
          ) +
            w.bilder
              .filter((_, i) => i % schritt === 0)
              .map((b) => dot(fr.x(b.xm), fr.y(b.ym), 3, "acc", "body"))
              .join(""),
        ) +
        arrow(px, py, tx, ty, "v") +
        arrow(px, py, px, py + laengeA, "a") +
        arrow(px + 34, py, px + 34, py + laengeF, "f") +
        dot(px, py, 7, "acc", "body") +
        text(px + 12, py - 10, "v", "v", "start", "still") +
        text(px + 12, py + laengeA + 4, "a", "a", "start", "still") +
        text(px + 46, py + laengeF + 4, "F", "f", "start", "still") +
        line(60, 252, 400, 252, "mute", "thin") +
        text(
          240,
          276,
          `Bild ${w.index} bei ${fmt(w.t, 3)} s · v = ${fmt(w.v, 2)} m/s · a = ${fmt(w.a, 2)} m/s²`,
          "ink",
        ),
      legend: [
        ["s", "Bahn des Balls"],
        ["acc", "aus dem Bild gemessene Punkte"],
        ["v", "Geschwindigkeit"],
        ["a", "Beschleunigung"],
        ["f", "Kraft F = m · a"],
        ["mute", "Erdachse"],
      ],
    };
  },
};

/** Die Anzeigen der Modelle dieser Etappe. */
export const bodies: Partial<Record<ModelKind, (v: Values) => string>> = {
  ausgleich: (v) => {
    const punkte = messReihe(v.achse, v.tmax, v.rauschen, v.v0, v.a),
      gerade = ausgleichsgerade(punkte),
      achsen = ACHSEN[Math.round(v.achse)] ?? ACHSEN[0]!;
    return (
      table(
        ["t in s", "s in m", "v in m/s", "x-Wert", "Messwert y"],
        punkte.map((p) => [
          p.t,
          p.s,
          p.v,
          p.x,
          p.y,
        ]),
        `Messwerte der nachgebildeten Messreihe (${achsen.x})`,
      ) +
      kv(
        [
          ["Steigung der Ausgleichsgeraden", `${fmt(gerade.slope, 3)}`],
          ["Abschnitt auf der senkrechten Achse", `${fmt(gerade.intercept, 3)}`],
          [
            "Proportionalitätskonstante",
            gerade.durchUrsprung
              ? `${fmt(gerade.slope, 3)} (Gerade durch den Ursprung)`
              : "keine direkte Proportionalität",
          ],
          ["Größte Abweichung von der Geraden", `${fmt(gerade.streuung * 100, 1)} %`],
        ],
        "Auswertung der Messreihe",
      ) +
      note(
        "Die Messwerte sind nachgebildet; gemessen wird im Unterricht. Steigt die Streuung über wenige Prozent, liegen die Punkte nicht auf einer Geraden: Dann ist die Achsenwahl falsch. Für eine gleichmäßig beschleunigte Bewegung aus der Ruhe passt die Auftragung s über t², dann ist die Steigung die halbe Beschleunigung.",
      )
    );
  },
  messgeraet: (v) => {
    const g = ablesung(v.wert, v.bereich, v.teilung, v.letzter);
    return (
      kv(
        [
          ["Messwert", `${fmt(v.wert)} N`],
          ["Messbereich", `${fmt(v.bereich)} N`],
          ["Teilung der analogen Skala", `${fmt(v.teilung)} N`],
          ["Ablesewert analog", `${fmt(g.analog)} N`],
          ["Ableseunsicherheit analog", `± ${fmt(g.analogUnsicherheit)} N`],
          ["Anzeige digital", `${fmt(g.digital, 3)} N`],
          ["Unsicherheit digital", `± ${fmt(g.digitalUnsicherheit, 3)} N`],
          [
            "relative Unsicherheit analog",
            g.relativAnalog > 0 ? `${fmt(g.relativAnalog * 100, 1)} %` : "kein Messwert",
          ],
        ],
        "Analoges und digitales Messgerät",
      ) +
      note(
        "Das analoge Gerät gibt nur die Teilung seiner Skala wieder, das digitale nur die letzte Stelle der Anzeige. Deshalb ist die Ableseunsicherheit beim analogen Gerät die halbe Teilung, beim digitalen der halbe letzte Stellenwert. Liegt der Messwert über dem Messbereich, ist die Anzeige nicht mehr verwertbar.",
      )
    );
  },
  unsicherheit: (v) => {
    const r = maxFehler(v.art, v.a, v.da, v.b, v.db),
      einheit = v.art === 1 ? "m/s" : "m·s";
    return (
      kv(
        [
          ["a mit Unsicherheit", `${fmt(v.a)} m ± ${fmt(v.da)} m`],
          ["b mit Unsicherheit", `${fmt(v.b)} s ± ${fmt(v.db)} s`],
          ["Ergebnis", `${fmt(r.x)} ${einheit}`],
          ["maximale Abweichung", `± ${fmt(r.dx, 3)} ${einheit}`],
          ["relative Abweichung", `${fmt(r.relativ * 100, 1)} %`],
          ["kleinster möglicher Wert", `${fmt(r.min, 3)} ${einheit}`],
          ["größter möglicher Wert", `${fmt(r.max, 3)} ${einheit}`],
        ],
        "Grobe Abschätzung der maximalen Abweichung",
      ) +
      note(
        "Die Abschätzung ist bewusst grob: Im ungünstigsten Fall wirken beide Unsicherheiten in dieselbe Richtung, dann addieren sie sich. Bei einem Produkt gilt Δx = |b| · Δa + |a| · Δb, bei einem Quotienten Δx = |x| · (Δa / a + Δb / b). Es ist eine Abschätzung nach oben, kein Messwert mit voller Genauigkeit.",
      )
    );
  },
  regression: (v) => {
    const punkte = messSerie(v.a, v.rate, v.dauer, v.rauschen),
      degree = Math.round(v.kurve) + 1,
      fit = regression(punkte, degree),
      c2 = fit.coeff[2] ?? 0,
      grad = ["Gerade", "Parabel", "Kubisch"][Math.round(v.kurve)] ?? "Gerade";
    return (
      kv(
        [
          ["Messpunkte", `${punkte.length}`],
          ["Messrate", `${fmt(v.rate)} Messwerte je Sekunde`],
          ["Messdauer", `${fmt(v.dauer)} s`],
          ["angepasste Kurve", grad],
          ["Bestimmtheitsmaß R²", `${fmt(fit.r2, 3)}`],
          ["größte Abweichung von der Kurve", `${fmt(fit.abweichung, 3)} m`],
          ["Koeffizient von t²", `${fmt(c2, 3)} m/s²`],
          [
            "Beschleunigung daraus",
            c2 !== 0 ? `${fmt(2 * c2, 3)} m/s²` : "nur aus der Parabel",
          ],
        ],
        "Digitale Messwerterfassung und Regression",
      ) +
      note(
        "Die Messwerte sind nachgebildet; erfasst wird im Unterricht mit einem Messwerterfassungssystem. Die Kurvenart bestimmt die physikalische Aussage: Für einen Körper, der aus der Ruhe gleichmäßig beschleunigt wird, muss eine Parabel angepasst werden, denn der Weg wächst quadratisch mit der Zeit. Der Koeffizient von t² ist dann die halbe Beschleunigung. Ein hohes Bestimmtheitsmaß allein genügt nicht, die Theorie entscheidet.",
      )
    );
  },
  videoanalyse: (v) => {
    const w = videoWerte(v.v0, v.winkel, v.fps, v.massstab, v.punkt);
    return (
      kv(
        [
          ["Anfangsgeschwindigkeit", `${fmt(v.v0)} m/s`],
          ["Abwurfwinkel", `${fmt(v.winkel)}°`],
          ["Bildrate", `${fmt(v.fps)} Bilder je Sekunde`],
          ["Längenmaßstab", `${fmt(v.massstab, 3)} m je Bildpunkt`],
          ["ausgewertetes Bild", `${w.index} bei ${fmt(w.t, 3)} s`],
          ["gemessener Ort", `${fmt(w.x, 2)} m und ${fmt(w.y, 2)} m`],
          ["Geschwindigkeit", `${fmt(w.v, 2)} m/s`],
          ["Beschleunigung", `${fmt(w.a, 2)} m/s²`],
          ["Kraft auf den Ball", `${fmt(w.f, 2)} N bei m = ${fmt(w.masse)} kg`],
        ],
        "Videoanalyse eines schiefen Wurfes",
      ) +
      note(
        "Der Film ist nachgebildet; aufgenommen und ausgewertet wird im Unterricht. Die Orte werden auf das Bildraster gerundet, so wie eine Videoanalyse sie aus dem Bild abliest: Ein feinerer Maßstab liefert genauere Werte. Die senkrechte Beschleunigung liegt bei g, die waagerechte ist null. Auf den Ball wirkt deshalb nur sein Gewicht, kein Luftwiderstand.",
      )
    );
  },
};

/** Die festen Zeichnungen der Lektionen dieser Etappe ohne Modelllabor. */
export const illustrations: Record<string, () => Figure> = {
  "ex-protokoll": () => {
    const abschnitte = [
      "Ziel und Aufbau",
      "Durchführung",
      "Messwerttabelle",
      "Auswertung",
      "Schlussfolgerung",
    ];
    const bands = abschnitte
      .map((titel, i) => {
        const y = 62 + i * 44,
          aktiv = i === 2;
        return (
          rect(64, y, 150, 30, aktiv ? "acc" : "mute", aktiv ? "soft" : "") +
          text(74, y + 20, titel, aktiv ? "ink" : "mute", "start") +
          line(224, y + 15, 300, y + 15, "mute", "thin") +
          line(224, y + 22, 276, y + 22, "mute", "thin")
        );
      })
      .join("");
    return {
      label:
        "Schema eines Versuchsprotokolls: fünf Abschnitte von Ziel und Aufbau bis Schlussfolgerung, links als beschriftete Streifen, rechts oben eine Messtabelle mit Spalten und Zeilen, rechts unten ein Diagramm mit einer Messkurve.",
      height: 300,
      body:
        rect(40, 22, 400, 256, "mute", "soft") +
        text(240, 46, "Versuchsprotokoll", "ink") +
        bands +
        line(320, 62, 420, 62, "mute") +
        line(320, 86, 420, 86, "mute", "thin") +
        line(320, 110, 420, 110, "mute", "thin") +
        line(320, 136, 420, 136, "mute") +
        line(320, 62, 320, 136, "mute") +
        line(353, 62, 353, 136, "mute", "thin") +
        line(387, 62, 387, 136, "mute", "thin") +
        text(330, 158, "Messwerttabelle", "mute", "start") +
        line(320, 230, 420, 230, "mute") +
        line(320, 196, 320, 230, "mute") +
        line(420, 196, 420, 230, "mute") +
        stroke(
          [
            [322, 226],
            [344, 214],
            [368, 198],
            [392, 180],
            [418, 168],
          ],
          "acc",
        ) +
        text(330, 258, "Auswertung", "mute", "start"),
      legend: [
        ["acc", "hervorgehobener Teil des Protokolls"],
        ["mute", "Formular, Linien und Beschriftung"],
        ["ink", "Überschrift des Protokolls"],
      ],
    };
  },
  "ex-hypothesen": () => {
    const kasten = (
      x: number,
      y: number,
      titel: string,
      inhalt: string,
    ): string =>
      rect(x, y, 150, 58, "mute", "soft") +
      text(x + 75, y + 24, titel, "ink") +
      text(x + 75, y + 44, inhalt, "mute");
    return {
      label:
        "Ablauf eines Experiments: oben die Hypothese mit Vorhersage, rechts das Experiment mit den festgehaltenen Größen, unten rechts die Messwerte, unten links die Auswertung; von der Auswertung führt ein Pfeil zurück zur Hypothese, mit den Ergebnissen bestätigt oder widerlegt.",
      height: 300,
      body:
        kasten(40, 40, "Hypothese", "Vorhersage") +
        kasten(290, 40, "Experiment", "feste Größen") +
        kasten(290, 190, "Messwerte", "mit Einheit") +
        kasten(40, 190, "Auswertung", "Vergleich") +
        arrow(190, 69, 288, 69, "acc") +
        arrow(365, 100, 365, 188, "acc") +
        arrow(288, 219, 192, 219, "acc") +
        arrow(115, 188, 115, 100, "acc") +
        text(239, 60, "prüfen", "acc", "middle", "still") +
        text(378, 148, "messen", "acc", "start", "still") +
        text(239, 210, "auswerten", "acc", "middle", "still") +
        text(128, 148, "vergleichen", "acc", "start", "still") +
        text(240, 280, "bestätigt", "ok") +
        text(240, 296, "oder widerlegt", "bad"),
      legend: [
        ["acc", "Ablauf des Experiments"],
        ["ok", "Hypothese bestätigt"],
        ["bad", "Hypothese widerlegt"],
        ["mute", "Kästen und Beschriftung"],
      ],
    };
  },
};
