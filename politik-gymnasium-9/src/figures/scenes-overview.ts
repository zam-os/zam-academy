/**
 * Hero panorama on the learning path and curriculum overview in Nachschlagen for
 * Politik und Gesellschaft 9 (Gymnasium Bayern, SWG).
 */
import { arrow, label, labels, P, panel, person, svg } from "./draw";

export function heroPanorama(): string {
  return svg(
    860,
    160,
    "Überblick Politik und Gesellschaft 9 Gymnasium: Jugend und Grundgesetz, gesellschaftlicher Wandel und Gleichheit, Kommune und Freistaat Bayern sowie Globalisierung",
    `<rect width="860" height="160" rx="12" class="sky"/>
     <rect x="0" y="114" width="860" height="46" fill="var(--f-land)"/>
     <line x1="0" y1="114" x2="860" y2="114" stroke="var(--f-line)" stroke-width="1.5"/>
     <!-- 1: Jugend & Grundgesetz -->
     <path d="M108 32 L144 46 V72 C144 92 128 104 108 110 C88 104 72 92 72 72 V46 Z" fill="var(--f-panel)" stroke="${P.teal}" stroke-width="2.5"/>
     ${label(108, 76, "GG · Art. 1–20", "lbl tiny strong")}
     ${label(108, 134, "1 · Jugend & Grundgesetz", "lbl tiny strong")}
     <!-- 2: Wandel & Gleichheit -->
     ${person(290, 114, 0.85, "cloth-a")}
     ${person(334, 114, 0.85, "cloth-b", "out")}
     <line x1="278" y1="54" x2="346" y2="54" stroke="${P.amber}" stroke-width="3"/>
     <line x1="312" y1="38" x2="312" y2="66" stroke="${P.amber}" stroke-width="2.5"/>
     ${label(312, 134, "2 · Wandel & Gleichheit", "lbl tiny strong")}
     <!-- 3: Kommune & Freistaat Bayern -->
     <rect x="478" y="64" width="104" height="50" fill="var(--f-stone)" stroke="var(--f-ink)" stroke-width="1.2"/>
     <polygon points="472,64 530,36 588,64" fill="${P.blue}" stroke="var(--f-ink)" stroke-width="1.2"/>
     ${[492, 514, 536, 558].map((x) => `<rect x="${x}" y="76" width="8" height="24" fill="var(--f-halo)"/>`).join("")}
     ${label(530, 134, "3 · Kommune & Bayern", "lbl tiny strong")}
     <!-- 4: Globalisierung -->
     <circle cx="745" cy="68" r="32" fill="var(--f-sea)" stroke="${P.green}" stroke-width="2.2"/>
     <ellipse cx="745" cy="68" rx="14" ry="32" fill="none" stroke="${P.green}" stroke-width="1.6"/>
     <line x1="713" y1="68" x2="777" y2="68" stroke="${P.green}" stroke-width="1.6"/>
     ${arrow(620, 74, 686, 74)}
     ${label(745, 134, "4 · Globalisierung", "lbl tiny strong")}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    {
      code: "LB 1",
      title: "Jugend & Grundgesetz",
      sub: "Interesse · Mitwirkung ·\nKonflikte · GG · Kinder-\nrechte · Jugendschutz",
      h: "ca. 18 Std. · 9 Lektionen",
      c: P.teal,
    },
    {
      code: "LB 2",
      title: "Wandel & Gleichheit",
      sub: "Rollenbilder · Migration ·\nLebensläufe · Art. 3 GG ·\nGerechtigkeit · Erhebung",
      h: "ca. 14 Std. · 7 Lektionen",
      c: P.amber,
    },
    {
      code: "LB 3",
      title: "Kommune & Freistaat",
      sub: "Gemeinde · Kreis · Bezirk\nBayerische Verfassung ·\nSubsidiarität · Finanzen",
      h: "ca. 14 Std. · 7 Lektionen",
      c: P.blue,
    },
    {
      code: "LB 4",
      title: "Globalisierung",
      sub: "Dimensionen · Chancen &\nRisiken · SDGs · Einfluss ·\nBMZ & NGOs",
      h: "ca. 10 Std. · 5 Lektionen",
      c: P.green,
    },
  ];
  return svg(
    760,
    206,
    "Aufbau des Lehrplans Politik und Gesellschaft 9 Gymnasium (SWG): Vier verpflichtende Lernbereiche (ca. 56 Std.)",
    `${panel(6, 6, 748, 194, "panel-bg")}
     ${label(24, 34, "Vier verpflichtende Lernbereiche in Jahrgangsstufe 9 am SWG (ca. 56 Std.)", "lbl small strong", "start")}
     ${blocks
       .map((b, i) => {
         const x = 20 + i * 182;
         return `<rect x="${x}" y="50" width="170" height="134" rx="10" fill="var(--surface)" stroke="${b.c}" stroke-width="2"/>
           <rect x="${x}" y="50" width="170" height="24" rx="8" fill="${b.c}"/>
           ${label(x + 85, 66, b.code, "lbl tiny on-dark strong")}
           ${label(x + 85, 92, b.title, "lbl tiny strong")}
           ${labels(x + 85, 112, b.sub, "lbl tiny muted", "middle", 14)}
           ${label(x + 85, 170, b.h, "lbl tiny strong")}`;
       })
       .join("")}`,
  );
}
