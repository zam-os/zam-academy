// Six bespoke reactive opening scenes for Inf6 LB 1 (Digitaler Informationsaustausch).
// All coordinates sit inside 800×400 and every label uses font-size >= 36.
import {
  AMBER,
  AMBER_SOFT,
  arrow,
  backdrop,
  BLUE,
  box,
  cross,
  dot,
  GREEN,
  GREEN_SOFT,
  INK,
  ORANGE,
  PAPER,
  plate,
  RED,
  RED_SOFT,
  shape,
  SLATE,
  stroke,
  TEAL,
  TEAL_SOFT,
  text,
  tick,
} from "./ink";
import { at, type Picture, when } from "./picture";

const card = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill = PAPER,
  border = SLATE,
): string =>
  box(x, y, w, h, fill, 16, `stroke="${border}" stroke-width="4"`);

/* 1. Verfeinerte Suchstrategien (choose: 0=lose, 1="...", 2=-shop, 3=site:bayern.de) */
export const PIC_SUCHE: Picture = {
  label: "Ein Suchfenster mit Treffern zum Biber, das auf Suchoperatoren reagiert",
  art: (look) => {
    const query =
      look === "1"
        ? '"biber in bayern"'
        : look === "2"
          ? "biber -shop -lied"
          : look === "3"
            ? "biber site:bayern.de"
            : "biber bayern";
    const rows = [
      { label: "Biber-Schutz · bayern.de", ok: true, show: true },
      {
        label: "Biber-Bettwäsche · Shop",
        ok: false,
        show: look === "0",
      },
      {
        label: "Kinderlied: Kleiner Biber",
        ok: false,
        show: look === "0" || look === "1",
      },
      {
        label: "Lebensraum · bayern.de",
        ok: true,
        show: true,
      },
    ];
    let out = backdrop("teal", 400);
    // Browser search bar
    out += card(40, 26, 720, 74, PAPER, TEAL);
    out += dot(82, 63, 18, TEAL_SOFT, `stroke="${TEAL}" stroke-width="4"`);
    out += stroke("M95 76L108 89", TEAL, 5);
    out += text(124, 63, query, 38, INK, "start");

    // Result rows
    let visibleIdx = 0;
    for (const r of rows) {
      if (!r.show) continue;
      const y = 122 + visibleIdx * 66;
      visibleIdx += 1;
      out += card(
        40,
        y,
        720,
        56,
        r.ok ? GREEN_SOFT : RED_SOFT,
        r.ok ? GREEN : RED,
      );
      out += text(70, y + 28, r.label, 36, INK, "start");
      out += r.ok ? tick(724, y + 28, 0.72) : cross(724, y + 28, 0.72);
    }
    if (look === "3") {
      out += plate(400, 310, "Nur 2 amtliche Fachseiten!", GREEN_SOFT, GREEN, 38);
    }
    return out;
  },
};

/* 2. Informationsqualität & Medienwirkung (finds: titel, datum, impressum) */
export const PIC_QUALITAET: Picture = {
  label: "Eine Online-Meldung mit drei prüfbaren Warnsignalen",
  art: `${backdrop("teal", 400)}
    ${card(36, 22, 728, 356, PAPER, SLATE)}
    ${box(56, 40, 688, 84, RED_SOFT, 12, `stroke="${RED}" stroke-width="3"`)}
    ${text(76, 82, "SCHOCK!! GIFT?!", 38, RED, "start")}
    ${box(56, 152, 324, 82, AMBER_SOFT, 12, `stroke="${ORANGE}" stroke-width="3"`)}
    ${text(76, 193, "2012", 38, INK, "start")}
    ${box(400, 152, 344, 82, "#f1f5f9", 12, `stroke="${SLATE}" stroke-width="3"`)}
    ${text(572, 193, "0 Belege genannt", 36, SLATE)}
    ${box(56, 262, 688, 84, "#f1f5f9", 12, `stroke="${SLATE}" stroke-width="3"`)}
    ${text(76, 304, "Impressum: fehlt", 38, INK, "start")}
    ${when("titel", plate(604, 82, "Reißerisch!", RED_SOFT, RED, 36))}
    ${when("datum", plate(274, 193, "Veraltet!", AMBER_SOFT, ORANGE, 36))}
    ${when("impressum", plate(580, 304, "Kein Absender!", RED_SOFT, RED, 36))}`,
};

