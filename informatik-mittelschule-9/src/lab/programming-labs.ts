import { esc } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { action, goal, readout, select, slider } from "./workbench";

function svgWrap(aria: string, body: string, height = 295): string {
  return `<svg class="lab-svg" viewBox="0 0 580 ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

// ─── 9 · Objekte mit algorithmischen Bausteinen steuern ─────────────────────

interface DroneFrame {
  created: boolean;
  x: number;
  y: number;
  stars: number;
  collectedKeys: string[];
  crashed: boolean;
  block: "idle" | "create" | "loop" | "branch" | "move" | "star";
  note: string;
  trail: Array<[number, number]>;
}

const OBSTACLE = "2,0";
const STARS = new Set(["1,0", "3,1"]);

function traceDrone(v: LabValues): DroneFrame[] {
  const frames: DroneFrame[] = [
    {
      created: false,
      x: 0,
      y: 0,
      stars: 0,
      collectedKeys: [],
      crashed: false,
      block: "idle",
      note: "Startbereit",
      trail: [],
    },
  ];
  let x = 0;
  let y = 0;
  let stars = 0;
  let crashed = false;
  const collected = new Set<string>();
  const trail: Array<[number, number]> = [[0, 0]];
  const push = (block: DroneFrame["block"], note: string) => {
    frames.push({
      created: true,
      x,
      y,
      stars,
      collectedKeys: [...collected],
      crashed,
      block,
      note,
      trail: trail.map(([tx, ty]) => [tx, ty]),
    });
  };
  push("create", "drohne ← neue Drohne(0 | 0)");

  const tryCollect = () => {
    const key = `${x},${y}`;
    if (STARS.has(key) && !collected.has(key)) {
      collected.add(key);
      stars += 1;
      push("star", `Stern auf (${x} | ${y}) → drohne.sammle()`);
    } else {
      push("star", `Prüfung auf (${x} | ${y}): kein neuer Stern`);
    }
  };

  for (let i = 1; i <= v.schritte; i++) {
    if (crashed) break;
    push("loop", `Wiederholung: Durchlauf ${i} von ${v.schritte}`);
    const nextKey = `${x + 1},${y}`;
    if (v.ausweichen === 1) {
      if (nextKey === OBSTACLE) {
        y += 1;
        trail.push([x, y]);
        x += 1;
        trail.push([x, y]);
        push("branch", "Hindernis erkannt → ausweichen auf (2 | 1)");
      } else {
        x = Math.min(4, x + 1);
        trail.push([x, y]);
        push("move", `Weg frei → drohne.fliegeRechts() nach (${x} | ${y})`);
      }
    } else if (nextKey === OBSTACLE) {
      crashed = true;
      push("move", "Kollision am Hindernis (2 | 0) – Stopp!");
      break;
    } else {
      x = Math.min(4, x + 1);
      trail.push([x, y]);
      push("move", `drohne.fliegeRechts() nach (${x} | ${y})`);
    }
    if (v.sammeln === 1 && !crashed) tryCollect();
  }
  if (v.sammeln === 0 && !crashed) tryCollect();
  return frames;
}

function droneAt(v: LabValues): DroneFrame {
  const list = traceDrone(v);
  return list[Math.min(v.step, list.length - 1)];
}

export const objectArenaLab: LabDefinition = {
  kind: "objekt-arena",
  title: "Objekt-Arena und Struktogramm",
  intro: "Steuere das Drohnen-Objekt mit Schleife, Ausweich-Alternative und Stern-Prüfung bis ins Ziel (4 | 1).",
  params: [
    slider("schritte", "Durchläufe der Schleife", 1, 4, 2),
    select("ausweichen", "Bei Hindernis auf (2 | 0)", [
      "Geradeaus weiterfliegen",
      "Wenn Hindernis → nach unten ausweichen",
    ]),
    select("sammeln", "Wo wird auf Sterne geprüft?", [
      "Erst nach der Schleife",
      "In jedem Durchlauf (geschachtelt)",
    ]),
    { type: "state", key: "step", value: 0, resetOnChange: true },
  ],
  actions: [
    action("step", "Nächster Schritt", (v) => ({
      ...v,
      step: Math.min(v.step + 1, traceDrone(v).length - 1),
    })),
    action("run", "Bis zum Ende ausführen", (v) => ({
      ...v,
      step: traceDrone(v).length - 1,
    })),
    action("restart", "Lauf zurücksetzen", (v) => ({ ...v, step: 0 })),
  ],
  readouts: [
    readout("aktion", "Aktueller Schritt", (v) => droneAt(v).note),
    readout("zustand", "Objekt drohne", (v) => {
      const f = droneAt(v);
      return !f.created
        ? "Noch nicht erzeugt"
        : f.crashed
          ? `Gestoppt vor Hindernis · Sterne: ${f.stars}`
          : `Position (${f.x} | ${f.y}) · Sterne: ${f.stars}`;
    }),
  ],
  goals: [
    goal(
      "create",
      "Führe genau den ersten Schritt aus, um das Objekt drohne auf (0 | 0) zu erzeugen.",
      (v) => v.step === 1,
    ),
    goal(
      "avoid",
      "Aktiviere die Ausweich-Alternative und fliege ohne Kollision an (2 | 0) vorbei.",
      (v) => {
        const f = droneAt(v);
        return v.ausweichen === 1 && !f.crashed && f.x >= 2;
      },
    ),
    goal(
      "collect-all",
      "Sammle mit 4 Durchläufen beide Sterne ein und erreiche das Ziel (4 | 1).",
      (v) => {
        const f = droneAt(v);
        return !f.crashed && f.stars === 2 && f.x === 4 && f.y === 1;
      },
    ),
  ],
  view: {
    render(v) {
      const f = droneAt(v);
      let body = `<rect x="12" y="12" width="556" height="272" rx="14" class="svg-canvas"/>`;
      body += `<text x="28" y="34" class="svg-kicker">SPIELFELD (X = 0..4, Y = 0..2)</text>`;
      body += `<text x="334" y="34" class="svg-kicker">STRUKTOGRAMM</text>`;

      // 5x3 grid on left
      const gx = 28;
      const gy = 48;
      const cell = 56;
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 5; col++) {
          const cx = gx + col * cell;
          const cy = gy + row * cell;
          const key = `${col},${row}`;
          const isObs = key === OBSTACLE;
          const isGoal = col === 4 && row === 1;
          const cls = isObs ? "svg-grid-obs" : isGoal ? "svg-grid-goal" : "svg-grid-cell";
          body += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" rx="6" class="${cls}"/>`;
          body += `<text x="${cx + 6}" y="${cy + 50}" class="svg-coord">${col}|${row}</text>`;
          if (isObs) body += `<text x="${cx + 28}" y="${cy + 33}" text-anchor="middle" class="svg-title">■</text>`;
          if (isGoal) body += `<text x="${cx + 28}" y="${cy + 22}" text-anchor="middle" class="svg-sub-ok">ZIEL</text>`;
          if (STARS.has(key) && !f.collectedKeys.includes(key)) {
            body += `<text x="${cx + 42}" y="${cy + 20}" text-anchor="middle" class="svg-star">★</text>`;
          }
        }
      }
      // Drone trail
      if (f.trail.length > 1) {
        const pts = f.trail.map(([tx, ty]) => `${gx + tx * cell + 28},${gy + ty * cell + 28}`).join(" ");
        body += `<polyline points="${pts}" fill="none" class="svg-line-path"/>`;
      }
      if (f.created) {
        const dx = gx + f.x * cell + 28;
        const dy = gy + f.y * cell + 28;
        body += `<circle cx="${dx}" cy="${dy}" r="13" class="${f.crashed ? "svg-drone-bad" : "svg-drone"}"/>`;
        body += `<text x="${dx}" y="${dy + 4}" text-anchor="middle" class="svg-bar-lbl">D</text>`;
      }

      // Structogram on right
      const sBox = (y: number, h: number, text: string, active: boolean, indent = 0) =>
        `<rect x="${334 + indent}" y="${y}" width="${218 - indent}" height="${h}" rx="5" class="${active ? "svg-code-active" : "svg-code-box"}"/>
         <text x="${344 + indent}" y="${y + 18}" class="svg-mono">${esc(text)}</text>`;

      body += sBox(48, 28, "drohne ← neue Drohne()", f.block === "create");
      body += `<rect x="334" y="82" width="218" height="${v.sammeln === 1 ? 132 : 100}" rx="6" class="svg-loop-frame"/>`;
      body += sBox(86, 26, `Wiederhole ${v.schritte}×`, f.block === "loop", 4);
      body += sBox(
        118,
        28,
        v.ausweichen === 1 ? "Wenn Hindernis? ausweichen" : "fliegeRechts()",
        f.block === "branch" || f.block === "move",
        14,
      );
      if (v.sammeln === 1) {
        body += sBox(152, 28, "Wenn Stern? sammle()", f.block === "star", 14);
        body += `<text x="348" y="202" class="svg-sub">Prüfung in jedem Durchlauf</text>`;
      } else {
        body += `<text x="348" y="168" class="svg-sub">Erst am Ende prüfen:</text>`;
        body += sBox(188, 28, "Wenn Stern? sammle()", f.block === "star", 0);
      }

      body += `<text x="28" y="248" class="svg-sub">Legende: ■ Hindernis (2 | 0) · ★ Stern · D Drohne · Ziel (4 | 1)</text>`;
      return svgWrap("2D-Objekt-Arena und synchronisiertes Struktogramm", body, 294);
    },
  },
};

