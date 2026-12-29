// Crisp 800-wide studio LabViews for all 12 Informatik 6 workshops.
// Every <text> uses font-size >= 36 so it stays >= 14.4 px on a 320 px screen.
// Preserves every lab's exact domain logic, parameters, drag handles and goals.
import {
  type Command,
  type Field,
  fieldLabel,
  type FigureState,
  frontFree,
  frontObstacle,
  HEADING_NAMES,
  onStar,
  runNestedLoop,
  runRepeatTimes,
  runSequence,
  runWhileCondition,
  startAt,
} from "../../lab/figur";
import type { LabValues, LabView } from "../../model/types";
import {
  AMBER,
  AMBER_SOFT,
  backdrop,
  BLUE,
  box,
  clampTo,
  cross,
  drawing,
  GREEN,
  GREEN_SOFT,
  grip,
  gripRing,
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
  TEAL,
  TEAL_SOFT,
  text,
  tick,
} from "./ink";
import { at } from "./picture";

const card = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill = PAPER,
  border = SLATE,
): string =>
  box(x, y, w, h, fill, 16, `stroke="${border}" stroke-width="4"`);

/* ─── 1. Such-Filter-Werkstatt ───────────────────────────────────────────── */

interface SearchHit {
  short: string;
  year: number;
  domain: string;
  exactPhrase: boolean;
  shop: boolean;
  song: boolean;
  relevant: boolean;
}

const SEARCH_HITS: SearchHit[] = [
  { short: "Biber-Schutz · bayern.de", year: 2025, domain: "bayern.de", exactPhrase: true, shop: false, song: false, relevant: true },
  { short: "Lebensraum · bayern.de", year: 2024, domain: "bayern.de", exactPhrase: true, shop: false, song: false, relevant: true },
  { short: "Naturpark · bayern.de", year: 2022, domain: "bayern.de", exactPhrase: true, shop: false, song: false, relevant: true },
  { short: "Merkblatt · bayern.de", year: 2016, domain: "bayern.de", exactPhrase: true, shop: false, song: false, relevant: true },
  { short: "Kinderlied: Biber", year: 2023, domain: "musik.example", exactPhrase: true, shop: false, song: true, relevant: false },
  { short: "Bettwäsche · Shop", year: 2025, domain: "shop.example", exactPhrase: false, shop: true, song: false, relevant: false },
  { short: "Flanell Biber · Shop", year: 2024, domain: "kauf.example", exactPhrase: false, shop: true, song: false, relevant: false },
  { short: "Reiseblog: Isar-Biber", year: 2023, domain: "blog.example", exactPhrase: false, shop: false, song: false, relevant: true },
  { short: "Schülerzeitung Biber", year: 2012, domain: "schule.example", exactPhrase: true, shop: false, song: false, relevant: true },
  { short: "Vereinsfest Maskottchen", year: 2024, domain: "verein.example", exactPhrase: false, shop: false, song: false, relevant: false },
];

function filterHits(v: LabValues): SearchHit[] {
  return SEARCH_HITS.filter((hit) => {
    if (v.begriff === 1 && !hit.exactPhrase) return false;
    if (v.ausschluss === 1 && hit.song) return false;
    if (v.ausschluss === 2 && hit.shop) return false;
    if (v.siteFilter === 1 && hit.domain !== "bayern.de") return false;
    if (hit.year < v.zeitraum) return false;
    return true;
  });
}

const suchView: LabView = {
  handles: {
    zeitHandle: {
      x: "zeitraum",
      drag(point): Partial<LabValues> {
        const t = clampTo((point.x - 86) / 628, 0, 1);
        const yr = Math.round((2010 + t * 16) / 2) * 2;
        return { zeitraum: clampTo(yr, 2010, 2026) };
      },
    },
  },
  render(v) {
    const list = filterHits(v);
    const rel = list.filter((h) => h.relevant).length;
    const noise = list.length - rel;
    const hx = 86 + ((v.zeitraum - 2010) / 16) * 628;

    let out = backdrop("teal", 440);
    // Summary bar at top
    out += card(28, 20, 744, 68, noise === 0 && rel >= 2 ? GREEN_SOFT : PAPER, TEAL);
    out += text(56, 54, `${rel} fachlich`, 38, GREEN, "start");
    out += text(744, 54, `${noise} unpassend`, 38, noise === 0 ? GREEN : RED, "end");

    // Top 3 visible hits
    const shown = list.slice(0, 3);
    if (shown.length === 0) {
      out += card(28, 108, 744, 174, PAPER, SLATE);
      out += text(400, 195, "0 Treffer (Zeitraum lockern)", 38, SLATE);
    } else {
      shown.forEach((hit, idx) => {
        const y = 104 + idx * 62;
        out += card(
          28,
          y,
          744,
          54,
          hit.relevant ? GREEN_SOFT : RED_SOFT,
          hit.relevant ? GREEN : RED,
        );
        out += text(54, y + 27, hit.short, 36, INK, "start");
        out += text(744, y + 27, String(hit.year), 36, SLATE, "end");
      });
      if (list.length > 3) {
        out += text(400, 308, `+ ${list.length - 3} weitere Treffer`, 36, SLATE);
      }
    }

    // Time slider bar at bottom
    out += line(86, 348, 714, 348, SLATE, 8);
    out += line(hx, 348, 714, 348, TEAL, 10);
    out += text(48, 404, "2010", 36, SLATE, "start");
    out += text(752, 404, "2026", 36, SLATE, "end");
    out += plate(400, 404, `ab ${v.zeitraum}`, TEAL_SOFT, TEAL, 36);
    out += grip("zeitHandle", hx, 348, "Treffer ab Jahr", TEAL);
    return drawing("Such-Filter-Werkstatt", out, 440);
  },
};

