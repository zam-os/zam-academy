/**
 * Models for stage 5 (Demokratieförderung): fragile statehood after the
 * three core functions, prerequisites of state building and the interplay
 * of internal and external democratisation measures.
 */
import { barRow, label, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num } from "./core";

export type StaatsTyp = "konsolidiert" | "schwach" | "verfallend" | "gescheitert";

/**
 * Simplified model on the three features named in the curriculum (Gewaltmonopol, Infrastruktur, Wohlfahrt).
 * The type names are borrowed from Schneckener, whose third function is Legitimität und Rechtsstaatlichkeit,
 * not Infrastruktur. Below 35 a function counts as failing, from 65 as fulfilled.
 */
export function staatsTyp(params: { gewalt: number; infrastruktur: number; wohlfahrt: number }): StaatsTyp {
  const { gewalt, infrastruktur, wohlfahrt } = params;
  if (gewalt >= 65 && infrastruktur >= 65 && wohlfahrt >= 65) return "konsolidiert";
  if (gewalt < 35 && infrastruktur < 35 && wohlfahrt < 35) return "gescheitert";
  if (gewalt < 35) return "verfallend";
  return "schwach";
}

const TYP_TEXT: Record<StaatsTyp, string> = {
  konsolidiert: "Konsolidierter Staat: Sicherheit, Infrastruktur und Wohlfahrt sind weitgehend gewährleistet.",
  schwach: "Schwacher Staat: Das Gewaltmonopol besteht, aber Infrastruktur oder Wohlfahrt weisen Defizite auf.",
  verfallend: "Verfallender Staat: Das Gewaltmonopol ist stark eingeschränkt – bewaffnete Gruppen machen es dem Staat streitig.",
  gescheitert: "Gescheiterter Staat: Kaum eine Staatsfunktion wird noch erfüllt.",
};

export const fragilitaetLab: LabDef = {
  title: "Staatlichkeits-Check",
  prompt:
    "Bewerte die drei Kernfunktionen eines fiktiven Staates. Das vereinfachte Modell nutzt die drei Merkmale des Lehrplans. Die Typenbezeichnungen sind an Ulrich Schneckener angelehnt, der als dritte Funktion statt Infrastruktur Legitimität und Rechtsstaatlichkeit nennt.",
  init: () => ({ gewalt: 50, infrastruktur: 50, wohlfahrt: 50 }),
  controls: () => [
    { type: "range", key: "gewalt", label: "Staatliches Gewaltmonopol", min: 0, max: 100, step: 5, format: (v) => `${fmtDe(v)} / 100` },
    { type: "range", key: "infrastruktur", label: "Staatliche Infrastruktur und Verwaltung", min: 0, max: 100, step: 5, format: (v) => `${fmtDe(v)} / 100` },
    { type: "range", key: "wohlfahrt", label: "Wohlfahrtsfunktion", min: 0, max: 100, step: 5, format: (v) => `${fmtDe(v)} / 100` },
  ],
  goals: (s) => {
    const t = staatsTyp({ gewalt: num(s, "gewalt"), infrastruktur: num(s, "infrastruktur"), wohlfahrt: num(s, "wohlfahrt") });
    return [
      { text: "Beschreibe einen konsolidierten Staat.", met: t === "konsolidiert" },
      { text: "Beschreibe einen verfallenden Staat, dem vor allem das Gewaltmonopol fehlt.", met: t === "verfallend" },
      { text: "Beschreibe einen gescheiterten Staat.", met: t === "gescheitert" },
    ];
  },
  draw: (s) => {
    const g = num(s, "gewalt");
    const i = num(s, "infrastruktur");
    const w = num(s, "wohlfahrt");
    const t = staatsTyp({ gewalt: g, infrastruktur: i, wohlfahrt: w });
    const c = (v: number) => (v < 35 ? P.red : v >= 65 ? P.green : P.amber);
    return svg(
      620,
      220,
      "Profil der Staatsfunktionen",
      `${panel(10, 10, 600, 200)}
       ${barRow(30, 46, 560, g / 100, c(g), "Gewaltmonopol", fmtDe(g))}
       ${barRow(30, 92, 560, i / 100, c(i), "Infrastruktur und Verwaltung", fmtDe(i))}
       ${barRow(30, 138, 560, w / 100, c(w), "Wohlfahrt", fmtDe(w))}
       <line x1="${30 + 560 * 0.35}" y1="30" x2="${30 + 560 * 0.35}" y2="156" stroke="var(--f-ink)" stroke-dasharray="4 3"/>
       <line x1="${30 + 560 * 0.65}" y1="30" x2="${30 + 560 * 0.65}" y2="156" stroke="var(--f-ink)" stroke-dasharray="4 3"/>
       ${label(310, 190, t === "konsolidiert" ? "konsolidierter Staat" : t === "schwach" ? "schwacher Staat" : t === "verfallend" ? "verfallender Staat" : "gescheiterter Staat", "lbl small strong")}`,
    );
  },
  readout: (s) => {
    const g = num(s, "gewalt");
    const i = num(s, "infrastruktur");
    const w = num(s, "wohlfahrt");
    return `${TYP_TEXT[staatsTyp({ gewalt: g, infrastruktur: i, wohlfahrt: w })]} Durchschnitt ${fmtDe((g + i + w) / 3)} – derselbe Durchschnitt kann ganz verschiedene Profile verdecken.`;
  },
};

