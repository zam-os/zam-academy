import type { LabGoalStatus } from "./flow-lab";

export type DocLegalBasis =
  | "ustg-pflicht"
  | "bgb-frist"
  | "vz-empfehlung"
  | "lebensdokument"
  | "keine-frist";

export type DocDuration = "sofort" | "2-jahre" | "3-jahre" | "5-jahre" | "6-jahre" | "dauerhaft";

export type DocFiling =
  | "jahresordner"
  | "garantie-objekt"
  | "lebensordner"
  | "vorsorgemappe"
  | "papierkorb";

export interface DocBasisDurationPair {
  readonly basis: DocLegalBasis;
  readonly duration: DocDuration;
}

export interface DocCaseSpec {
  readonly id: string;
  readonly title: string;
  readonly roleContext: string;
  readonly summary: string;
  readonly allowedPairs: readonly DocBasisDurationPair[];
  readonly allowedFilings: readonly DocFiling[];
  readonly ruleNote: string;
}

/**
 * 10 fictional documents from the Alex & Sam household contrasting
 * statutory retention (§ 14b UStG), civil limitation/warranty
 * (§§ 195, 199, 438, 634a BGB), Verbraucherzentrale recommendations,
 * permanent records, and the boundary to the separate care/power-of-attorney
 * binder (planned sister path "alternde-eltern").
 *
 * Basis and duration are always validated as matching pairs (`allowedPairs`)
 * so a statutory citation cannot be combined with an unrelated recommendation duration.
 */
