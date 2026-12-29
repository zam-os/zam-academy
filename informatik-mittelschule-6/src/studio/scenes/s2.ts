// Six bespoke reactive opening scenes for Inf6 LB 2 (Programmieren mit Karo).
// All coordinates sit inside 800×400 and every label uses font-size >= 36.
import {
  AMBER,
  AMBER_SOFT,
  backdrop,
  BLUE,
  box,
  cross,
  dot,
  GREEN,
  GREEN_SOFT,
  INDIGO,
  INDIGO_SOFT,
  INK,
  karoBot,
  line,
  ORANGE,
  PAPER,
  plate,
  RED,
  RED_SOFT,
  SLATE,
  text,
  tick,
} from "./ink";
import { at, type Picture } from "./picture";

const card = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill = PAPER,
  border = SLATE,
): string =>
  box(x, y, w, h, fill, 16, `stroke="${border}" stroke-width="4"`);

/* 7. Abläufe zerlegen, Sequenz & Struktogramm (beats: 0..3) */
export const PIC_SEQUENZ: Picture = {
  label: "Karo fährt auf einem Spielfeld Schritt für Schritt nach einem Struktogramm",
  art: (look) => {
    const step = Number(look) || 0;
    // 3x3 mini grid on left: Karo starts at (0, 2) heading 0 (North),
    // step 1: vor -> (0, 1, N); step 2: rechts -> (0, 1, O); step 3: vor -> (1, 1, O) = star!
    const states: Array<{ x: number; y: number; h: 0 | 1 | 2 | 3 }> = [
      { x: 0, y: 2, h: 0 },
      { x: 0, y: 1, h: 0 },
      { x: 0, y: 1, h: 1 },
      { x: 1, y: 1, h: 1 },
    ];
    const st = states[step] ?? states[0];
    let out = backdrop("indigo", 400);
    const left = 54;
    const top = 46;
    const cell = 102;
    for (let gy = 0; gy < 3; gy++) {
      for (let gx = 0; gx < 3; gx++) {
        const isStar = gx === 1 && gy === 1;
        out += box(
          left + gx * cell,
          top + gy * cell,
          cell - 8,
          cell - 8,
          isStar ? AMBER_SOFT : PAPER,
          12,
          `stroke="${isStar ? ORANGE : SLATE}" stroke-width="3"`,
        );
        if (isStar) out += text(left + gx * cell + 47, top + gy * cell + 47, "★", 46, ORANGE);
      }
    }
    out += at(
      left + st.x * cell + 47,
      top + st.y * cell + 47,
      karoBot(st.h, 1.05),
    );

    // Structogram on right
    const blocks = ["1. vor gehen", "2. rechts drehen", "3. vor gehen"];
    out += text(584, 52, "Struktogramm", 38, INDIGO);
    blocks.forEach((label, idx) => {
      const y = 90 + idx * 82;
      const active = step === idx + 1;
      const done = step > idx + 1;
      out += card(
        406,
        y,
        356,
        72,
        active ? GREEN_SOFT : done ? INDIGO_SOFT : PAPER,
        active ? GREEN : INDIGO,
      );
      out += text(432, y + 36, label, 38, INK, "start");
    });
    if (step === 3) {
      out += plate(584, 360, "Ziel erreicht!", GREEN_SOFT, GREEN, 36);
    }
    return out;
  },
};