export function stateBuildingChance(params: { stabilitaet: number; kohaerenz: number; akzeptanz: number }): {
  chance: number;
  engpass: "stabilitaet" | "kohaerenz" | "akzeptanz";
} {
  const entries = Object.entries(params) as Array<["stabilitaet" | "kohaerenz" | "akzeptanz", number]>;
  const [engpass, chance] = entries.reduce((min, e) => (e[1] < min[1] ? e : min));
  return { chance, engpass };
}

const ENGPASS: Record<string, string> = {
  stabilitaet: "Mindestmaß an Stabilität und Kontrolle",
  kohaerenz: "kohärente Zieldefinition der Akteure",
  akzeptanz: "grundlegende Akzeptanz der Bevölkerung",
};

export const stateBuildingLab: LabDef = {
  title: "State-Building-Engpass",
  prompt:
    "Stelle die drei Voraussetzungen des Lehrplans ein. Die schwächste Voraussetzung begrenzt den Erfolg – wie bei einer Kette.",
  init: () => ({ stabilitaet: 50, kohaerenz: 50, akzeptanz: 50 }),
  controls: () => [
    { type: "range", key: "stabilitaet", label: "Stabilität und Kontrolle", min: 0, max: 100, step: 5, format: (v) => `${fmtDe(v)} / 100` },
    { type: "range", key: "kohaerenz", label: "Kohärente Ziele der Akteure", min: 0, max: 100, step: 5, format: (v) => `${fmtDe(v)} / 100` },
    { type: "range", key: "akzeptanz", label: "Akzeptanz der Bevölkerung", min: 0, max: 100, step: 5, format: (v) => `${fmtDe(v)} / 100` },
  ],
  goals: (s) => {
    const st = num(s, "stabilitaet");
    const ko = num(s, "kohaerenz");
    const ak = num(s, "akzeptanz");
    return [
      { text: "Zeige: Hohe Stabilität (ab 80) nützt wenig ohne Akzeptanz (höchstens 30).", met: st >= 80 && ak <= 30 },
      { text: "Zeige: Uneinige Akteure (höchstens 30) bremsen trotz guter Bedingungen (sonst ab 60).", met: ko <= 30 && st >= 60 && ak >= 60 },
      { text: "Schaffe tragfähige Voraussetzungen: alle drei mindestens 60.", met: st >= 60 && ko >= 60 && ak >= 60 },
    ];
  },
  draw: (s) => {
    const p = { stabilitaet: num(s, "stabilitaet"), kohaerenz: num(s, "kohaerenz"), akzeptanz: num(s, "akzeptanz") };
    const r = stateBuildingChance(p);
    const pillar = (x: number, v: number, t: string, key: string) =>
      `<rect x="${x}" y="${180 - v * 1.3}" width="90" height="${v * 1.3}" rx="6" fill="${r.engpass === key ? P.red : P.teal}" opacity="0.8"/>${label(x + 45, 198, t, "lbl tiny strong")}`;
    return svg(
      620,
      230,
      "Drei Säulen des State Building",
      `${panel(10, 10, 600, 210)}
       <line x1="60" y1="${180 - r.chance * 1.3}" x2="420" y2="${180 - r.chance * 1.3}" stroke="var(--f-ink)" stroke-width="2" stroke-dasharray="6 4"/>
       ${pillar(70, p.stabilitaet, "Stabilität", "stabilitaet")}
       ${pillar(200, p.kohaerenz, "Kohärenz", "kohaerenz")}
       ${pillar(330, p.akzeptanz, "Akzeptanz", "akzeptanz")}
       ${label(520, 90, "Erfolgschance", "lbl small strong")}
       ${label(520, 120, `${fmtDe(r.chance)} / 100`, "lbl small strong")}
       ${label(520, 150, "Engpass:", "lbl tiny")}
       ${label(520, 166, r.engpass === "stabilitaet" ? "Stabilität" : r.engpass === "kohaerenz" ? "Kohärenz" : "Akzeptanz", "lbl tiny strong")}`,
    );
  },
  readout: (s) => {
    const r = stateBuildingChance({ stabilitaet: num(s, "stabilitaet"), kohaerenz: num(s, "kohaerenz"), akzeptanz: num(s, "akzeptanz") });
    return `Modell-Erfolgschance ${fmtDe(r.chance)} von 100. Engpass: ${ENGPASS[r.engpass]}. ${r.chance >= 60 ? "Die Voraussetzungen tragen den Aufbau von Institutionen." : "Erst wenn der Engpass behoben ist, können Institutionen dauerhaft entstehen."}`;
  },
};

