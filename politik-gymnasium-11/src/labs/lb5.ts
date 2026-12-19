import { barRow, label, labels, P, panel, svg, wrapSvgText } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export function pruefeUnSicherheitsrat(params: {
  jaStimmen: number;
  p5Haltung: string;
  kapitel: string;
}): {
  angenommen: boolean;
  verbindlich: boolean;
  text: string;
} {
  const { jaStimmen, p5Haltung, kapitel } = params;
  const mehrheitOk = jaStimmen >= 9;
  const veto = p5Haltung === "ein_veto";
  const angenommen = mehrheitOk && !veto;
  const verbindlich = angenommen && kapitel === "vii";
  const text = veto
    ? `Blockiert (Veto nach Art. 27 Abs. 3 UN-Charta): Selbst bei ${fmtDe(jaStimmen)} von 15 Stimmen verhindert das Nein eines ständigen Mitglieds jede Resolution.`
    : !mehrheitOk
      ? `Abgelehnt: Nur ${fmtDe(jaStimmen)} von 15 Stimmen – für einen Beschluss im Sicherheitsrat sind mindestens 9 Ja-Stimmen nötig.`
      : p5Haltung === "enthaltung"
        ? `Angenommen (${fmtDe(jaStimmen)} / 15 Stimmen): Stimmenthaltung eines ständigen Mitglieds gilt nach ständiger UN-Praxis NICHT als Veto! Rechtsrahmen: ${kapitel === "vii" ? "Kapitel VII (verbindlich)" : "Kapitel VI (friedliche Beilegung)"}.`
        : `Angenommen (${fmtDe(jaStimmen)} / 15 Stimmen ohne P5-Veto): ${kapitel === "vii" ? "Völkerrechtlich verbindliche Maßnahmen nach Kapitel VII (Sanktionen / robustes Mandat)." : "Empfehlung zur friedlichen Streitbeilegung nach Kapitel VI (setzt Zustimmung der Parteien voraus)."}`;
  return { angenommen, verbindlich, text };
}

