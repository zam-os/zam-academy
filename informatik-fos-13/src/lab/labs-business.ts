import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { badge, lines, node, table, wrapLines } from "./draw";
import { line, open, rect, text } from "./svg";

/*
 * Workshops with a model of their own for the ERP modules and the IT
 * project: a two-level bill of materials with stock, and a Gantt chart with
 * a critical path.
 */

// ─── Stückliste und Bedarfsermittlung ────────────────────────────────────

/** Gross and net requirements for an order of bicycles: 2 wheels each, 32 spokes per wheel. */
export function bedarf(v: LabValues) {
  const laufraederBrutto = 2 * v.auftrag;
  const laufraederNetto = Math.max(0, laufraederBrutto - v.lagerLR);
  const speichenBrutto = 32 * laufraederNetto;
  const speichenNetto = Math.max(0, speichenBrutto - v.lagerSp);
  return { rahmen: v.auftrag, laufraederBrutto, laufraederNetto, speichenBrutto, speichenNetto, reifen: laufraederNetto, felgen: laufraederNetto };
}

export function stuecklisteLab(): LabDefinition {
  return {
    kind: "fi13-stueckliste",
    title: "Werkstatt: Bedarf aus der Stückliste",
    intro: "Ein Fahrrad besteht aus 1 Rahmen und 2 Laufrädern; ein Laufrad aus 1 Felge, 1 Reifen und 32 Speichen. Fertige Laufräder und Speichen liegen teils schon im Lager.",
    params: [
      { type: "range", key: "auftrag", label: "Produktionsauftrag", unit: "Fahrräder", min: 10, max: 60, step: 10, value: 10 },
      { type: "range", key: "lagerLR", label: "Laufräder im Lager", unit: "Stück", min: 0, max: 40, step: 10, value: 0 },
      { type: "range", key: "lagerSp", label: "Speichen im Lager", unit: "Stück", min: 0, max: 2000, step: 200, value: 0 },
    ],
    readouts: [
      {
        key: "result",
        label: "Nettobedarf",
        emphasis: true,
        compute: (v) => {
          const b = bedarf(v);
          return `${b.laufraederNetto} Laufräder fertigen, ${b.speichenNetto} Speichen bestellen`;
        },
      },
    ],
    goals: [
      { id: "speichen", text: "Auftrag über 30 Fahrräder, Lager leer: Lies den Speichenbedarf ab.", check: (v) => v.auftrag === 30 && v.lagerLR === 0 && v.lagerSp === 0 },
      { id: "laufraeder", text: "Auftrag über 50 Fahrräder: Wähle den Laufradbestand, bei dem nur noch 60 Laufräder gefertigt werden müssen.", check: (v) => v.auftrag === 50 && bedarf(v).laufraederNetto === 60 },
      { id: "reicht", text: "20 Fahrräder, 20 Laufräder im Lager: Zeige, dass die Speichen im Lager reichen (Nettobedarf 0).", check: (v) => v.auftrag === 20 && v.lagerLR === 20 && bedarf(v).speichenNetto === 0 },
    ],
    witnesses: { speichen: { auftrag: 30, lagerLR: 0, lagerSp: 0 }, laufraeder: { auftrag: 50, lagerLR: 40, lagerSp: 0 }, reicht: { auftrag: 20, lagerLR: 20, lagerSp: 800 } },
    view: {
      render(v) {
        const b = bedarf(v);
        let svg = open(`Stückliste für ${v.auftrag} Fahrräder: ${b.laufraederNetto} Laufräder fertigen, ${b.speichenNetto} Speichen bestellen.`);
        svg += node(190, 8, 140, 40, `Fahrrad × ${v.auftrag}`, "lab-fill-c", "Erzeugnis");
        svg += line(260, 48, 100, 72, "lab-ink") + line(260, 48, 400, 72, "lab-ink");
        svg += node(30, 72, 140, 40, `Rahmen × ${b.rahmen}`, "lab-fill-a", "1 je Fahrrad");
        svg += node(330, 72, 140, 40, `Laufrad × ${b.laufraederNetto}`, b.laufraederNetto < b.laufraederBrutto ? "lab-fill-ok" : "lab-fill-a", `2 je Fahrrad, brutto ${b.laufraederBrutto}`);
        svg += line(400, 112, 290, 136, "lab-ink") + line(400, 112, 400, 136, "lab-ink") + line(400, 112, 460, 186, "lab-ink");
        svg += node(230, 136, 110, 40, `Felge × ${b.felgen}`, "lab-fill-a", "1 je Laufrad");
        svg += node(350, 136, 100, 40, `Reifen × ${b.reifen}`, "lab-fill-a", "1 je Laufrad");
        svg += node(410, 186, 100, 40, `Speiche × ${b.speichenNetto}`, "lab-fill-b", `32 je Laufrad, brutto ${b.speichenBrutto}`);
        svg += table(16, 190, "Bedarfsrechnung", ["Teil", "brutto", "Lager", "netto"], [
          ["Laufrad", String(b.laufraederBrutto), String(v.lagerLR), String(b.laufraederNetto)],
          ["Speiche", String(b.speichenBrutto), String(v.lagerSp), String(b.speichenNetto)],
        ], { widths: [90, 80, 80, 80], mark: [[0, 3], [1, 3]] });
        svg += text(16, 300, "Nettobedarf = Bruttobedarf − Lagerbestand (nicht unter 0).", "lab-text-small");
        svg += text(16, 320, "Mehrstufig: Erst die Laufräder, dann deren Teile aus dem Nettobedarf.", "lab-text-small lab-text-muted");
        return svg + "</svg>";
      },
    },
  };
}