export type MixUrteil = "aufgesetzt" | "ungeschuetzt" | "begrenzt" | "gut";

export function bewerteMix(params: {
  zivilgesellschaft: boolean;
  oeffentlichkeit: boolean;
  konditionalitaet: boolean;
  wahlbeobachtung: boolean;
  militaer: boolean;
}): { innen: number; aussen: number; urteil: MixUrteil } {
  const innen = [params.zivilgesellschaft, params.oeffentlichkeit].filter(Boolean).length;
  const aussen = [params.konditionalitaet, params.wahlbeobachtung, params.militaer].filter(Boolean).length;
  const urteil: MixUrteil =
    innen === 0 && aussen >= 2
      ? "aufgesetzt"
      : innen >= 1 && aussen === 0
        ? "ungeschuetzt"
        : innen === 2 && aussen >= 2
          ? "gut"
          : "begrenzt";
  return { innen, aussen, urteil };
}

const MIX_TEXT: Record<MixUrteil, string> = {
  aufgesetzt: "Von außen aufgesetzt: Ohne Rückhalt in der Gesellschaft bleiben Institutionen eine Hülle und brechen leicht zusammen.",
  ungeschuetzt: "Innere Kräfte ohne Unterstützung: Reformbewegungen sind wertvoll, aber gegenüber Repression und Krisen verwundbar.",
  begrenzt: "Begrenzte Chancen: Innen und außen wirken noch nicht ausreichend zusammen.",
  gut: "Gute Chancen: Starke innere Kräfte werden durch abgestimmte äußere Maßnahmen geschützt und unterstützt.",
};