export const klimaKooperationLab: LabDef = {
  title: "Globales Steuerungs-Labor",
  prompt:
    "Vergleiche nationalstaatliche, bilaterale und multilaterale Klimapolitik anhand der global erfassten Emissionen und des Technologietransfers.",
  init: () => ({
    ebene: "bilateral",
    vorreiterAnteil: 12,
    transferFonds: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "ebene",
      label: "Gewählte Regelungsebene",
      options: [
        { value: "national", label: "Nationalstaatlich (Alleingang)" },
        { value: "bilateral", label: "Bilateral (2 Partnerstaaten)" },
        { value: "multilateral", label: "Multilateral (weltweiter Rahmen)" },
      ],
    },
    {
      type: "range",
      key: "vorreiterAnteil",
      label: "Anteil beteiligter Weltemissionen (%)",
      min: 2,
      max: 90,
      step: 2,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "toggle",
      key: "transferFonds",
      label: "Technologietransfer & Klimafinanzierung für Entwicklungsländer",
    },
  ],
  goals: (s) => [
    {
      text: "Beobachte die Wirkungsgrenze eines rein nationalstaatlichen Alleingangs (höchstens 5 % der Weltemissionen).",
      met: str(s, "ebene") === "national" && num(s, "vorreiterAnteil") <= 5,
    },
    {
      text: "Prüfe ein multilaterales Abkommen ohne fairen Technologietransfer-Fonds.",
      met: str(s, "ebene") === "multilateral" && !bool(s, "transferFonds"),
    },
    {
      text: "Erreiche hohe globale Wirksamkeit im Multilateralismus (ab 75 % erfasster Emissionen) samt Technologietransfer.",
      met:
        str(s, "ebene") === "multilateral" &&
        num(s, "vorreiterAnteil") >= 75 &&
        bool(s, "transferFonds"),
    },
  ],
  draw: (s) => {
    const eb = str(s, "ebene");
    const ant = num(s, "vorreiterAnteil");
    const fonds = bool(s, "transferFonds");
    const globalEffekt = Math.min(
      100,
      Math.round(ant * 0.85 + (eb === "multilateral" ? 12 : 0) + (fonds ? 8 : 0)),
    );
    const tempo = eb === "national" ? 90 : eb === "bilateral" ? 72 : 42;
    return svg(
      620,
      196,
      "Spannungsfeld nationaler, bilateraler und multilateraler Steuerung",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, `Steuerungsebene: ${eb} · Beteiligung ${fmtDe(ant)} %`, "lbl small strong", "start")}
       ${barRow(28, 74, 560, globalEffekt / 100, globalEffekt >= 70 ? P.green : P.amber, "Globaler Problem- & Klimaeffekt", `${fmtDe(globalEffekt)} / 100`)}
       ${barRow(28, 126, 560, tempo / 100, P.blue, "Entscheidungstempo bis zum Vertragsabschluss", `${fmtDe(tempo)} / 100`)}`,
    );
  },
  readout: (s) => {
    const eb = str(s, "ebene");
    const ant = num(s, "vorreiterAnteil");
    const fonds = bool(s, "transferFonds");
    return `Ebene „${eb}“, erfasste Weltemissionen ${fmtDe(ant)} %, Technologietransfer ${fonds ? "vereinbart" : "fehlt"}. Nationales Handeln ist schnell, löst globale Herausforderungen aber erst im multilateralen Verbund.`;
  },
};

export const unSicherheitsratLab: LabDef = {
  title: "UN-Sicherheitsrats-Simulator",
  prompt:
    "Simuliere Abstimmungen nach Art. 27 Abs. 3 UN-Charta und prüfe Veto, Stimmenthaltung sowie Kapitel VI vs. Kapitel VII.",
  init: () => ({
    jaStimmen: 8,
    p5Haltung: "alle_ja",
    kapitel: "vi",
  }),
  controls: () => [
    {
      type: "range",
      key: "jaStimmen",
      label: "Ja-Stimmen im 15er-Rat",
      min: 5,
      max: 15,
      step: 1,
      format: (v) => `${fmtDe(v)} / 15`,
    },
    {
      type: "choice",
      key: "p5Haltung",
      label: "Ständige Mitglieder (P5 · Vetomächte)",
      options: [
        { value: "alle_ja", label: "Keine P5-Gegenstimme" },
        { value: "enthaltung", label: "Ein P5-Mitglied enthält sich" },
        { value: "ein_veto", label: "Ein P5-Mitglied stimmt Nein (Veto)" },
      ],
    },
    {
      type: "choice",
      key: "kapitel",
      label: "Mandatsgrundlage der UN-Charta",
      options: [
        { value: "vi", label: "Kapitel VI (friedliche Beilegung)" },
        { value: "vii", label: "Kapitel VII (Sanktionen / Zwang)" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Beobachte die Veto-Blockade trotz ausreichender Mehrheit (mind. 9 Ja-Stimmen).",
      met: num(s, "jaStimmen") >= 9 && str(s, "p5Haltung") === "ein_veto",
    },
    {
      text: "Prüfe den Sonderfall: Mind. 9 Ja-Stimmen werden trotz Stimmenthaltung eines ständigen Mitglieds angenommen.",
      met: num(s, "jaStimmen") >= 9 && str(s, "p5Haltung") === "enthaltung",
    },
    {
      text: "Verabschiede ein verbindliches Kapitel-VII-Mandat mit breiter Mehrheit (mind. 11 Stimmen) ohne Veto.",
      met:
        num(s, "jaStimmen") >= 11 &&
        str(s, "p5Haltung") === "alle_ja" &&
        str(s, "kapitel") === "vii",
    },
  ],
  draw: (s) => {
    const ja = num(s, "jaStimmen");
    const p5 = str(s, "p5Haltung");
    const kap = str(s, "kapitel");
    const res = pruefeUnSicherheitsrat({ jaStimmen: ja, p5Haltung: p5, kapitel: kap });
    const col = p5 === "ein_veto" ? P.red : res.angenommen ? P.green : P.amber;
    return svg(
      620,
      202,
      "Abstimmung im UN-Sicherheitsrat nach Art. 27 Abs. 3 UN-Charta",
      `${panel(10, 10, 600, 182)}
       <rect x="26" y="26" width="180" height="28" rx="8" fill="${col}"/>
       ${label(116, 45, p5 === "ein_veto" ? "Veto-Blockade" : res.angenommen ? "Resolution angenommen" : "Keine 9-Stimmen-Mehrheit", "lbl tiny on-dark strong")}
       ${barRow(28, 82, 560, ja / 15, ja >= 9 ? P.teal : P.amber, "Abgegebene Ja-Stimmen (Schwelle: 9 von 15)", `${fmtDe(ja)} / 15`)}
       ${labels(28, 134, wrapSvgText(res.text, 72), "lbl tiny", "start", 17)}`,
    );
  },
  readout: (s) =>
    pruefeUnSicherheitsrat({
      jaStimmen: num(s, "jaStimmen"),
      p5Haltung: str(s, "p5Haltung"),
      kapitel: str(s, "kapitel"),
    }).text,
};

export const globalGovernanceLab: LabDef = {
  title: "Regime-Wirksamkeitslabor (SWG)",
  prompt:
    "Konfiguriere Überprüfung, Hilfsfonds und Sanktionshebel eines internationalen Regimes und vergleiche seine Wirksamkeit.",
  init: () => ({
    pruefPflicht: "keine",
    fondsAusgleich: false,
    sanktionsHebel: "keine",
  }),
  controls: () => [
    {
      type: "choice",
      key: "pruefPflicht",
      label: "Transparenz- & Kontrollmechanismus",
      options: [
        { value: "keine", label: "Keine Berichtspflicht" },
        { value: "bericht", label: "Nationale Selbstberichte (wie Paris)" },
        { value: "unabhaengig", label: "Unabhängiges Monitoring & Prüfkomitee" },
      ],
    },
    {
      type: "toggle",
      key: "fondsAusgleich",
      label: "Finanz- & Technologiefonds für ärmere Staaten",
    },
    {
      type: "choice",
      key: "sanktionsHebel",
      label: "Anreiz- und Sanktionsmechanismus",
      options: [
        { value: "keine", label: "Rein freiwillig ohne Folgen" },
        { value: "peer", label: "Öffentlicher Vergleich (Peer-Druck)" },
        { value: "handel", label: "Handels- & Grenzregeln gegen Trittbrettfahrer" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe ein schwaches Regime aus bloßen Selbstberichten ohne Hilfsfonds und ohne Durchsetzungsdruck.",
      met:
        str(s, "pruefPflicht") === "bericht" &&
        !bool(s, "fondsAusgleich") &&
        str(s, "sanktionsHebel") === "keine",
    },
    {
      text: "Konstruiere das Erfolgsmodell nach Vorbild des Montreal-Protokolls (unabhängige Prüfung, Hilfsfonds und Handelshebel).",
      met:
        str(s, "pruefPflicht") === "unabhaengig" &&
        bool(s, "fondsAusgleich") &&
        str(s, "sanktionsHebel") === "handel",
    },
    {
      text: "Vergleiche ein auf Fairness und Vergleich basierendes Klimaregime (Selbstberichte, Hilfsfonds und Peer-Druck).",
      met:
        str(s, "pruefPflicht") === "bericht" &&
        bool(s, "fondsAusgleich") &&
        str(s, "sanktionsHebel") === "peer",
    },
  ],
  draw: (s) => {
    const p = str(s, "pruefPflicht");
    const f = bool(s, "fondsAusgleich");
    const h = str(s, "sanktionsHebel");
    const compliance =
      (p === "unabhaengig" ? 42 : p === "bericht" ? 22 : 6) +
      (f ? 26 : 0) +
      (h === "handel" ? 32 : h === "peer" ? 18 : 0);
    const beitritt = Math.min(100, 48 + (f ? 32 : 0) + (h === "handel" ? 10 : 16));
    return svg(
      620,
      196,
      "Wirksamkeit und Beteiligung internationaler Regime",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, f ? "Solidarischer Finanz- und Technologiefonds aktiv" : "Ohne Ausgleichsfonds für ärmere Staaten", "lbl small strong", "start")}
       ${barRow(28, 74, 560, compliance / 100, compliance >= 75 ? P.green : P.amber, "Regeltreue & Risikoverminderung (Compliance)", `${fmtDe(compliance)} / 100`)}
       ${barRow(28, 126, 560, beitritt / 100, P.teal, "Beitrittsbereitschaft vieler Weltregionen", `${fmtDe(beitritt)} / 100`)}`,
    );
  },
  readout: (s) => {
    const p = str(s, "pruefPflicht");
    const f = bool(s, "fondsAusgleich");
    const h = str(s, "sanktionsHebel");
    return `Regime-Aufbau: Prüfung „${p}“, Fonds ${f ? "aktiv" : "nein"}, Hebel „${h}“. Erst Kontrolle, gemeinsame Finanzhilfe und klare Regeln gegen Trittbrettfahrer sichern nachhaltige Erfolge.`;
  },
};