export const DOC_CASES: readonly DocCaseSpec[] = [
  {
    id: "handwerker-mieter",
    title: "1 · Handwerkerrechnung Bad-Reparatur (Privatperson / Mieter)",
    roleContext: "Alex & Sam privat (nichtunternehmerische Leistung am Grundstück)",
    summary: "Steuerpflichtige Handwerkerrechnung über 420 € für den Austausch einer Armatur.",
    allowedPairs: [{ basis: "ustg-pflicht", duration: "2-jahre" }],
    allowedFilings: ["jahresordner", "garantie-objekt"],
    ruleNote:
      "§ 14b Abs. 1 Satz 5 UStG verpflichtet Privatpersonen im nichtunternehmerischen Bereich bei Leistungen im Zusammenhang mit einem Grundstück zu 2 Jahren Aufbewahrung ab Schluss des Kalenderjahres der Rechnungsstellung.",
  },
  {
    id: "handwerker-eigentuemer",
    title: "2 · Handwerkerrechnung Badsanierung (Kontrastfall: selbst bewohnte Eigentumswohnung)",
    roleContext: "Fiktiver Kontrastfall: selbst nutzende Eigentümerin (nicht vermietet)",
    summary:
      "Rechnung über eine private Badsanierung in der selbst bewohnten Eigentumswohnung (keine Vermietung).",
    allowedPairs: [{ basis: "vz-empfehlung", duration: "6-jahre" }],
    allowedFilings: ["garantie-objekt", "jahresordner"],
    ruleNote:
      "Über die 2-jährige gesetzliche Pflicht für Privatpersonen (§ 14b Abs. 1 Satz 5 UStG) hinaus empfiehlt die Verbraucherzentrale selbst nutzenden Eigentümerinnen 6 Jahre Aufbewahrung. Achtung für Vermieter: Dauerhafte Wohnungsvermietung gilt umsatzsteuerlich als unternehmerische Tätigkeit (§ 2 UStG; BMF FAQ E-Rechnung) — dort gilt die 8-jährige gesetzliche Pflicht nach § 14b Abs. 1 Satz 1 UStG (nicht nach 6 Jahren vernichten!).",
  },
  {
    id: "kassenbon-laptop",
    title: "3 · Kaufbeleg & Rechnung für neues Arbeits-Notebook",
    roleContext: "Kaufvertrag privat (Verbrauchsgüterkauf, § 438 BGB)",
    summary: "Rechnung über 980 € mit Seriennummer und Kaufdatum für Gewährleistung und Hausrat.",
    allowedPairs: [
      { basis: "bgb-frist", duration: "2-jahre" },
      { basis: "vz-empfehlung", duration: "dauerhaft" },
    ],
    allowedFilings: ["garantie-objekt"],
    ruleNote:
      "Mängelansprüche im Kaufrecht verjähren regelmäßig nach 2 Jahren ab Ablieferung (§ 438 Abs. 1 Nr. 3 BGB). Alternativ empfiehlt die Verbraucherzentrale, Belege zu größeren Anschaffungen dauerhaft für die gesamte Besitzdauer als Wertnachweis aufzubewahren.",
  },
  {
    id: "dach-bauwerk",
    title: "4 · Rechnung & Abnahmeprotokoll Dach-Abdichtung (Kontrastfall: Werkvertrag Bauwerk)",
    roleContext: "Werkvertrag an einem Bauwerk (§ 634a Abs. 1 Nr. 2, Abs. 2 BGB)",
    summary: "Abnahmeprotokoll und Handwerkerrechnung für die komplette Erneuerung der Dachabdichtung.",
    allowedPairs: [{ basis: "bgb-frist", duration: "5-jahre" }],
    allowedFilings: ["garantie-objekt"],
    ruleNote:
      "Die Erneuerung einer Dachabdichtung ist ein Werkvertrag an einem Bauwerk: Mängelansprüche verjähren nach § 634a Abs. 1 Nr. 2 BGB in 5 Jahren — die Frist beginnt nach § 634a Abs. 2 BGB erst mit der Abnahme (§ 438 BGB regelt dagegen Kaufverträge).",
  },
  {
    id: "kontoauszuege-privat",
    title: "5 · Private Kontoauszüge & Überweisungsbelege (Miete, Strom)",
    roleContext: "Laufender Privathaushalt Alex & Sam (§§ 195, 199 Abs. 1 BGB)",
    summary: "Digitale oder gedruckte Kontoauszüge als Zahlungsnachweis für wiederkehrende Kosten.",
    allowedPairs: [
      { basis: "vz-empfehlung", duration: "3-jahre" },
      { basis: "bgb-frist", duration: "3-jahre" },
    ],
    allowedFilings: ["jahresordner"],
    ruleNote:
      "Die Verbraucherzentrale empfiehlt für private Kontoauszüge mindestens 3 Jahre analog zur regelmäßigen Verjährungsfrist (§ 195 BGB). Wichtig: Die Frist beginnt nach § 199 Abs. 1 BGB erst mit dem Schluss des Jahres, in dem der Anspruch entstanden ist.",
  },
  {
    id: "mietvertrag-auszug",
    title: "6 · Alter Mietvertrag, Übergabeprotokoll & Kautionsnachweis (nach Auszug)",
    roleContext: "Beendetes Mietverhältnis (§§ 195, 199 BGB / VZ)",
    summary: "Mietvertrag, Auszugsprotokoll und letzte Nebenkostenabrechnung der früheren Wohnung.",
    allowedPairs: [
      { basis: "vz-empfehlung", duration: "3-jahre" },
      { basis: "bgb-frist", duration: "3-jahre" },
    ],
    allowedFilings: ["jahresordner", "garantie-objekt"],
    ruleNote:
      "Mietverträge, Übergabeprotokolle, Nebenkostenabrechnungen und Kautionsnachweise laut Verbraucherzentrale noch 3 Jahre nach Mietende bzw. Auszug aufbewahren (regelmäßige Verjährungsfrist §§ 195, 199 Abs. 1 BGB ab Jahresende).",
  },
  {
    id: "geburtsurkunde-zeugnis",
    title: "7 · Geburtsurkunde, Heiratsurkunde & Personenstands-Originale",
    roleContext: "Abstammungs- und Identitätsdokumente (Verbraucherzentrale)",
    summary: "Amtliche Originale zu Geburt, Heirat oder Namensänderung für Behörden und Familie.",
    allowedPairs: [{ basis: "lebensdokument", duration: "dauerhaft" }],
    allowedFilings: ["lebensordner"],
    ruleNote:
      "Geburts-, Adoptions-, Heirats- und Namensänderungsurkunden sowie Erbscheine gehören laut Verbraucherzentrale dauerhaft in den Lebensordner (Hinweis: für Abschlusszeugnisse nennt die VZ mindestens 30 Jahre — in der Praxis liegen sie meist dauerhaft mit im Lebensordner).",
  },
  {
    id: "renten-nachweise",
    title: "8 · Jährliche Lohnsteuerbescheinigungen & Rentenversicherungs-Nachweise",
    roleContext: "Altersvorsorge & Rentenklärung (Verbraucherzentrale)",
    summary: "Meldungen zur Sozialversicherung und Jahres-Lohnsteuerbescheinigungen.",
    allowedPairs: [
      { basis: "lebensdokument", duration: "dauerhaft" },
      { basis: "vz-empfehlung", duration: "dauerhaft" },
    ],
    allowedFilings: ["lebensordner"],
    ruleNote:
      "Sozialversicherungsausweis, Rentenmeldungen, Arbeitsverträge und jährliche Lohnsteuerbescheinigungen laut Verbraucherzentrale dauerhaft bzw. mindestens bis zum Renteneintritt sicher aufbewahren.",
  },
  {
    id: "werbeflyer-katalog",
    title: "9 · Möbelkatalog, Supermarkt-Prospekt & abgelaufener Gutschein",
    roleContext: "Unerwünschte Briefkasten-Post",
    summary: "Ungefragte Werbepost ohne Vertrag, Rechnung oder Frist.",
    allowedPairs: [{ basis: "keine-frist", duration: "sofort" }],
    allowedFilings: ["papierkorb"],
    ruleNote:
      "Ohne Vertrag, Rechnung oder Rechtswirkung direkt an der Tür bzw. am Posteingang ins Altpapier — so wächst erst gar kein Papierstapel.",
  },
  {
    id: "vorsorgevollmacht-eltern",
    title: "10 · Vorsorgevollmacht & Patientenverfügung (Abgrenzung zur Vorsorgemappe)",
    roleContext: "Notfall- & Vertretungsdokumente (Brücke zum geplanten Pfad „Alternde Eltern“)",
    summary: "Unterzeichnete Vorsorgevollmacht und Patientenverfügung für medizinische/rechtliche Notfälle.",
    allowedPairs: [{ basis: "lebensdokument", duration: "dauerhaft" }],
    allowedFilings: ["vorsorgemappe"],
    ruleNote:
      "Dauerhaft aufbewahren (Verbraucherzentrale), aber klar getrennt vom Alltags-Jahresordner in einer für Vertrauenspersonen auffindbaren Vorsorgemappe ablegen (Vertiefung im geplanten Schwester-Lernpfad „Alternde Eltern“).",
  },
];

