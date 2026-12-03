import { esc, fmt, fmtUnit, round } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { goal, readout, select, slider } from "./workbench";

function svgWrap(aria: string, body: string, height = 295): string {
  return `<svg class="lab-svg" viewBox="0 0 580 ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

// ─── 5 · Tabellenkalkulations-Funktionen (SUMME, PRODUKT, QUOTIENT, RUNDEN) ─

function sheetValues(v: LabValues) {
  const d2 = round(v.menge * v.preis, 2);
  const d3 = 15;
  const d4 = 15;
  const total = round(d2 + d3 + d4, 2);
  const formulas = [
    {
      cell: "D5",
      formula: "=SUMME(D2:D4)",
      label: "Gesamtpreis (SUMME)",
      value: total,
      display: fmtUnit(total, "€", 2),
      highlight: ["D2", "D3", "D4"],
    },
    {
      cell: "D2",
      formula: "=PRODUKT(B2; C2)",
      label: "Zeilenpreis Brezeln (PRODUKT)",
      value: d2,
      display: fmtUnit(d2, "€", 2),
      highlight: ["B2", "C2"],
    },
    {
      cell: "D5",
      formula: "=QUOTIENT(SUMME(D2:D4); 10)",
      label: "Volle 10-€-Scheine (QUOTIENT)",
      value: Math.floor(total / 10),
      display: `${Math.floor(total / 10)} Scheine`,
      highlight: ["D2", "D3", "D4"],
    },
    {
      cell: "D5",
      formula: "=RUNDEN(SUMME(D2:D4)/3; 2)",
      label: "Anteil je Team bei 3 Teams (RUNDEN)",
      value: round(total / 3, 2),
      display: fmtUnit(round(total / 3, 2), "€", 2),
      highlight: ["D2", "D3", "D4"],
    },
  ] as const;
  return { d2, d3, d4, total, active: formulas[v.fn] };
}

export const functionSheetLab: LabDefinition = {
  kind: "funktions-tabelle",
  title: "Funktions-Tabelle: Klassenfest-Einkauf",
  intro: "Ändere Menge und Einzelpreis in Zeile 2 und vergleiche SUMME, PRODUKT, QUOTIENT und RUNDEN live.",
  params: [
    select("fn", "Aktive Funktion", [
      "=SUMME(D2:D4)",
      "=PRODUKT(B2; C2)",
      "=QUOTIENT(SUMME(D2:D4); 10)",
      "=RUNDEN(SUMME(D2:D4)/3; 2)",
    ]),
    slider("menge", "Menge Brezeln (B2)", 2, 12, 4, "Stk."),
    { type: "range", key: "preis", label: "Einzelpreis Brezeln (C2)", unit: "€", min: 1, max: 4, step: 0.5, value: 2, digits: 2 },
  ],
  readouts: [
    readout("formel", "Formel in Auswertungszelle", (v) => sheetValues(v).active.formula),
    readout("ergebnis", "Berechnetes Ergebnis", (v) => sheetValues(v).active.display),
    readout("summe", "Gesamtsumme D2:D4", (v) => fmtUnit(sheetValues(v).total, "€", 2)),
  ],
  goals: [
    goal(
      "produkt-24",
      "Wähle PRODUKT und stelle B2 und C2 so ein, dass für die Brezeln genau 24 € herauskommen.",
      (v) => v.fn === 1 && Math.abs(v.menge * v.preis - 24) < 1e-6,
    ),
    goal(
      "summe-50",
      "Wähle SUMME und erhöhe Position 1 so, dass die Gesamtsumme über 50 € liegt.",
      (v) => v.fn === 0 && sheetValues(v).total > 50,
    ),
    goal(
      "runden-3",
      "Wähle RUNDEN und stelle eine Gesamtsumme ab 40 € ein, die beim Teilen durch 3 gerundet wird.",
      (v) => {
        const total = sheetValues(v).total;
        return v.fn === 3 && total >= 40 && Math.abs(total / 3 - Math.round(total / 3)) > 0.01;
      },
    ),
  ],
  view: {
    render(v) {
      const { d2, d3, d4, total, active } = sheetValues(v);
      const maxBar = Math.max(48, d2, d3, d4);
      let body = `<rect x="12" y="12" width="556" height="278" rx="14" class="svg-canvas"/>`;
      // Formula bar
      body += `<rect x="26" y="24" width="528" height="28" rx="7" class="svg-urlbar"/>`;
      body += `<text x="38" y="42" class="svg-mono">${active.cell} · fx ${esc(active.formula)} → ${esc(active.display)}</text>`;

      // Spreadsheet table A1:D5
      const colX = [26, 56, 206, 310, 422, 554];
      const rows = [
        ["", "A · Artikel", "B · Menge", "C · Preis", "D · Gesamt"],
        ["2", "Brezeln", `${v.menge}`, fmtUnit(v.preis, "€", 2), fmtUnit(d2, "€", 2)],
        ["3", "Apfelschorle", "6", "2,50 €", "15,00 €"],
        ["4", "Servietten", "5", "3,00 €", "15,00 €"],
        ["5", active.label, "", "Ergebnis", active.display],
      ];
      rows.forEach((row, r) => {
        const y = 62 + r * 26;
        row.forEach((cell, c) => {
          const x = colX[c];
          const w = colX[c + 1] - x;
          const cellName = `${["", "A", "B", "C", "D"][c]}${r + 1}`;
          const isRef = active.highlight.includes(cellName as never);
          const isOut = r === 4 && c === 4;
          const cls =
            r === 0 || c === 0
              ? "svg-cell-head"
              : isOut
                ? "svg-cell-out"
                : isRef
                  ? "svg-cell-ref"
                  : "svg-cell";
          body += `<rect x="${x}" y="${y}" width="${w}" height="26" class="${cls}"/>`;
          body += `<text x="${x + (c >= 2 ? w - 8 : 8)}" y="${y + 17}" text-anchor="${c >= 2 ? "end" : "start"}" class="${r === 0 || isOut ? "svg-cell-txt strong" : "svg-cell-txt"}">${esc(cell)}</text>`;
        });
      });

      // Scaled horizontal comparison bars below table
      body += `<text x="28" y="210" class="svg-kicker">MASSSTÄBLICHER KOSTENVERGLEICH (GESAMT: ${esc(fmtUnit(total, "€", 2))})</text>`;
      const items = [
        { name: "Brezeln (D2)", val: d2, cls: "svg-bar-a" },
        { name: "Schorle (D3)", val: d3, cls: "svg-bar-b" },
        { name: "Servietten (D4)", val: d4, cls: "svg-bar-c" },
      ];
      items.forEach((item, i) => {
        const y = 220 + i * 21;
        const barW = Math.max(4, Math.round((item.val / maxBar) * 320));
        body += `<text x="28" y="${y + 13}" class="svg-sub">${esc(item.name)}</text>`;
        body += `<rect x="148" y="${y + 2}" width="${barW}" height="14" rx="4" class="${item.cls}"/>`;
        body += `<text x="${156 + barW}" y="${y + 13}" class="svg-mono">${esc(fmtUnit(item.val, "€", 2))}</text>`;
      });

      return svgWrap("Live-Tabellenkalkulation mit Funktionsvorschau und maßstäblichen Kostenbalken", body, 300);
    },
  },
};

// ─── 6 · Prozentrechnung, relative Häufigkeit und Geometrie mit WURZEL ──────

export const modelSheetLab: LabDefinition = {
  kind: "rechenmodell-lab",
  title: "Rechenmodelle mit Zellverknüpfungen",
  intro: "Wechsle zwischen Rabatt-Rechner, Klassen-Umfrage (relative Häufigkeit) und Geometrie mit WURZEL.",
  params: [
    select("modell", "Rechenmodell", [
      "Prozentrechnung (Rabatt)",
      "Relative Häufigkeit (Umfrage)",
      "Geometrie mit WURZEL (Rechteck)",
    ]),
    { ...slider("preis", "Grundpreis (B2)", 20, 120, 60, "€"), step: 10, showIf: (v) => v.modell === 0 },
    { ...slider("rabatt", "Rabattsatz ($C$1)", 5, 40, 10, "%"), step: 5, showIf: (v) => v.modell === 0 },
    { ...slider("stimmenA", "Stimmen Option A (B2)", 2, 14, 6), step: 2, showIf: (v) => v.modell === 1 },
    { ...slider("stimmenB", "Stimmen Option B (B3)", 2, 14, 8), step: 2, showIf: (v) => v.modell === 1 },
    { ...slider("seiteA", "Seite a (B2)", 3, 8, 4, "cm"), showIf: (v) => v.modell === 2 },
    { ...slider("seiteB", "Seite b (C2)", 3, 9, 5, "cm"), showIf: (v) => v.modell === 2 },
  ],
  readouts: [
    readout("formel", "Verwendete Formel", (v) =>
      v.modell === 0
        ? "=B2*(1-$C$1)"
        : v.modell === 1
          ? "=B2/$B$5"
          : "=WURZEL(B2^2+C2^2)",
    ),
    readout("hauptwert", "Ergebnis", (v) => {
      if (v.modell === 0) return fmtUnit(round(v.preis * (1 - v.rabatt / 100), 2), "€", 2);
      if (v.modell === 1) {
        const total = v.stimmenA + v.stimmenB + 6;
        return `${fmt((v.stimmenA / total) * 100, 1)} % (${v.stimmenA} von ${total})`;
      }
      return fmtUnit(Math.hypot(v.seiteA, v.seiteB), "cm", 2);
    }),
    readout("zusatz", "Zweiter Kennwert", (v) => {
      if (v.modell === 0) return `Ersparnis: ${fmtUnit(round((v.preis * v.rabatt) / 100, 2), "€", 2)}`;
      if (v.modell === 1) return `Summe aller Anteile: 100 %`;
      return `Fläche (=B2*C2): ${fmtUnit(v.seiteA * v.seiteB, "cm²", 0)}`;
    }),
  ],
  goals: [
    goal(
      "rabatt-60",
      "Berechne im Rabatt-Modell für 80 € Grundpreis und 25 % Rabatt den Endpreis 60 €.",
      (v) => v.modell === 0 && v.preis === 80 && v.rabatt === 25,
    ),
    goal(
      "haeufigkeit-50",
      "Stelle im Umfrage-Modell die Stimmen so ein, dass Option A genau 50 % relative Häufigkeit erreicht.",
      (v) => v.modell === 1 && v.stimmenA * 2 === v.stimmenA + v.stimmenB + 6,
    ),
    goal(
      "wurzel-ganz",
      "Finde im Geometrie-Modell ein Rechteck mit exakt ganzzahliger Diagonale über WURZEL.",
      (v) => v.modell === 2 && Number.isInteger(Math.hypot(v.seiteA, v.seiteB)),
    ),
  ],
  view: {
    render(v) {
      let body = `<rect x="12" y="12" width="556" height="272" rx="14" class="svg-canvas"/>`;
      if (v.modell === 0) {
        const rabattEuro = round((v.preis * v.rabatt) / 100, 2);
        const endpreis = round(v.preis - rabattEuro, 2);
        const totalW = 500;
        const payW = Math.round((endpreis / v.preis) * totalW);
        const saveW = totalW - payW;
        body += `<text x="36" y="38" class="svg-kicker">PROZENTRECHNUNG · ABSOLUTER ZELLBEZUG $C$1</text>`;
        body += `<rect x="36" y="52" width="508" height="32" rx="7" class="svg-urlbar"/>`;
        body += `<text x="48" y="73" class="svg-mono">B2 = ${v.preis} €  |  $C$1 = ${v.rabatt} %  |  D2: =B2*(1-$C$1) → ${esc(fmtUnit(endpreis, "€", 2))}</text>`;

        body += `<text x="36" y="120" class="svg-title">Maßstäbliche Aufteilung von ${v.preis} € (100 %)</text>`;
        body += `<rect x="36" y="134" width="${payW}" height="46" rx="6" class="svg-bar-a"/>`;
        body += `<rect x="${36 + payW}" y="134" width="${saveW}" height="46" rx="6" class="svg-bar-b"/>`;
        body += `<text x="${36 + payW / 2}" y="162" text-anchor="middle" class="svg-bar-lbl">Endpreis ${esc(fmt(100 - v.rabatt, 0))} %</text>`;
        if (saveW >= 62) {
          body += `<text x="${36 + payW + saveW / 2}" y="162" text-anchor="middle" class="svg-bar-lbl">−${v.rabatt} %</text>`;
        }
        body += `<text x="36" y="208" class="svg-sub">Zu zahlen: ${esc(fmtUnit(endpreis, "€", 2))} · Rabatt (=B2*$C$1): ${esc(fmtUnit(rabattEuro, "€", 2))}</text>`;
        body += `<text x="36" y="232" class="svg-sub">Das $-Zeichen hält $C$1 fest, wenn du die Formel nach unten kopierst.</text>`;
        return svgWrap("Maßstäbliches Rabatt-Modell mit absolutem Zellbezug", body);
      }

      if (v.modell === 1) {
        const a = v.stimmenA;
        const b = v.stimmenB;
        const c = 6;
        const total = a + b + c;
        const pA = (a / total) * 100;
        const pB = (b / total) * 100;
        const pC = (c / total) * 100;
        const stripW = 500;
        const wA = Math.round((a / total) * stripW);
        const wB = Math.round((b / total) * stripW);
        const wC = stripW - wA - wB;

        body += `<text x="36" y="38" class="svg-kicker">RELATIVE HÄUFIGKEIT · =B2/$B$5 (GESAMT: ${total} STIMMEN)</text>`;
        body += `<rect x="36" y="52" width="508" height="30" rx="7" class="svg-urlbar"/>`;
        body += `<text x="48" y="72" class="svg-mono">A: ${a}/${total} = ${esc(fmt(pA, 1))} %  |  B: ${b}/${total} = ${esc(fmt(pB, 1))} %  |  C: ${c}/${total} = ${esc(fmt(pC, 1))} %</text>`;

        body += `<text x="36" y="114" class="svg-title">Maßstäblicher 100-%-Streifen</text>`;
        body += `<rect x="36" y="128" width="${wA}" height="44" class="svg-bar-a"/>`;
        body += `<rect x="${36 + wA}" y="128" width="${wB}" height="44" class="svg-bar-b"/>`;
        body += `<rect x="${36 + wA + wB}" y="128" width="${wC}" height="44" class="svg-bar-c"/>`;
        body += `<rect x="36" y="128" width="${stripW}" height="44" rx="4" fill="none" class="svg-frame"/>`;
        if (wA >= 56) body += `<text x="${36 + wA / 2}" y="155" text-anchor="middle" class="svg-bar-lbl">A: ${esc(fmt(pA, 0))} %</text>`;
        if (wB >= 56) body += `<text x="${36 + wA + wB / 2}" y="155" text-anchor="middle" class="svg-bar-lbl">B: ${esc(fmt(pB, 0))} %</text>`;
        if (wC >= 56) body += `<text x="${36 + wA + wB + wC / 2}" y="155" text-anchor="middle" class="svg-bar-lbl">C: ${esc(fmt(pC, 0))} %</text>`;

        // Scale ticks 0%, 25%, 50%, 75%, 100%
        [0, 25, 50, 75, 100].forEach((pct) => {
          const tx = 36 + (pct / 100) * stripW;
          body += `<line x1="${tx}" y1="172" x2="${tx}" y2="180" class="svg-axis"/>`;
          body += `<text x="${tx}" y="195" text-anchor="middle" class="svg-sub">${pct} %</text>`;
        });
        body += `<text x="36" y="232" class="svg-sub">Option C (Kino) hat fest 6 Stimmen. Alle Anteile zusammen ergeben 100 %.</text>`;
        return svgWrap("Maßstäblicher 100-Prozent-Streifen zur relativen Häufigkeit", body);
      }

      // Mode 2: Scaled rectangle with diagonal = WURZEL(a^2 + b^2)
      const a = v.seiteA;
      const b = v.seiteB;
      const diag = Math.hypot(a, b);
      const scale = 19;
      const rw = b * scale;
      const rh = a * scale;
      const rx = 56;
      const ry = 228 - rh;
      body += `<text x="36" y="38" class="svg-kicker">GEOMETRIE IN DER TABELLE · WURZEL UND PYTHAGORAS</text>`;
      body += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" class="svg-geo-rect"/>`;
      body += `<line x1="${rx}" y1="${ry + rh}" x2="${rx + rw}" y2="${ry}" class="svg-geo-diag"/>`;
      body += `<rect x="${rx}" y="${ry + rh - 14}" width="14" height="14" fill="none" class="svg-axis"/>`;
      body += `<text x="${rx - 12}" y="${ry + rh / 2 + 4}" text-anchor="end" class="svg-title">a = ${a}</text>`;
      body += `<text x="${rx + rw / 2}" y="${ry + rh + 20}" text-anchor="middle" class="svg-title">b = ${b} cm</text>`;
      body += `<text x="${rx + rw / 2 - 6}" y="${ry + rh / 2 - 6}" text-anchor="middle" class="svg-mono">d = ${esc(fmt(diag, 2))} cm</text>`;

      body += `<rect x="278" y="64" width="272" height="174" rx="10" class="svg-log-box"/>`;
      body += `<text x="294" y="90" class="svg-title">Zellformeln im Rechenblatt</text>`;
      body += `<text x="294" y="118" class="svg-mono">B2 (Seite a):   ${a} cm</text>`;
      body += `<text x="294" y="140" class="svg-mono">C2 (Seite b):   ${b} cm</text>`;
      body += `<text x="294" y="166" class="svg-mono">D2 (=B2*C2):    ${a * b} cm²</text>`;
      body += `<text x="294" y="192" class="svg-mono">E2 (=WURZEL(B2^2+C2^2)):</text>`;
      body += `<text x="294" y="216" class="svg-title">${esc(fmtUnit(diag, "cm", 2))}${Number.isInteger(diag) ? " (exakt ganzzahlig!)" : ""}</text>`;
      return svgWrap("Maßstäbliches Rechteck mit Diagonale berechnet über WURZEL", body);
    },
  },
};

