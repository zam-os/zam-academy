import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { badge, cable, device, lines, wrapLines } from "./draw";
import { circle, line, open, rect, text } from "./svg";

/*
 * Workshops with a model of their own for Technische Grundlagen and
 * Netzwerke realisieren: a timeline with Moore's model, network topologies
 * with failures, and static IPv4 addresses in a small office network.
 */

// ─── Zeitleiste und Moore'sches Gesetz ───────────────────────────────────

export const MEILENSTEINE: Array<{ jahr: number; text: string; generation: string }> = [
  { jahr: 1941, text: "Konrad Zuse stellt die Z3 fertig: programmgesteuert, binär, mit Relais.", generation: "Relaisrechner" },
  { jahr: 1946, text: "ENIAC rechnet mit rund 18 000 Elektronenröhren.", generation: "1. Generation: Röhren" },
  { jahr: 1955, text: "Erste Rechner mit Transistoren statt Röhren; der Transistor war 1947 erfunden worden.", generation: "2. Generation: Transistoren" },
  { jahr: 1958, text: "Der integrierte Schaltkreis (IC) wird erfunden; ab Mitte der 1960er Jahre baut man Rechner damit.", generation: "3. Generation: integrierte Schaltkreise" },
  { jahr: 1971, text: "Intel 4004: erster Mikroprozessor mit 2 300 Transistoren.", generation: "4. Generation: Mikroprozessoren" },
  { jahr: 1981, text: "Der IBM PC macht den Personal Computer zum Bürogerät.", generation: "4. Generation: Mikroprozessoren" },
  { jahr: 1991, text: "Das World Wide Web wird öffentlich zugänglich.", generation: "vernetzte Rechner" },
  { jahr: 2007, text: "Smartphones mit Touchscreen verbreiten sich.", generation: "mobile, vernetzte Rechner" },
];

/** Transistors per chip after Moore: 2 300 in 1971, doubling every two years. */
export function moore(jahr: number): number {
  return 2300 * 2 ** ((jahr - 1971) / 2);
}

export function meilenstein(jahr: number) {
  return [...MEILENSTEINE].reverse().find((m) => m.jahr <= jahr);
}

export function zeitleisteLab(): LabDefinition {
  return {
    kind: "bi13-computergeschichte",
    title: "Werkstatt: Zeitleiste und Moore'sches Gesetz",
    intro: "Ziehe das Jahr. Die Zeitleiste zeigt den letzten Meilenstein; ab 1971 schätzt Moores Modell die Transistoren je Chip: 2 300 · 2^((Jahr − 1971) : 2).",
    params: [{ type: "range", key: "jahr", label: "Jahr", unit: "", min: 1936, max: 2025, step: 1, value: 1960 }],
    readouts: [
      {
        key: "result",
        label: "Stand",
        emphasis: true,
        compute: (v) => {
          const m = meilenstein(v.jahr);
          return m ? `${m.generation}. Letzter Meilenstein ${m.jahr}: ${m.text}` : "Vor der Z3: Rechnen mit mechanischen Maschinen.";
        },
      },
      { key: "moore", label: "Moore-Modell", compute: (v) => (v.jahr >= 1971 ? `${fmt(moore(v.jahr), 0)} Transistoren je Chip` : "gilt erst ab 1971") },
    ],
    goals: [
      { id: "z3", text: "Stelle das Jahr ein, in dem Konrad Zuse die Z3 fertigstellte.", check: (v) => v.jahr === 1941 },
      { id: "million", text: "Finde das erste Jahr, in dem das Modell mehr als 1 Million Transistoren je Chip ergibt.", check: (v) => moore(v.jahr) > 1e6 && moore(v.jahr - 1) <= 1e6 },
      { id: "milliarde", text: "Finde das erste Jahr, in dem das Modell mehr als 1 Milliarde Transistoren ergibt.", check: (v) => moore(v.jahr) > 1e9 && moore(v.jahr - 1) <= 1e9 },
    ],
    witnesses: { z3: { jahr: 1941 }, million: { jahr: 1989 }, milliarde: { jahr: 2009 } },
    view: {
      render(v) {
        const x = (j: number) => 30 + ((j - 1936) / (2025 - 1936)) * 460;
        let svg = open(`Zeitleiste der Computertechnik, Jahr ${v.jahr}.`);
        svg += line(30, 60, 490, 60, "lab-axis");
        MEILENSTEINE.forEach((m, i) => {
          const passed = m.jahr <= v.jahr;
          svg += circle(x(m.jahr), 60, 6, passed ? "lab-point-ok" : "lab-point");
          svg += text(x(m.jahr), i % 2 ? 84 : 44, String(m.jahr), "lab-text-small", "middle");
        });
        svg += rect(x(v.jahr) - 1.5, 28, 3, 64, "lab-bar-b");
        const m = meilenstein(v.jahr);
        svg += lines(30, 116, wrapLines(m ? `${m.jahr}: ${m.text}` : "Noch kein elektronischer Rechner.", 74));
        // Moore curve on a logarithmic scale from 10^3 to 10^11.
        const px = (j: number) => 30 + ((j - 1971) / (2025 - 1971)) * 460;
        const py = (n: number) => 320 - ((Math.log10(n) - 3) / 8) * 140;
        svg += rect(30, 180, 460, 140, "lab-plot-bg");
        [3, 5, 7, 9, 11].forEach((e) => {
          svg += line(30, py(10 ** e), 490, py(10 ** e), "lab-grid") + text(34, py(10 ** e) - 3, `10^${e}`, "lab-text-small");
        });
        const pts: string[] = [];
        for (let j = 1971; j <= 2025; j += 2) pts.push(`${px(j).toFixed(1)},${py(moore(j)).toFixed(1)}`);
        svg += `<polyline points="${pts.join(" ")}" class="lab-curve" />`;
        if (v.jahr >= 1971) svg += circle(px(v.jahr), py(moore(v.jahr)), 6, "lab-point-ok");
        svg += text(490, 176, "Transistoren je Chip (logarithmisch)", "lab-text-small", "end");
        return svg + "</svg>";
      },
    },
  };
}

