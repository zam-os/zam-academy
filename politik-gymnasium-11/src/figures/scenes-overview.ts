/**
 * Hero panorama on the learning path and curriculum overview in Nachschlagen for
 * Politik und Gesellschaft 11 (Gymnasium Bayern, alle Ausbildungsrichtungen 2-std. & SWG 3-std.).
 */
import { arrow, label, labels, P, panel, svg } from "./draw";

export function heroPanorama(): string {
  return svg(
    920,
    166,
    "Überblick Politik und Gesellschaft 11 Gymnasium: Demografie und Werte, Medien und Willensbildung, Rechtsstaat, Föderale Demokratie sowie Globales Zusammenleben",
    `<rect width="920" height="166" rx="12" class="sky"/>
     <rect x="0" y="116" width="920" height="50" fill="var(--f-land)"/>
     <line x1="0" y1="116" x2="920" y2="116" stroke="var(--f-line)" stroke-width="1.5"/>
     <!-- 1: Demografie & Werte (Pyramide -> Urne) -->
     <rect x="34" y="34" width="122" height="74" rx="8" fill="var(--f-panel)" stroke="${P.teal}" stroke-width="2"/>
     <polygon points="72,96 58,96 63,52 67,44 71,52" fill="${P.teal}" opacity="0.28"/>
     <path d="M98 96 Q94 74 90 56 Q104 42 118 56 Q114 74 110 96 Z" fill="${P.teal}" opacity="0.72"/>
     ${label(95, 138, "1 · Demografie & Werte", "lbl tiny strong")}
     <!-- 2: Medien & Diskurs -->
     <rect x="214" y="34" width="122" height="74" rx="8" fill="var(--f-panel)" stroke="${P.amber}" stroke-width="2"/>
     <circle cx="275" cy="70" r="8" fill="${P.amber}"/>
     <path d="M258 54 A24 24 0 0 0 258 86" fill="none" stroke="${P.amber}" stroke-width="2.2"/>
     <path d="M292 54 A24 24 0 0 1 292 86" fill="none" stroke="${P.amber}" stroke-width="2.2"/>
     <path d="M248 45 A36 36 0 0 0 248 95" fill="none" stroke="${P.amber}" stroke-width="1.6" opacity="0.7"/>
     <path d="M302 45 A36 36 0 0 1 302 95" fill="none" stroke="${P.amber}" stroke-width="1.6" opacity="0.7"/>
     ${label(275, 138, "2 · Medien & Diskurs", "lbl tiny strong")}
     <!-- 3: Rechtsstaat & Schutz -->
     <path d="M455 32 L502 46 V74 C502 94 480 106 455 112 C430 106 408 94 408 74 V46 Z" fill="var(--f-panel)" stroke="${P.blue}" stroke-width="2.4"/>
     ${label(455, 74, "Art. 1 · 19 · 21", "lbl tiny strong")}
     ${label(455, 138, "3 · Rechtsstaat", "lbl tiny strong")}
     <!-- 4: Föderalismus & Land -->
     <rect x="576" y="42" width="118" height="18" rx="4" fill="${P.green}" opacity="0.22" stroke="${P.green}" stroke-width="1.5"/>
     <rect x="576" y="64" width="118" height="18" rx="4" fill="${P.green}" opacity="0.45" stroke="${P.green}" stroke-width="1.5"/>
     <rect x="576" y="86" width="118" height="18" rx="4" fill="${P.green}" opacity="0.75" stroke="${P.green}" stroke-width="1.5"/>
     ${label(635, 55, "Bund", "lbl tiny strong")}
     ${label(635, 77, "Freistaat Bayern", "lbl tiny strong")}
     ${label(635, 99, "Kommune vor Ort", "lbl tiny on-dark strong")}
     ${label(635, 138, "4 · Föderalismus", "lbl tiny strong")}
     <!-- 5: Global & UN -->
     <circle cx="815" cy="70" r="34" fill="var(--f-sea)" stroke="${P.plum}" stroke-width="2.2"/>
     <ellipse cx="815" cy="70" rx="15" ry="34" fill="none" stroke="${P.plum}" stroke-width="1.6"/>
     <line x1="781" y1="70" x2="849" y2="70" stroke="${P.plum}" stroke-width="1.6"/>
     ${arrow(732, 70, 773, 70)}
     ${label(815, 138, "5 · Global & UN", "lbl tiny strong")}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    {
      code: "LB 1",
      title: "Demografie & Werte",
      sub: "Altersaufbau · Statistik\nGenerationenvertrag\nFamilie & Werte (SWG)",
      h: "11 Std. / SWG 17 Std.",
      c: P.teal,
    },
    {
      code: "LB 2",
      title: "Medien & Diskurs",
      sub: "Vierte Gewalt · Inszenierung\nBots · Verschwörungsmythen\nDSA & Medienskepsis (SWG)",
      h: "12 Std. / SWG 17 Std.",
      c: P.amber,
    },
    {
      code: "LB 3",
      title: "Rechtsstaat & Schutz",
      sub: "Pre-Crime · Wehrhafte Dem.\nAusgrenzung · Populismus\nVerbot/Anreiz & Rede (SWG)",
      h: "12 Std. / SWG 17 Std.",
      c: P.blue,
    },
    {
      code: "LB 4",
      title: "Föderalismus & Land",
      sub: "Kommune & Freistaat\nBayGO Art. 18a · Art. 74 BV\nJugend & Gemeinderat (SWG)",
      h: "8 Std. / SWG 14 Std.",
      c: P.green,
    },
    {
      code: "LB 5",
      title: "Global & UN",
      sub: "Globalisierung · Ebenen\nUN-Organe · Veto & Reform\nSDGs & Global Gov. (SWG)",
      h: "11 Std. / SWG 16 Std.",
      c: P.plum,
    },
  ];
  return svg(
    910,
    218,
    "Aufbau des Lehrplans Politik und Gesellschaft 11 Gymnasium: Fünf verpflichtende Lernbereiche (zweistündig ca. 54 Std., SWG dreistündig ca. 81 Std.)",
    `${panel(6, 6, 898, 206, "panel-bg")}
     ${label(22, 34, "Fünf verpflichtende Lernbereiche in Jgst. 11 (zweistündig ca. 54 Std. · SWG dreistündig ca. 81 Std.)", "lbl small strong", "start")}
     ${blocks
       .map((b, i) => {
         const x = 18 + i * 176;
         return `<rect x="${x}" y="52" width="166" height="144" rx="10" fill="var(--surface)" stroke="${b.c}" stroke-width="2"/>
           <rect x="${x}" y="52" width="166" height="24" rx="8" fill="${b.c}"/>
           ${label(x + 83, 68, b.code, "lbl tiny on-dark strong")}
           ${label(x + 83, 94, b.title, "lbl tiny strong")}
           ${labels(x + 83, 114, b.sub, "lbl tiny muted", "middle", 14)}
           ${label(x + 83, 180, b.h, "lbl tiny strong")}`;
       })
       .join("")}`,
  );
}