/* ─── 2. Quellen-Prüfer ──────────────────────────────────────────────────── */

const quellenView: LabView = {
  handles: {
    belegeHandle: {
      x: "quellenAnzahl",
      drag(point): Partial<LabValues> {
        const t = clampTo((point.x - 74) / 280, 0, 1);
        return { quellenAnzahl: clampTo(Math.round(t * 3), 0, 3) };
      },
    },
    alterHandle: {
      x: "alterJahre",
      drag(point): Partial<LabValues> {
        const t = clampTo((point.x - 446) / 280, 0, 1);
        return { alterJahre: clampTo(Math.round(t * 12), 0, 12) };
      },
    },
  },
  render(v) {
    const allOk =
      v.absender === 2 &&
      v.tonfall === 1 &&
      v.quellenAnzahl >= 2 &&
      v.alterJahre <= 2;
    const headline =
      v.tonfall === 1 ? "Trinkwasserbericht 2026" : "SCHOCK!! SKANDAL!!";
    const sender =
      v.absender === 2
        ? "Landesamt · Impressum ✓"
        : v.absender === 1
          ? "Hersteller-Werbung"
          : "Anonym · kein Impressum";
    const bx = 74 + (v.quellenAnzahl / 3) * 280;
    const ax = 446 + (v.alterJahre / 12) * 280;

    let out = backdrop("teal", 440);
    out += card(28, 16, 744, 166, allOk ? GREEN_SOFT : PAPER, allOk ? GREEN : SLATE);
    out += text(400, 56, headline, 40, v.tonfall === 1 ? GREEN : RED);
    out += text(400, 104, sender, 36, v.absender === 2 ? INK : ORANGE);
    out += plate(
      400,
      154,
      allOk ? "Hohe Qualität ✓" : "Noch nicht zitierfähig",
      allOk ? GREEN_SOFT : RED_SOFT,
      allOk ? GREEN : RED,
      36,
    );

    // Two slider boxes
    out += card(28, 200, 360, 214, PAPER, SLATE);
    out += text(208, 240, "Belege", 38, INK);
    out += line(74, 302, 354, 302, SLATE, 8);
    out += text(208, 370, `${v.quellenAnzahl} Quellen`, 38, v.quellenAnzahl >= 2 ? GREEN : RED);
    out += grip("belegeHandle", bx, 302, "Anzahl Belege", TEAL);

    out += card(412, 200, 360, 214, PAPER, SLATE);
    out += text(592, 240, "Alter", 38, INK);
    out += line(446, 302, 726, 302, SLATE, 8);
    out += text(592, 370, `${v.alterJahre} ${v.alterJahre === 1 ? "Jahr" : "Jahre"}`, 38, v.alterJahre <= 2 ? GREEN : RED);
    out += grip("alterHandle", ax, 302, "Alter in Jahren", ORANGE);
    return drawing("Quellen-Prüfer", out, 440);
  },
};

/* ─── 3. Creative-Commons-Lizenzprüfer ───────────────────────────────────── */

const CC_LABELS = [
  "© Alle Rechte",
  "CC0 (frei)",
  "CC BY",
  "CC BY-SA",
  "CC BY-NC",
  "CC BY-ND",
] as const;

const CC_PLANS = [
  "Original + Quelle",
  "Privat bearbeiten",
  "Bearbeitet teilen",
  "Kommerziell nutzen",
  "Ohne Urheber teilen",
] as const;

function ccAllowed(lizenz: number, nutzung: number): { ok: boolean; short: string } {
  if (lizenz === 0) return { ok: false, short: "Geschützt ohne Lizenz" };
  if (lizenz === 1) return { ok: true, short: "CC0: frei nutzbar" };
  if (nutzung === 4) return { ok: false, short: "BY verlangt Namen" };
  if (lizenz === 4 && nutzung === 3) return { ok: false, short: "NC: kein Verkauf" };
  if (lizenz === 5 && nutzung === 1) return { ok: true, short: "Privat ohne Teilen ✓" };
  if (lizenz === 5 && nutzung === 2) return { ok: false, short: "ND: kein Teilen!" };
  if (lizenz === 3 && nutzung === 2) return { ok: true, short: "SA: gleiche Lizenz ✓" };
  return { ok: true, short: "Bedingungen erfüllt ✓" };
}