// ─── Topologien ──────────────────────────────────────────────────────────

export const TOPOLOGIEN = ["Bus", "Stern", "Baum", "Masche"];
export const AUSFAELLE = ["kein Ausfall", "Anschlusskabel eines Rechners", "zentrales Element"];

/** Number of lines (cables) of a topology with n computers. */
export function leitungen(topo: number, n: number): number {
  if (topo === 0) return n + 1;
  if (topo === 1) return n;
  if (topo === 2) return n + 2;
  return (n * (n - 1)) / 2;
}

/** How many computers can still reach each other's group after the failure, as text. */
export function ausfallFolge(topo: number, n: number, ausfall: number): string {
  if (ausfall === 0) return `Alle ${n} Rechner erreichen einander.`;
  if (topo === 3) return "Keine Folgen: Es gibt immer einen anderen Weg.";
  if (ausfall === 1) return `Nur der betroffene Rechner ist getrennt; ${n - 1} arbeiten weiter.`;
  if (topo === 0) return "Hauptleitung unterbrochen: Das ganze Netz fällt aus.";
  if (topo === 1) return "Switch ausgefallen: Kein Rechner erreicht einen anderen.";
  return "Wurzel-Switch ausgefallen: Die Teilnetze sind voneinander getrennt, innen geht es weiter.";
}

function topoPositions(n: number): Array<[number, number]> {
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return [260 + Math.cos(a) * 120, 130 + Math.sin(a) * 95];
  });
}