// ─── 7 · Entscheidungen mit der WENN-Funktion ───────────────────────────────

interface WennScenario {
  name: string;
  unit: string;
  limit: number;
  thenLabel: string;
  elseLabel: string;
  formula: (opStr: string) => string;
  evalOut: (val: number, pass: boolean) => string;
}

const WENN_SCENARIOS: readonly WennScenario[] = [
  {
    name: "Versandkosten (ab 50 € gratis)",
    unit: "€",
    limit: 50,
    thenLabel: "0 € (gratis)",
    elseLabel: "4,90 €",
    formula: (op) => `=WENN(B2${op}50; 0; 4,90)`,
    evalOut: (_v, pass) => (pass ? "0,00 €" : "4,90 €"),
  },
  {
    name: "Test bestanden (ab 12 Punkten)",
    unit: "Punkte",
    limit: 12,
    thenLabel: '"bestanden"',
    elseLabel: '"üben"',
    formula: (op) => `=WENN(B2${op}12; "bestanden"; "üben")`,
    evalOut: (_v, pass) => (pass ? "bestanden" : "üben"),
  },
  {
    name: "10 % Rabatt (ab 40 € Einkauf)",
    unit: "€",
    limit: 40,
    thenLabel: "B2*0,9",
    elseLabel: "B2",
    formula: (op) => `=WENN(B2${op}40; B2*0,9; B2)`,
    evalOut: (val, pass) => fmtUnit(pass ? round(val * 0.9, 2) : val, "€", 2),
  },
];