const ccView: LabView = {
  render(v) {
    const res = ccAllowed(v.lizenz, v.nutzung);
    let out = backdrop("teal", 440);
    out += card(36, 24, 728, 108, PAPER, TEAL);
    out += text(68, 78, "Lizenz:", 38, SLATE, "start");
    out += plate(470, 78, CC_LABELS[v.lizenz] ?? "?", TEAL_SOFT, TEAL, 40);

    out += card(36, 152, 728, 104, PAPER, SLATE);
    out += text(68, 204, "Plan:", 38, SLATE, "start");
    out += text(210, 204, CC_PLANS[v.nutzung] ?? "?", 38, INK, "start");

    out += card(
      36,
      276,
      728,
      138,
      res.ok ? GREEN_SOFT : RED_SOFT,
      res.ok ? GREEN : RED,
    );
    out += res.ok ? tick(96, 345, 1.05) : cross(96, 345, 1.05);
    out += text(152, 322, res.ok ? "Erlaubt" : "Nicht erlaubt", 42, res.ok ? GREEN : RED, "start");
    out += text(152, 376, res.short, 36, INK, "start");
    return drawing("Creative-Commons-Lizenzprüfer", out, 440);
  },
};

/* ─── 4. Datenschutz-Werkstatt (6 clickable case cards) ──────────────────── */

const DATEN_CASES = [
  { short: "Name & Adresse", answer: 0 },
  { short: "Juli-Temperatur", answer: 1 },
  { short: "Video teilen", answer: 2 },
  { short: "PC offen lassen", answer: 2 },
  { short: "GPS & Handy-Nr.", answer: 0 },
  { short: "Bücherei-Zeiten", answer: 1 },
] as const;

const DATEN_CATS = ["Offen", "Privatdaten", "Sachangabe", "Verstoß"] as const;

const datenView: LabView = {
  render(v) {
    let out = backdrop("teal", 440);
    DATEN_CASES.forEach((entry, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 24 + col * 384;
      const y = 20 + row * 136;
      const chosen = v[`c${idx}`] ?? 0;
      const ok = chosen === entry.answer + 1;
      const fill = chosen === 0 ? PAPER : ok ? GREEN_SOFT : RED_SOFT;
      const border = chosen === 0 ? SLATE : ok ? GREEN : RED;
      out += `<g class="case-hit" data-select-case="${idx}" role="button" tabindex="0" aria-label="Fall ${idx + 1}: ${entry.short}">`;
      out += card(x, y, 368, 120, fill, border);
      out += text(x + 22, y + 42, `${idx + 1}. ${entry.short}`, 36, INK, "start");
      out += text(
        x + 22,
        y + 92,
        chosen === 0 ? "? zuordnen" : `${ok ? "✓" : "✗"} ${DATEN_CATS[chosen]}`,
        36,
        chosen === 0 ? SLATE : ok ? GREEN : RED,
        "start",
      );
      out += "</g>";
    });
    return drawing("Datenschutz-Werkstatt", out, 440);
  },
};

/* ─── 5. Passwort- und Geräteschutz-Labor ────────────────────────────────── */

function minLen(z: number): number {
  return z === 3 ? 12 : z === 2 ? 15 : z === 1 ? 20 : 27;
}

const passwortView: LabView = {
  handles: {
    laengeHandle: {
      x: "laenge",
      drag(point): Partial<LabValues> {
        const t = clampTo((point.x - 70) / 660, 0, 1);
        return { laenge: clampTo(Math.round(4 + t * 22), 4, 26) };
      },
    },
  },
  render(v) {
    const req = minLen(v.zeichensatz);
    const lenOk = v.laenge >= req;
    const pwOk = lenOk && v.persoenlich === 1;
    const allOk = pwOk && v.schutz === 1;
    const pool =
      v.persoenlich === 0
        ? "max2014geheim!max2014gehei"
        : v.zeichensatz === 0
          ? "kranichwolketannegabelmond"
          : v.zeichensatz === 1
            ? "KranichWolkeTanneGabelMond"
            : v.zeichensatz === 2
              ? "Kranich7Wolke4Tanne9Gabel2"
              : "M6k!sZ9#pW3?bL2&tQ8+nR5@yF";
    const sample = pool.slice(0, v.laenge);
    const hx = 70 + ((v.laenge - 4) / 22) * 660;

    let out = backdrop("teal", 440);
    out += card(28, 20, 744, 92, pwOk ? GREEN_SOFT : PAPER, pwOk ? GREEN : SLATE);
    out += text(400, 66, sample.length > 20 ? `${sample.slice(0, 18)}…` : sample, 38, INK);

    // Length bar with green target zone
    out += line(70, 158, 730, 158, SLATE, 10);
    if (req <= 26) {
      const zx = 70 + ((req - 4) / 22) * 660;
      out += line(zx, 158, 730, 158, GREEN, 14);
    }
    out += text(clampTo(hx, 150, 650), 210, `${v.laenge} Zeichen`, 38, lenOk ? GREEN : RED);
    out += grip("laengeHandle", hx, 158, "Passwortlänge", TEAL);

    // 3 status pills
    const badges = [
      { label: req <= 26 ? `≥ ${req} Z.` : "≥ 2 Arten", ok: lenOk, x: 148 },
      { label: "Kein Wort", ok: v.persoenlich === 1, x: 412 },
      { label: "Updates", ok: v.schutz === 1, x: 664 },
    ];
    for (const b of badges) {
      out += plate(b.x, 286, `${b.ok ? "✓" : "✗"} ${b.label}`, b.ok ? GREEN_SOFT : RED_SOFT, b.ok ? GREEN : RED, 36);
    }

    out += card(28, 344, 744, 74, allOk ? GREEN_SOFT : PAPER, allOk ? GREEN : SLATE);
    out += text(
      400,
      381,
      allOk ? "Sehr gut geschützt ✓" : "Passwort & Schutz noch offen",
      38,
      allOk ? GREEN : ORANGE,
    );
    return drawing("Passwort- und Geräteschutz-Labor", out, 440);
  },
};

