/**
 * Models for stage 4 (Systeme im Vergleich): the Freedom House status
 * logic, the six dimensions of Herrschaft and the classification of
 * government systems.
 */
import { label, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, type LabState, num, str } from "./core";

export type FreedomStatus = "frei" | "teilweise" | "unfrei";

/** Freedom House: the average of both ratings (1 = most free, 7 = least free) sets the status. */
export function freedomStatus(pr: number, cl: number): { durchschnitt: number; status: FreedomStatus } {
  const durchschnitt = (pr + cl) / 2;
  const status: FreedomStatus = durchschnitt <= 2.5 ? "frei" : durchschnitt <= 5 ? "teilweise" : "unfrei";
  return { durchschnitt, status };
}

const STATUS_LABEL: Record<FreedomStatus, string> = {
  frei: "frei",
  teilweise: "teilweise frei",
  unfrei: "nicht frei",
};

export const freedomStatusLab: LabDef = {
  title: "Status-Rechner nach Freedom House",
  prompt:
    "Bewerte ein fiktives Land: politische Rechte und bürgerliche Freiheiten von 1 (am freiesten) bis 7 (am unfreiesten).",
  init: () => ({ pr: 4, cl: 4 }),
  controls: () => [
    {
      type: "range",
      key: "pr",
      label: "Politische Rechte (Wahlen, Pluralismus, Regierungsweise)",
      min: 1,
      max: 7,
      step: 1,
      format: (v) => fmtDe(v),
    },
    {
      type: "range",
      key: "cl",
      label: "Bürgerliche Freiheiten (Meinung, Vereinigung, Rechtsstaat)",
      min: 1,
      max: 7,
      step: 1,
      format: (v) => fmtDe(v),
    },
  ],
  goals: (s) => {
    const pr = num(s, "pr");
    const cl = num(s, "cl");
    const r = freedomStatus(pr, cl);
    return [
      { text: "Erreiche den Status „frei“.", met: r.status === "frei" },
      { text: "Erreiche den Status „nicht frei“.", met: r.status === "unfrei" },
      {
        text: "Zeige, dass „teilweise frei“ sehr verschiedene Profile verdeckt (Bewertungen liegen mindestens 3 Stufen auseinander).",
        met: r.status === "teilweise" && Math.abs(pr - cl) >= 3,
      },
    ];
  },
  draw: (s) => {
    const pr = num(s, "pr");
    const cl = num(s, "cl");
    const colour: Record<FreedomStatus, string> = { frei: P.green, teilweise: P.amber, unfrei: P.red };
    const cells = [];
    for (let p = 1; p <= 7; p++)
      for (let c = 1; c <= 7; c++) {
        const st = freedomStatus(p, c).status;
        const x = 120 + (c - 1) * 34;
        const y = 22 + (p - 1) * 26;
        const active = p === pr && c === cl;
        cells.push(
          `<rect x="${x}" y="${y}" width="32" height="24" rx="4" fill="${colour[st]}" opacity="${active ? 1 : 0.35}"${active ? ' stroke="var(--f-ink)" stroke-width="3"' : ""}/>`,
        );
      }
    const r = freedomStatus(pr, cl);
    return svg(
      620,
      240,
      "Statusraster aus politischen Rechten und bürgerlichen Freiheiten",
      `${panel(10, 10, 600, 220)}
       ${cells.join("")}
       ${label(239, 214, "bürgerliche Freiheiten 1 → 7", "lbl tiny")}
       ${label(64, 110, "politische", "lbl tiny")}
       ${label(64, 126, "Rechte 1 → 7", "lbl tiny")}
       ${label(480, 90, `Durchschnitt ${fmtDe(r.durchschnitt, 1)}`, "lbl small strong")}
       ${label(480, 116, STATUS_LABEL[r.status], "lbl small strong")}
       ${label(480, 150, "frei: 1,0 bis 2,5", "lbl tiny")}
       ${label(480, 166, "teilweise: 3,0 bis 5,0", "lbl tiny")}
       ${label(480, 182, "nicht frei: 5,5 bis 7,0", "lbl tiny")}`,
    );
  },
  readout: (s) => {
    const pr = num(s, "pr");
    const cl = num(s, "cl");
    const r = freedomStatus(pr, cl);
    return `Politische Rechte ${fmtDe(pr)}, bürgerliche Freiheiten ${fmtDe(cl)}: Durchschnitt ${fmtDe(r.durchschnitt, 1)} – Status „${STATUS_LABEL[r.status]}“.${Math.abs(pr - cl) >= 3 ? " Achtung: Der Durchschnitt verdeckt ein sehr ungleiches Profil." : ""}`;
  },
};