function evalWenn(v: LabValues) {
  const sc = WENN_SCENARIOS[v.szenario];
  const opStr = v.op === 1 ? ">=" : ">";
  const pass = v.op === 1 ? v.wert >= sc.limit : v.wert > sc.limit;
  return { sc, opStr, pass, output: sc.evalOut(v.wert, pass) };
}

export const wennLab: LabDefinition = {
  kind: "wenn-werkstatt",
  title: "WENN-Entscheidungsbaum",
  intro: "Stelle Wert in Zelle B2 und Vergleichsoperator ein. Beobachte, welcher Zweig aktiv wird – besonders genau an der Grenze.",
  params: [
    select(
      "szenario",
      "Beispiel",
      WENN_SCENARIOS.map((s) => s.name),
    ),
    { ...slider("wert", "Wert in Zelle B2", 8, 60, 30), step: 2 },
    select("op", "Vergleichsoperator", ["> (echt größer)", ">= (mindestens)"]),
  ],
  readouts: [
    readout("formel", "Formel in Zelle C2", (v) => evalWenn(v).sc.formula(evalWenn(v).opStr)),
    readout("pruefung", "Prüfung ergibt", (v) => (evalWenn(v).pass ? "WAHR (Dann-Zweig)" : "FALSCH (Sonst-Zweig)")),
    readout("ausgabe", "Ausgabe in C2", (v) => evalWenn(v).output),
  ],
  goals: [
    goal(
      "versand-grenze",
      "Löse im Versand-Beispiel genau bei 50 € mit >= die Ausgabe 0,00 € aus.",
      (v) => v.szenario === 0 && v.wert === 50 && v.op === 1,
    ),
    goal(
      "test-grenze",
      "Zeige im Test-Beispiel bei genau 12 Punkten mit >, warum ein Grenzfehler entsteht.",
      (v) => v.szenario === 1 && v.wert === 12 && v.op === 0,
    ),
    goal(
      "rabatt-aktiv",
      "Löse im Rabatt-Beispiel mit >= ab 40 € den 10-%-Rabatt aus.",
      (v) => v.szenario === 2 && v.op === 1 && v.wert >= 40,
    ),
  ],
  view: {
    render(v) {
      const { sc, opStr, pass, output } = evalWenn(v);
      let body = `<rect x="12" y="12" width="556" height="270" rx="14" class="svg-canvas"/>`;
      body += `<rect x="26" y="24" width="528" height="30" rx="7" class="svg-urlbar"/>`;
      body += `<text x="38" y="44" class="svg-mono">B2 = ${v.wert} ${esc(sc.unit)}   |   C2: ${esc(sc.formula(opStr))}</text>`;

      // Decision box
      body += `<g class="svg-node ${pass ? "is-ok" : "is-warn"}">
        <rect x="190" y="72" width="200" height="46" rx="12"/>
        <text x="290" y="92" text-anchor="middle" class="svg-title">Prüfung: ${v.wert} ${esc(opStr)} ${sc.limit} ?</text>
        <text x="290" y="109" text-anchor="middle" class="svg-sub">Ergebnis: ${pass ? "WAHR" : "FALSCH"}</text>
      </g>`;

      // Branch connectors
      body += `<path d="M235 118 L145 162" class="svg-wire ${pass ? "is-ok" : ""}"/>`;
      body += `<path d="M345 118 L435 162" class="svg-wire ${!pass ? "is-warn" : ""}"/>`;
      body += `<text x="172" y="138" text-anchor="end" class="svg-sub${pass ? "-ok" : ""}">WAHR</text>`;
      body += `<text x="408" y="138" text-anchor="start" class="svg-sub${!pass ? "-bad" : ""}">FALSCH</text>`;

      // Then / Else cards
      body += `<g class="svg-node ${pass ? "is-ok" : ""}">
        <rect x="44" y="162" width="204" height="60" rx="10"/>
        <text x="146" y="185" text-anchor="middle" class="svg-title">Dann-Wert</text>
        <text x="146" y="206" text-anchor="middle" class="svg-mono">${esc(sc.thenLabel)}</text>
      </g>`;
      body += `<g class="svg-node ${!pass ? "is-warn" : ""}">
        <rect x="332" y="162" width="204" height="60" rx="10"/>
        <text x="434" y="185" text-anchor="middle" class="svg-title">Sonst-Wert</text>
        <text x="434" y="206" text-anchor="middle" class="svg-mono">${esc(sc.elseLabel)}</text>
      </g>`;

      body += `<g class="svg-pill ${pass ? "is-ok" : ""}"><rect x="130" y="240" width="320" height="28" rx="14"/><text x="290" y="258" text-anchor="middle">Angezeigter Wert in C2: ${esc(output)}</text></g>`;
      return svgWrap("Entscheidungsbaum für die WENN-Funktion", body, 294);
    },
  },
};