/* 8. Bedingungen formulieren und prüfen (choose: 0=Start, 1=vorne frei, 2=vorne Stein, 3=nicht am Rand) */
export const PIC_BEDINGUNG: Picture = {
  label: "Karo prüft mit einem Sensor, ob eine Bedingung wahr oder falsch ist",
  art: (look) => {
    const mode = Number(look) || 0;
    const isTrue = mode === 2 || mode === 3;
    const cond =
      mode === 1
        ? "vorne frei"
        : mode === 2
          ? "vorne Stein"
          : mode === 3
            ? "nicht am Rand"
            : "Bedingung ?";
    let out = backdrop("indigo", 400);
    // 3x3 field with stone at (1, 0) and Karo at (1, 1) facing North
    const left = 48;
    const top = 46;
    const cell = 102;
    for (let gy = 0; gy < 3; gy++) {
      for (let gx = 0; gx < 3; gx++) {
        const stone = gx === 1 && gy === 0;
        const probe = (mode === 1 || mode === 2) && gx === 1 && gy === 0;
        out += box(
          left + gx * cell,
          top + gy * cell,
          cell - 8,
          cell - 8,
          stone ? RED_SOFT : PAPER,
          12,
          `stroke="${probe ? AMBER : stone ? RED : SLATE}" stroke-width="${probe ? 6 : 3}"`,
        );
        if (stone) out += text(left + gx * cell + 47, top + gy * cell + 47, "Stein", 36, RED);
      }
    }
    out += at(left + cell + 47, top + cell + 47, karoBot(0, 1.05));

    // Result panel on right
    out += card(396, 46, 366, 300, PAPER, INDIGO);
    out += text(579, 100, cond, 40, INDIGO);
    if (mode === 0) {
      out += plate(579, 214, "WAHR / FALSCH", AMBER_SOFT, ORANGE, 36);
    } else {
      out += plate(
        579,
        204,
        isTrue ? "WAHR" : "FALSCH",
        isTrue ? GREEN_SOFT : RED_SOFT,
        isTrue ? GREEN : RED,
        46,
      );
      out += text(
        579,
        294,
        mode === 1
          ? "Stein blockiert"
          : mode === 2
            ? "Stein liegt voraus"
            : "Feld liegt innen",
        36,
        SLATE,
      );
    }
    return out;
  },
};

/* 9. Alternative: wenn–dann–sonst (choose: 0=Start, 1=Weg frei -> sonst, 2=Stein -> dann) */
export const PIC_ALTERNATIVE: Picture = {
  label: "Ein Verzweigungs-Struktogramm schaltet zwischen dann-Zweig und sonst-Zweig",
  art: (look) => {
    const mode = Number(look) || 0;
    const hasStone = mode === 2;
    const branch = mode === 2 ? "then" : mode === 1 ? "else" : "none";
    let out = backdrop("indigo", 400);

    // Mini track on left (2 vertical cells)
    out += card(42, 46, 216, 306, PAPER, SLATE);
    out += box(
      82,
      74,
      136,
      110,
      hasStone ? RED_SOFT : GREEN_SOFT,
      12,
      `stroke="${hasStone ? RED : GREEN}" stroke-width="4"`,
    );
    out += text(150, 129, hasStone ? "Stein" : "frei", 38, hasStone ? RED : GREEN);
    out += box(82, 206, 136, 110, PAPER, 12, `stroke="${SLATE}" stroke-width="3"`);
    out += at(150, 261, karoBot(hasStone ? 1 : 0, 1.05));

    // Nassi-Shneiderman branch on right
    const bx = 294;
    const by = 46;
    const bw = 468;
    out += box(bx, by, bw, 116, PAPER, 0, `stroke="${INK}" stroke-width="4"`);
    out += line(bx, by, bx + bw / 2, by + 116, INK, 4);
    out += line(bx + bw, by, bx + bw / 2, by + 116, INK, 4);
    out += text(bx + bw / 2, by + 36, "vorne Stein?", 38, INK);
    out += text(bx + 18, by + 92, "wahr", 36, branch === "then" ? GREEN : SLATE, "start");
    out += text(bx + bw - 18, by + 92, "falsch", 36, branch === "else" ? BLUE : SLATE, "end");

    out += box(
      bx,
      by + 116,
      bw / 2,
      146,
      branch === "then" ? GREEN_SOFT : PAPER,
      0,
      `stroke="${INK}" stroke-width="4"`,
    );
    out += box(
      bx + bw / 2,
      by + 116,
      bw / 2,
      146,
      branch === "else" ? INDIGO_SOFT : PAPER,
      0,
      `stroke="${INK}" stroke-width="4"`,
    );
    out += text(bx + bw / 4, by + 190, "rechts", 40, branch === "then" ? GREEN : INK);
    out += text(bx + (bw * 3) / 4, by + 190, "vor", 40, branch === "else" ? INDIGO : INK);

    if (mode > 0) {
      out += plate(
        bx + bw / 2,
        352,
        branch === "then" ? "dann-Zweig läuft!" : "sonst-Zweig läuft!",
        branch === "then" ? GREEN_SOFT : INDIGO_SOFT,
        branch === "then" ? GREEN : INDIGO,
        36,
      );
    }
    return out;
  },
};