// ─── 10 · Ein- und Ausgabe mit Variablen (EVA-Prinzip) ──────────────────────

const SECRETS = [12, 7, 18] as const;

export const evaGuessLab: LabDefinition = {
  kind: "eva-zahlenraten",
  title: "EVA-Werkstatt: Zahlenratespiel",
  intro: "Gib einen Tipp ein und beobachte im EVA-Ablauf, wie sich Bezeichner, Datentypen und Variablenwerte ändern.",
  params: [
    select("geheim", "Geheimzahl der Runde", ["12", "7", "18"]),
    slider("tipp", "Eingabe tipp (1 bis 20)", 1, 20, 8),
    { type: "state", key: "versuche", value: 0 },
    { type: "state", key: "ergebnis", value: 0 },
    { type: "state", key: "letzterTipp", value: 0 },
  ],
  actions: [
    action("submit", "Tipp prüfen", (v) => {
      const secret = SECRETS[v.geheim];
      const ergebnis = v.tipp < secret ? 1 : v.tipp > secret ? 2 : 3;
      return {
        ...v,
        versuche: Math.min(v.versuche + 1, 9),
        ergebnis,
        letzterTipp: v.tipp,
      };
    }),
    action("reset", "Neue Runde", (v) => ({ ...v, versuche: 0, ergebnis: 0, letzterTipp: 0 })),
  ],
  readouts: [
    readout("hinweis", "Variable hinweis (Text)", (v) =>
      ["Noch kein Tipp geprüft", "Zu klein", "Zu groß", "Treffer!"][v.ergebnis],
    ),
    readout("gefunden", "Variable gefunden (Wahrheitswert)", (v) =>
      v.ergebnis === 3 ? "wahr" : "falsch",
    ),
    readout("versuche", "Variable versuche (Ganzzahl)", (v) => v.versuche),
  ],
  goals: [
    goal(
      "too-low",
      "Prüfe einen zu kleinen Tipp, sodass hinweis den Text „Zu klein“ erhält.",
      (v) => v.ergebnis === 1,
    ),
    goal(
      "too-high",
      "Prüfe einen zu großen Tipp und beobachte, wie versuche hochzählt.",
      (v) => v.ergebnis === 2 && v.versuche >= 1,
    ),
    goal(
      "hit",
      "Triff die eingestellte Geheimzahl, sodass gefunden auf wahr wechselt.",
      (v) => v.ergebnis === 3,
    ),
  ],
  view: {
    render(v) {
      const secret = SECRETS[v.geheim];
      const hinweis = ["–", "Zu klein", "Zu groß", "Treffer!"][v.ergebnis];
      const gefunden = v.ergebnis === 3 ? "wahr" : "falsch";
      const active = v.ergebnis > 0;
      let body = `<rect x="12" y="12" width="556" height="270" rx="14" class="svg-canvas"/>`;
      body += `<text x="28" y="34" class="svg-kicker">EVA-PRINZIP: EINGABE → VERARBEITUNG → AUSGABE</text>`;

      // EVA 3 boxes
      body += `<g class="svg-node ${active ? "is-accent" : ""}"><rect x="28" y="48" width="148" height="62" rx="10"/><text x="102" y="72" text-anchor="middle" class="svg-title">E · Eingabe</text><text x="102" y="94" text-anchor="middle" class="svg-mono">tipp ← ${v.tipp}</text></g>`;
      body += `<line x1="176" y1="79" x2="212" y2="79" class="svg-wire ${active ? "is-accent" : ""}"/>`;
      body += `<g class="svg-node ${v.ergebnis === 3 ? "is-ok" : active ? "is-accent" : ""}"><rect x="212" y="48" width="156" height="62" rx="10"/><text x="290" y="70" text-anchor="middle" class="svg-title">V · Verarbeitung</text><text x="290" y="88" text-anchor="middle" class="svg-mono">tipp vs. ${secret}</text><text x="290" y="103" text-anchor="middle" class="svg-sub">versuche ← versuche+1</text></g>`;
      body += `<line x1="368" y1="79" x2="404" y2="79" class="svg-wire ${v.ergebnis === 3 ? "is-ok" : active ? "is-accent" : ""}"/>`;
      body += `<g class="svg-node ${v.ergebnis === 3 ? "is-ok" : active ? "is-warn" : ""}"><rect x="404" y="48" width="148" height="62" rx="10"/><text x="478" y="72" text-anchor="middle" class="svg-title">A · Ausgabe</text><text x="478" y="94" text-anchor="middle" class="svg-mono">"${esc(hinweis)}"</text></g>`;

      // Variable table
      body += `<text x="28" y="136" class="svg-kicker">VARIABLENSPEICHER (BEZEICHNER · DATENTYP · AKTUELLER WERT)</text>`;
      const cols = [28, 178, 344, 552];
      const rows = [
        ["Bezeichner", "Datentyp", "Wert"],
        ["tipp", "Ganzzahl", active ? `${v.letzterTipp}` : `${v.tipp} (bereit)`],
        ["versuche", "Ganzzahl", `${v.versuche}`],
        ["gefunden", "Wahrheitswert", gefunden],
        ["hinweis", "Text", active ? `"${hinweis}"` : "–"],
      ];
      rows.forEach((row, r) => {
        const y = 144 + r * 25;
        row.forEach((txt, c) => {
          const x = cols[c];
          const w = cols[c + 1] - x;
          const cls =
            r === 0
              ? "svg-cell-head"
              : r === 3 && v.ergebnis === 3
                ? "svg-cell-out"
                : "svg-cell";
          body += `<rect x="${x}" y="${y}" width="${w}" height="25" class="${cls}"/>`;
          body += `<text x="${x + 10}" y="${y + 17}" class="${r === 0 ? "svg-cell-txt strong" : "svg-mono"}">${esc(txt)}</text>`;
        });
      });

      return svgWrap("EVA-Ablauf und Variablentabelle im Zahlenratespiel", body, 294);
    },
  },
};

