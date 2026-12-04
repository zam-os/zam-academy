/**
 * Hero panorama on the learning path and curriculum overview in Nachschlagen for
 * Politik und Gesellschaft 10 (Gymnasium Bayern, alle Ausbildungsrichtungen & SWG).
 */
import { arrow, label, labels, P, panel, person, svg } from "./draw";

export function heroPanorama(): string {
  return svg(
    860,
    160,
    "Überblick Politik und Gesellschaft 10 Gymnasium: Werte und Grundrechte, Politische Verantwortung und Wahl, Institutionen Deutschlands sowie Internationale Zusammenarbeit",
    `<rect width="860" height="160" rx="12" class="sky"/>
     <rect x="0" y="114" width="860" height="46" fill="var(--f-land)"/>
     <line x1="0" y1="114" x2="860" y2="114" stroke="var(--f-line)" stroke-width="1.5"/>
     <!-- 1: Werte & Grundrechte -->
     <path d="M108 32 L144 46 V72 C144 92 128 104 108 110 C88 104 72 92 72 72 V46 Z" fill="var(--f-panel)" stroke="${P.teal}" stroke-width="2.5"/>
     ${label(108, 76, "Art. 1 · 20 · 79", "lbl tiny strong")}
     ${label(108, 134, "1 · Werte & Grundrechte", "lbl tiny strong")}
     <!-- 2: Wahl & Pluralismus -->
     <rect x="280" y="54" width="64" height="54" rx="6" fill="var(--f-panel)" stroke="${P.amber}" stroke-width="2.2"/>
     <line x1="296" y1="54" x2="328" y2="54" stroke="var(--f-ink)" stroke-width="3"/>
     <rect x="302" y="34" width="20" height="22" rx="2" fill="var(--f-white)" stroke="${P.amber}" stroke-width="1.6"/>
     ${label(312, 84, "630 Sitze", "lbl tiny strong")}
     ${label(312, 134, "2 · Wahl & Pluralismus", "lbl tiny strong")}
     <!-- 3: Institutionen & Bund -->
     <rect x="478" y="64" width="104" height="50" fill="var(--f-stone)" stroke="var(--f-ink)" stroke-width="1.2"/>
     <polygon points="472,64 530,36 588,64" fill="${P.blue}" stroke="var(--f-ink)" stroke-width="1.2"/>
     ${[492, 514, 536, 558].map((x) => `<rect x="${x}" y="76" width="8" height="24" fill="var(--f-halo)"/>`).join("")}
     ${label(530, 134, "3 · Institutionen & Bund", "lbl tiny strong")}
     <!-- 4: Außenpolitik & Welt -->
     <circle cx="745" cy="68" r="32" fill="var(--f-sea)" stroke="${P.green}" stroke-width="2.2"/>
     <ellipse cx="745" cy="68" rx="14" ry="32" fill="none" stroke="${P.green}" stroke-width="1.6"/>
     <line x1="713" y1="68" x2="777" y2="68" stroke="${P.green}" stroke-width="1.6"/>
     ${person(634, 114, 0.72, "cloth-a", "out")}
     ${arrow(648, 74, 704, 74)}
     ${label(745, 134, "4 · Außenpolitik & Welt", "lbl tiny strong")}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    {
      code: "LB 1",
      title: "Werte & Grundrechte",
      sub: "Inselspiel · Hobbes (SWG)\nMenschenwürde Art. 1 GG\nArt. 20 & 79 Abs. 3 GG",
      h: "6 Std. / SWG 14 Std.",
      c: P.teal,
    },
    {
      code: "LB 2",
      title: "Wahl & Pluralismus",
      sub: "Mitwirkung · Filterblasen\nVerbände (SWG) · Parteien\nBundestagswahl (630 Sitze)",
      h: "8 Std. / SWG 16 Std.",
      c: P.amber,
    },
    {
      code: "LB 3",
      title: "Institutionen & Bund",
      sub: "Politikzyklus · 5 Organe\nKanzler · Art. 38 GG\nGesetzgebung & Planspiel",
      h: "8 Std. / SWG 16 Std.",
      c: P.blue,
    },
    {
      code: "LB 4",
      title: "Außenpolitik & Welt",
      sub: "Art. 23–26 GG · UN, EU\nNATO, Europarat & OSZE\nMultilateralismus · Medien",
      h: "6 Std. / SWG 10 Std.",
      c: P.green,
    },
  ];
  return svg(
    760,
    212,
    "Aufbau des Lehrplans Politik und Gesellschaft 10 Gymnasium: Vier verpflichtende Lernbereiche (einstündig ca. 28 Std., SWG ca. 56 Std.)",
    `${panel(6, 6, 748, 200, "panel-bg")}
     ${label(24, 34, "Vier verpflichtende Lernbereiche in Jgst. 10 (einstündig ca. 28 Std. · SWG zweistündig ca. 56 Std.)", "lbl small strong", "start")}
     ${blocks
       .map((b, i) => {
         const x = 20 + i * 182;
         return `<rect x="${x}" y="52" width="170" height="138" rx="10" fill="var(--surface)" stroke="${b.c}" stroke-width="2"/>
           <rect x="${x}" y="52" width="170" height="24" rx="8" fill="${b.c}"/>
           ${label(x + 85, 68, b.code, "lbl tiny on-dark strong")}
           ${label(x + 85, 94, b.title, "lbl tiny strong")}
           ${labels(x + 85, 114, b.sub, "lbl tiny muted", "middle", 14)}
           ${label(x + 85, 174, b.h, "lbl tiny strong")}`;
       })
       .join("")}`,
  );
}