export function topologieLab(): LabDefinition {
  return {
    kind: "bi13-topologien",
    title: "Werkstatt: Topologien und Ausfälle",
    intro: "Wähle eine Topologie und die Zahl der Rechner. Simuliere dann einen Ausfall und vergleiche Leitungen und Folgen.",
    params: [
      { type: "choice", key: "topo", label: "Topologie", value: 0, options: TOPOLOGIEN.map((label, value) => ({ value, label })) },
      { type: "range", key: "n", label: "Rechner", unit: "", min: 3, max: 10, step: 1, value: 5 },
      { type: "choice", key: "ausfall", label: "Ausfall", value: 0, options: AUSFAELLE.map((label, value) => ({ value, label })) },
    ],
    readouts: [
      { key: "leitungen", label: "Leitungen (Kabelstücke)", compute: (v) => leitungen(v.topo, v.n) },
      { key: "result", label: "Folge", emphasis: true, compute: (v) => ausfallFolge(v.topo, v.n, v.ausfall) },
    ],
    goals: [
      { id: "masche", text: "Vernetze 6 Rechner vollständig vermascht und lies ab, wie viele Leitungen nötig sind.", check: (v) => v.topo === 3 && v.n === 6 },
      { id: "stern", text: "Zeige bei 8 Rechnern im Stern, dass ein defektes Anschlusskabel nur einen Rechner trennt.", check: (v) => v.topo === 1 && v.n === 8 && v.ausfall === 1 },
      { id: "switch", text: "Zeige den Schwachpunkt des Sterns: Fällt der Switch aus, ist das ganze Netz getrennt.", check: (v) => v.topo === 1 && v.ausfall === 2 },
    ],
    witnesses: { masche: { topo: 3, n: 6 }, stern: { topo: 1, n: 8, ausfall: 1 }, switch: { topo: 1, ausfall: 2 } },
    view: {
      render(v) {
        const pos = topoPositions(v.n);
        const broken = (i: number) => v.ausfall === 1 && i === 0;
        const central = v.ausfall === 2;
        let svg = open(`${TOPOLOGIEN[v.topo]} mit ${v.n} Rechnern, ${leitungen(v.topo, v.n)} Leitungen. ${ausfallFolge(v.topo, v.n, v.ausfall)}`);
        if (v.topo === 0) {
          svg += line(30, 130, 490, 130, central ? "lab-bad-stroke" : "lab-ink");
          pos.forEach((_, i) => {
            const x = 50 + (i * 420) / Math.max(1, v.n - 1);
            const y = i % 2 ? 190 : 70;
            svg += cable(x, 130, x, y, broken(i) ? "lab-bad-stroke" : "lab-ink") + device(x, y, "pc", `PC ${i + 1}`, broken(i) || central ? "lab-fill-b" : "lab-fill-a", i % 2 ? 30 : -18);
          });
        } else if (v.topo === 1 || v.topo === 2) {
          const hubs: Array<[number, number]> = v.topo === 1 ? [[260, 130]] : [[260, 40], [150, 130], [370, 130]];
          if (v.topo === 2) svg += cable(260, 40, 150, 130, central ? "lab-bad-stroke" : "lab-ink") + cable(260, 40, 370, 130, central ? "lab-bad-stroke" : "lab-ink");
          pos.forEach(([x, y], i) => {
            const hub = v.topo === 1 ? hubs[0] : x < 260 ? hubs[1] : hubs[2];
            const py = v.topo === 2 ? Math.max(y, 190) : y;
            svg += cable(hub[0], hub[1], x, py, broken(i) ? "lab-bad-stroke" : "lab-ink");
            const off = broken(i) || (central && v.topo === 1);
            svg += device(x, py, "pc", `PC ${i + 1}`, off ? "lab-fill-b" : "lab-fill-a", py < 125 ? -18 : 30);
          });
          hubs.forEach(([x, y], k) => {
            svg += device(x, y, "switch", v.topo === 1 ? "Switch" : k === 0 ? "Wurzel-Switch" : "Switch", central && k === 0 ? "lab-fill-b" : "lab-fill-c");
          });
        } else {
          pos.forEach(([x1, y1], i) => pos.forEach(([x2, y2], j) => {
            if (j > i) svg += cable(x1, y1, x2, y2, v.ausfall === 1 && i === 0 && j === 1 ? "lab-bad-stroke" : "lab-thin");
          }));
          pos.forEach(([x, y], i) => { svg += device(x, y, "pc", `PC ${i + 1}`, "lab-fill-a", y < 125 ? -18 : 30); });
        }
        svg += rect(16, 262, 488, 70, "lab-plot-bg", 'rx="8"');
        svg += text(28, 284, `${TOPOLOGIEN[v.topo]} · ${v.n} Rechner · ${leitungen(v.topo, v.n)} Leitungen${v.topo === 3 ? ` = ${v.n} · ${v.n - 1} : 2` : ""}`, "lab-text-small lab-text-strong");
        svg += lines(28, 304, wrapLines(ausfallFolge(v.topo, v.n, v.ausfall), 80));
        return svg + "</svg>";
      },
    },
  };
}

// ─── IP-Adressen im Büronetz ─────────────────────────────────────────────

/** Is the printer address valid and in the router's network, given the mask? */
export function imNetz(v: LabValues): boolean {
  return v.maske === 16 || v.oktett === 10;
}

export function druckerStatus(v: LabValues): { text: string; ok: boolean } {
  const adresse = `192.168.${v.oktett}.${v.host}`;
  if (!imNetz(v)) return { text: `${adresse} liegt mit /${v.maske} in einem anderen Netz: Der Drucker ist ohne Router nicht erreichbar.`, ok: false };
  const ip = ((192 * 256 + 168) * 256 + v.oktett) * 256 + v.host;
  const size = 2 ** (32 - v.maske);
  const netz = Math.floor(ip / size) * size;
  const broadcast = netz + size - 1;
  if (ip === netz) return { text: `${adresse} ist die Netzadresse des Netzes und keinem Gerät erlaubt.`, ok: false };
  if (ip === broadcast) return { text: `${adresse} ist die Broadcast-Adresse des Netzes und keinem Gerät erlaubt.`, ok: false };
  if (v.oktett === 10 && v.host === 1) return { text: `${adresse} gehört schon dem Router: Adresskonflikt.`, ok: false };
  if (v.oktett === 10 && v.host === 23) return { text: `${adresse} gehört schon PC A: Adresskonflikt, beide Geräte stören sich.`, ok: false };
  if (v.oktett === 10 && v.host >= 100 && v.host <= 199) return { text: `${adresse} liegt im DHCP-Bereich: Der Router könnte sie zusätzlich an ein anderes Gerät vergeben.`, ok: false };
  return { text: `${adresse}/${v.maske}: erreichbar, eindeutig und fest vergeben.`, ok: true };
}