// ─── 11 · Programme mit Teilmethoden strukturieren ──────────────────────────

interface SubFrame {
  active: "idle" | "main" | "points" | "show" | "mono";
  round: number;
  points: number;
  note: string;
}

function traceSubmethods(v: LabValues): SubFrame[] {
  const delta = v.bonus === 1 ? 2 : 1;
  const frames: SubFrame[] = [{ active: "idle", round: 0, points: 0, note: "Startbereit" }];
  let pts = 0;
  for (let r = 1; r <= v.runden; r++) {
    if (v.bauweise === 0) {
      pts += delta;
      frames.push({
        active: "mono",
        round: r,
        points: pts,
        note: `Kopierter Block Runde ${r}: punkte ← ${pts} (+${delta})`,
      });
    } else {
      frames.push({
        active: "main",
        round: r,
        points: pts,
        note: `spielStarten() ruft Runde ${r} auf`,
      });
      pts += delta;
      frames.push({
        active: "points",
        round: r,
        points: pts,
        note: `Teilmethode punkteAktualisieren(): punkte ← ${pts}`,
      });
      frames.push({
        active: "show",
        round: r,
        points: pts,
        note: `Teilmethode anzeigeZeigen(): „Runde ${r}: ${pts} Punkte“`,
      });
    }
  }
  return frames;
}