/* ─── 6. Datensicherungs-Simulator ───────────────────────────────────────── */

const backupView: LabView = {
  handles: {
    intervallHandle: {
      x: "intervall",
      drag(point): Partial<LabValues> {
        const t = clampTo((point.x - 70) / 660, 0, 1);
        return { intervall: clampTo(Math.round(1 + t * 29), 1, 30) };
      },
    },
  },
  render(v) {
    const laptopOk = v.ereignis === 0;
    const stickOk = v.ort >= 2 && v.ereignis !== 2;
    const cloudOk = v.ort === 3;
    const rescued =
      v.ereignis === 0
        ? v.ort >= 2 && v.intervall <= 7
        : v.ereignis === 1
          ? v.ort >= 2
          : v.ereignis === 2
            ? v.ort === 3
            : v.ort >= 1 && v.intervall <= 7;
    const statusText =
      v.ereignis === 0
        ? "Normalbetrieb"
        : rescued
          ? "Daten gerettet ✓"
          : "Datenverlust!";
    const hx = 70 + ((v.intervall - 1) / 29) * 660;

    let out = backdrop("teal", 440);
    const places = [
      { x: 24, name: "Laptop", on: true, ok: laptopOk },
      { x: 280, name: "USB-Stick", on: v.ort >= 2, ok: stickOk },
      { x: 536, name: "Schulcloud", on: v.ort === 3, ok: cloudOk },
    ];
    for (const p of places) {
      const fill = !p.on ? PAPER : p.ok ? GREEN_SOFT : RED_SOFT;
      const border = !p.on ? SLATE : p.ok ? GREEN : RED;
      out += card(p.x, 22, 240, 148, fill, border);
      out += text(p.x + 120, 62, p.name, 38, INK);
      out += !p.on
        ? text(p.x + 120, 126, "—", 40, SLATE)
        : p.ok
          ? tick(p.x + 120, 122, 0.9)
          : cross(p.x + 120, 122, 0.9);
    }

    out += card(
      24,
      192,
      752,
      82,
      rescued ? GREEN_SOFT : v.ereignis === 0 ? PAPER : RED_SOFT,
      rescued ? GREEN : v.ereignis === 0 ? SLATE : RED,
    );
    out += text(400, 233, statusText, 40, rescued ? GREEN : v.ereignis === 0 ? INK : RED);

    // Backup interval slider
    const greenEnd = 70 + ((7 - 1) / 29) * 660;
    out += line(70, 322, 730, 322, SLATE, 10);
    out += line(70, 322, greenEnd, 322, GREEN, 14);
    out += plate(
      clampTo(hx, 180, 620),
      386,
      `alle ${v.intervall} ${v.intervall === 1 ? "Tag" : "Tage"}`,
      v.intervall <= 7 ? GREEN_SOFT : RED_SOFT,
      v.intervall <= 7 ? GREEN : RED,
      36,
    );
    out += grip("intervallHandle", hx, 322, "Sicherungsabstand in Tagen", TEAL);
    return drawing("Datensicherungs-Simulator", out, 440);
  },
};

/* ─── Shared crisp 5×5 / 3×3 / 6×6 grid helper for LB 2 ─────────────────── */

function drawGrid(
  field: Field,
  state: FigureState,
  left: number,
  top: number,
  cell: number,
  opts: { probe?: { x: number; y: number } | null; goals?: Array<{ x: number; y: number; label: string }> } = {},
): string {
  let out = "";
  for (let y = 0; y < field.size; y++) {
    for (let x = 0; x < field.size; x++) {
      const stone = field.obstacles.some((o) => o.x === x && o.y === y);
      const star = field.stars?.some((s) => s.x === x && s.y === y);
      const probed = opts.probe?.x === x && opts.probe?.y === y;
      const cx = left + x * cell;
      const cy = top + y * cell;
      out += box(
        cx,
        cy,
        cell - 6,
        cell - 6,
        stone ? "#cbd5e1" : star ? AMBER_SOFT : PAPER,
        10,
        `stroke="${probed ? AMBER : star ? ORANGE : SLATE}" stroke-width="${probed ? 6 : 3}"`,
      );
      if (stone) {
        out += box(cx + 10, cy + 10, cell - 26, cell - 26, "#64748b", 6);
      } else if (star) {
        out += text(cx + (cell - 6) / 2, cy + (cell - 6) / 2, "★", 42, ORANGE);
      }
    }
  }
  for (const g of opts.goals ?? []) {
    const cx = left + g.x * cell + (cell - 6) / 2;
    const cy = top + g.y * cell + (cell - 6) / 2;
    if (g.label !== "★") {
      out += text(cx, cy, g.label, 36, TEAL);
    }
  }
  const center = (p: { x: number; y: number }) => ({
    x: left + p.x * cell + (cell - 6) / 2,
    y: top + p.y * cell + (cell - 6) / 2,
  });
  for (let i = 1; i < state.path.length; i++) {
    const a = center(state.path[i - 1]);
    const b = center(state.path[i]);
    out += line(a.x, a.y, b.x, b.y, INDIGO, 6);
  }
  const pos = center(state);
  out += at(pos.x, pos.y, karoBot(state.heading, Math.min(1.0, (cell - 12) / 60)));
  return out;
}