export const demokratisierungsMixLab: LabDef = {
  title: "Maßnahmen-Mix",
  prompt:
    "Kombiniere innere und äußere Maßnahmen und vergleiche, wie sich die Chancen der Demokratisierung verändern.",
  init: () => ({ zivilgesellschaft: true, oeffentlichkeit: false, konditionalitaet: false, wahlbeobachtung: true, militaer: false }),
  controls: () => [
    { type: "toggle", key: "zivilgesellschaft", label: "Innen: Interessenverbände und Zivilgesellschaft" },
    { type: "toggle", key: "oeffentlichkeit", label: "Innen: plurale Öffentlichkeit und Foren der Willensbildung" },
    { type: "toggle", key: "konditionalitaet", label: "Außen: wirtschaftliche Anreize (Konditionalität)" },
    { type: "toggle", key: "wahlbeobachtung", label: "Außen: diplomatisch, z. B. Wahlbeobachtung" },
    { type: "toggle", key: "militaer", label: "Außen: militärische Absicherung" },
  ],
  goals: (s) => {
    const r = bewerteMix({
      zivilgesellschaft: bool(s, "zivilgesellschaft"),
      oeffentlichkeit: bool(s, "oeffentlichkeit"),
      konditionalitaet: bool(s, "konditionalitaet"),
      wahlbeobachtung: bool(s, "wahlbeobachtung"),
      militaer: bool(s, "militaer"),
    });
    return [
      { text: "Zeige, was passiert, wenn nur äußere Maßnahmen wirken.", met: r.urteil === "aufgesetzt" },
      { text: "Zeige, was passiert, wenn innere Kräfte ohne Unterstützung bleiben.", met: r.urteil === "ungeschuetzt" },
      { text: "Finde eine Kombination mit guten Chancen.", met: r.urteil === "gut" },
    ];
  },
  draw: (s) => {
    const keys = ["zivilgesellschaft", "oeffentlichkeit", "konditionalitaet", "wahlbeobachtung", "militaer"];
    const names = ["Zivilgesellschaft", "Öffentlichkeit", "Konditionalität", "Diplomatie", "Militär"];
    const r = bewerteMix({
      zivilgesellschaft: bool(s, "zivilgesellschaft"),
      oeffentlichkeit: bool(s, "oeffentlichkeit"),
      konditionalitaet: bool(s, "konditionalitaet"),
      wahlbeobachtung: bool(s, "wahlbeobachtung"),
      militaer: bool(s, "militaer"),
    });
    const urteilColour: Record<MixUrteil, string> = { aufgesetzt: P.red, ungeschuetzt: P.amber, begrenzt: P.amber, gut: P.green };
    return svg(
      620,
      210,
      "Innere und äußere Maßnahmen",
      `${panel(10, 10, 600, 190)}
       <circle cx="200" cy="100" r="64" fill="${P.green}" opacity="0.14"/>
       ${label(200, 46, "innen", "lbl tiny strong")}
       ${keys
         .map((k, i) => {
           const on = bool(s, k);
           const inner = i < 2;
           const x = inner ? 200 : 430;
           const y = inner ? 86 + i * 32 : 56 + (i - 2) * 44;
           return `<rect x="${x - 78}" y="${y - 14}" width="156" height="26" rx="13" fill="${inner ? P.green : P.blue}" opacity="${on ? 0.85 : 0.18}"/>${label(x, y + 4, names[i], `lbl tiny strong${on ? " on-dark" : ""}`)}`;
         })
         .join("")}
       ${label(430, 32, "außen", "lbl tiny strong")}
       ${label(310, 186, MIX_TEXT[r.urteil].split(":")[0], "lbl small strong")}
       <rect x="560" y="40" width="20" height="120" rx="6" fill="${urteilColour[r.urteil]}" opacity="0.8"/>`,
    );
  },
  readout: (s) =>
    MIX_TEXT[
      bewerteMix({
        zivilgesellschaft: bool(s, "zivilgesellschaft"),
        oeffentlichkeit: bool(s, "oeffentlichkeit"),
        konditionalitaet: bool(s, "konditionalitaet"),
        wahlbeobachtung: bool(s, "wahlbeobachtung"),
        militaer: bool(s, "militaer"),
      }).urteil
    ],
};