function subAt(v: LabValues): SubFrame {
  const list = traceSubmethods(v);
  return list[Math.min(v.step, list.length - 1)];
}

export const submethodLab: LabDefinition = {
  kind: "teilmethoden-werkstatt",
  title: "Aufruf-Tracer: Monolith vs. Teilmethoden",
  intro: "Vergleiche kopierten Code mit einer Zerlegung in Teilmethoden – besonders wenn die Bonusregel geändert wird.",
  params: [
    select("bauweise", "Aufbau des Programms", [
      "Ohne Teilmethoden (Code kopiert)",
      "Mit Teilmethoden gegliedert",
    ]),
    slider("runden", "Anzahl Spielrunden", 1, 3, 2),
    select("bonus", "Punkteregel", ["Standard (+1 Punkt)", "Bonusregel (+2 Punkte)"]),
    { type: "state", key: "step", value: 0, resetOnChange: true },
  ],
  actions: [
    action("step", "Nächster Schritt", (v) => ({
      ...v,
      step: Math.min(v.step + 1, traceSubmethods(v).length - 1),
    })),
    action("run", "Alle Runden ausführen", (v) => ({
      ...v,
      step: traceSubmethods(v).length - 1,
    })),
    action("restart", "Zurücksetzen", (v) => ({ ...v, step: 0 })),
  ],
  readouts: [
    readout("schritt", "Ausführung", (v) => subAt(v).note),
    readout("punkte", "Aktueller Punktestand", (v) => `${subAt(v).points} Punkte`),
    readout("stellen", "Änderungsstellen für Bonusregel", (v) =>
      v.bauweise === 0 ? `${v.runden} Stellen (in jedem Block)` : "1 Stelle (in punkteAktualisieren())",
    ),
  ],
  goals: [
    goal(
      "monolith-3",
      "Führe 3 Runden ohne Teilmethoden aus und lies ab, dass 3 Code-Stellen geändert werden müssten.",
      (v) => v.bauweise === 0 && v.runden === 3 && v.step === traceSubmethods(v).length - 1,
    ),
    goal(
      "sub-pause",
      "Schalte auf Teilmethoden um und halte per Einzelschritt genau in punkteAktualisieren() an.",
      (v) => v.bauweise === 1 && subAt(v).active === "points",
    ),
    goal(
      "sub-bonus-done",
      "Führe 3 Runden mit Teilmethoden und Bonusregel (+2) bis zum Ende (6 Punkte) aus.",
      (v) =>
        v.bauweise === 1 &&
        v.runden === 3 &&
        v.bonus === 1 &&
        v.step === traceSubmethods(v).length - 1,
    ),
  ],
  view: {
    render(v) {
      const f = subAt(v);
      const delta = v.bonus === 1 ? 2 : 1;
      const monoLines = 4 + v.runden * 6;
      const subLines = 4 + v.runden + 6;
      const curLines = v.bauweise === 0 ? monoLines : subLines;
      const curEdits = v.bauweise === 0 ? v.runden : 1;

      let body = `<rect x="12" y="12" width="556" height="278" rx="14" class="svg-canvas"/>`;
      body += `<text x="28" y="34" class="svg-kicker">${
        v.bauweise === 0 ? "MONOLITH: GLEICHER CODE MEHRFACH KOPIERT" : "STRUKTURIERT: HAUPTMETHODE RUFT TEILMETHODEN AUF"
      }</text>`;

      if (v.bauweise === 0) {
        for (let r = 1; r <= v.runden; r++) {
          const x = 28 + (r - 1) * 178;
          const active = f.active === "mono" && f.round === r;
          body += `<g class="svg-node ${active ? "is-warn" : ""}">
            <rect x="${x}" y="50" width="166" height="104" rx="10"/>
            <text x="${x + 83}" y="72" text-anchor="middle" class="svg-title">Block Runde ${r}</text>
            <text x="${x + 12}" y="94" class="svg-mono">punkte ← punkte+${delta}</text>
            <text x="${x + 12}" y="114" class="svg-mono">ausgabe(punkte)</text>
            <text x="${x + 12}" y="138" class="svg-sub-bad">Änderungsstelle #${r}</text>
          </g>`;
        }
      } else {
        body += `<g class="svg-node ${f.active === "main" ? "is-accent" : ""}">
          <rect x="28" y="54" width="186" height="96" rx="10"/>
          <text x="121" y="76" text-anchor="middle" class="svg-title">spielStarten()</text>
          <text x="40" y="100" class="svg-mono">Wiederhole ${v.runden}×:</text>
          <text x="48" y="118" class="svg-mono">punkteAktualisieren()</text>
          <text x="48" y="136" class="svg-mono">anzeigeZeigen()</text>
        </g>`;
        body += `<line x1="214" y1="84" x2="292" y2="74" class="svg-wire ${f.active === "points" ? "is-ok" : ""}"/>`;
        body += `<line x1="214" y1="122" x2="292" y2="132" class="svg-wire ${f.active === "show" ? "is-accent" : ""}"/>`;
        body += `<g class="svg-node ${f.active === "points" ? "is-ok" : ""}">
          <rect x="292" y="48" width="260" height="52" rx="10"/>
          <text x="306" y="70" class="svg-title">punkteAktualisieren()</text>
          <text x="306" y="88" class="svg-mono">punkte ← punkte + ${delta}  (1 Stelle!)</text>
        </g>`;
        body += `<g class="svg-node ${f.active === "show" ? "is-accent" : ""}">
          <rect x="292" y="108" width="260" height="52" rx="10"/>
          <text x="306" y="130" class="svg-title">anzeigeZeigen()</text>
          <text x="306" y="148" class="svg-mono">ausgabe("Runde " + r + ": " + punkte)</text>
        </g>`;
      }

      // Scaled comparison bars at bottom
      body += `<text x="28" y="186" class="svg-kicker">VERGLEICH: WARTBARKEIT UND CODEUMFANG (MASSSTÄBLICH)</text>`;
      const maxL = 24;
      const barLinesW = Math.round((curLines / maxL) * 280);
      const barEditW = Math.round((curEdits / 3) * 280);
      body += `<text x="28" y="210" class="svg-sub">Codezeilen gesamt</text>`;
      body += `<rect x="196" y="197" width="${barLinesW}" height="16" rx="4" class="${v.bauweise === 1 ? "svg-bar-a" : "svg-bar-b"}"/>`;
      body += `<text x="${206 + barLinesW}" y="210" class="svg-mono">${curLines} Zeilen</text>`;

      body += `<text x="28" y="238" class="svg-sub">Änderungsstellen (Regel)</text>`;
      body += `<rect x="196" y="225" width="${barEditW}" height="16" rx="4" class="${curEdits === 1 ? "svg-bar-d" : "svg-bar-b"}"/>`;
      body += `<text x="${206 + barEditW}" y="238" class="svg-mono">${curEdits} ${curEdits === 1 ? "Stelle" : "Stellen"}</text>`;

      body += `<text x="28" y="272" class="svg-sub">Aktueller Stand: Runde ${f.round} von ${v.runden} · ${f.points} Punkte</text>`;
      return svgWrap("Aufrufdiagramm und Wartbarkeitsvergleich von Monolith und Teilmethoden", body, 300);
    },
  },
};