/* ─── 7. Figuren-Sequenz & Struktogramm ──────────────────────────────────── */

const SEQ_FIELD: Field = {
  size: 5,
  obstacles: [{ x: 0, y: 2 }, { x: 1, y: 2 }],
  stars: [{ x: 2, y: 2 }],
};
const CMD_MAP: Record<number, Command> = { 1: "vor", 2: "links", 3: "rechts" };
const CMD_SHORT: Record<number, string> = { 0: "– leer –", 1: "vor gehen", 2: "links drehen", 3: "rechts drehen" };

const sequenzView: LabView = {
  render(v) {
    const prog: Command[] = [];
    for (let i = 0; i < 6; i++) {
      const cmd = CMD_MAP[v[`s${i}`]];
      if (cmd) prog.push(cmd);
    }
    const st = runSequence(SEQ_FIELD, prog, startAt(0, 4, 0));
    let out = backdrop("indigo", 440);
    out += drawGrid(SEQ_FIELD, st, 32, 26, 70, {
      goals: [
        { x: 2, y: 4, label: "C5" },
        { x: 4, y: 4, label: "E5" },
      ],
    });
    out += text(204, 404, `Feld ${fieldLabel(st.x, st.y)}`, 38, st.bumps > 0 ? RED : INDIGO);

    // 6 clickable structogram slots on right
    for (let i = 0; i < 6; i++) {
      const y = 24 + i * 58;
      const val = v[`s${i}`] ?? 0;
      out += `<g class="case-hit" data-select-slot="${i}" role="button" tabindex="0" aria-label="Schritt ${i + 1}: ${CMD_SHORT[val]}">`;
      out += box(
        406,
        y,
        368,
        52,
        val === 0 ? PAPER : INDIGO_SOFT,
        8,
        `stroke="${val === 0 ? SLATE : INDIGO}" stroke-width="3"`,
      );
      out += text(424, y + 26, `${i + 1}. ${CMD_SHORT[val]}`, 36, val === 0 ? SLATE : INK, "start");
      out += "</g>";
    }
    out += text(
      590,
      404,
      st.bumps > 0 ? `${st.bumps} Stoß!` : "Kein Stoß ✓",
      36,
      st.bumps > 0 ? RED : GREEN,
    );
    return drawing("Figuren-Sequenz und Struktogramm", out, 440);
  },
};

/* ─── 8. Bedingungs-Scanner ──────────────────────────────────────────────── */

const COND_FIELD: Field = {
  size: 5,
  obstacles: [{ x: 1, y: 2 }, { x: 2, y: 1 }, { x: 3, y: 3 }],
  stars: [{ x: 2, y: 2 }],
};
const COND_LABELS = ["vorne frei", "vorne Hindernis", "auf Stern", "nicht am Rand"] as const;

const bedingungView: LabView = {
  handles: {
    figurHandle: {
      x: "x",
      y: "y",
      drag(point): Partial<LabValues> {
        return {
          x: clampTo(Math.floor((point.x - 32) / 70), 0, 4),
          y: clampTo(Math.floor((point.y - 26) / 70), 0, 4),
        };
      },
    },
  },
  render(v) {
    const st = startAt(v.x, v.y, v.blick as FigureState["heading"]);
    const stoneHere = COND_FIELD.obstacles.some((o) => o.x === v.x && o.y === v.y);
    const dx = [0, 1, 0, -1][v.blick];
    const dy = [-1, 0, 1, 0][v.blick];
    const ok =
      !stoneHere &&
      (v.bedingung === 0
        ? frontFree(COND_FIELD, st)
        : v.bedingung === 1
          ? frontObstacle(COND_FIELD, st)
          : v.bedingung === 2
            ? onStar(COND_FIELD, st)
            : v.x > 0 && v.y > 0 && v.x < 4 && v.y < 4);
    const hx = 32 + v.x * 70 + 32;
    const hy = 26 + v.y * 70 + 32;

    let out = backdrop("indigo", 440);
    out += drawGrid(COND_FIELD, st, 32, 26, 70, {
      probe: v.bedingung <= 1 ? { x: v.x + dx, y: v.y + dy } : null,
    });
    out += gripRing("figurHandle", hx, hy, "Karo verschieben", AMBER);
    out += text(204, 404, `${fieldLabel(v.x, v.y)} · ${HEADING_NAMES[v.blick]}`, 36, INDIGO);

    out += card(404, 34, 368, 342, stoneHere ? RED_SOFT : ok ? GREEN_SOFT : PAPER, stoneHere ? RED : ok ? GREEN : INDIGO);
    out += text(588, 96, COND_LABELS[v.bedingung] ?? "?", 38, INDIGO);
    out += plate(
      588,
      208,
      stoneHere ? "AUF STEIN!" : ok ? "WAHR" : "FALSCH",
      stoneHere || !ok ? RED_SOFT : GREEN_SOFT,
      stoneHere || !ok ? RED : GREEN,
      46,
    );
    out += text(588, 316, stoneHere ? "Freies Feld wählen" : "Prüfergebnis", 36, SLATE);
    return drawing("Bedingungs-Scanner", out, 440);
  },
};