export function ipLab(): LabDefinition {
  return {
    kind: "bi13-protokolle",
    title: "Werkstatt: Feste IP-Adresse für den Drucker",
    intro: "Das Büronetz 192.168.10.0/24: Router .1, PC A .23 (fest), DHCP-Bereich .100 bis .199. Wähle drittes Oktett und Hostteil des Druckers und die Subnetzmaske, die alle Geräte im Netz verwenden.",
    params: [
      { type: "choice", key: "oktett", label: "Drittes Oktett", value: 10, options: [{ value: 10, label: "10" }, { value: 20, label: "20" }] },
      { type: "range", key: "host", label: "Hostteil", unit: "", min: 1, max: 255, step: 1, value: 150 },
      { type: "choice", key: "maske", label: "Subnetzmaske (alle Geräte)", value: 24, options: [{ value: 24, label: "/24 = 255.255.255.0" }, { value: 16, label: "/16 = 255.255.0.0" }] },
    ],
    readouts: [{ key: "result", label: "Drucker", emphasis: true, compute: (v) => druckerStatus(v).text }],
    goals: [
      {
        id: "fest",
        text: "Gib dem Drucker mit /24 eine feste Adresse im Netz des Routers, die mit keinem Gerät und nicht mit dem DHCP-Bereich kollidiert.",
        check: (v) => v.maske === 24 && v.oktett === 10 && druckerStatus(v).ok,
      },
      {
        id: "maske",
        text: "Zeige, dass mit der Maske /16 auch 192.168.20.x im selben Netz liegt.",
        check: (v) => v.maske === 16 && v.oktett === 20 && druckerStatus(v).ok,
      },
      {
        id: "konflikt",
        text: "Untersuche, was passiert, wenn der Drucker die Adresse von PC A bekommt.",
        check: (v) => v.oktett === 10 && v.host === 23,
      },
    ],
    witnesses: { fest: { oktett: 10, host: 50, maske: 24 }, maske: { oktett: 20, host: 50, maske: 16 }, konflikt: { oktett: 10, host: 23, maske: 24 } },
    view: {
      render(v) {
        const status = druckerStatus(v);
        let svg = open(`Büronetz mit Router, PC A und Drucker ${v.oktett}.${v.host}/${v.maske}. ${status.text}`);
        svg += device(70, 50, "cloud", "Internet") + cable(100, 50, 200, 80, "lab-ink");
        svg += device(220, 80, "router", "Router .10.1") + cable(235, 80, 300, 80, "lab-ink");
        svg += device(330, 80, "switch", "Switch");
        svg += cable(320, 88, 260, 170, "lab-ink") + device(260, 180, "pc", "PC A .10.23");
        svg += cable(345, 88, 420, 170, status.ok ? "lab-ink" : "lab-bad-stroke") + device(420, 180, "server", `Drucker .${v.oktett}.${v.host}`, status.ok ? "lab-fill-ok" : "lab-fill-b");
        // Host range bar of the /24 network.
        const bx = (h: number) => 30 + (h / 255) * 460;
        svg += rect(30, 236, 460, 16, "lab-shape", 'rx="3"');
        svg += rect(bx(100), 236, bx(199) - bx(100), 16, "lab-fill-c") + text(bx(150), 248, "DHCP", "lab-text-small", "middle");
        svg += rect(bx(1) - 2, 232, 4, 24, "lab-bar-a") + rect(bx(23) - 2, 232, 4, 24, "lab-bar-a");
        if (v.oktett === 10) svg += rect(bx(v.host) - 2, 228, 4, 32, status.ok ? "lab-bar-ok" : "lab-bar-bad");
        svg += text(30, 272, "Hostteil 0", "lab-text-small") + text(490, 272, "255", "lab-text-small", "end");
        svg += badge(30, 290, status.ok ? "erreichbar" : "Problem", status.ok) + lines(150, 305, wrapLines(status.text, 58));
        return svg + "</svg>";
      },
    },
  };
}