export const DIMENSIONEN = ["legitimation", "zugang", "monopol", "struktur", "anspruch", "weise"] as const;
export type Dimension = (typeof DIMENSIONEN)[number];
export type Auspraegung = "d" | "a" | "t";
export type Herrschaftsform = "demokratie" | "mischform" | "autoritaer" | "totalitaer";

const DIM_OPTIONS: Record<Dimension, [string, string, string]> = {
  legitimation: ["Volkssouveränität", "Tradition, Nation, Führer", "Ideologie mit Heilsanspruch"],
  zugang: ["freie Wahlen", "eingeschränkt", "geschlossen"],
  monopol: ["gewählte Institutionen", "Militär, Clan, Partei", "Einheitspartei"],
  struktur: ["Gewaltenteilung", "Macht konzentriert", "monistisch, gleichgeschaltet"],
  anspruch: ["durch Grundrechte begrenzt", "begrenzt, ohne Rechte", "umfassend, total"],
  weise: ["rechtsstaatlich", "repressiv", "terroristisch"],
};

const DIM_NAME: Record<Dimension, string> = {
  legitimation: "Herrschaftslegitimation",
  zugang: "Herrschaftszugang",
  monopol: "Herrschaftsmonopol",
  struktur: "Herrschaftsstruktur",
  anspruch: "Herrschaftsanspruch",
  weise: "Herrschaftsweise",
};

export function klassifiziereHerrschaft(values: Record<Dimension, Auspraegung>): Herrschaftsform {
  const all = DIMENSIONEN.map((d) => values[d]);
  const dem = all.filter((v) => v === "d").length;
  const tot = all.filter((v) => v === "t").length;
  if (dem === 6) return "demokratie";
  if (tot >= 4 && values.anspruch === "t" && values.weise === "t") return "totalitaer";
  if (dem >= 4) return "mischform";
  return "autoritaer";
}

const FORM_TEXT: Record<Herrschaftsform, string> = {
  demokratie: "Demokratie: In allen sechs Dimensionen offen, pluralistisch, begrenzt und rechtsstaatlich.",
  mischform: "Mischform: Überwiegend demokratisch, aber mit Defekten – etwa eine defekte Demokratie.",
  autoritaer: "Autoritäres Regime: Zugang und Pluralismus sind eingeschränkt, Freiräume bestehen nur, solange niemand die Macht infrage stellt.",
  totalitaer: "Totalitäres Regime: Eine Ideologie erhebt einen umfassenden Anspruch auf den ganzen Menschen und herrscht mit Terror.",
};

function readValues(s: LabState): Record<Dimension, Auspraegung> {
  return Object.fromEntries(DIMENSIONEN.map((d) => [d, str(s, d) as Auspraegung])) as Record<Dimension, Auspraegung>;
}