/* ─── 9. Struktogramm der Alternative ────────────────────────────────────── */

const ALT_DANN_S = ["vor", "rechts", "links"] as const;
const ALT_SONST_S = ["links", "vor", "rechts"] as const;

const alternativeView: LabView = {
  render(v) {
    const field: Field = { size: 3, obstacles: v.sensor === 1 ? [{ x: 1, y: 1 }] : [] };
    const start = startAt(1, 2, 0);
    let cmd: Command | null = null;
    if (v.sensor === 1) cmd = (["vor", "rechts", "links"] as Command[])[v.dannAktion];
    else if (v.art === 1) cmd = (["links", "vor", "rechts"] as Command[])[v.sonstAktion];
    const end = cmd ? runSequence(field, [cmd], start) : start;
    const branch = v.sensor === 1 ? "then" : "else";

    let out = backdrop("indigo", 440);
    out += drawGrid(field, end, 32, 64, 92);
    out += text(168, 384, end.bumps > 0 ? "Stoß!" : `Feld ${fieldLabel(end.x, end.y)}`, 38, end.bumps > 0 ? RED : GREEN);

    // Nassi-Shneiderman branch
    const bx = 334;
    const by = 48;
    const bw = 438;
    out += box(bx, by, bw, 120, PAPER, 0, `stroke="${INK}" stroke-width="4"`);
    out += line(bx, by, bx + bw / 2, by + 120, INK, 4);
    out += line(bx + bw, by, bx + bw / 2, by + 120, INK, 4);
    out += text(bx + bw / 2, by + 36, "vorne Stein?", 38, INK);
    out += text(bx + 18, by + 96, "wahr", 36, branch === "then" ? GREEN : SLATE, "start");
    out += text(bx + bw - 18, by + 96, "falsch", 36, branch === "else" ? BLUE : SLATE, "end");

    out += box(bx, by + 120, bw / 2, 146, branch === "then" ? GREEN_SOFT : PAPER, 0, `stroke="${INK}" stroke-width="4"`);
    out += box(bx + bw / 2, by + 120, bw / 2, 146, branch === "else" && v.art === 1 ? INDIGO_SOFT : PAPER, 0, `stroke="${INK}" stroke-width="4"`);
    out += text(bx + bw / 4, by + 193, ALT_DANN_S[v.dannAktion], 40, branch === "then" ? GREEN : INK);
    out += text(
      bx + (bw * 3) / 4,
      by + 193,
      v.art === 1 ? ALT_SONST_S[v.sonstAktion] : "∅ leer",
      40,
      branch === "else" && v.art === 1 ? INDIGO : SLATE,
    );
    out += plate(
      bx + bw / 2,
      376,
      v.art === 1 ? "Zweiseitig" : "Einseitig",
      INDIGO_SOFT,
      INDIGO,
      36,
    );
    return drawing("Struktogramm der Alternative", out, 440);
  },
};

/* ─── 10. Bedingte Wiederholung ──────────────────────────────────────────── */