/* 3. Urheberrecht & Creative Commons (choose: 0=Foto, 1=©, 2=CC BY, 3=CC BY-ND) */
export const PIC_URHEBER: Picture = {
  label: "Ein fremdes Foto und seine Nutzungsregeln je nach Lizenz",
  art: (look) => {
    let out = backdrop("teal", 400);
    // Photo card on left
    out += card(36, 36, 316, 328, PAPER, SLATE);
    out += box(58, 58, 272, 194, "#bae6fd", 12);
    // Mountain & sun inside photo
    out += dot(268, 108, 28, AMBER);
    out += shape(
      [
        [58, 252],
        [146, 134],
        [226, 252],
      ],
      TEAL,
    );
    out += shape(
      [
        [164, 252],
        [244, 152],
        [330, 252],
      ],
      "#0b5751",
    );
    out += text(194, 304, "Fremdes Foto", 38, INK);

    // License status board on right
    out += card(382, 36, 382, 328, PAPER, TEAL);
    if (look === "0") {
      out += plate(573, 114, "Ohne ©-Zeichen?", AMBER_SOFT, ORANGE, 38);
      out += text(573, 212, "Tippe eine Lizenz", 38, SLATE);
      out += text(573, 274, "und prüfe sie!", 38, SLATE);
    } else if (look === "1") {
      out += plate(573, 106, "Urheberrecht", RED_SOFT, RED, 40);
      out += cross(424, 206, 0.85);
      out += text(460, 206, "Sofort geschützt", 36, INK, "start");
      out += text(573, 294, "Nicht einfach teilen!", 36, RED);
    } else if (look === "2") {
      out += plate(573, 106, "CC BY", GREEN_SOFT, GREEN, 42);
      out += tick(424, 206, 0.85);
      out += text(460, 206, "Teilen erlaubt", 36, GREEN, "start");
      out += text(573, 294, "Mit Name & Quelle", 36, INK);
    } else {
      out += plate(573, 106, "CC BY-ND", AMBER_SOFT, ORANGE, 40);
      out += tick(422, 198, 0.82);
      out += text(456, 198, "Original teilen", 36, GREEN, "start");
      out += cross(422, 286, 0.82);
      out += text(456, 286, "Bearbeitet teilen", 36, RED, "start");
    }
    return out;
  },
};

/* 4. Personenbezogene Daten (finds: handy, foto, rechner) */
export const PIC_DATEN: Picture = {
  label: "Alltagsszene mit Smartphone, Klassenfoto und offenem Schulrechner",
  art: `${backdrop("teal", 400)}
    ${card(28, 26, 224, 348, PAPER, SLATE)}
    ${box(58, 46, 164, 140, "#dbeafe", 16, `stroke="${BLUE}" stroke-width="4"`)}
    ${dot(140, 92, 22, ORANGE)}
    ${dot(140, 88, 8, PAPER)}
    ${text(140, 152, "GPS", 36, INK)}
    ${text(140, 324, "Handy", 38, INK)}

    ${card(288, 26, 224, 348, PAPER, SLATE)}
    ${box(314, 46, 172, 140, "#fef3c7", 12, `stroke="${ORANGE}" stroke-width="4"`)}
    ${dot(364, 96, 20, TEAL)}
    ${dot(436, 96, 20, BLUE)}
    ${box(340, 122, 48, 44, TEAL, 14)}
    ${box(412, 122, 48, 44, BLUE, 14)}
    ${text(400, 324, "Klassenfoto", 38, INK)}

    ${card(548, 26, 224, 348, PAPER, SLATE)}
    ${box(572, 46, 176, 108, "#e0e7ff", 10, `stroke="${SLATE}" stroke-width="4"`)}
    ${text(660, 100, "Offen!", 38, RED)}
    ${box(620, 154, 80, 16, SLATE, 4)}
    ${box(596, 170, 128, 12, SLATE, 4)}
    ${text(660, 324, "Schul-PC", 38, INK)}

    ${when("handy", `${tick(226, 52, 0.8)}${plate(140, 240, "Sparsam!", GREEN_SOFT, GREEN, 36)}`)}
    ${when("foto", `${tick(486, 52, 0.8)}${plate(400, 240, "Fragen!", GREEN_SOFT, GREEN, 36)}`)}
    ${when("rechner", `${tick(746, 52, 0.8)}${plate(660, 240, "Abmelden!", GREEN_SOFT, GREEN, 36)}`)}`,
};