// ─── 8 · Diagrammtypen live und maßstäblich vergleichen ─────────────────────

interface ChartData {
  title: string;
  unit: string;
  isShares: boolean;
  isSeries: boolean;
  best: number[];
  labels: string[];
  values: number[];
  fitNote: (typ: number) => string;
}

function chartData(v: LabValues): ChartData {
  if (v.datensatz === 0) {
    const rad = v.wert1;
    const fuss = 70 - rad;
    return {
      title: "Schulweg der Klasse 9 (Anteile = 100 %)",
      unit: "%",
      isShares: true,
      isSeries: false,
      best: [2, 3],
      labels: ["Fahrrad", "Zu Fuß", "Bus", "Bahn"],
      values: [rad, fuss, 20, 10],
      fitNote: (typ) =>
        typ === 2 || typ === 3
          ? "Sehr gut geeignet: Anteile an einem Ganzen (100 %)."
          : typ === 4
            ? "Ungeeignet: Ein Liniendiagramm täuscht einen zeitlichen Verlauf vor."
            : "Möglich, aber Kreis- oder Streifendiagramm zeigen Anteile am Ganzen direkter.",
    };
  }
  if (v.datensatz === 1) {
    const mo = Math.round(v.wert1 / 2); // 5..30 °C
    return {
      title: "Temperaturverlauf Montag bis Freitag (°C)",
      unit: "°C",
      isShares: false,
      isSeries: true,
      best: [4],
      labels: ["Mo", "Di", "Mi", "Do", "Fr"],
      values: [mo, 16, 19, 14, 22],
      fitNote: (typ) =>
        typ === 4
          ? "Sehr gut geeignet (M9): Zeigt Steigen und Fallen über die Zeit."
          : typ === 2 || typ === 3
            ? "Ungeeignet: Temperaturen bilden keine Anteile an einem Ganzen."
            : "Möglich für Einzelwerte, ein Liniendiagramm zeigt den Trend klarer.",
    };
  }
  return {
    title: "Besucherzahlen der Projekträume",
    unit: "",
    isShares: false,
    isSeries: false,
    best: [1],
    labels: ["Robotik-Werkstatt", "Medien-Studio", "Holz-Technik", "Foto-Labor"],
    values: [v.wert1, 34, 48, 22],
    fitNote: (typ) =>
      typ === 1
        ? "Sehr gut geeignet: Waagerechte Balken bieten viel Platz für lange Raumnamen."
        : typ === 0
          ? "Möglich, aber lange Beschriftungen sind unter Säulen oft eng."
          : typ === 4
            ? "Ungeeignet: Räume sind keine zeitliche Reihenfolge."
            : "Weniger geeignet: Hier steht der direkte Größenvergleich im Vordergrund.",
  };
}