// ─── 12 · Eigene Anwendung testen und optimieren ────────────────────────────

export const gameDebugLab: LabDefinition = {
  kind: "spiel-debug-labor",
  title: "Mini-Spiel-Prüfstand (Testen & Optimieren)",
  intro: "Im Spielprojekt „Punkte-Quiz“ stecken drei typische Fehler. Behebe sie gezielt und prüfe alle drei Testfälle gleichzeitig.",
  params: [
    select("grenzeFix", "1 · Gewinnbedingung (ab 3 Punkten)", [
      "Fehlerhaft: punkte > 3",
      "Korrigiert: punkte ≥ 3",
    ]),
    select("eingabeFix", "2 · Eingabeprüfung (nur ≥ 0)", [
      "Fehlerhaft: keine Prüfung",
      "Korrigiert: Eingabe < 0 abweisen",
    ]),
    select("resetFix", "3 · Neustart in spielZuruecksetzen()", [
      "Fehlerhaft: punkte bleiben stehen",
      "Korrigiert: punkte ← 0 setzen",
    ]),
    { type: "state", key: "tested", value: 0, resetOnChange: true },
  ],
  actions: [action("runTest", "Alle 3 Testfälle ausführen", (v) => ({ ...v, tested: 1 }))],
  readouts: [
    readout("quote", "Bestandene Tests", (v) => {
      if (!v.tested) return "Noch nicht ausgeführt";
      const passed = v.grenzeFix + v.eingabeFix + v.resetFix;
      return `${passed} von 3 Tests grün`;
    }),
    readout("naechster", "Diagnose", (v) => {
      if (!v.tested) return "Klicke auf „Alle 3 Testfälle ausführen“.";
      if (v.grenzeFix && v.eingabeFix && v.resetFix) return "Alle Testfälle bestanden – Anwendung optimiert!";
      if (!v.grenzeFix) return "Test 1 (Grenzfall 3) scheitert: > schließt 3 aus.";
      if (!v.eingabeFix) return "Test 2 (Fehleingabe −2) scheitert: negative Eingabe wird nicht abgefangen.";
      return "Test 3 (Neustart) scheitert: punkte müssen bei Runde 2 wieder auf 0 stehen.";
    }),
  ],
  goals: [
    goal(
      "fix-grenze",
      "Korrigiere die Gewinnbedingung auf ≥ 3 und bestehe Test 1 (Grenzfall).",
      (v) => v.tested === 1 && v.grenzeFix === 1,
    ),
    goal(
      "fix-eingabe",
      "Aktiviere die Eingabeprüfung, sodass Test 2 die Fehleingabe −2 abfängt.",
      (v) => v.tested === 1 && v.eingabeFix === 1,
    ),
    goal(
      "all-green",
      "Behebe alle drei Fehler und lasse die gesamte Testsuite (3 von 3) bestehen.",
      (v) => v.tested === 1 && v.grenzeFix === 1 && v.eingabeFix === 1 && v.resetFix === 1,
    ),
  ],
  view: {
    render(v) {
      const tested = v.tested === 1;
      const cases = [
        {
          title: "Test 1 · Grenzfall: punkte = 3",
          soll: "Soll: „Gewonnen“",
          ist: v.grenzeFix ? "Ist: „Gewonnen“" : "Ist: „Weiter“ (> 3)",
          ok: v.grenzeFix === 1,
        },
        {
          title: "Test 2 · Fehleingabe: eingabe = −2",
          soll: "Soll: „Ungültig“",
          ist: v.eingabeFix ? "Ist: „Ungültig“" : "Ist: −2 addiert!",
          ok: v.eingabeFix === 1,
        },
        {
          title: "Test 3 · Neustart nach Runde 1",
          soll: "Soll: punkte = 0",
          ist: v.resetFix ? "Ist: punkte = 0" : "Ist: punkte = 4 (alt)",
          ok: v.resetFix === 1,
        },
      ];
      const passed = tested ? v.grenzeFix + v.eingabeFix + v.resetFix : 0;

      let body = `<rect x="12" y="12" width="556" height="278" rx="14" class="svg-canvas"/>`;
      body += `<text x="28" y="34" class="svg-kicker">TEST-PRÜFSTAND FÜR DAS MINI-SPIEL „PUNKTE-QUIZ“</text>`;

      cases.forEach((tc, i) => {
        const y = 48 + i * 58;
        const cls = !tested ? "svg-node" : tc.ok ? "svg-node is-ok" : "svg-node is-bad";
        body += `<g class="${cls}">
          <rect x="28" y="${y}" width="524" height="48" rx="10"/>
          <text x="44" y="${y + 20}" class="svg-title">${esc(tc.title)}</text>
          <text x="44" y="${y + 38}" class="svg-mono">${esc(tc.soll)}   |   ${tested ? esc(tc.ist) : "Noch nicht geprüft"}</text>
          <text x="536" y="${y + 29}" text-anchor="end" class="svg-title">${!tested ? "○" : tc.ok ? "✓ OK" : "✕ FEHLER"}</text>
        </g>`;
      });

      // Proportional progress bar for test suite
      const barW = Math.round((passed / 3) * 380);
      body += `<text x="28" y="246" class="svg-sub">Testabdeckung (Regressionstest)</text>`;
      body += `<rect x="28" y="256" width="380" height="18" rx="9" class="svg-track-bg"/>`;
      if (barW > 0) {
        body += `<rect x="28" y="256" width="${barW}" height="18" rx="9" class="${passed === 3 ? "svg-bar-d" : "svg-bar-b"}"/>`;
      }
      body += `<text x="422" y="270" class="svg-title">${tested ? `${passed} / 3 grün` : "Starte Prüfung"}</text>`;
      return svgWrap("Test-Prüfstand mit drei Testfällen und Fortschrittsbalken", body, 300);
    },
  },
};
