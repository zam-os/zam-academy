/**
 * Models for stage 2 (Europa & EU): qualified majority in the Council
 * (Art. 16 Abs. 4 EUV), a trilogue compromise and CFSP unanimity with
 * constructive abstention (Art. 31 EUV).
 */
import { barRow, label, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export const EU_STAATEN = 27;

/** Art. 16 Abs. 4 EUV: 55 % of members (at least 15) representing 65 % of the population; a blocking minority needs at least four members. */
export function pruefeQmv(params: { ja: number; bevoelkerungJa: number }): {
  erreicht: boolean;
  staatenOk: boolean;
  bevoelkerungOk: boolean;
  sperrminoritaet: boolean;
  text: string;
} {
  const { ja, bevoelkerungJa } = params;
  const nein = EU_STAATEN - ja;
  const staatenOk = ja >= 15;
  const bevoelkerungOk = bevoelkerungJa >= 65;
  const sperrminoritaet = !bevoelkerungOk && nein >= 4;
  const erreicht = staatenOk && !sperrminoritaet;
  const text = !staatenOk
    ? `Keine qualifizierte Mehrheit: Nur ${fmtDe(ja)} von 27 Staaten stimmen zu, nötig sind mindestens 15 (55 Prozent).`
    : sperrminoritaet
      ? `Sperrminorität: ${fmtDe(nein)} Staaten mit zusammen ${fmtDe(100 - bevoelkerungJa)} Prozent der Bevölkerung verhindern den Beschluss.`
      : !bevoelkerungOk
        ? `Qualifizierte Mehrheit gilt als erreicht: Zwar vertreten die Ja-Staaten nur ${fmtDe(bevoelkerungJa)} Prozent der Bevölkerung, aber eine Sperrminorität braucht mindestens vier Staaten.`
        : `Qualifizierte Mehrheit erreicht: ${fmtDe(ja)} Staaten mit ${fmtDe(bevoelkerungJa)} Prozent der Bevölkerung stimmen zu.`;
  return { erreicht, staatenOk, bevoelkerungOk, sperrminoritaet, text };
}

export const qmvRatLab: LabDef = {
  title: "Abstimmungsrechner Rat der EU",
  prompt:
    "Stelle ein, wie viele Mitgliedstaaten zustimmen und welchen Anteil der EU-Bevölkerung sie vertreten. Wann ist die doppelte Mehrheit erreicht?",
  init: () => ({ ja: 14, bevoelkerungJa: 60 }),
  controls: () => [
    {
      type: "range",
      key: "ja",
      label: "Zustimmende Mitgliedstaaten",
      min: 0,
      max: EU_STAATEN,
      step: 1,
      format: (v) => `${fmtDe(v)} von 27`,
    },
    {
      type: "range",
      key: "bevoelkerungJa",
      label: "Anteil der EU-Bevölkerung dieser Staaten",
      min: 0,
      max: 100,
      step: 1,
      format: (v) => `${fmtDe(v)} %`,
    },
  ],
  goals: (s) => {
    const r = pruefeQmv({ ja: num(s, "ja"), bevoelkerungJa: num(s, "bevoelkerungJa") });
    return [
      {
        text: "Viele Staaten reichen nicht: Mindestens 15 Staaten stimmen zu, doch eine Sperrminorität verhindert den Beschluss.",
        met: r.staatenOk && r.sperrminoritaet,
      },
      {
        text: "Große Staaten allein reichen nicht: mindestens 65 Prozent der Bevölkerung, aber weniger als 15 Staaten.",
        met: r.bevoelkerungOk && !r.staatenOk,
      },
      { text: "Erreiche eine qualifizierte Mehrheit.", met: r.erreicht },
    ];
  },
  draw: (s) => {
    const ja = num(s, "ja");
    const bev = num(s, "bevoelkerungJa");
    const r = pruefeQmv({ ja, bevoelkerungJa: bev });
    const tick = (x: number, t: string) =>
      `<line x1="${x}" y1="58" x2="${x}" y2="84" stroke="var(--f-ink)" stroke-width="2" stroke-dasharray="4 3"/>${label(x, 98, t, "lbl tiny strong")}`;
    return svg(
      620,
      220,
      "Doppelte Mehrheit im Rat der EU",
      `${panel(10, 10, 600, 200)}
       ${barRow(30, 64, 560, ja / EU_STAATEN, r.staatenOk ? P.green : P.amber, "Mitgliedstaaten", `${fmtDe(ja)} / 27`)}
       ${tick(30 + (560 * 15) / 27, "15 Staaten (55 %)")}
       ${barRow(30, 132, 560, bev / 100, r.bevoelkerungOk ? P.green : P.amber, "Bevölkerung der Ja-Staaten", `${fmtDe(bev)} %`)}
       <line x1="${30 + 560 * 0.65}" y1="126" x2="${30 + 560 * 0.65}" y2="152" stroke="var(--f-ink)" stroke-width="2" stroke-dasharray="4 3"/>
       ${label(30 + 560 * 0.65, 166, "65 %", "lbl tiny strong")}
       ${label(310, 194, r.erreicht ? "Qualifizierte Mehrheit erreicht" : r.sperrminoritaet && r.staatenOk ? "Sperrminorität greift" : "Keine qualifizierte Mehrheit", "lbl small strong")}`,
    );
  },
  readout: (s) => pruefeQmv({ ja: num(s, "ja"), bevoelkerungJa: num(s, "bevoelkerungJa") }).text,
};

/** A fictitious regulation on repairable devices: package positions of Parliament and Council. */
export function trilogErgebnis(params: {
  garantie: string;
  frist: string;
  ausnahme: boolean;
}): { ep: number; rat: number; epJa: boolean; ratJa: boolean } {
  const { garantie, frist, ausnahme } = params;
  const ep =
    ({ "3": 0, "5": 2, "8": 3 } as Record<string, number>)[garantie] +
    (frist === "1" ? 1 : 0) +
    (ausnahme ? 0 : 1);
  const rat =
    ({ "3": 3, "5": 2, "8": 0 } as Record<string, number>)[garantie] +
    (frist === "3" ? 1 : 0) +
    (ausnahme ? 1 : 0);
  return { ep, rat, epJa: ep >= 3, ratJa: rat >= 3 };
}

export const trilogLab: LabDef = {
  title: "Trilog-Simulator",
  prompt:
    "Fiktive Verordnung über reparierbare Elektrogeräte: Stelle ein Kompromisspaket zusammen. Das Parlament braucht eine Mehrheit, der Rat eine qualifizierte Mehrheit.",
  init: () => ({ garantie: "5", frist: "3", ausnahme: true }),
  controls: () => [
    {
      type: "choice",
      key: "garantie",
      label: "Pflicht, Ersatzteile vorzuhalten",
      options: [
        { value: "3", label: "3 Jahre" },
        { value: "5", label: "5 Jahre" },
        { value: "8", label: "8 Jahre" },
      ],
    },
    {
      type: "choice",
      key: "frist",
      label: "Übergangsfrist für Unternehmen",
      options: [
        { value: "1", label: "1 Jahr" },
        { value: "3", label: "3 Jahre" },
      ],
    },
    { type: "toggle", key: "ausnahme", label: "Ausnahme für Kleinbetriebe" },
  ],
  goals: (s) => {
    const p = { garantie: str(s, "garantie"), frist: str(s, "frist"), ausnahme: bool(s, "ausnahme") };
    const r = trilogErgebnis(p);
    return [
      {
        text: "Teste die Maximalposition des Parlaments (8 Jahre, 1 Jahr Frist, keine Ausnahme).",
        met: p.garantie === "8" && p.frist === "1" && !p.ausnahme && r.epJa && !r.ratJa,
      },
      {
        text: "Teste die Maximalposition des Rates (3 Jahre, 3 Jahre Frist, Ausnahme).",
        met: p.garantie === "3" && p.frist === "3" && p.ausnahme && r.ratJa && !r.epJa,
      },
      { text: "Finde ein Kompromisspaket, das Parlament und Rat beide tragen.", met: r.epJa && r.ratJa },
    ];
  },
  draw: (s) => {
    const r = trilogErgebnis({ garantie: str(s, "garantie"), frist: str(s, "frist"), ausnahme: bool(s, "ausnahme") });
    const g = Number(str(s, "garantie"));
    const x = (years: number) => 60 + ((years - 2) / 7) * 500;
    const lamp = (cx: number, ok: boolean, t: string) =>
      `<circle cx="${cx}" cy="168" r="14" fill="${ok ? P.green : P.red}"/>${label(cx + 24, 173, `${t}: ${ok ? "Zustimmung" : "Ablehnung"}`, "lbl small strong", "start")}`;
    return svg(
      620,
      210,
      "Positionen und Kompromiss im Trilog",
      `${panel(10, 10, 600, 190)}
       ${label(310, 36, "Ersatzteilpflicht in Jahren", "lbl tiny strong")}
       <line x1="60" y1="80" x2="560" y2="80" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>
       <circle cx="${x(3)}" cy="80" r="9" fill="${P.plum}"/>${label(x(3), 112, "Rat (3)", "lbl tiny")}
       <circle cx="${x(5)}" cy="80" r="9" fill="${P.blue}"/>${label(x(5), 112, "Kommission (5)", "lbl tiny")}
       <circle cx="${x(8)}" cy="80" r="9" fill="${P.teal}"/>${label(x(8), 112, "Parlament (8)", "lbl tiny")}
       <path d="M${x(g)} 64 l-8 -14 h16 Z" fill="var(--f-ink)"/>
       ${label(x(g), 46, "Paket", "lbl tiny strong")}
       ${lamp(80, r.epJa, "Parlament")}
       ${lamp(340, r.ratJa, "Rat")}`,
    );
  },
  readout: (s) => {
    const r = trilogErgebnis({ garantie: str(s, "garantie"), frist: str(s, "frist"), ausnahme: bool(s, "ausnahme") });
    return r.epJa && r.ratJa
      ? "Einigung: Das Paket findet im Parlament eine Mehrheit und im Rat eine qualifizierte Mehrheit. Jetzt müssen Plenum und Rat förmlich zustimmen."
      : `Noch keine Einigung: Parlament ${r.epJa ? "stimmt zu" : "lehnt ab"}, Rat ${r.ratJa ? "stimmt zu" : "lehnt ab"}. Zugeständnisse in einem Punkt können Ablehnung in einem anderen ausgleichen.`;
  },
};

export type GaspStatus = "blockiert" | "nicht_erlassen" | "erlassen";

/** Art. 31 Abs. 1 EUV: unanimity; constructive abstention fails the decision at one third of states and population. */
export function gaspBeschluss(params: {
  nein: number;
  enthaltung: number;
  bevoelkerungEnthaltung: number;
}): { status: GaspStatus; text: string } {
  const { nein, enthaltung, bevoelkerungEnthaltung } = params;
  if (nein > 0)
    return {
      status: "blockiert",
      text: `Blockiert: ${fmtDe(nein)} Nein-Stimme${nein > 1 ? "n" : ""} – in der GASP genügt ein einziges Veto.`,
    };
  if (enthaltung * 3 >= EU_STAATEN && bevoelkerungEnthaltung * 3 >= 100)
    return {
      status: "nicht_erlassen",
      text: `Nicht erlassen: ${fmtDe(enthaltung)} konstruktive Enthaltungen mit ${fmtDe(bevoelkerungEnthaltung)} Prozent der Bevölkerung erreichen ein Drittel der Staaten und der Bevölkerung.`,
    };
  return {
    status: "erlassen",
    text: enthaltung > 0
      ? `Erlassen: ${fmtDe(enthaltung)} Staaten enthalten sich konstruktiv; sie müssen den Beschluss nicht durchführen, akzeptieren aber, dass er die Union bindet.`
      : "Erlassen: Alle Staaten stimmen zu.",
  };
}

export const gaspEntscheidLab: LabDef = {
  title: "GASP-Abstimmung",
  prompt:
    "Simuliere einen Beschluss der Gemeinsamen Außen- und Sicherheitspolitik nach Art. 31 EUV.",
  init: () => ({ nein: 0, enthaltung: 0, bevoelkerungEnthaltung: 0 }),
  controls: () => [
    {
      type: "range",
      key: "nein",
      label: "Nein-Stimmen",
      min: 0,
      max: 3,
      step: 1,
      format: (v) => `${fmtDe(v)}`,
    },
    {
      type: "range",
      key: "enthaltung",
      label: "Konstruktive Enthaltungen (Staaten)",
      min: 0,
      max: 14,
      step: 1,
      format: (v) => `${fmtDe(v)} von 27`,
    },
    {
      type: "range",
      key: "bevoelkerungEnthaltung",
      label: "Bevölkerungsanteil der enthaltenden Staaten",
      min: 0,
      max: 60,
      step: 1,
      format: (v) => `${fmtDe(v)} %`,
    },
  ],
  set: (s, key, value) => {
    s[key] = value;
    const enth = num(s, "enthaltung");
    // No single member state has a fifth of the Union's population.
    const max = Math.min(60, enth * 19);
    if (num(s, "bevoelkerungEnthaltung") > max) s.bevoelkerungEnthaltung = max;
  },
  goals: (s) => {
    const r = gaspBeschluss({
      nein: num(s, "nein"),
      enthaltung: num(s, "enthaltung"),
      bevoelkerungEnthaltung: num(s, "bevoelkerungEnthaltung"),
    });
    return [
      { text: "Zeige, dass ein einziges Nein einen Beschluss blockiert.", met: r.status === "blockiert" },
      { text: "Erlasse einen Beschluss trotz konstruktiver Enthaltungen.", met: r.status === "erlassen" && num(s, "enthaltung") > 0 },
      { text: "Erreiche die Schwelle, an der Enthaltungen den Beschluss verhindern.", met: r.status === "nicht_erlassen" },
    ];
  },
  draw: (s) => {
    const nein = num(s, "nein");
    const enth = num(s, "enthaltung");
    const r = gaspBeschluss({ nein, enthaltung: enth, bevoelkerungEnthaltung: num(s, "bevoelkerungEnthaltung") });
    const seats = Array.from({ length: EU_STAATEN }, (_, i) => {
      const fill = i < nein ? P.red : i < nein + enth ? P.amber : P.green;
      const cx = 46 + (i % 14) * 38;
      const cy = 50 + Math.floor(i / 14) * 40;
      return `<circle cx="${cx}" cy="${cy}" r="14" fill="${fill}"/>`;
    }).join("");
    return svg(
      620,
      200,
      "Abstimmung der 27 Mitgliedstaaten in der GASP",
      `${panel(10, 10, 600, 180)}
       ${seats}
       <line x1="${30 + 9 * 38 - 8}" y1="28" x2="${30 + 9 * 38 - 8}" y2="112" stroke="var(--f-ink)" stroke-dasharray="4 3"/>
       ${label(30 + 9 * 38 - 4, 128, "ein Drittel = 9 Staaten", "lbl tiny", "start")}
       ${label(310, 160, r.status === "erlassen" ? "Beschluss erlassen" : r.status === "blockiert" ? "Veto: blockiert" : "Nicht erlassen (Enthaltungsschwelle)", "lbl small strong")}
       ${label(310, 180, "grün: Ja · gelb: konstruktive Enthaltung · rot: Nein", "lbl tiny muted")}`,
    );
  },
  readout: (s) =>
    gaspBeschluss({
      nein: num(s, "nein"),
      enthaltung: num(s, "enthaltung"),
      bevoelkerungEnthaltung: num(s, "bevoelkerungEnthaltung"),
    }).text,
};