const CHART_TYPES = [
  "Säulendiagramm",
  "Balkendiagramm",
  "Streifendiagramm (100 %)",
  "Kreisdiagramm (100 %)",
  "Liniendiagramm (M9)",
] as const;

export const chartLab: LabDefinition = {
  kind: "diagramm-labor",
  title: "Diagramm-Werkstatt (alle 5 Typen)",
  intro: "Wähle Datensatz, Diagrammtyp und ersten Wert. Alle Balken, Streifen und Kreiswinkel werden maßstäblich gezeichnet.",
  params: [
    select("datensatz", "Datensatz", [
      "Schulweg-Anteile (100 %)",
      "Temperaturverlauf Mo–Fr (M9)",
      "Projekträume (lange Namen)",
    ]),
    select("typ", "Diagrammtyp", [...CHART_TYPES]),
    { ...slider("wert1", "Erster Wert anpassen", 10, 60, 25), step: 5 },
  ],
  readouts: [
    readout("passung", "Eignung", (v) => chartData(v).fitNote(v.typ)),
    readout("kennzahl", "Erster Wert / Winkel", (v) => {
      const data = chartData(v);
      const total = data.values.reduce((s, n) => s + n, 0);
      const pct = (data.values[0] / total) * 100;
      const deg = (data.values[0] / total) * 360;
      return data.isShares
        ? `${data.labels[0]}: ${fmt(pct, 0)} % · Kreiswinkel ${fmt(deg, 0)}°`
        : `${data.labels[0]}: ${data.values[0]}${data.unit ? ` ${data.unit}` : ""}`;
    }),
  ],
  goals: [
    goal(
      "kreis-50",
      "Stelle die Schulweg-Anteile als Kreis- oder Streifendiagramm dar und stelle Fahrrad auf genau 50 % (180°).",
      (v) => v.datensatz === 0 && (v.typ === 2 || v.typ === 3) && v.wert1 === 50,
    ),
    goal(
      "linie-temp",
      "Wähle für den Temperaturverlauf Mo–Fr das Liniendiagramm (M9).",
      (v) => v.datensatz === 1 && v.typ === 4,
    ),
    goal(
      "balken-lang",
      "Stelle die Besucherzahlen mit langen Raumnamen als Balkendiagramm dar.",
      (v) => v.datensatz === 2 && v.typ === 1,
    ),
  ],
  view: {
    render(v) {
      const data = chartData(v);
      const bars = ["svg-bar-a", "svg-bar-b", "svg-bar-c", "svg-bar-d", "svg-bar-a"];
      const total = data.values.reduce((s, n) => s + n, 0) || 1;
      const maxVal = Math.max(60, ...data.values);
      let body = `<rect x="12" y="12" width="556" height="278" rx="14" class="svg-canvas"/>`;
      body += `<text x="28" y="36" class="svg-title">${esc(data.title)}</text>`;
      const good = data.best.includes(v.typ);
      body += `<text x="552" y="36" text-anchor="end" class="${good ? "svg-sub-ok" : "svg-sub"}">${esc(
        good ? "✓ Passender Typ" : CHART_TYPES[v.typ],
      )}</text>`;

      if (v.typ === 0) {
        // Säulendiagramm (y-axis from 0)
        const baseY = 232;
        const topY = 64;
        const plotH = baseY - topY;
        body += `<line x1="62" y1="${topY}" x2="62" y2="${baseY}" class="svg-axis"/>`;
        body += `<line x1="62" y1="${baseY}" x2="546" y2="${baseY}" class="svg-axis"/>`;
        [0, 20, 40, 60].forEach((tick) => {
          const y = baseY - (tick / maxVal) * plotH;
          body += `<line x1="58" y1="${y}" x2="546" y2="${y}" class="svg-grid"/>`;
          body += `<text x="52" y="${y + 4}" text-anchor="end" class="svg-sub">${tick}</text>`;
        });
        const slot = 460 / data.values.length;
        data.values.forEach((val, i) => {
          const h = Math.max(4, (val / maxVal) * plotH);
          const x = 80 + i * slot;
          const bw = Math.min(54, slot - 24);
          body += `<rect x="${x}" y="${baseY - h}" width="${bw}" height="${h}" rx="4" class="${bars[i]}"/>`;
          body += `<text x="${x + bw / 2}" y="${baseY - h - 6}" text-anchor="middle" class="svg-mono">${val}${esc(data.unit)}</text>`;
          const shortLbl = data.labels[i].length > 11 ? `${data.labels[i].slice(0, 10)}…` : data.labels[i];
          body += `<text x="${x + bw / 2}" y="${baseY + 18}" text-anchor="middle" class="svg-sub">${esc(shortLbl)}</text>`;
        });
      } else if (v.typ === 1) {
        // Balkendiagramm (horizontal for long labels)
        const startX = 166;
        const maxW = 330;
        body += `<line x1="${startX}" y1="56" x2="${startX}" y2="246" class="svg-axis"/>`;
        data.values.forEach((val, i) => {
          const y = 66 + i * 38;
          const w = Math.max(6, (val / maxVal) * maxW);
          body += `<text x="${startX - 10}" y="${y + 18}" text-anchor="end" class="svg-sub">${esc(data.labels[i])}</text>`;
          body += `<rect x="${startX}" y="${y + 4}" width="${w}" height="22" rx="4" class="${bars[i]}"/>`;
          body += `<text x="${startX + w + 8}" y="${y + 19}" class="svg-mono">${val}${esc(data.unit)}</text>`;
        });
      } else if (v.typ === 2) {
        // Streifendiagramm (100% scaled)
        const sx = 40;
        const sw = 500;
        let cur = sx;
        data.values.forEach((val, i) => {
          const segW = i === data.values.length - 1 ? sx + sw - cur : Math.round((val / total) * sw);
          body += `<rect x="${cur}" y="96" width="${segW}" height="52" class="${bars[i]}"/>`;
          const pct = Math.round((val / total) * 100);
          if (segW >= 44) {
            body += `<text x="${cur + segW / 2}" y="127" text-anchor="middle" class="svg-bar-lbl">${pct} %</text>`;
          }
          cur += segW;
        });
        body += `<rect x="${sx}" y="96" width="${sw}" height="52" rx="4" fill="none" class="svg-frame"/>`;
        [0, 25, 50, 75, 100].forEach((p) => {
          const tx = sx + (p / 100) * sw;
          body += `<line x1="${tx}" y1="148" x2="${tx}" y2="156" class="svg-axis"/>`;
          body += `<text x="${tx}" y="172" text-anchor="middle" class="svg-sub">${p} %</text>`;
        });
        data.labels.forEach((lbl, i) => {
          const lx = 40 + (i % 2) * 255;
          const ly = 204 + Math.floor(i / 2) * 26;
          const pct = fmt((data.values[i] / total) * 100, 1);
          body += `<rect x="${lx}" y="${ly - 11}" width="12" height="12" rx="3" class="${bars[i]}"/>`;
          body += `<text x="${lx + 18}" y="${ly}" class="svg-sub">${esc(lbl)}: ${esc(pct)} %</text>`;
        });
      } else if (v.typ === 3) {
        // Kreisdiagramm (exact angles)
        const cx = 170;
        const cy = 162;
        const r = 82;
        let angle = -Math.PI / 2;
        data.values.forEach((val, i) => {
          const slice = (val / total) * Math.PI * 2;
          const x1 = cx + r * Math.cos(angle);
          const y1 = cy + r * Math.sin(angle);
          const x2 = cx + r * Math.cos(angle + slice);
          const y2 = cy + r * Math.sin(angle + slice);
          const large = slice > Math.PI ? 1 : 0;
          body += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" class="${bars[i]}"/>`;
          angle += slice;
        });
        body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" class="svg-frame"/>`;
        data.labels.forEach((lbl, i) => {
          const ly = 96 + i * 32;
          const pct = fmt((data.values[i] / total) * 100, 0);
          const deg = fmt((data.values[i] / total) * 360, 0);
          body += `<rect x="292" y="${ly - 11}" width="14" height="14" rx="3" class="${bars[i]}"/>`;
          body += `<text x="314" y="${ly}" class="svg-sub">${esc(lbl)}: ${esc(pct)} % (${esc(deg)}°)</text>`;
        });
      } else {
        // Liniendiagramm (M9)
        const baseY = 232;
        const topY = 64;
        const plotH = baseY - topY;
        const maxL = v.datensatz === 1 ? 35 : maxVal;
        body += `<line x1="62" y1="${topY}" x2="62" y2="${baseY}" class="svg-axis"/>`;
        body += `<line x1="62" y1="${baseY}" x2="546" y2="${baseY}" class="svg-axis"/>`;
        [0, 10, 20, 30].forEach((tick) => {
          if (tick > maxL) return;
          const y = baseY - (tick / maxL) * plotH;
          body += `<line x1="58" y1="${y}" x2="546" y2="${y}" class="svg-grid"/>`;
          body += `<text x="52" y="${y + 4}" text-anchor="end" class="svg-sub">${tick}</text>`;
        });
        const stepX = 430 / Math.max(1, data.values.length - 1);
        const pts = data.values.map((val, i) => ({
          x: 92 + i * stepX,
          y: baseY - (val / maxL) * plotH,
          val,
          lbl: data.labels[i],
        }));
        body += `<polyline points="${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}" fill="none" class="svg-line-path"/>`;
        pts.forEach((p) => {
          body += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" class="svg-bar-a"/>`;
          body += `<text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" class="svg-mono">${p.val}${esc(data.unit)}</text>`;
          const shortLbl = p.lbl.length > 10 ? `${p.lbl.slice(0, 9)}…` : p.lbl;
          body += `<text x="${p.x.toFixed(1)}" y="${baseY + 18}" text-anchor="middle" class="svg-sub">${esc(shortLbl)}</text>`;
        });
      }

      return svgWrap("Maßstäbliche Diagramm-Vorschau", body, 302);
    },
  },
};