/* 10. Bedingte Wiederholung (slide: 0..3 freie Felder vor Stein) */
export const PIC_SCHLEIFE: Picture = {
  label: "Karo fährt solange vorne frei bis vor den Stein, bei 0 freien Feldern sofort Stopp",
  art: (look) => {
    const free = Number(look) || 0;
    let out = backdrop("indigo", 400);
    // 5 horizontal cells: start at 0, stone at free + 1
    const left = 54;
    const top = 66;
    const cell = 138;
    for (let i = 0; i < 5; i++) {
      const stone = i === free + 1;
      const visited = i > 0 && i <= free;
      out += box(
        left + i * cell,
        top,
        cell - 10,
        118,
        stone ? RED_SOFT : visited ? GREEN_SOFT : PAPER,
        14,
        `stroke="${stone ? RED : visited ? GREEN : SLATE}" stroke-width="4"`,
      );
      if (stone) out += text(left + i * cell + 64, top + 59, "Stein", 38, RED);
    }
    // Karo stops at cell `free` facing East (1)
    out += at(left + free * cell + 64, top + 59, karoBot(1, 1.1));

    // L-frame summary below
    out += box(54, 218, 690, 56, INDIGO_SOFT, 12, `stroke="${INDIGO}" stroke-width="4"`);
    out += text(399, 246, "solange vorne frei: vor gehen", 38, INDIGO);
    out += plate(
      400,
      334,
      free === 0
        ? "0 Durchläufe: sofort Stopp!"
        : `${free} ${free === 1 ? "Durchlauf" : "Durchläufe"} bis vor den Stein`,
      free === 0 ? AMBER_SOFT : GREEN_SOFT,
      free === 0 ? ORANGE : GREEN,
      38,
    );
    return out;
  },
};