const schleifeView: LabView = {
  handles: {
    steinHandle: {
      y: "hindernisZeile",
      drag(point): Partial<LabValues> {
        const row = Math.round((point.y - 54) / 58) + 1;
        return { hindernisZeile: clampTo(row, 1, 5) };
      },
    },
  },
  render(v) {
    const field: Field = { size: 6, obstacles: [{ x: 0, y: v.hindernisZeile - 1 }] };
    const body: Command[] =
      v.koerper === 0 ? ["rechts"] : v.koerper === 1 ? ["vor"] : ["links", "rechts"];
    const start = startAt(0, 5, 0);
    const exec =
      v.schleifenArt === 0
        ? runRepeatTimes(field, body, 3, start)
        : runWhileCondition(field, frontFree, body, start, 25);

    let out = backdrop("indigo", 440);
    // Vertical column A (6 rows: A1..A6) on left
    const left = 112;
    const top = 26;
    const cell = 58;
    for (let r = 0; r < 6; r++) {
      const stone = r === v.hindernisZeile - 1;
      const visited = exec.state.path.some((p) => p.y === r);
      out += text(64, top + r * cell + 26, `A${r + 1}`, 36, SLATE);
      out += box(
        left,
        top + r * cell,
        118,
        cell - 6,
        stone ? RED_SOFT : visited ? GREEN_SOFT : PAPER,
        10,
        `stroke="${stone ? RED : visited ? GREEN : SLATE}" stroke-width="3.5"`,
      );
      if (stone) out += text(left + 59, top + r * cell + 26, "Stein", 36, RED);
    }
    const sy = top + (v.hindernisZeile - 1) * cell + 26;
    out += at(left + 59, top + exec.state.y * cell + 26, karoBot(exec.state.heading, 0.85));
    out += grip("steinHandle", left + 138, sy, "Stein auf Zeile A", ORANGE);

    // L-frame structogram on right
    const sx = 326;
    const headTxt = v.schleifenArt === 0 ? "wiederhole 3-mal" : "solange vorne frei";
    const bodyTxt = v.koerper === 0 ? "rechts drehen" : v.koerper === 1 ? "vor gehen" : "links · rechts";
    out += box(
      sx,
      44,
      442,
      196,
      exec.endless ? RED_SOFT : INDIGO_SOFT,
      12,
      `stroke="${exec.endless ? RED : INDIGO}" stroke-width="4"`,
    );
    out += text(sx + 24, 86, headTxt, 38, exec.endless ? RED : INDIGO, "start");
    out += box(sx + 44, 128, 382, 92, PAPER, 10, `stroke="${INK}" stroke-width="3.5"`);
    out += text(sx + 235, 174, bodyTxt, 38, INK);

    out += card(
      sx,
      268,
      442,
      118,
      exec.endless || exec.state.bumps > 0 ? RED_SOFT : GREEN_SOFT,
      exec.endless || exec.state.bumps > 0 ? RED : GREEN,
    );
    out += text(
      sx + 221,
      308,
      exec.endless ? "Endlosschleife!" : `${exec.rounds} Durchläufe`,
      40,
      exec.endless || exec.state.bumps > 0 ? RED : GREEN,
    );
    out += text(
      sx + 221,
      358,
      exec.endless ? "Bedingung bleibt wahr" : `${fieldLabel(exec.state.x, exec.state.y)} · ${exec.state.bumps} Stöße`,
      36,
      INK,
    );
    return drawing("Bedingte Wiederholung", out, 440);
  },
};

/* ─── 11. Geschachtelte Strukturen im Parcours ───────────────────────────── */

const PARCOURS_0: Field = {
  size: 5,
  obstacles: [
    { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 }, { x: 4, y: 1 },
    { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 2 },
    { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 3 },
    { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 },
  ],
  stars: [{ x: 4, y: 0 }],
};
const PARCOURS_1: Field = {
  size: 5,
  obstacles: [
    { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 },
    { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 2 },
    { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 },
    { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 3, y: 4 },
  ],
  stars: [{ x: 4, y: 4 }],
};

const schachtelView: LabView = {
  render(v) {
    const field = v.parcours === 0 ? PARCOURS_0 : PARCOURS_1;
    const start = startAt(0, 4, 0);
    const thenCmds: Command[] = v.wennFrei === 1 ? ["vor"] : [];
    const elseCmds: Command[] = v.sonst === 1 ? ["links"] : v.sonst === 2 ? ["rechts"] : [];
    const exec =
      v.aussen === 0
        ? (() => {
            let st = start;
            for (let i = 0; i < 4; i++) {
              st = runSequence(field, frontFree(field, st) ? thenCmds : elseCmds, st);
            }
            return { state: st, rounds: 4, endless: false };
          })()
        : runNestedLoop(field, (f, s) => !onStar(f, s), frontFree, thenCmds, elseCmds, start, 30);
    const ok = !exec.endless && onStar(field, exec.state);

    let out = backdrop("indigo", 440);
    out += drawGrid(field, exec.state, 28, 28, 68);
    out += text(196, 404, v.parcours === 0 ? "L-Kurve → E1" : "U-Gang → E5", 36, INDIGO);

    // Nested structogram on right
    const sx = 390;
    out += box(sx, 22, 386, 286, exec.endless ? RED_SOFT : INDIGO_SOFT, 12, `stroke="${exec.endless ? RED : INDIGO}" stroke-width="4"`);
    out += text(sx + 18, 58, v.aussen === 0 ? "wiederhole 4-mal" : "solange nicht ★", 36, exec.endless ? RED : INDIGO, "start");
    const bx = sx + 22;
    const by = 92;
    const bw = 342;
    out += box(bx, by, bw, 98, PAPER, 0, `stroke="${INK}" stroke-width="3"`);
    out += line(bx, by, bx + bw / 2, by + 98, INK, 3);
    out += line(bx + bw, by, bx + bw / 2, by + 98, INK, 3);
    out += text(bx + bw / 2, by + 26, "vorne frei?", 36, INK);
    out += box(bx, by + 98, bw / 2, 98, PAPER, 0, `stroke="${INK}" stroke-width="3"`);
    out += box(bx + bw / 2, by + 98, bw / 2, 98, PAPER, 0, `stroke="${INK}" stroke-width="3"`);
    out += text(bx + bw / 4, by + 147, v.wennFrei === 1 ? "vor" : "∅", 38, INK);
    out += text(bx + (bw * 3) / 4, by + 147, v.sonst === 1 ? "links" : v.sonst === 2 ? "rechts" : "∅", 38, INK);

    out += plate(
      583,
      368,
      exec.endless ? "Endlosschleife!" : ok ? `Stern! (${exec.rounds} R.)` : `Bei ${fieldLabel(exec.state.x, exec.state.y)}`,
      exec.endless ? RED_SOFT : ok ? GREEN_SOFT : AMBER_SOFT,
      exec.endless ? RED : ok ? GREEN : ORANGE,
      36,
    );
    return drawing("Geschachtelte Strukturen im Parcours", out, 440);
  },
};