export interface DocsLabInput {
  readonly caseId: string;
  readonly basis: DocLegalBasis;
  readonly duration: DocDuration;
  readonly filing: DocFiling;
}

export interface DocsLabResult {
  readonly docCase: DocCaseSpec;
  readonly basisOk: boolean;
  readonly durationOk: boolean;
  readonly pairOk: boolean;
  readonly filingOk: boolean;
  readonly allOk: boolean;
  readonly issues: readonly string[];
  readonly notes: readonly string[];
}

export const INITIAL_DOCS_INPUT: DocsLabInput = {
  caseId: "handwerker-mieter",
  basis: "keine-frist",
  duration: "sofort",
  filing: "papierkorb",
};

export function findDocCase(id: string): DocCaseSpec {
  return DOC_CASES.find((c) => c.id === id) ?? DOC_CASES[0];
}

export function evaluateDocs(input: DocsLabInput): DocsLabResult {
  const c = findDocCase(input.caseId);
  const issues: string[] = [];
  const notes: string[] = [];

  const allowedBases = c.allowedPairs.map((p) => p.basis);
  const allowedDurations = c.allowedPairs.map((p) => p.duration);

  const basisOk = allowedBases.includes(input.basis);
  const pairOk = c.allowedPairs.some(
    (p) => p.basis === input.basis && p.duration === input.duration,
  );
  // When basis is valid, duration must match THAT basis as a pair; otherwise show whether duration fits any valid rule
  const durationOk = basisOk ? pairOk : allowedDurations.includes(input.duration);
  const filingOk = c.allowedFilings.includes(input.filing);

  if (!basisOk) {
    if (c.id === "handwerker-mieter") {
      issues.push(
        "Falsch eingeordnet: Bei Handwerkerleistungen am Grundstück besteht für Privatpersonen eine echte gesetzliche Pflicht nach § 14b Abs. 1 Satz 5 UStG (keine bloße Empfehlung).",
      );
    } else if (c.id === "handwerker-eigentuemer") {
      issues.push(
        "Bei der selbst bewohnten Eigentumswohnung geht die 6-Jahres-Frist über § 14b Abs. 1 Satz 5 UStG (2 Jahre) hinaus — sie ist eine Praxisempfehlung der Verbraucherzentrale. (Hinweis: Für Vermieter gelten 8 Jahre gesetzliche Pflicht nach § 14b Abs. 1 Satz 1 UStG.)",
      );
    } else if (c.id === "dach-bauwerk") {
      issues.push(
        "Die Dachabdichtung ist ein Werkvertrag an einem Bauwerk: Maßgeblich ist die 5-jährige zivilrechtliche Verjährungsfrist nach § 634a Abs. 1 Nr. 2 BGB ab Abnahme.",
      );
    } else if (allowedBases.includes("lebensdokument")) {
      issues.push(
        "Dieses Dokument ist ein dauerhaft wichtiges Lebens- bzw. Vorsorgedokument — keine kurzfristige Verjährungs- oder Werbepost.",
      );
    } else if (allowedBases.includes("keine-frist")) {
      issues.push(
        "Werbepost und alte Kataloge haben weder gesetzliche Pflicht noch Verjährungsfrist — sofort aussortieren!",
      );
    } else {
      issues.push(
        "Trenne sauber zwischen gesetzlicher Pflicht (§ 14b UStG), zivilrechtlicher Verjährung/Gewährleistung (§§ 195, 199, 438, 634a BGB) und Verbraucherzentrale-Empfehlung.",
      );
    }
  }

  if (!durationOk) {
    if (input.duration === "sofort" && !allowedDurations.includes("sofort")) {
      issues.push(
        "Vorsicht — nicht sofort wegwerfen! Dieses Dokument trägt eine konkrete Aufbewahrungspflicht, Gewährleistungs- oder Nachweisfrist.",
      );
    } else if (c.id === "kassenbon-laptop" && basisOk && !pairOk) {
      issues.push(
        "Grundlage und Frist passen nicht als Paar zusammen: Für die BGB-Kaufgewährleistung (§ 438 BGB) gelten 2 Jahre ab Ablieferung; die VZ-Empfehlung für größere Anschaffungen lautet dauerhaft für die Besitzdauer.",
      );
    } else if (c.id === "handwerker-mieter") {
      issues.push(
        "Nach § 14b Abs. 1 Satz 5 UStG beträgt die gesetzliche Mindestfrist für Privatpersonen genau 2 Jahre (ab Schluss des Kalenderjahres der Rechnungsstellung).",
      );
    } else if (c.id === "handwerker-eigentuemer") {
      issues.push(
        "Für selbst nutzende Eigentümerinnen empfiehlt die Verbraucherzentrale bei Handwerkerrechnungen 6 Jahre (über die 2-jährige Privat-Mindestpflicht hinaus).",
      );
    } else if (c.id === "dach-bauwerk") {
      issues.push(
        "Im Werkvertragsrecht beträgt die Verjährungsfrist für Mängelansprüche an einem Bauwerk genau 5 Jahre ab Abnahme (§ 634a Abs. 1 Nr. 2, Abs. 2 BGB) — weder 2 Jahre noch 6 Jahre passen zu dieser BGB-Norm!",
      );
    } else if (allowedDurations.includes("dauerhaft") && !allowedDurations.includes("2-jahre")) {
      issues.push(
        "Personenstandsurkunden, Rentennachweise und Vorsorgedokumente werden dauerhaft aufbewahrt — eine befristete Vernichtung nach 2–6 Jahren riskiert unersetzliche Nachweise.",
      );
    } else if (allowedDurations.includes("3-jahre")) {
      issues.push(
        "Orientierung an der regelmäßigen Verjährungsfrist (§§ 195, 199 Abs. 1 BGB ab Jahresende) bzw. VZ-Empfehlung: mindestens 3 Jahre aufbewahren.",
      );
    } else if (allowedDurations.includes("2-jahre")) {
      issues.push(
        "Für reguläre Kauf-Mängelansprüche (§ 438 Abs. 1 Nr. 3 BGB) gilt die 2-Jahres-Mindestfrist ab Ablieferung (oder als VZ-Empfehlung für wertvolle Anschaffungen dauerhaft für die Besitzdauer).",
      );
    } else {
      issues.push("Werbepost braucht keine Aufbewahrungsfrist — sofort entsorgen.");
    }
  }

  if (!filingOk) {
    if (input.filing === "papierkorb" && !c.allowedFilings.includes("papierkorb")) {
      issues.push(
        "Wichtige Belege und Urkunden gehören keinesfalls in den Papierkorb — sondern geordnet in den passenden Ordner.",
      );
    } else if (c.id === "vorsorgevollmacht-eltern") {
      issues.push(
        "Abgrenzung beachten: Vorsorgevollmacht und Patientenverfügung gehören separat und auffindbar in die Vorsorgemappe (geplanter Pfad „Alternde Eltern“), nicht versteckt im Alltagsordner.",
      );
    } else if (c.allowedFilings.includes("lebensordner")) {
      issues.push(
        "Originale wie Personenstandsurkunden und Rentennachweise gehören sicher in den dauerhaften Lebensordner (getrennt von befristeten Jahresbelegen).",
      );
    } else if (
      c.allowedFilings.includes("garantie-objekt") &&
      !c.allowedFilings.includes("jahresordner")
    ) {
      issues.push(
        "Kauf-, Garantie- und Bauwerksbelege am besten gebündelt in der Garantie-/Objektmappe ablegen, damit sie bei Reklamation oder Hausrat-Schaden sofort griffbereit sind.",
      );
    } else if (c.allowedFilings.includes("papierkorb")) {
      issues.push(
        "Unverbindliche Werbung gehört direkt ins Altpapier (bei persönlichen Daten auf Schreiben zuvor schreddern) — nicht in den Ordner.",
      );
    } else {
      issues.push(
        "Ordne das Dokument dem passenden Ablageort zu: befristete Zahlungsbelege in den Jahresordner, Garantie-/Objektunterlagen in die Objektmappe, Urkunden in den Lebensordner.",
      );
    }
  }

  const allOk = pairOk && filingOk;
  if (allOk) {
    notes.push("Stimmig zugeordnet: Grundlage, passende Frist und Ablageort greifen sauber ineinander.");
  }

  return {
    docCase: c,
    basisOk,
    durationOk,
    pairOk,
    filingOk,
    allOk,
    issues,
    notes,
  };
}