/* 5. Passwörter & Virenschutz (slide: 0..3) */
export const PIC_PASSWORT: Picture = {
  label: "Ein Passwort-Tresor zeigt Stärke von kurz bis Passphrase mit Updates",
  art: (look) => {
    const stops = [
      {
        pw: "Hund12!",
        meter: 120,
        col: RED,
        soft: RED_SOFT,
        badge: "Kurz & erratbar",
        shield: false,
      },
      {
        pw: "M6KhhI&u8U!2",
        meter: 360,
        col: ORANGE,
        soft: AMBER_SOFT,
        badge: "12 Z. Merksatz",
        shield: false,
      },
      {
        pw: "KranichWolkeTanneGabel",
        meter: 520,
        col: TEAL,
        soft: TEAL_SOFT,
        badge: "22 Z. Passphrase",
        shield: false,
      },
      {
        pw: "KranichWolkeTanneGabel",
        meter: 640,
        col: GREEN,
        soft: GREEN_SOFT,
        badge: "+ Updates & Schutz",
        shield: true,
      },
    ];
    const s = stops[Number(look)] ?? stops[0];
    let out = backdrop("teal", 400);
    out += card(40, 28, 720, 120, PAPER, s.col);
    out += text(400, 88, s.pw, 40, INK);

    // Strength bar
    out += box(80, 178, 640, 44, "#d8e2ec", 22);
    out += box(80, 178, s.meter, 44, s.col, 22);

    // Status plate + optional shield
    out += plate(s.shield ? 310 : 400, 306, s.badge, s.soft, s.col, 38);
    if (s.shield) {
      out += at(
        652,
        304,
        `<path d="M0-54L46-36V8C46 32 22 46 0 54C-22 46-46 32-46 8V-36Z" fill="${GREEN}" stroke="${INK}" stroke-width="4"/>${stroke("M-18 2L-4 16 22-14", "#fff", 8)}`,
      );
    }
    return out;
  },
};

/* 6. Datensicherung (beats: 0=Normal, 1=Platte kaputt, 2=Stick+Cloud retten) */
export const PIC_BACKUP: Picture = {
  label: "Ein Laptop, ein USB-Stick und eine Schulcloud beim Festplattendefekt",
  art: (look) => {
    const crash = look === "1" || look === "2";
    const rescued = look === "2";
    let out = backdrop("teal", 400);

    // Laptop
    out += card(
      36,
      54,
      214,
      224,
      crash ? RED_SOFT : PAPER,
      crash ? RED : SLATE,
    );
    out += text(143, 108, "Laptop", 38, INK);
    out += crash ? cross(143, 184, 1.05) : tick(143, 184, 1.05);
    out += text(143, 248, crash ? "Defekt!" : "Original", 36, crash ? RED : GREEN);

    // USB-Stick
    out += card(
      294,
      54,
      214,
      224,
      rescued ? GREEN_SOFT : PAPER,
      rescued ? GREEN : SLATE,
    );
    out += text(401, 108, "USB-Stick", 38, INK);
    out += rescued
      ? tick(401, 184, 1.05)
      : dot(401, 184, 24, "#cbd5e1");
    out += text(401, 248, rescued ? "Intakt" : "Ohne Kopie", 36, rescued ? GREEN : SLATE);

    // Schulcloud
    out += card(
      552,
      54,
      214,
      224,
      rescued ? GREEN_SOFT : PAPER,
      rescued ? GREEN : SLATE,
    );
    out += text(659, 108, "Schulcloud", 38, INK);
    out += rescued
      ? tick(659, 184, 1.05)
      : dot(659, 184, 24, "#cbd5e1");
    out += text(659, 248, rescued ? "2. Ort" : "Leer", 36, rescued ? GREEN : SLATE);

    if (rescued) {
      out += arrow(294, 166, 252, 166, GREEN, 6);
      out += arrow(552, 166, 510, 166, GREEN, 6);
    }

    const banner =
      look === "0"
        ? { t: "Alles liegt nur auf dem Laptop", fill: AMBER_SOFT, col: ORANGE }
        : look === "1"
          ? { t: "Festplatte defekt: Dateien weg!", fill: RED_SOFT, col: RED }
          : { t: "Getrennte Kopien retten alles!", fill: GREEN_SOFT, col: GREEN };
    out += plate(400, 342, banner.t, banner.fill, banner.col, 38);
    return out;
  },
};