export const herrschaftsDimensionenLab: LabDef = {
  title: "Herrschafts-Analysator",
  prompt:
    "Stelle für ein fiktives System jede der sechs Dimensionen ein und prüfe die Zuordnung zu einer Herrschaftsform.",
  init: () => ({ legitimation: "d", zugang: "a", monopol: "d", struktur: "d", anspruch: "d", weise: "a" }),
  controls: () =>
    DIMENSIONEN.map((d) => ({
      type: "choice" as const,
      key: d,
      label: DIM_NAME[d],
      options: DIM_OPTIONS[d].map((l, i) => ({ value: ["d", "a", "t"][i], label: l })),
    })),
  goals: (s) => {
    const f = klassifiziereHerrschaft(readValues(s));
    return [
      { text: "Gestalte eine Demokratie.", met: f === "demokratie" },
      { text: "Gestalte ein autoritäres Regime.", met: f === "autoritaer" },
      { text: "Gestalte ein totalitäres Regime.", met: f === "totalitaer" },
    ];
  },
  draw: (s) => {
    const v = readValues(s);
    const colour: Record<Auspraegung, string> = { d: P.green, a: P.amber, t: P.red };
    const f = klassifiziereHerrschaft(v);
    return svg(
      620,
      250,
      "Profil eines politischen Systems in sechs Dimensionen",
      `${panel(10, 10, 600, 230)}
       ${label(330, 32, "demokratisch", "lbl tiny strong")}${label(430, 32, "autoritär", "lbl tiny strong")}${label(530, 32, "totalitär", "lbl tiny strong")}
       ${DIMENSIONEN.map((d, i) => {
         const y = 52 + i * 28;
         const cx = v[d] === "d" ? 330 : v[d] === "a" ? 430 : 530;
         return `${label(40, y + 5, DIM_NAME[d], "lbl tiny strong", "start")}<line x1="330" y1="${y}" x2="530" y2="${y}" stroke="var(--line)" stroke-width="2"/><circle cx="${cx}" cy="${y}" r="9" fill="${colour[v[d]]}"/>`;
       }).join("")}
       ${label(310, 228, f === "demokratie" ? "Demokratie" : f === "mischform" ? "Mischform" : f === "autoritaer" ? "Autoritäres Regime" : "Totalitäres Regime", "lbl small strong")}`,
    );
  },
  readout: (s) => FORM_TEXT[klassifiziereHerrschaft(readValues(s))],
};

export type SystemTyp = "parlamentarisch" | "praesidentiell" | "semipraesidentiell" | "sonderfall";

export function systemTyp(params: { abberufbar: boolean; oberhaupt: string; exekutive: string }): SystemTyp {
  const { abberufbar, oberhaupt, exekutive } = params;
  if (abberufbar && exekutive === "geteilt" && oberhaupt === "direkt") return "semipraesidentiell";
  if (abberufbar && exekutive === "geteilt" && oberhaupt === "repraesentativ") return "parlamentarisch";
  if (!abberufbar && exekutive === "einheitlich" && oberhaupt === "direkt") return "praesidentiell";
  return "sonderfall";
}

const SYSTEM_TEXT: Record<SystemTyp, string> = {
  parlamentarisch: "Parlamentarisches System wie in Deutschland: Die Regierung hängt vom Vertrauen des Parlaments ab, das Staatsoberhaupt repräsentiert.",
  praesidentiell: "Präsidentielles System wie in den USA: Der direkt legitimierte Präsident ist Staatsoberhaupt und Regierungschef und kann nicht politisch abgewählt werden.",
  semipraesidentiell: "Semipräsidentielles System wie in Frankreich: Ein direkt gewählter, mächtiger Präsident steht neben einer Regierung, die das Parlament stürzen kann.",
  sonderfall: "Sonderfall: Diese Kombination entspricht keinem Grundtyp. Prüfe vor allem, ob das Parlament die Regierung abberufen kann.",
};