/* ─── 12. Test- und Optimierungswerkstatt ────────────────────────────────── */

function runDebugLen(prog: number, len: number) {
  const field: Field = {
    size: 6,
    obstacles: len < 5 ? [{ x: len + 1, y: 0 }] : [],
    stars: [{ x: len, y: 0 }],
  };
  const start = startAt(0, 0, 1);
  if (prog === 0) {
    const s = runSequence(field, ["vor", "vor", "vor"], start);
    return { x: s.x, ok: s.bumps === 0 && onStar(field, s), endless: false, blocks: 3 };
  }
  if (prog === 1) {
    const s = runSequence(field, ["vor", "links", "rechts", "vor", "vor"], start);
    return { x: s.x, ok: s.bumps === 0 && onStar(field, s), endless: false, blocks: 5 };
  }
  if (prog === 2) {
    const e = runWhileCondition(field, frontObstacle, ["vor"], start, 12);
    return { x: e.state.x, ok: !e.endless && e.state.bumps === 0 && onStar(field, e.state), endless: e.endless, blocks: 2 };
  }
  const e = runWhileCondition(field, frontFree, ["vor"], start, 20);
  return { x: e.state.x, ok: !e.endless && e.state.bumps === 0 && onStar(field, e.state), endless: e.endless, blocks: 2 };
}

const debugView: LabView = {
  handles: {
    wandHandle: {
      x: "gangLaenge",
      drag(point): Partial<LabValues> {
        return { gangLaenge: clampTo(Math.round((point.x - 104) / 118), 0, 5) };
      },
    },
  },
  render(v) {
    const cur = runDebugLen(v.programm, v.gangLaenge);
    const t0 = runDebugLen(v.programm, 0).ok;
    const t3 = runDebugLen(v.programm, 3).ok;
    const t5 = runDebugLen(v.programm, 5).ok;
    const left = 46;
    const cell = 118;
    const hx = left + v.gangLaenge * cell + 56;

    let out = backdrop("indigo", 440);
    for (let x = 0; x < 6; x++) {
      const cx = left + x * cell;
      const wall = x === v.gangLaenge + 1;
      const star = x === v.gangLaenge;
      out += box(
        cx,
        24,
        cell - 8,
        92,
        wall ? RED_SOFT : star ? AMBER_SOFT : PAPER,
        12,
        `stroke="${wall ? RED : star ? ORANGE : SLATE}" stroke-width="3.5"`,
      );
      if (wall) out += text(cx + 55, 70, "Wand", 36, RED);
      else if (star) {
        out += cur.x === x ? text(cx + 88, 46, "★", 36, ORANGE) : text(cx + 55, 68, "★", 38, ORANGE);
      }
    }
    const karoOffset = cur.x === v.gangLaenge ? 38 : 55;
    out += at(left + cur.x * cell + karoOffset, 74, karoBot(1, 0.85));

    // Wall handle
    out += line(102, 164, 692, 164, SLATE, 8);
    out += grip("wandHandle", hx, 164, "Freie Ganglänge", ORANGE);
    out += text(clampTo(hx, 150, 650), 214, `Länge ${v.gangLaenge}`, 36, INDIGO);

    // 3 test cards
    const cases = [
      { name: "Rand 0", ok: t0 },
      { name: "Test 3", ok: t3 },
      { name: "Lang 5", ok: t5 },
    ];
    cases.forEach((c, i) => {
      const tx = 36 + i * 248;
      out += card(tx, 250, 232, 110, c.ok ? GREEN_SOFT : RED_SOFT, c.ok ? GREEN : RED);
      out += text(tx + 116, 286, c.name, 36, INK);
      out += text(tx + 116, 334, c.ok ? "✓ ok" : "✗ Fehler", 36, c.ok ? GREEN : RED);
    });

    out += text(400, 404, `${cur.blocks} Bausteine · ${cur.ok ? "Bestanden ✓" : "Fehlgeschlagen"}`, 36, cur.ok ? GREEN : RED);
    return drawing("Test- und Optimierungswerkstatt", out, 440);
  },
};

const VIEWS: Record<string, LabView> = {
  "ms6-such-labor": suchView,
  "ms6-quellen-pruefer": quellenView,
  "ms6-cc-werkstatt": ccView,
  "ms6-daten-werkstatt": datenView,
  "ms6-passwort-labor": passwortView,
  "ms6-backup-labor": backupView,
  "ms6-sequenz-labor": sequenzView,
  "ms6-bedingung-labor": bedingungView,
  "ms6-alternative-labor": alternativeView,
  "ms6-schleife-labor": schleifeView,
  "ms6-schachtel-labor": schachtelView,
  "ms6-debug-labor": debugView,
};

export const labView = (kind: string): LabView => {
  const found = VIEWS[kind];
  if (!found) throw new Error(`Missing studio lab view: ${kind}`);
  return found;
};
