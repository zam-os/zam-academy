/**
 * Hero panorama on the learning path and curriculum overview in Nachschlagen for
 * Politik und Gesellschaft 12 (Gymnasium Bayern, gA und eA).
 */
import { label, labels, P, panel, svg } from "./draw";

export function heroPanorama(): string {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const a = (2 * Math.PI * i) / 12;
    return `<circle cx="${(275 + 30 * Math.cos(a)).toFixed(1)}" cy="${(70 + 30 * Math.sin(a)).toFixed(1)}" r="3.2" fill="${P.amber}"/>`;
  }).join("");
  return svg(
    920,
    166,
    "Überblick Politik und Gesellschaft 12 Gymnasium: Frieden und Sicherheit, Europa, Theorien und Utopien, politische Systeme im Vergleich sowie Demokratieförderung",
    `<rect width="920" height="166" rx="12" class="sky"/>
     <rect x="0" y="116" width="920" height="50" fill="var(--f-land)"/>
     <line x1="0" y1="116" x2="920" y2="116" stroke="var(--f-line)" stroke-width="1.5"/>
     <!-- 1: Frieden & Sicherheit -->
     <path d="M95 30 L135 44 V72 C135 92 116 104 95 110 C74 104 55 92 55 72 V44 Z" fill="var(--f-panel)" stroke="${P.teal}" stroke-width="2.4"/>
     <path d="M78 74 C86 62 104 62 112 74" fill="none" stroke="${P.teal}" stroke-width="2.4"/>
     <line x1="95" y1="50" x2="95" y2="92" stroke="${P.teal}" stroke-width="2.4"/>
     ${label(95, 138, "1 · Frieden & Sicherheit", "lbl tiny strong")}
     <!-- 2: Europa -->
     <circle cx="275" cy="70" r="40" fill="${P.blue}" opacity="0.85"/>
     ${stars}
     ${label(275, 138, "2 · Europa & EU", "lbl tiny strong")}
     <!-- 3: Theorien & Utopien (eA) -->
     <path d="M455 34 a26 26 0 0 0 -17 46 c4 4 5 8 5 12 h24 c0 -4 1 -8 5 -12 a26 26 0 0 0 -17 -46 Z" fill="var(--f-panel)" stroke="${P.plum}" stroke-width="2.4"/>
     <line x1="445" y1="100" x2="465" y2="100" stroke="${P.plum}" stroke-width="2.4"/>
     ${label(455, 138, "3 · Theorien & Utopien (eA)", "lbl tiny strong")}
     <!-- 4: Systeme im Vergleich -->
     <rect x="562" y="52" width="74" height="50" rx="6" fill="${P.green}" opacity="0.8"/>
     <rect x="642" y="52" width="74" height="50" rx="6" fill="${P.red}" opacity="0.65"/>
     ${label(599, 82, "Demokratie", "lbl tiny on-dark strong")}
     ${label(679, 82, "Diktatur", "lbl tiny on-dark strong")}
     <path d="M584 40 H696" fill="none" stroke="var(--f-ink)" stroke-width="2"/>
     <path d="M584 34 v12 M696 34 v12" stroke="var(--f-ink)" stroke-width="2"/>
     ${label(639, 138, "4 · Systeme im Vergleich", "lbl tiny strong")}
     <!-- 5: Demokratieförderung -->
     <line x1="830" y1="108" x2="830" y2="66" stroke="${P.amber}" stroke-width="3"/>
     <path d="M830 70 C830 46 850 32 872 32 C872 54 854 70 830 70 Z" fill="${P.green}" opacity="0.8"/>
     <path d="M830 82 C830 64 814 52 794 52 C794 70 810 82 830 82 Z" fill="${P.green}" opacity="0.6"/>
     ${label(830, 138, "5 · Demokratieförderung", "lbl tiny strong")}`,
  );
}

export function gesamtUebersicht(): string {
  const blocks = [
    { code: "LB 1 · LB 1", title: "Frieden & Sicherheit", sub: "Friedensbegriffe\nHybride Bedrohungen\nParlamentsarmee", h: "gA 12 · eA 24 Std.", c: P.teal },
    { code: "LB 2 · LB 2", title: "Europa & EU", sub: "Werte, Institutionen\nRechtsetzung, GASP\nReformen, Szenarien", h: "gA 16 · eA 32 Std.", c: P.blue },
    { code: "— · LB 3", title: "Theorien & Utopien", sub: "Liberalismus u. a.\nAufklärung\nUtopie vs. Prognose", h: "nur eA 12 Std.", c: P.plum },
    { code: "LB 3 · LB 4", title: "Systeme im Vergleich", sub: "Indizes, Herrschaft\nRegierungssysteme\nDigitalisierung", h: "gA 20 · eA 34 Std.", c: P.green },
    { code: "LB 4 · LB 5", title: "Demokratieförderung", sub: "Fragile Staaten (eA)\nState Building\ninnen und außen", h: "gA 8 · eA 10 Std.", c: P.amber },
  ];
  const w = 168;
  const body = blocks
    .map((b, i) => {
      const x = 14 + i * (w + 12);
      return `${panel(x, 14, w, 196)}
        <rect x="${x}" y="14" width="${w}" height="30" rx="12" fill="${b.c}"/>
        ${label(x + w / 2, 34, b.code, "lbl tiny on-dark strong")}
        ${label(x + w / 2, 66, b.title, "lbl small strong")}
        ${labels(x + w / 2, 94, b.sub, "lbl tiny", "middle", 17)}
        ${label(x + w / 2, 192, b.h, "lbl tiny strong")}`;
    })
    .join("");
  return svg(
    920,
    224,
    "Aufbau der Fachlehrpläne Politik und Gesellschaft 12: Lernbereiche im grundlegenden (gA) und erhöhten Anforderungsniveau (eA)",
    `${body}${label(460, 218, "Codes: Lernbereich im gA · Lernbereich im eA", "lbl tiny muted")}`,
  );
}