export const regierungssystemLab: LabDef = {
  title: "Regierungssystem-Baukasten",
  prompt:
    "Kombiniere drei Merkmale und finde heraus, welches Regierungssystem entsteht.",
  init: () => ({ abberufbar: false, oberhaupt: "repraesentativ", exekutive: "geteilt" }),
  controls: () => [
    { type: "toggle", key: "abberufbar", label: "Das Parlament kann die Regierung aus politischen Gründen abberufen" },
    {
      type: "choice",
      key: "oberhaupt",
      label: "Staatsoberhaupt",
      options: [
        { value: "repraesentativ", label: "Repräsentativ, wenig Macht" },
        { value: "direkt", label: "Direkt gewählt, mit großer Macht" },
      ],
    },
    {
      type: "choice",
      key: "exekutive",
      label: "Exekutive",
      options: [
        { value: "geteilt", label: "Geteilt: Staatsoberhaupt und Regierungschef" },
        { value: "einheitlich", label: "Einheitlich: Präsident ist Regierungschef" },
      ],
    },
  ],
  goals: (s) => {
    const t = systemTyp({ abberufbar: bool(s, "abberufbar"), oberhaupt: str(s, "oberhaupt"), exekutive: str(s, "exekutive") });
    return [
      { text: "Baue ein parlamentarisches System.", met: t === "parlamentarisch" },
      { text: "Baue ein präsidentielles System.", met: t === "praesidentiell" },
      { text: "Baue ein semipräsidentielles System.", met: t === "semipraesidentiell" },
    ];
  },
  draw: (s) => {
    const abb = bool(s, "abberufbar");
    const direkt = str(s, "oberhaupt") === "direkt";
    const geteilt = str(s, "exekutive") === "geteilt";
    const t = systemTyp({ abberufbar: abb, oberhaupt: str(s, "oberhaupt"), exekutive: str(s, "exekutive") });
    return svg(
      620,
      240,
      "Beziehungen zwischen Volk, Parlament und Exekutive",
      `${panel(10, 10, 600, 220)}
       <rect x="250" y="24" width="120" height="34" rx="8" fill="var(--line)" opacity="0.7"/>${label(310, 46, "Volk", "lbl small strong")}
       <rect x="40" y="110" width="150" height="40" rx="8" fill="${P.teal}" opacity="0.8"/>${label(115, 135, "Parlament", "lbl small on-dark strong")}
       <rect x="${geteilt ? 250 : 330}" y="110" width="${geteilt ? 150 : 240}" height="40" rx="8" fill="${P.blue}" opacity="0.8"/>${label(geteilt ? 325 : 450, 135, geteilt ? "Regierungschef" : "Präsident (Regierungschef)", "lbl small on-dark strong")}
       ${geteilt ? `<rect x="430" y="110" width="150" height="40" rx="8" fill="${P.plum}" opacity="${direkt ? 0.95 : 0.7}"/>${label(505, 135, "Staatsoberhaupt", "lbl small on-dark strong")}` : ""}
       <line x1="290" y1="60" x2="130" y2="108" stroke="var(--f-ink)" stroke-width="2"/>
       ${direkt ? `<line x1="330" y1="60" x2="${geteilt ? 505 : 450}" y2="108" stroke="var(--f-ink)" stroke-width="2"/>` : ""}
       ${abb ? `<path d="M190 160 Q260 200 ${geteilt ? 325 : 450} 152" fill="none" stroke="${P.red}" stroke-width="3" stroke-dasharray="7 5"/>${label(250, 206, "Abberufung möglich", "lbl tiny strong")}` : label(250, 206, "keine politische Abberufung", "lbl tiny")}
       ${label(500, 206, t === "sonderfall" ? "Sonderfall" : t === "parlamentarisch" ? "parlamentarisch" : t === "praesidentiell" ? "präsidentiell" : "semipräsidentiell", "lbl small strong")}`,
    );
  },
  readout: (s) =>
    SYSTEM_TEXT[systemTyp({ abberufbar: bool(s, "abberufbar"), oberhaupt: str(s, "oberhaupt"), exekutive: str(s, "exekutive") })],
};