/* 11. Grundstrukturen schachteln (beats: 0..3 um L-Kurve zum Stern) */
export const PIC_SCHACHTEL: Picture = {
  label: "Geschachteltes Struktogramm lenkt Karo um eine Ecke bis zum Stern",
  art: (look) => {
    const step = Number(look) || 0;
    const positions: Array<{ x: number; y: number; h: 0 | 1 | 2 | 3; note: string }> = [
      { x: 0, y: 2, h: 0, note: "Start: nicht auf Stern" },
      { x: 0, y: 0, h: 0, note: "vorne frei → vor" },
      { x: 0, y: 0, h: 1, note: "Wand → rechts drehen" },
      { x: 2, y: 0, h: 1, note: "Stern erreicht → Ende!" },
    ];
    const st = positions[step] ?? positions[0];
    let out = backdrop("indigo", 400);

    // 3x3 L-corridor on left: free cells (0,2),(0,1),(0,0),(1,0),(2,0=star), rest walls
    const left = 42;
    const top = 46;
    const cell = 100;
    for (let gy = 0; gy < 3; gy++) {
      for (let gx = 0; gx < 3; gx++) {
        const wall = gx > 0 && gy > 0;
        const star = gx === 2 && gy === 0;
        out += box(
          left + gx * cell,
          top + gy * cell,
          cell - 8,
          cell - 8,
          wall ? "#cbd5e1" : star ? AMBER_SOFT : PAPER,
          12,
          `stroke="${star ? ORANGE : SLATE}" stroke-width="3"`,
        );
        if (star) out += text(left + gx * cell + 46, top + gy * cell + 46, "★", 46, ORANGE);
      }
    }
    out += at(left + st.x * cell + 46, top + st.y * cell + 46, karoBot(st.h, 1.0));

    // Nested structogram on right
    const sx = 374;
    out += box(sx, 36, 394, 248, INDIGO_SOFT, 10, `stroke="${INDIGO}" stroke-width="4"`);
    out += text(sx + 20, 68, "solange nicht ★", 36, INDIGO, "start");
    // Inner branch
    const bx = sx + 26;
    const by = 100;
    const bw = 342;
    out += box(bx, by, bw, 94, PAPER, 0, `stroke="${INK}" stroke-width="3"`);
    out += line(bx, by, bx + bw / 2, by + 94, INK, 3);
    out += line(bx + bw, by, bx + bw / 2, by + 94, INK, 3);
    out += text(bx + bw / 2, by + 26, "vorne frei?", 36, INK);
    out += box(
      bx,
      by + 94,
      bw / 2,
      78,
      step === 1 ? GREEN_SOFT : PAPER,
      0,
      `stroke="${INK}" stroke-width="3"`,
    );
    out += box(
      bx + bw / 2,
      by + 94,
      bw / 2,
      78,
      step === 2 ? AMBER_SOFT : PAPER,
      0,
      `stroke="${INK}" stroke-width="3"`,
    );
    out += text(bx + bw / 4, by + 133, "vor", 38, step === 1 ? GREEN : INK);
    out += text(bx + (bw * 3) / 4, by + 133, "rechts", 38, step === 2 ? ORANGE : INK);

    out += plate(570, 342, st.note, step === 3 ? GREEN_SOFT : PAPER, step === 3 ? GREEN : INK, 36);
    return out;
  },
};

/* 12. Testen und Optimieren (choose: 0=Start, 1=Test 3, 2=Randfall 0, 3=Optimiert) */
export const PIC_TESTEN: Picture = {
  label: "Prüfstand vergleicht starres Programm und Schleife im Normal- und Randfall",
  art: (look) => {
    const mode = Number(look) || 0;
    let out = backdrop("indigo", 400);
    const title =
      mode === 3 ? "solange vorne frei: vor (2 Blöcke)" : "vor · vor · vor (starr)";
    out += card(40, 26, 720, 74, PAPER, INDIGO);
    out += text(400, 63, title, 38, INDIGO);

    const tests = [
      {
        label: "Länge 3",
        state: mode === 0 ? "open" : "ok",
      },
      {
        label: "Randfall 0",
        state: mode === 0 || mode === 1 ? "open" : mode === 2 ? "bad" : "ok",
      },
      {
        label: "Länge 5",
        state: mode === 3 ? "ok" : mode === 2 ? "bad" : "open",
      },
    ];
    tests.forEach((t, i) => {
      const tx = 40 + i * 248;
      const fill =
        t.state === "ok" ? GREEN_SOFT : t.state === "bad" ? RED_SOFT : PAPER;
      const border =
        t.state === "ok" ? GREEN : t.state === "bad" ? RED : SLATE;
      out += card(tx, 126, 224, 152, fill, border);
      out += text(tx + 112, 166, t.label, 38, INK);
      if (t.state === "ok") out += tick(tx + 112, 232, 0.95);
      else if (t.state === "bad") out += cross(tx + 112, 232, 0.95);
      else out += dot(tx + 112, 232, 20, "#cbd5e1");
    });

    const msg =
      mode === 0
        ? { t: "Prüfe Normal- und Randfälle!", fill: AMBER_SOFT, col: ORANGE }
        : mode === 1
          ? { t: "Bei Länge 3 klappt es scheinbar", fill: AMBER_SOFT, col: ORANGE }
          : mode === 2
            ? { t: "Randfall 0 entlarvt den Fehler!", fill: RED_SOFT, col: RED }
            : { t: "Schleife besteht alle Testfälle!", fill: GREEN_SOFT, col: GREEN };
    out += plate(400, 340, msg.t, msg.fill, msg.col, 38);
    return out;
  },
};