// ─── Gantt-Diagramm ──────────────────────────────────────────────────────

export interface Vorgang { id: string; name: string; start: number; dauer: number; kritisch: boolean }

/** The schedule: A (2 weeks), then B, then C and D in parallel, then E (1 week) after both. */
export function plan(v: LabValues): { vorgaenge: Vorgang[]; dauer: number } {
  const a = 2;
  const startCD = a + v.b;
  const endCD = startCD + Math.max(v.c, v.d);
  const vorgaenge: Vorgang[] = [
    { id: "A", name: "Anforderungen, Lastenheft", start: 0, dauer: a, kritisch: true },
    { id: "B", name: "Datenmodell, Pflichtenheft", start: a, dauer: v.b, kritisch: true },
    { id: "C", name: "Programmierung", start: startCD, dauer: v.c, kritisch: v.c >= v.d },
    { id: "D", name: "Handbuch", start: startCD, dauer: v.d, kritisch: v.d >= v.c },
    { id: "E", name: "Test und Präsentation", start: endCD, dauer: 1, kritisch: true },
  ];
  return { vorgaenge, dauer: endCD + 1 };
}

export const FRIST = 10;

export function ganttLab(): LabDefinition {
  return {
    kind: "fi13-projektmanagement",
    title: "Werkstatt: Ein Gantt-Diagramm planen",
    intro: "Ein IT-Projekt mit Frist 10 Wochen. A dauert 2 Wochen, E 1 Woche. C und D laufen parallel, E beginnt erst, wenn beide fertig sind. Stelle die Dauern von B, C und D ein.",
    params: [
      { type: "range", key: "b", label: "B Datenmodell", unit: "Wochen", min: 1, max: 4, step: 1, value: 1 },
      { type: "range", key: "c", label: "C Programmierung", unit: "Wochen", min: 2, max: 6, step: 1, value: 2 },
      { type: "range", key: "d", label: "D Handbuch", unit: "Wochen", min: 1, max: 4, step: 1, value: 1 },
    ],
    readouts: [
      {
        key: "result",
        label: "Projektdauer",
        emphasis: true,
        compute: (v) => {
          const p = plan(v);
          const puffer = Math.abs(v.c - v.d);
          const kritisch = p.vorgaenge.filter((x) => x.kritisch).map((x) => x.id).join(" → ");
          return `${p.dauer} Wochen (Frist ${FRIST}); kritischer Pfad ${kritisch}${puffer ? `; Puffer von ${v.c > v.d ? "D" : "C"}: ${puffer} Wochen` : ""}`;
        },
      },
    ],
    goals: [
      { id: "frist", text: "Plane 5 Wochen Programmierung so, dass das Projekt genau zur Frist (10 Wochen) fertig ist.", check: (v) => v.c === 5 && plan(v).dauer === FRIST },
      { id: "handbuch", text: "Mache das Handbuch zum kritischen Vorgang: Es dauert länger als die Programmierung.", check: (v) => v.d > v.c },
      { id: "verzug", text: "Zeige einen Plan, der die Frist um 2 Wochen überschreitet.", check: (v) => plan(v).dauer === FRIST + 2 },
    ],
    witnesses: { frist: { b: 2, c: 5, d: 2 }, handbuch: { b: 1, c: 2, d: 4 }, verzug: { b: 4, c: 5, d: 1 } },
    view: {
      render(v) {
        const p = plan(v);
        const weeks = Math.max(12, p.dauer);
        const x0 = 190;
        const w = (504 - x0) / weeks;
        let svg = open(`Gantt-Diagramm, Projektdauer ${p.dauer} Wochen, Frist ${FRIST} Wochen.`);
        for (let k = 0; k <= weeks; k++) {
          svg += line(x0 + k * w, 24, x0 + k * w, 216, k === FRIST ? "lab-bad-stroke" : "lab-grid");
          if (k < weeks) svg += text(x0 + k * w + w / 2, 18, String(k + 1), "lab-text-small", "middle");
        }
        svg += text(x0 + FRIST * w, 232, "Frist", "lab-text-small lab-text-bad", "middle");
        p.vorgaenge.forEach((g, i) => {
          const y = 32 + i * 36;
          svg += text(16, y + 18, `${g.id} ${g.name}`, "lab-text-small");
          svg += rect(x0 + g.start * w, y + 4, g.dauer * w, 22, g.kritisch ? "lab-bar-b" : "lab-bar-a", 'rx="4"');
          if (!g.kritisch) svg += rect(x0 + (g.start + g.dauer) * w, y + 10, Math.abs(v.c - v.d) * w, 10, "lab-bar-ghost", 'rx="3"');
        });
        svg += rect(16, 248, 14, 10, "lab-bar-b") + text(36, 257, "kritischer Pfad", "lab-text-small");
        svg += rect(150, 248, 14, 10, "lab-bar-a") + text(170, 257, "Vorgang mit Puffer", "lab-text-small");
        svg += rect(310, 248, 14, 10, "lab-bar-ghost") + text(330, 257, "Puffer", "lab-text-small");
        svg += badge(16, 276, p.dauer <= FRIST ? `fertig nach ${p.dauer} Wochen` : `${p.dauer - FRIST} Wochen Verzug`, p.dauer <= FRIST);
        svg += lines(200, 291, wrapLines(`Projektdauer = 2 + B + max(C, D) + 1 = 2 + ${v.b} + ${Math.max(v.c, v.d)} + 1 = ${fmt(p.dauer, 0)} Wochen`, 52));
        return svg + "</svg>";
      },
    },
  };
}