export function evaluateDocsGoals(input: DocsLabInput): readonly LabGoalStatus[] {
  const ev = evaluateDocs(input);
  return [
    {
      id: "ustg-private-duty",
      label:
        "Gesetzliche Pflicht erkennen: Fall 1 (Handwerkerrechnung Privatperson) sauber als §-14b-UStG-Pflicht mit 2 Jahren Frist einordnen.",
      reached:
        input.caseId === "handwerker-mieter" &&
        input.basis === "ustg-pflicht" &&
        input.duration === "2-jahre" &&
        ev.allOk,
    },
    {
      id: "owner-vs-private-contrast",
      label:
        "Kontrastfall Eigentum/Bauwerk lösen: Fall 2 (selbst bewohnte Eigentumswohnung, 6 Jahre VZ) oder Fall 4 (Werkvertrag Bauwerk, 5 Jahre § 634a BGB) als stimmiges Paar ablegen.",
      reached:
        (input.caseId === "handwerker-eigentuemer" || input.caseId === "dach-bauwerk") &&
        ev.allOk,
    },
    {
      id: "separate-vorsorgemappe",
      label:
        "Vorsorgemappe sauber abgrenzen: Fall 10 (Vorsorgevollmacht & Patientenverfügung) dauerhaft und getrennt in der Vorsorgemappe verorten.",
      reached:
        input.caseId === "vorsorgevollmacht-eltern" &&
        input.duration === "dauerhaft" &&
        input.filing === "vorsorgemappe" &&
        ev.allOk,
    },
  ];
}
