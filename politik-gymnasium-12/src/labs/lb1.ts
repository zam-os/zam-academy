/**
 * Models for stage 1 (Frieden & Sicherheit): hybrid threats, Bundeswehr
 * deployments under the Grundgesetz and the conflict cycle.
 */
import { arrow, barRow, label, labels, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export type HybridStufe = "auffaelligkeit" | "bedrohung" | "krieg";

/**
 * Didactic model of the three criteria named in the curriculum. It is not an
 * official scale: it shows how hindrance of decisions, destabilisation and the
 * organisation of the actors combine, and that only military force crosses the
 * threshold to war.
 */
export function stufeHybrid(params: {
  hemmung: number;
  destabilisierung: number;
  akteur: string;
  militaer: boolean;
}): { stufe: HybridStufe; score: number } {
  const { hemmung, destabilisierung, akteur, militaer } = params;
  const bonus = akteur === "staat" ? 20 : akteur === "gruppe" ? 10 : 0;
  const score = Math.min(100, Math.round((hemmung + destabilisierung) / 2 + bonus));
  if (militaer && akteur === "staat") return { stufe: "krieg", score: 100 };
  return { stufe: score >= 50 ? "bedrohung" : "auffaelligkeit", score };
}

const STUFE_LABEL: Record<HybridStufe, string> = {
  auffaelligkeit: "Auffälligkeit",
  bedrohung: "Bedrohung",
  krieg: "Kriegsschwelle (bewaffneter Angriff zu prüfen)",
};

const AKTEUR_LABEL: Record<string, string> = {
  einzel: "Einzelperson",
  gruppe: "nichtstaatliche Gruppe",
  staat: "staatlich gesteuertes Netzwerk",
};

export const hybridEinstufungLab: LabDef = {
  title: "Einstufungs-Labor hybride Maßnahmen",
  prompt:
    "Stelle die drei Kriterien des Lehrplans ein und beobachte, wie sich die Einstufung verändert. Das Modell ist vereinfacht und dient dem Vergleich.",
  init: () => ({ hemmung: 30, destabilisierung: 40, akteur: "gruppe", militaer: false }),
  controls: () => [
    {
      type: "range",
      key: "hemmung",
      label: "Hemmung von Entscheidungsprozessen",
      min: 0,
      max: 100,
      step: 5,
      format: (v) => `${fmtDe(v)} / 100`,
    },
    {
      type: "range",
      key: "destabilisierung",
      label: "Destabilisierung der Gesellschaft",
      min: 0,
      max: 100,
      step: 5,
      format: (v) => `${fmtDe(v)} / 100`,
    },
    {
      type: "choice",
      key: "akteur",
      label: "Organisationsform der Akteure",
      options: [
        { value: "einzel", label: "Einzelperson" },
        { value: "gruppe", label: "Nichtstaatliche Gruppe" },
        { value: "staat", label: "Staatlich gesteuert" },
      ],
    },
    { type: "toggle", key: "militaer", label: "Einsatz militärischer Gewalt" },
  ],
  goals: (s) => {
    const r = stufeHybrid({
      hemmung: num(s, "hemmung"),
      destabilisierung: num(s, "destabilisierung"),
      akteur: str(s, "akteur"),
      militaer: bool(s, "militaer"),
    });
    return [
      {
        text: "Stufe die Tat einer Einzelperson als bloße Auffälligkeit ein.",
        met: str(s, "akteur") === "einzel" && r.stufe === "auffaelligkeit",
      },
      {
        text: "Erreiche die Stufe Bedrohung durch einen staatlich gesteuerten Akteur – ohne militärische Gewalt.",
        met: str(s, "akteur") === "staat" && !bool(s, "militaer") && r.stufe === "bedrohung",
      },
      {
        text: "Prüfe, wann die Schwelle zum Krieg überschritten wird.",
        met: r.stufe === "krieg",
      },
    ];
  },
  draw: (s) => {
    const r = stufeHybrid({
      hemmung: num(s, "hemmung"),
      destabilisierung: num(s, "destabilisierung"),
      akteur: str(s, "akteur"),
      militaer: bool(s, "militaer"),
    });
    const x = 30 + (560 * r.score) / 100;
    const zones = [
      { x: 30, w: 280, c: P.amber, t: "Auffälligkeit" },
      { x: 310, w: 230, c: P.rust, t: "Bedrohung" },
      { x: 540, w: 50, c: P.red, t: "Krieg" },
    ];
    return svg(
      620,
      230,
      "Einstufung einer hybriden Maßnahme",
      `${panel(10, 10, 600, 210)}
       ${barRow(30, 46, 560, num(s, "hemmung") / 100, P.blue, "Hemmung von Entscheidungen", `${fmtDe(num(s, "hemmung"))}`)}
       ${barRow(30, 88, 560, num(s, "destabilisierung") / 100, P.plum, "Destabilisierung der Gesellschaft", `${fmtDe(num(s, "destabilisierung"))}`)}
       ${zones
         .map(
           (z) =>
             `<rect x="${z.x}" y="134" width="${z.w}" height="26" fill="${z.c}" opacity="${r.stufe === "krieg" ? (z.t === "Krieg" ? 0.95 : 0.25) : z.t === "Krieg" ? 0.2 : 0.55}"/>${label(z.x + z.w / 2, 151, z.t, "lbl tiny on-dark strong")}`,
         )
         .join("")}
       <path d="M${x} 128 l-7 -12 h14 Z" fill="var(--f-ink)"/>
       ${label(310, 186, `Akteur: ${AKTEUR_LABEL[str(s, "akteur")]} · Einstufung: ${STUFE_LABEL[r.stufe]}`, "lbl small strong")}
       ${label(310, 206, "Militärische Gewalt eines Staates: Ob ein bewaffneter Angriff vorliegt, ist rechtlich zu prüfen.", "lbl tiny muted")}`,
    );
  },
  readout: (s) => {
    const r = stufeHybrid({
      hemmung: num(s, "hemmung"),
      destabilisierung: num(s, "destabilisierung"),
      akteur: str(s, "akteur"),
      militaer: bool(s, "militaer"),
    });
    if (r.stufe === "krieg")
      return "Kriegsschwelle: Setzt ein staatlicher Akteur militärische Gewalt ein, ist zu prüfen, ob ein bewaffneter Angriff vorliegt. Nur dann besteht das Recht auf Selbstverteidigung nach Art. 51 UN-Charta; das Modell nimmt diese rechtliche Prüfung nicht vor.";
    if (bool(s, "militaer"))
      return `Einstufung ${STUFE_LABEL[r.stufe]} (Modellwert ${fmtDe(r.score)}): Bewaffnete Gewalt einer nichtstaatlichen Gruppe oder Person ist ein Fall für Polizei und Terrorabwehr, kein Krieg zwischen Staaten.`;
    return `Einstufung ${STUFE_LABEL[r.stufe]} (Modellwert ${fmtDe(r.score)} von 100): Je organisierter die Akteure und je stärker Entscheidungen und Gesellschaft gestört werden, desto ernster die Lage.`;
  },
};

export type EinsatzRegel = "art115a" | "vorher" | "nachtraeglich" | "kein_mandat";

/** Parliamentary participation in Bundeswehr deployments (GG, ParlBG). */
export function pruefeEinsatz(params: {
  szenario: string;
  bewaffnet: boolean;
  eilig: boolean;
}): { regel: EinsatzRegel; text: string } {
  const { szenario, bewaffnet, eilig } = params;
  if (szenario === "verteidigung")
    return {
      regel: "art115a",
      text: "Verteidigungsfall (Art. 115a GG): Der Bundestag stellt ihn mit Zustimmung des Bundesrates fest – mit zwei Dritteln der abgegebenen Stimmen, mindestens der Mehrheit seiner Mitglieder.",
    };
  if (szenario === "inland")
    return {
      regel: "kein_mandat",
      text: "Katastrophenhilfe im Inland (Art. 35 Abs. 2 und 3 GG): Die Bundeswehr unterstützt die Länder; ein Mandat des Bundestages ist nicht nötig.",
    };
  if (!bewaffnet)
    return {
      regel: "kein_mandat",
      text: "Unbewaffnete Hilfe im Ausland, etwa humanitäre Transporte, ist kein mandatspflichtiger Einsatz bewaffneter Streitkräfte.",
    };
  if (eilig)
    return {
      regel: "nachtraeglich",
      text: "Gefahr im Verzug (§ 5 ParlBG): Der bewaffnete Einsatz beginnt sofort, die Zustimmung des Bundestages wird unverzüglich nachgeholt. Lehnt er ab, ist der Einsatz zu beenden.",
    };
  return {
    regel: "vorher",
    text: "Bewaffneter Auslandseinsatz im System kollektiver Sicherheit (Art. 24 Abs. 2 GG): Die Bundesregierung beantragt ein Mandat, der Bundestag muss vorher mit Mehrheit zustimmen (Out-of-Area-Urteil 1994).",
  };
}

export const bundeswehrEinsatzLab: LabDef = {
  title: "Parlamentsarmee-Prüfer",
  prompt:
    "Wähle einen Einsatz der Bundeswehr und prüfe, ob und wann der Bundestag zustimmen muss.",
  init: () => ({ szenario: "verteidigung", bewaffnet: true, eilig: false }),
  controls: (s) => [
    {
      type: "choice",
      key: "szenario",
      label: "Art des Einsatzes",
      options: [
        { value: "verteidigung", label: "Angriff auf Deutschland" },
        { value: "ausland", label: "Einsatz im Ausland" },
        { value: "inland", label: "Hochwasser im Inland" },
      ],
    },
    ...(str(s, "szenario") === "ausland"
      ? [
          { type: "toggle" as const, key: "bewaffnet", label: "Soldatinnen und Soldaten sind bewaffnet" },
          { type: "toggle" as const, key: "eilig", label: "Gefahr im Verzug (z. B. eilige Evakuierung)" },
        ]
      : []),
  ],
  goals: (s) => {
    const r = pruefeEinsatz({
      szenario: str(s, "szenario"),
      bewaffnet: bool(s, "bewaffnet"),
      eilig: bool(s, "eilig"),
    });
    return [
      { text: "Finde einen Einsatz, für den kein Bundestagsmandat nötig ist.", met: r.regel === "kein_mandat" },
      { text: "Finde einen Einsatz, der die vorherige Zustimmung des Bundestages braucht.", met: r.regel === "vorher" },
      { text: "Finde einen Einsatz, bei dem die Zustimmung nachgeholt werden darf.", met: r.regel === "nachtraeglich" },
    ];
  },
  draw: (s) => {
    const r = pruefeEinsatz({
      szenario: str(s, "szenario"),
      bewaffnet: bool(s, "bewaffnet"),
      eilig: bool(s, "eilig"),
    });
    const order =
      r.regel === "vorher"
        ? ["Bundesregierung beantragt", "Bundestag stimmt zu", "Einsatz beginnt"]
        : r.regel === "nachtraeglich"
          ? ["Bundesregierung entscheidet", "Einsatz beginnt sofort", "Bundestag stimmt nachträglich zu"]
          : r.regel === "art115a"
            ? ["Angriff auf Deutschland", "Bundestag (2/3) + Bundesrat", "Verteidigungsfall"]
            : ["Anforderung oder Hilfeersuchen", "Kein Mandat nötig", "Einsatz beginnt"];
    const colour =
      r.regel === "kein_mandat" ? P.green : r.regel === "nachtraeglich" ? P.amber : r.regel === "vorher" ? P.blue : P.red;
    return svg(
      640,
      190,
      "Ablauf der Entscheidung über einen Einsatz",
      `${panel(10, 10, 620, 170)}
       ${order
         .map(
           (t, i) =>
             `<rect x="${30 + i * 205}" y="44" width="170" height="64" rx="12" fill="${colour}" opacity="${0.35 + i * 0.25}"/>${labels(115 + i * 205, 72, t.replace(" (", "\n("), "lbl tiny strong", "middle", 15)}`,
         )
         .join("")}
       ${arrow(202, 76, 233, 76)}
       ${arrow(407, 76, 438, 76)}
       ${label(320, 146, r.regel === "kein_mandat" ? "Kein Bundestagsmandat" : r.regel === "vorher" ? "Konstitutiver Parlamentsvorbehalt" : r.regel === "nachtraeglich" ? "Eilfall nach § 5 ParlBG" : "Art. 115a GG", "lbl small strong")}`,
    );
  },
  readout: (s) =>
    pruefeEinsatz({
      szenario: str(s, "szenario"),
      bewaffnet: bool(s, "bewaffnet"),
      eilig: bool(s, "eilig"),
    }).text,
};

export type KonfliktPhase = "praevention" | "management" | "nachbereitung";

export function phaseAt(zeit: number): KonfliktPhase {
  return zeit < 34 ? "praevention" : zeit < 67 ? "management" : "nachbereitung";
}

const PASST: Record<string, KonfliktPhase[]> = {
  fruehwarnung: ["praevention"],
  wahlbeobachtung: ["praevention", "nachbereitung"],
  mediation: ["management"],
  sanktionen: ["management"],
  polizeiausbildung: ["nachbereitung"],
  justizaufbau: ["nachbereitung"],
};

export function instrumentPasst(instrument: string, phase: KonfliktPhase): boolean {
  return (PASST[instrument] ?? []).includes(phase);
}

const PHASE_LABEL: Record<KonfliktPhase, string> = {
  praevention: "Prävention",
  management: "Konfliktmanagement",
  nachbereitung: "Nachbereitung",
};

const INSTRUMENT_LABEL: Record<string, string> = {
  fruehwarnung: "Krisenfrüherkennung (Botschaft)",
  wahlbeobachtung: "OSZE-Wahlbeobachtung",
  mediation: "Mediation zwischen Konfliktparteien",
  sanktionen: "Sanktionen",
  polizeiausbildung: "Polizei-Ausbildungsmission",
  justizaufbau: "Justizaufbau",
};

export const konfliktzyklusLab: LabDef = {
  title: "Konfliktzyklus-Labor",
  prompt:
    "Verschiebe den Zeitpunkt im Konfliktverlauf und wähle ein Instrument. Passt es zur Phase?",
  init: () => ({ zeit: 50, instrument: "polizeiausbildung" }),
  controls: () => [
    {
      type: "range",
      key: "zeit",
      label: "Zeitpunkt im Konfliktverlauf",
      min: 0,
      max: 100,
      step: 5,
      format: (v) => PHASE_LABEL[phaseAt(v)],
    },
    {
      type: "choice",
      key: "instrument",
      label: "Instrument",
      options: Object.entries(INSTRUMENT_LABEL).map(([value, l]) => ({ value, label: l })),
    },
  ],
  goals: (s) => {
    const phase = phaseAt(num(s, "zeit"));
    const ins = str(s, "instrument");
    return [
      { text: "Setze Krisenfrüherkennung in der Prävention ein.", met: ins === "fruehwarnung" && phase === "praevention" },
      { text: "Setze Mediation während der Gewaltphase ein.", met: ins === "mediation" && phase === "management" },
      { text: "Setze eine Polizei-Ausbildungsmission in der Nachbereitung ein.", met: ins === "polizeiausbildung" && phase === "nachbereitung" },
    ];
  },
  draw: (s) => {
    const zeit = num(s, "zeit");
    const phase = phaseAt(zeit);
    const ok = instrumentPasst(str(s, "instrument"), phase);
    const curve = (t: number) => 165 - 100 * Math.exp(-((t - 50) ** 2) / 420);
    const pts = Array.from({ length: 51 }, (_, i) => {
      const t = i * 2;
      return `${(30 + t * 5.6).toFixed(1)},${curve(t).toFixed(1)}`;
    }).join(" ");
    const mx = 30 + zeit * 5.6;
    return svg(
      620,
      220,
      "Eskalationskurve im Konfliktzyklus",
      `${panel(10, 10, 600, 200)}
       <rect x="30" y="30" width="185" height="140" fill="${P.green}" opacity="${phase === "praevention" ? 0.22 : 0.08}"/>
       <rect x="215" y="30" width="185" height="140" fill="${P.red}" opacity="${phase === "management" ? 0.22 : 0.08}"/>
       <rect x="400" y="30" width="190" height="140" fill="${P.blue}" opacity="${phase === "nachbereitung" ? 0.22 : 0.08}"/>
       ${label(122, 46, "Prävention", "lbl tiny strong")}
       ${label(307, 46, "Konfliktmanagement", "lbl tiny strong")}
       ${label(495, 46, "Nachbereitung", "lbl tiny strong")}
       <polyline points="${pts}" fill="none" stroke="var(--f-ink)" stroke-width="3"/>
       <circle cx="${mx.toFixed(1)}" cy="${curve(zeit).toFixed(1)}" r="8" fill="${ok ? P.green : P.red}" stroke="var(--f-panel)" stroke-width="2"/>
       ${label(310, 196, `${INSTRUMENT_LABEL[str(s, "instrument")]}: ${ok ? "passt zur Phase" : "passt hier nicht"}`, "lbl small strong")}`,
    );
  },
  readout: (s) => {
    const phase = phaseAt(num(s, "zeit"));
    const ins = str(s, "instrument");
    return instrumentPasst(ins, phase)
      ? `${INSTRUMENT_LABEL[ins]} passt zur Phase ${PHASE_LABEL[phase]}.`
      : `${INSTRUMENT_LABEL[ins]} gehört vor allem in die Phase ${PASST[ins].map((p) => PHASE_LABEL[p]).join(" oder ")}, nicht in die Phase ${PHASE_LABEL[phase]}.`;
  },
};
