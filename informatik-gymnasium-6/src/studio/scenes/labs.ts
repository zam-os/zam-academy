// Crisp 800×440 studio LabViews for all 12 Informatik 6 Gymnasium workshops.
// Every SVG text element is at least 36 units tall so it stays >= 14.4 px at 320 px width.
import type { LabView } from "../../model/types";
import {
  AMBER,
  AMBER_INK,
  AMBER_SOFT,
  BLUE,
  GREEN,
  GREEN_SOFT,
  INDIGO,
  INDIGO_SOFT,
  INK,
  ORANGE,
  PANEL,
  PAPER,
  RED,
  RED_SOFT,
  SLATE,
  TEAL,
  TEAL_SOFT,
  arrow,
  backdrop,
  box,
  clampTo,
  cross,
  dot,
  drawing,
  grip,
  gripRing,
  line,
  part,
  plate,
  stroke,
  text,
  tick,
} from "./ink";

const SIT_NAMES = ["Schulweg", "Temperatur", "Werkraum", "Blüten-Bauplan"];
const FORM_NAMES = ["Fließtext", "Skizze", "Diagramm", "Handzeichen", "Zeichnung"];
const BEST_FORM = [1, 2, 3, 4];

const darstellungsformenView: LabView = {
  render(v) {
    const sit = v.situation ?? 0;
    const form = v.form ?? 0;
    const optimal = BEST_FORM[sit] === form;
    const possible = form === 0 && sit !== 2;

    let art = "";
    if (form === 0) {
      art =
        line(92, 160, 620, 160, SLATE, 10) +
        line(92, 198, 588, 198, SLATE, 10) +
        line(92, 236, 610, 236, SLATE, 10) +
        line(92, 274, 460, 274, SLATE, 10);
    } else if (form === 1) {
      art =
        plate(164, 260, "Start", PANEL, INK) +
        plate(566, 174, "Ziel", GREEN_SOFT, GREEN) +
        stroke("M244 260H372V174H470", TEAL, 10) +
        arrow(440, 174, 488, 174, TEAL, 10);
    } else if (form === 2) {
      art =
        line(118, 146, 118, 286, INK, 5) +
        line(118, 286, 600, 286, INK, 5) +
        stroke("M158 258L266 220L374 166L482 198L572 152", BLUE, 8) +
        dot(158, 258, 10, BLUE) +
        dot(374, 166, 10, BLUE) +
        dot(572, 152, 10, BLUE);
    } else if (form === 3) {
      art =
        box(98, 154, 210, 130, AMBER_SOFT, 16, `stroke="${ORANGE}" stroke-width="4"`) +
        stroke("M138 202Q158 182 178 202T218 202T258 202", ORANGE, 6) +
        text(203, 252, "Lärm", 36, ORANGE) +
        arrow(328, 218, 404, 218, TEAL, 8) +
        box(420, 154, 210, 130, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="4"`) +
        text(525, 218, "STOPP", 40, GREEN);
    } else {
      art =
        dot(244, 216, 46, AMBER_SOFT, `stroke="${ORANGE}" stroke-width="4"`) +
        dot(244, 164, 24, TEAL_SOFT, `stroke="${TEAL}" stroke-width="3"`) +
        dot(244, 268, 24, TEAL_SOFT, `stroke="${TEAL}" stroke-width="3"`) +
        dot(192, 216, 24, TEAL_SOFT, `stroke="${TEAL}" stroke-width="3"`) +
        dot(296, 216, 24, TEAL_SOFT, `stroke="${TEAL}" stroke-width="3"`) +
        arrow(328, 216, 412, 216, INK, 6) +
        plate(526, 216, "Blütenblatt", PAPER, INK);
    }

    const statusText = optimal
      ? "Optimal gewählt"
      : possible
        ? "Möglich, aber langsam"
        : "Passt nicht zur Lage";
    const statusBg = optimal ? GREEN_SOFT : possible ? AMBER_SOFT : RED_SOFT;
    const statusCol = optimal ? GREEN : possible ? ORANGE : RED;

    return drawing(
      "Darstellungsformen für eine Situation vergleichen",
      backdrop("teal") +
        part(
          "top",
          plate(216, 58, SIT_NAMES[sit] ?? SIT_NAMES[0], TEAL_SOFT, TEAL) +
            plate(590, 58, FORM_NAMES[form] ?? FORM_NAMES[0], PAPER, INK),
        ) +
        box(44, 114, 712, 210, PAPER, 18, `stroke="${optimal ? GREEN : INK}" stroke-width="4"`) +
        part("art", art + (optimal ? tick(702, 166, 1) : cross(702, 166, 1))) +
        part("status", plate(400, 384, statusText, statusBg, statusCol)),
    );
  },
};

const FARBE_FILL = [BLUE, GREEN, ORANGE];
const FARBE_NAME = ["blau", "grün", "orange"];

const punktnotationView: LabView = {
  handles: {
    banner: {
      x: "posX",
      y: "posY",
      drag(point, values) {
        const w = 136 + (((values.breite ?? 80) - 60) / 100) * 144;
        const px =
          Math.round(
            (40 + clampTo((point.x - w / 2 - 8 - 130) / 450, 0, 1) * 160) / 10,
          ) * 10;
        const py =
          Math.round((50 + clampTo((point.y - 76) / 168, 0, 1) * 140) / 10) *
          10;
        return {
          posX: clampTo(px, 40, 200),
          posY: clampTo(py, 50, 190),
        };
      },
    },
  },
  render(v) {
    const posX = v.posX ?? 60;
    const posY = v.posY ?? 70;
    const breite = v.breite ?? 80;
    const farbe = v.farbe ?? 0;

    const cx = 130 + ((posX - 40) / 160) * 450;
    const cy = 76 + ((posY - 50) / 140) * 168;
    const w = 136 + ((breite - 60) / 100) * 144;
    const h = 68;
    const inTarget = posX >= 160 && posY >= 120;
    const zoneX = 130 + ((160 - 40) / 160) * 450;
    const zoneY = 76 + ((120 - 50) / 140) * 168;

    return drawing(
      "Objekt banner mit ziehbarer Position, Breite und Farbe",
      backdrop("teal") +
        box(32, 20, 736, 260, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
        box(
          zoneX - 24,
          zoneY - 24,
          754 - (zoneX - 24),
          270 - (zoneY - 24),
          inTarget ? GREEN_SOFT : PANEL,
          14,
          `stroke="${inTarget ? GREEN : TEAL}" stroke-width="3" stroke-dasharray="10 8"`,
        ) +
        part(
          "banner",
          box(
            cx - w / 2,
            cy - h / 2,
            w,
            h,
            FARBE_FILL[farbe] ?? BLUE,
            14,
            `stroke="${INK}" stroke-width="4"`,
          ) +
            text(cx, cy, "banner", 36, PAPER) +
            grip("banner", cx + w / 2 + 8, cy, "Objekt banner verschieben"),
        ) +
        part(
          "meta",
          plate(222, 336, `x = ${posX} · y = ${posY}`, inTarget ? GREEN_SOFT : PAPER, inTarget ? GREEN : INK) +
            plate(596, 336, `breite = ${breite}`, breite >= 140 ? GREEN_SOFT : PAPER, breite >= 140 ? GREEN : INK) +
            plate(400, 400, `banner.farbe = ${FARBE_NAME[farbe] ?? "blau"}`, farbe === 2 ? AMBER_SOFT : PANEL, farbe === 2 ? ORANGE : INK),
        ),
    );
  },
};

const diagrammVergleichView: LabView = {
  render(v) {
    const isObj = (v.modus ?? 0) === 0;
    const okDir = (v.richtung ?? 1) === 0;
    const det = (v.details ?? 0) === 1;

    const topHead = isObj ? "d1 : GRAFIKDOKUMENT" : "GRAFIKDOKUMENT";
    const botHead = isObj ? "t1 : TEXTFELD" : "TEXTFELD";
    const topBody = det
      ? isObj
        ? "breite = 21 cm · bg = weiß"
        : "breite · höhe · drucken()"
      : "Nur Name sichtbar";
    const botBody = det
      ? isObj
        ? "text = Fest · 36 pt"
        : "text · schriftgröße"
      : "Nur Name sichtbar";

    return drawing(
      "Objektdiagramm und Klassendiagramm mit Enthält-Pfeil vergleichen",
      backdrop("teal") +
        part(
          "cards",
          box(54, 24, 692, 124, PAPER, 16, `stroke="${TEAL}" stroke-width="4"`) +
            box(54, 24, 692, 56, isObj ? TEAL_SOFT : PANEL, 14, `stroke="${TEAL}" stroke-width="3"`) +
            text(400, 52, topHead, 36, TEAL) +
            text(400, 114, topBody, 36, det ? INK : SLATE) +
            (okDir
              ? arrow(246, 148, 246, 232, GREEN, 9)
              : arrow(246, 232, 246, 148, RED, 9)) +
            plate(486, 190, "enthält", okDir ? GREEN_SOFT : RED_SOFT, okDir ? GREEN : RED) +
            box(54, 232, 692, 124, PAPER, 16, `stroke="${BLUE}" stroke-width="4"`) +
            box(54, 232, 692, 56, isObj ? TEAL_SOFT : PANEL, 14, `stroke="${BLUE}" stroke-width="3"`) +
            text(400, 260, botHead, 36, BLUE) +
            text(400, 322, botBody, 36, det ? INK : SLATE) +
            plate(
              400,
              402,
              okDir
                ? isObj
                  ? "Objektdiagramm: Werte"
                  : "Klassendiagramm: Bauplan"
                : "Falsch herum: Teil → Ganzes",
              okDir ? GREEN_SOFT : RED_SOFT,
              okDir ? GREEN : RED,
            ),
        ),
    );
  },
};

const vektorPixelView: LabView = {
  handles: {
    zoomHandle: {
      x: "zoom",
      drag(point) {
        const z = Math.round(1 + clampTo((point.x - 104) / 568, 0, 1) * 11);
        return { zoom: clampTo(z, 1, 12) };
      },
    },
  },
  render(v) {
    const motiv = v.motiv ?? 0;
    const typ = v.typ ?? 0;
    const zoom = v.zoom ?? 2;
    const fit = (motiv === 0 && typ === 1) || (motiv === 1 && typ === 0);

    let preview = "";
    if (typ === 0) {
      const n = zoom >= 10 ? 3 : zoom >= 7 ? 4 : zoom >= 4 ? 6 : 8;
      const cell = 200 / n;
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const fill =
            motiv === 0
              ? Math.abs(r + c - (n - 1)) <= 0.65
                ? BLUE
                : "#eaf3fa"
              : r < n / 2
                ? c % 2 === 0
                  ? "#7cc4f5"
                  : "#9bd3f8"
                : c % 2 === 0
                  ? "#2f855a"
                  : "#38a169";
          preview += box(78 + c * cell, 78 + r * cell, cell - 2, cell - 2, fill, 2);
        }
      }
    } else if (motiv === 0) {
      preview =
        box(78, 78, 200, 200, TEAL_SOFT, 8) +
        line(98, 258, 258, 98, TEAL, 16) +
        dot(178, 178, 28, GREEN);
    } else {
      preview =
        box(78, 78, 200, 200, "#dff1fd", 8) +
        `<polygon points="88,268 178,128 268,268" fill="${TEAL}"/>` +
        box(78, 224, 200, 54, BLUE);
    }

    const hx = 104 + ((zoom - 1) / 11) * 568;

    return drawing(
      "Vektor- und Pixelgrafik unter der Zoom-Lupe",
      backdrop("teal") +
        box(34, 24, 288, 294, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
        part("preview", text(178, 54, typ === 0 ? "Pixelraster" : "Vektor", 36, typ === 0 ? BLUE : TEAL) + preview) +
        box(344, 24, 422, 294, PAPER, 18, `stroke="${fit ? GREEN : ORANGE}" stroke-width="4"`) +
        part(
          "info",
          text(555, 76, motiv === 0 ? "Grundrissplan" : "Foto (See)", 38, INK) +
            text(555, 146, typ === 0 ? "Feste Pixel" : "Mathe-Objekte", 36, SLATE) +
            plate(555, 226, fit ? "Eignung: Optimal" : "Format prüfen", fit ? GREEN_SOFT : AMBER_SOFT, fit ? GREEN : ORANGE) +
            text(555, 290, `Zoom ${zoom}×`, 36, TEAL),
        ) +
        line(104, 384, 672, 384, SLATE, 10) +
        text(52, 384, "1×", 36, SLATE) +
        text(738, 384, "12×", 36, SLATE) +
        part("zoom", grip("zoomHandle", hx, 384, "Zoom-Faktor einstellen")),
    );
  },
};

const vektorEbenenView: LabView = {
  handles: {
    kreis: {
      x: "xKreis",
      y: "yKreis",
      drag(point) {
        const x = Math.round((90 + clampTo((point.x - 100) / 580, 0, 1) * 300) / 10) * 10;
        const y = Math.round((80 + clampTo((point.y - 78) / 234, 0, 1) * 150) / 10) * 10;
        return {
          xKreis: clampTo(x, 90, 390),
          yKreis: clampTo(y, 80, 230),
        };
      },
    },
  },
  render(v) {
    const xk = v.xKreis ?? 120;
    const yk = v.yKreis ?? 110;
    const front = (v.ebeneText ?? 0) === 1;
    const grouped = (v.gruppiert ?? 0) === 1;
    const inBox = xk >= 290 && xk <= 370 && yk >= 130 && yk <= 200;

    const sx = 100 + ((xk - 90) / 300) * 580;
    const sy = 78 + ((yk - 80) / 150) * 234;

    const rectArt = box(430, 82, 266, 224, BLUE, 16, `stroke="${INK}" stroke-width="4"`);
    const textArt =
      box(456, 98, 214, 62, PAPER, 10, `stroke="${INK}" stroke-width="3"`) +
      text(563, 129, "INFO", 40, BLUE);
    const targetZone = !inBox
      ? box(476, 174, 176, 114, "none", 12, `stroke="${AMBER}" stroke-width="4" stroke-dasharray="10 8"`)
      : "";
    const groupFrame =
      grouped && inBox
        ? box(412, 64, 302, 260, "none", 18, `stroke="${AMBER}" stroke-width="6" stroke-dasharray="14 10"`)
        : "";

    const status =
      grouped && inBox && front
        ? "Gruppiert: 1 Einheit"
        : front
          ? `INFO vorne · Kreis (${xk}, ${yk})`
          : `INFO verdeckt · (${xk}, ${yk})`;

    return drawing(
      "Vektorgrafik mit Ebenenreihenfolge, ziehbarem Kreis und Gruppierung",
      backdrop("teal") +
        box(32, 26, 736, 326, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
        part(
          "scene",
          groupFrame +
            (front ? rectArt + textArt : textArt + rectArt) +
            targetZone +
            dot(sx, sy, 30, GREEN, `stroke="${PAPER}" stroke-width="4"`) +
            gripRing("kreis", sx, sy, "Kreis auf das Schild ziehen"),
        ) +
        part(
          "status",
          plate(
            400,
            398,
            status,
            grouped && inBox && front ? GREEN_SOFT : front ? TEAL_SOFT : AMBER_SOFT,
            grouped && inBox && front ? GREEN : front ? TEAL : ORANGE,
          ),
        ),
    );
  },
};

const AUSRICHTUNG_KURZ = ["links", "zentriert", "Blocksatz"];
const ABSTAND_KURZ = ["1,0-fach", "1,5-fach"];

const textdokumentView: LabView = {
  handles: {
    einzug: {
      x: "einzug",
      drag(point) {
        const mm = Math.round((clampTo((point.x - 86) / 320, 0, 1) * 40) / 5) * 5;
        return { einzug: clampTo(mm, 0, 40) };
      },
    },
  },
  render(v) {
    const einzug = v.einzug ?? 0;
    const pt = v.schriftPt ?? 12;
    const align = v.ausrichtung ?? 0;
    const abstand = v.zeilenabstand ?? 0;
    const zusatz = v.zusatz ?? 0;

    const hx = 86 + (einzug / 40) * 320;
    const leftX = 82 + einzug * 3.5;
    const rightLimit = zusatz === 0 ? 716 : 476;
    const step = abstand === 1 ? 42 : 28;
    const strokeW = Math.round(7 + ((pt - 10) / 8) * 7);

    const drawBar = (y: number, frac: number) => {
      const avail = Math.max(80, rightLimit - leftX);
      const len = align === 2 ? avail : avail * frac;
      const x1 = align === 1 ? leftX + (avail - len) / 2 : leftX;
      return line(x1, y, x1 + len, y, SLATE, strokeW);
    };

    const extra =
      zusatz === 1
        ? box(504, 152, 212, 162, TEAL_SOFT, 14, `stroke="${TEAL}" stroke-width="4"`) +
          text(610, 233, "BILD", 40, TEAL)
        : zusatz === 2
          ? box(504, 152, 212, 162, GREEN_SOFT, 14, `stroke="${GREEN}" stroke-width="4"`) +
            line(504, 206, 716, 206, GREEN, 4) +
            line(504, 260, 716, 260, GREEN, 4) +
            line(610, 152, 610, 314, GREEN, 4) +
            text(610, 180, "TABELLE", 36, GREEN)
          : "";

    return drawing(
      "TEXTDOKUMENT mit ziehbarem ABSATZ-Einzug, ZEICHEN-Größe und Layoutobjekten",
      backdrop("teal") +
        box(52, 24, 384, 58, PANEL, 12, `stroke="${SLATE}" stroke-width="3"`) +
        line(86, 53, 406, 53, SLATE, 6) +
        part("ruler", grip("einzug", hx, 53, "Linken Absatzeinzug ziehen") + plate(608, 53, `Einzug ${einzug} mm`, einzug >= 20 ? GREEN_SOFT : PAPER, einzug >= 20 ? GREEN : INK)) +
        box(52, 102, 696, 252, PAPER, 16, `stroke="${INK}" stroke-width="4"`) +
        part(
          "doc",
          text(leftX, 134, "ABSATZ", 36, TEAL, "start") +
            drawBar(184, 0.94) +
            drawBar(184 + step, 0.78) +
            drawBar(184 + step * 2, 0.88) +
            extra,
        ) +
        part(
          "status",
          plate(
            400,
            400,
            `${pt} pt · ${AUSRICHTUNG_KURZ[align]} · ${ABSTAND_KURZ[abstand]}`,
            align === 2 && abstand === 1 ? GREEN_SOFT : TEAL_SOFT,
            align === 2 && abstand === 1 ? GREEN : TEAL,
          ),
        ),
    );
  },
};

const multimediaView: LabView = {
  render(v) {
    const present = (v.modus ?? 0) === 1;
    const audio = (v.audioAktiv ?? 0) === 1;
    const schritt = v.schritt ?? 0;

    if (!present) {
      return drawing(
        "Multimediadokument im Bearbeitungsmodus",
        backdrop("teal") +
          box(44, 24, 712, 326, PAPER, 16, `stroke="${INK}" stroke-width="4"`) +
          box(44, 24, 712, 62, PANEL, 14, `stroke="${SLATE}" stroke-width="3"`) +
          box(70, 40, 46, 30, TEAL, 6) +
          box(130, 40, 46, 30, BLUE, 6) +
          box(190, 40, 46, 30, AMBER, 6) +
          text(496, 55, "Bearbeiten", 38, SLATE) +
          part(
            "slide",
            box(86, 114, 628, 208, PAPER, 14, `stroke="${BLUE}" stroke-width="4" stroke-dasharray="10 8"`) +
              text(400, 152, "FOLIE 1", 38, TEAL) +
              plate(216, 246, "TEXT", PANEL, INK) +
              plate(404, 246, "BILD", TEAL_SOFT, TEAL) +
              (audio ? plate(588, 246, "AUDIO", GREEN_SOFT, GREEN) : plate(588, 246, "+ Audio?", PANEL, SLATE)),
          ) +
          part("status", plate(400, 398, audio ? "TEXT + BILD + AUDIO bereit" : "TEXT + BILD auf Folie 1", TEAL_SOFT, TEAL)),
      );
    }

    const doneAnim = audio && schritt >= 2;
    return drawing(
      "Multimediadokument im Vorführmodus",
      backdrop("teal") +
        box(38, 24, 724, 328, INK, 18) +
        box(66, 48, 668, 280, PAPER, 12) +
        part(
          "present",
          text(400, 96, "FOLIE 1 · Vollbild", 38, TEAL) +
            plate(244, 184, "TEXTFELD", schritt >= 1 ? GREEN_SOFT : PANEL, schritt >= 1 ? GREEN : SLATE) +
            plate(548, 184, "BILD", schritt >= 2 ? GREEN_SOFT : PANEL, schritt >= 2 ? GREEN : SLATE) +
            (audio
              ? plate(400, 272, schritt >= 2 ? "AUDIO: abspielen()" : "AUDIO bereit", schritt >= 2 ? GREEN_SOFT : AMBER_SOFT, schritt >= 2 ? GREEN : ORANGE)
              : text(400, 272, "Kein AUDIO-Objekt", 36, SLATE)) +
            (doneAnim ? tick(688, 96, 0.95) : ""),
        ) +
        part(
          "status",
          plate(
            400,
            398,
            `Vorführen · Schritt ${schritt}`,
            doneAnim ? GREEN_SOFT : TEAL_SOFT,
            doneAnim ? GREEN : TEAL,
          ),
        ),
    );
  },
};

const praesentationView: LabView = {
  handles: {
    wordsHandle: {
      x: "words",
      drag(point) {
        const w = Math.round((12 + clampTo((point.x - 84) / 486, 0, 1) * 84) / 6) * 6;
        return { words: clampTo(w, 12, 96) };
      },
    },
    sizeHandle: {
      y: "fontSize",
      drag(point) {
        const s = Math.round((12 + clampTo((286 - point.y) / 224, 0, 1) * 20) / 2) * 2;
        return { fontSize: clampTo(s, 12, 32) };
      },
    },
  },
  render(v) {
    const words = v.words ?? 78;
    const pt = v.fontSize ?? 14;
    const contrast = v.contrast ?? 0;
    const animOk = (v.animMode ?? 0) === 1;
    const allGood = words <= 30 && pt >= 24 && contrast === 2 && animOk;

    const bg = contrast === 0 ? "#f1f5f9" : contrast === 1 ? "#dc2626" : "#fffdf7";
    const fg = contrast === 0 ? "#94a3b8" : contrast === 1 ? "#39ff14" : INK;
    const titleCol = contrast === 0 ? "#64748b" : contrast === 1 ? "#fde047" : AMBER_INK;

    const barH = Math.round(7 + ((pt - 12) / 20) * 11);
    const rows = words <= 30 ? 3 : words <= 54 ? 4 : 5;
    let bars = "";
    for (let i = 0; i < rows; i++) {
      const y = (rows <= 3 ? 136 : 118) + i * (rows <= 3 ? 44 : 28);
      const len = words <= 30 ? 290 + (i % 2) * 70 : 490;
      bars += dot(82, y, barH * 0.55, fg) + line(106, y, 106 + len, y, fg, barH);
    }

    const wx = 84 + ((words - 12) / 84) * 486;
    const sy = 286 - ((pt - 12) / 20) * 224;

    return drawing(
      "Folien-Prüfer mit ziehbarer Wortzahl und Schriftgröße",
      backdrop("amber") +
        part(
          "slide",
          box(36, 26, 616, 290, bg, 18, `stroke="${allGood ? GREEN : INK}" stroke-width="${allGood ? 5 : 4}"`) +
            text(72, 74, `${words} Wörter · ${pt} pt`, 38, titleCol, "start") +
            bars +
            plate(
              344,
              284,
              animOk ? "Ruhig einzeln" : "Wilde Effekte",
              animOk ? GREEN_SOFT : RED_SOFT,
              animOk ? GREEN : RED,
            ) +
            (allGood ? tick(606, 74, 0.95) : ""),
        ) +
        line(726, 62, 726, 286, SLATE, 10) +
        part("size", grip("sizeHandle", 726, sy, "Schriftgröße einstellen") + text(726, 332, `${pt} pt`, 36, pt >= 24 ? GREEN : AMBER_INK)) +
        line(84, 386, 570, 386, SLATE, 10) +
        part("words", grip("wordsHandle", wx, 386, "Wortanzahl auf der Folie") + plate(690, 386, `${words} W.`, words <= 30 ? GREEN_SOFT : AMBER_SOFT, words <= 30 ? GREEN : ORANGE)),
    );
  },
};

const URH_TITLES = [
  "1. Eigenes Foto",
  "2. CC BY + Quelle",
  "3. Quelle: Google",
  "4. Chart-Lied",
  "5. Eigene Grafik",
  "6. CC0 + Quelle",
];
const URH_ANSWERS = [1, 2, 3, 3, 1, 2];

const urheberrechtView: LabView = {
  render(v) {
    let cards = "";
    for (let i = 0; i < 6; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 24 + col * 388;
      const y = 22 + row * 136;
      const chosen = v[`c${i}`] ?? 0;
      const ok = chosen === URH_ANSWERS[i];
      const fill = chosen === 0 ? PAPER : ok ? GREEN_SOFT : RED_SOFT;
      const border = chosen === 0 ? SLATE : ok ? GREEN : RED;
      const status =
        chosen === 0 ? "Noch offen" : ok ? "✓ Passt" : "✗ Prüfen";
      const statusCol = chosen === 0 ? SLATE : ok ? GREEN : RED;

      cards +=
        `<g class="case-card" data-select-case="${i}" tabindex="0" role="button" aria-label="${URH_TITLES[i]} auswählen">` +
        box(x, y, 364, 118, fill, 16, `stroke="${border}" stroke-width="4"`) +
        text(x + 182, y + 40, URH_TITLES[i], 36, INK) +
        text(x + 182, y + 88, status, 36, statusCol) +
        "</g>";
    }
    return drawing("Sechs Urheberrechtsfälle prüfen", backdrop("amber") + part("cases", cards));
  },
};

interface TreeNodeItem {
  id: string;
  parent?: string;
  x: number;
  y: number;
  w: number;
  fam: string;
  buch: string;
  depth: number;
}

const BAUM_NODES: TreeNodeItem[] = [
  { id: "r", x: 344, y: 58, w: 164, fam: "Anna", buch: "Buch", depth: 0 },
  { id: "a", parent: "r", x: 190, y: 146, w: 150, fam: "Lena", buch: "Kap 1", depth: 1 },
  { id: "b", parent: "r", x: 498, y: 146, w: 150, fam: "Max", buch: "Kap 2", depth: 1 },
  { id: "a1", parent: "a", x: 112, y: 234, w: 132, fam: "Mia", buch: "1.1", depth: 2 },
  { id: "a2", parent: "a", x: 266, y: 234, w: 132, fam: "Leo", buch: "1.2", depth: 2 },
  { id: "b1", parent: "b", x: 422, y: 234, w: 132, fam: "Eva", buch: "2.1", depth: 2 },
  { id: "b2", parent: "b", x: 576, y: 234, w: 132, fam: "Jan", buch: "2.2", depth: 2 },
  { id: "a1x", parent: "a1", x: 102, y: 322, w: 134, fam: "Tim", buch: "1.1a", depth: 3 },
  { id: "a1y", parent: "a1", x: 254, y: 322, w: 134, fam: "Nora", buch: "1.1b", depth: 3 },
  { id: "b1x", parent: "b1", x: 414, y: 322, w: 134, fam: "Ben", buch: "2.1a", depth: 3 },
  { id: "b1y", parent: "b1", x: 566, y: 322, w: 134, fam: "Lia", buch: "2.1b", depth: 3 },
];

const baumView: LabView = {
  handles: {
    depthHandle: {
      y: "tiefe",
      drag(point) {
        const t = Math.round(1 + clampTo((point.y - 68) / 248, 0, 1) * 2);
        return { tiefe: clampTo(t, 1, 3) };
      },
    },
  },
  render(v) {
    const fam = (v.beispiel ?? 0) === 0;
    const tiefe = v.tiefe ?? 1;
    const mark = v.markierung ?? 0;

    const visible = BAUM_NODES.filter((n) => n.depth <= tiefe);
    const hasChild = new Set(visible.map((n) => n.parent).filter(Boolean));
    const pathSet = new Set(["r", "a"]);
    if (tiefe >= 2) pathSet.add("a1");
    if (tiefe >= 3) pathSet.add("a1x");

    const edges = visible
      .filter((n) => n.parent)
      .map((n) => {
        const p = visible.find((x) => x.id === n.parent)!;
        const on = mark === 4 && pathSet.has(n.id) && pathSet.has(p.id);
        return line(p.x, p.y + 28, n.x, n.y - 28, on ? GREEN : SLATE, on ? 8 : 5);
      })
      .join("");

    const nodes = visible
      .map((n) => {
        const isRoot = n.depth === 0;
        const isLeaf = !hasChild.has(n.id);
        const on =
          (mark === 1 && isRoot) ||
          (mark === 2 && !isLeaf) ||
          (mark === 3 && isLeaf) ||
          (mark === 4 && pathSet.has(n.id));
        const fill = on ? GREEN_SOFT : isRoot ? INDIGO_SOFT : isLeaf ? PAPER : PANEL;
        const strokeCol = on ? GREEN : isRoot ? INDIGO : isLeaf ? TEAL : BLUE;
        return (
          box(n.x - n.w / 2, n.y - 28, n.w, 56, fill, 12, `stroke="${strokeCol}" stroke-width="${on ? 5 : 3}"`) +
          text(n.x, n.y, fam ? n.fam : n.buch, 36, on ? GREEN : INK)
        );
      })
      .join("");

    const hy = 68 + ((tiefe - 1) / 2) * 248;
    const footer = `${visible.length} Knoten · ${visible.length - 1} Kanten`;

    return drawing(
      "Baumdiagramm mit ziehbarer Verzweigungstiefe und Markierungen",
      backdrop("indigo") +
        box(22, 18, 646, 344, PAPER, 16, `stroke="${INK}" stroke-width="4"`) +
        part("tree", edges + nodes) +
        line(732, 68, 732, 316, SLATE, 10) +
        part("depth", grip("depthHandle", 732, hy, "Verzweigungstiefe einstellen") + text(732, 364, `T${tiefe}`, 36, INDIGO)) +
        part("status", plate(345, 404, footer, mark > 0 ? GREEN_SOFT : INDIGO_SOFT, mark > 0 ? GREEN : INDIGO)),
    );
  },
};

const dateisystemOopView: LabView = {
  render(v) {
    const mode = v.darstellung ?? 0;
    const org = v.struktur ?? 0;
    const hi = (v.rekursion ?? 0) === 1;

    let body = "";
    let caption = "";
    if (mode === 0) {
      if (org === 0) {
        body =
          plate(400, 74, "Schule", INDIGO_SOFT, INDIGO) +
          line(400, 102, 180, 178, SLATE, 5) +
          line(400, 102, 400, 178, SLATE, 5) +
          line(400, 102, 620, 178, SLATE, 5) +
          plate(180, 210, "Logo.svg", PAPER, INK) +
          plate(400, 210, "Text.odt", PAPER, INK) +
          plate(620, 210, "Bio.pdf", PAPER, INK);
        caption = "Flach: unsortiert";
      } else if (org === 1) {
        body =
          plate(400, 64, "Schule", INDIGO_SOFT, INDIGO) +
          line(400, 92, 224, 152, INDIGO, 6) +
          line(400, 92, 576, 152, INDIGO, 6) +
          plate(224, 180, "Informatik", TEAL_SOFT, TEAL) +
          plate(576, 180, "Biologie", TEAL_SOFT, TEAL) +
          line(224, 208, 224, 266, GREEN, 6) +
          line(576, 208, 576, 266, GREEN, 6) +
          plate(224, 294, "Logo.svg", PAPER, INK) +
          plate(576, 294, "Bio.pdf", PAPER, INK);
        caption = "Nach Fächern geordnet";
      } else {
        body =
          plate(400, 56, "Schule", INDIGO_SOFT, INDIGO) +
          line(400, 82, 232, 128, INDIGO, 6) +
          line(400, 82, 586, 128, INDIGO, 6) +
          plate(232, 154, "Informatik", TEAL_SOFT, TEAL) +
          plate(586, 154, "Biologie", TEAL_SOFT, TEAL) +
          line(232, 180, 232, 218, GREEN, 6) +
          plate(232, 244, "Grafiken", GREEN_SOFT, GREEN) +
          line(232, 270, 232, 304, GREEN, 6) +
          plate(232, 326, "Logo.svg", PAPER, INK) +
          line(586, 180, 586, 218, SLATE, 5) +
          plate(586, 244, "Bio.pdf", PAPER, INK);
        caption = "Mit Unterordner Grafiken";
      }
    } else if (mode === 1) {
      const deep = org === 2;
      body =
        box(34, 86, 220, 174, PAPER, 14, `stroke="${INDIGO}" stroke-width="4"`) +
        text(144, 134, "schule", 36, INDIGO) +
        text(144, 198, ": ORDNER", 36, SLATE) +
        arrow(254, 173, 296, 173, INDIGO, 7) +
        box(296, 86, 220, 174, PAPER, 14, `stroke="${deep ? GREEN : TEAL}" stroke-width="4"`) +
        text(406, 134, deep ? "grafiken" : "info", 36, deep ? GREEN : TEAL) +
        text(406, 198, ": ORDNER", 36, SLATE) +
        arrow(516, 173, 558, 173, TEAL, 7) +
        box(558, 86, 210, 174, PAPER, 14, `stroke="${BLUE}" stroke-width="4"`) +
        text(663, 134, "logo", 36, BLUE) +
        text(663, 198, ": DATEI", 36, SLATE);
      caption = deep ? "Objektdiagramm mit Grafiken" : "Objektdiagramm (konkret)";
    } else {
      body =
        stroke("M160 154C160 54 300 54 300 144", hi ? GREEN : SLATE, hi ? 8 : 5) +
        arrow(300, 118, 300, 154, hi ? GREEN : SLATE, hi ? 8 : 5) +
        plate(230, 56, "enthält", hi ? GREEN_SOFT : PANEL, hi ? GREEN : SLATE) +
        box(86, 154, 260, 142, hi ? GREEN_SOFT : PAPER, 16, `stroke="${hi ? GREEN : INDIGO}" stroke-width="5"`) +
        text(216, 206, "ORDNER", 40, hi ? GREEN : INDIGO) +
        text(216, 260, "name", 36, SLATE) +
        arrow(346, 225, 474, 225, INDIGO, 8) +
        box(474, 154, 240, 142, PAPER, 16, `stroke="${TEAL}" stroke-width="5"`) +
        text(594, 206, "DATEI", 40, TEAL) +
        text(594, 260, "name · typ", 36, SLATE);
      caption = hi ? "Rekursiv: ORDNER enthält ORDNER" : "Klassendiagramm: 2 Klassen";
    }

    return drawing(
      "Dateisystem als Dateibaum, Objektdiagramm und Klassendiagramm",
      backdrop("indigo") +
        box(24, 20, 752, 344, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
        part("body", body) +
        part("status", plate(400, 404, caption, hi || (mode === 1 && org === 2) ? GREEN_SOFT : INDIGO_SOFT, hi || (mode === 1 && org === 2) ? GREEN : INDIGO)),
    );
  },
};

const PFAD_ZIELE = [
  ["H:", "Klasse6", "Informatik", "Hausaufgabe.odt"],
  ["H:", "Klasse6", "Informatik", "Bilder", "Logo.svg"],
  ["H:", "Klasse6", "Biologie", "Versuch.pdf"],
  ["H:", "Klasse6", "Stundenplan.pdf"],
];

const pfadeView: LabView = {
  handles: {
    stepHandle: {
      y: "schritt",
      drag(point) {
        const s = Math.round(1 + clampTo((point.y - 54) / 264, 0, 1) * 4);
        return { schritt: clampTo(s, 1, 5) };
      },
    },
  },
  render(v) {
    const ziel = v.ziel ?? 0;
    const art = v.pfadart ?? 0;
    const trenner = v.trenner ?? 0;
    const schritt = v.schritt ?? 1;
    const parts = PFAD_ZIELE[ziel] ?? PFAD_ZIELE[0];
    const show = art > 0;
    const active = new Set(parts.slice(0, schritt));

    const pill = (cx: number, cy: number, w: number, label: string, on: boolean, root = false) =>
      box(
        cx - w / 2,
        cy - 25,
        w,
        50,
        on ? GREEN_SOFT : root ? INDIGO_SOFT : PAPER,
        12,
        `stroke="${on ? GREEN : root ? INDIGO : SLATE}" stroke-width="${on ? 5 : 3}"`,
      ) + text(cx, cy, label, 36, on ? GREEN : root ? INDIGO : INK);

    const onEdge = (a: string, b: string) => show && active.has(a) && active.has(b);
    const edge = (x1: number, y1: number, x2: number, y2: number, a: string, b: string) =>
      line(x1, y1, x2, y2, onEdge(a, b) ? GREEN : SLATE, onEdge(a, b) ? 8 : 4);

    const rightBranchLabel = ziel === 3 ? "Stundenplan.pdf" : "Biologie";
    const leftL4Label = ziel === 0 ? "Hausaufgabe.odt" : "Bilder";

    const tree =
      edge(270, 79, 270, 97, "H:", "Klasse6") +
      edge(270, 147, 178, 165, "Klasse6", "Informatik") +
      edge(270, 147, 496, 165, "Klasse6", rightBranchLabel) +
      edge(178, 215, 178, 233, "Informatik", leftL4Label) +
      (ziel === 3 ? "" : edge(496, 215, 496, 233, "Biologie", "Versuch.pdf")) +
      (ziel === 1 ? edge(178, 283, 178, 301, "Bilder", "Logo.svg") : "") +
      pill(270, 54, 110, "H:", show && active.has("H:"), true) +
      pill(270, 122, 188, "Klasse6", show && active.has("Klasse6")) +
      pill(178, 190, 236, "Informatik", show && active.has("Informatik")) +
      pill(496, 190, ziel === 3 ? 314 : 196, rightBranchLabel, show && active.has(rightBranchLabel)) +
      pill(188, 258, ziel === 0 ? 332 : 162, leftL4Label, show && active.has(leftL4Label)) +
      (ziel === 3 ? "" : pill(504, 258, 254, "Versuch.pdf", show && active.has("Versuch.pdf"))) +
      (ziel === 1 ? pill(178, 326, 206, "Logo.svg", show && active.has("Logo.svg")) : "");

    const hy = 54 + ((schritt - 1) / 4) * 264;
    const sep = trenner === 0 ? "\\" : "/";
    const reached = parts[Math.min(schritt, parts.length) - 1] ?? "H:";
    const footer = !show
      ? "Zuerst Pfadart wählen"
      : `${art === 1 ? "Absolut" : "Relativ"} (${sep}) · ${reached}`;

    return drawing(
      "Dateibaum mit ziehbarer Pfadtiefe für absolute und relative Pfade",
      backdrop("indigo") +
        box(18, 18, 654, 344, PAPER, 16, `stroke="${INK}" stroke-width="4"`) +
        part("tree", tree) +
        line(732, 54, 732, 318, SLATE, 10) +
        part("step", grip("stepHandle", 732, hy, "Pfadtiefe schrittweise verfolgen") + text(732, 366, `E${schritt}`, 36, INDIGO)) +
        part("status", plate(345, 404, footer, show ? GREEN_SOFT : AMBER_SOFT, show ? GREEN : AMBER_INK)),
    );
  },
};

const VIEWS: Record<string, LabView> = {
  darstellungsformen: darstellungsformenView,
  "punktnotation-objekt": punktnotationView,
  "diagramm-vergleich": diagrammVergleichView,
  "vektor-pixel-lupe": vektorPixelView,
  "vektor-ebenen-gruppen": vektorEbenenView,
  "textdokument-hierarchie": textdokumentView,
  "multimedia-modus": multimediaView,
  "inf6-praesentation-qualitaet": praesentationView,
  "inf6-urheberrecht-quellen": urheberrechtView,
  "inf6-baumstrukturen": baumView,
  "inf6-dateisystem-oop": dateisystemOopView,
  "inf6-pfade-dateizugriff": pfadeView,
};

export function labView(kind: string): LabView {
  return VIEWS[kind] ?? darstellungsformenView;
}
