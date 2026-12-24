/**
 * The only place for phone numbers, amounts, thresholds and periods (concept, section 5.2). Texts, labs and pictures use
 * `R`; a test refuses such values anywhere else in `src/`. `gueltigAb` and `gueltigBis` stay `null` where the source
 * names no date. A change in the law then means: change one line, read the lines that use it, raise the version.
 */
export interface Angabe {
  readonly wert: string;
  /** ISO date from which the value applies, as far as the source names one. */
  readonly gueltigAb: string | null;
  readonly gueltigBis: string | null;
  /** Id in `SOURCES`. */
  readonly quelle: string;
}

/** Day on which every value was read on the page of its source. */
export const RECHTSSTAND_GEPRUEFT = "2026-12-23";

const angabe = (wert: string, quelle: string, gueltigAb: string | null = null, gueltigBis: string | null = null): Angabe => ({
  wert,
  gueltigAb,
  gueltigBis,
  quelle,
});

/** Last day of the old and first day of the new version of the care insurance rules (Pflegeneuordnungsgesetz, PNOG). */
export const ALT_BIS = "2026-12-31";
export const NEU_AB = "2027-01-01";

export const ANGABEN = {
  notruf: angabe("112", "gb-notfallnummern"),
  polizei: angabe("110", "polizei-schockanrufe"),
  bereitschaft: angabe("116 117", "patientenservice"),
  sperrnotruf: angabe("116 116", "sperr-notruf"),
  seelsorge1: angabe("0800 1110111", "telefonseelsorge"),
  seelsorge2: angabe("0800 1110222", "telefonseelsorge"),
  seelsorge3: angabe("116 123", "telefonseelsorge"),
  pflegetelefon: angabe("030 20 17 91 31", "pflegetelefon"),
  pflegetelefonZeiten: angabe("Montag bis Donnerstag, 9 bis 18 Uhr", "pflegetelefon"),
  /** § 1358 Abs. 3 Nr. 4 BGB: end of the emergency representation, counted from the date the doctor confirms. */
  notvertretungDauer: angabe("sechs Monate", "bgb-1358", "2023-01-01"),
  /** § 7 Abs. 4 BtOG: fee of the Betreuungsbehörde for one certified signature. */
  beglaubigung: angabe("10 Euro", "btog-7"),
  /** § 31a SGB V: number of prescribed medicines from which a Medikationsplan is due. */
  medikationsplan: angabe("drei", "sgb5-31a"),
  /** Agreement under § 31a Abs. 1 Satz 2 SGB V: shortest time these medicines have to be taken. */
  medikationsplanDauer: angabe("28 Tage", "kbv-medikationsplan"),

  /** State of the PNOG on the day of the check. Change this line once it is in the Bundesgesetzblatt. */
  pnogStand: angabe("Der Bundestag hat das am 11. Dezember 2026 beschlossen. Am 23. Dezember 2026 stand das Gesetz noch nicht im Bundesgesetzblatt.", "pnog-727"),
  stichtag: angabe("1. Januar 2027", "pnog-727", NEU_AB),
  letzterAlterTag: angabe("31. Dezember 2026", "pnog-727", null, ALT_BIS),

  /** §§ 14, 18c, 33 SGB XI and § 84 SGG: need of care, decision and objection. */
  pflegeMindestdauer: angabe("sechs Monate", "sgb11-14"),
  bescheidFrist: angabe("25 Arbeitstagen", "sgb11-18c"),
  bescheidFristAkk: angabe("25 Arbeitstage", "sgb11-18c"),
  bescheidAusnahme: angabe("Januar bis April 2027", "pnog-727", NEU_AB, "2027-04-30"),
  widerspruchFrist: angabe("eines Monats", "sgg-84"),
  eilBegutachtung: angabe("fünften Arbeitstag", "sgb11-18a"),

  /** Anlage 2 SGB XI: weights of the modules, the same in both versions. */
  gewichte: angabe("Selbstversorgung 40 %, Umgang mit der Krankheit 20 %, Verstehen oder Verhalten 15 %, Alltag und Kontakte 15 %, Mobilität 10 %", "sgb11-anlage2"),

  /** § 37 SGB XI: Pflegegeld per month. */
  geld2: angabe("347 €", "sgb11-37"),
  geld3: angabe("599 €", "sgb11-37"),
  geld4: angabe("800 €", "sgb11-37"),
  geld5: angabe("990 €", "sgb11-37"),
  /** § 36 SGB XI: Pflegedienst (Sachleistung) per month. */
  dienst2: angabe("796 €", "sgb11-36"),
  dienst3: angabe("1 497 €", "sgb11-36"),
  dienst4: angabe("1 859 €", "sgb11-36"),
  dienst5: angabe("2 299 €", "sgb11-36"),
  /** § 41 SGB XI: Tages- und Nachtpflege per month, on top of the two above. */
  tag2: angabe("721 €", "sgb11-41"),
  tag3: angabe("1 357 €", "sgb11-41"),
  tag4: angabe("1 685 €", "sgb11-41"),
  tag5: angabe("2 085 €", "sgb11-41"),
  /** § 38 SGB XI: how long the chosen split of Pflegegeld and Pflegedienst binds. */
  kombiBindung: angabe("sechs Monate", "sgb11-38"),
  /** § 45b SGB XI: Entlastungsbetrag. */
  entlastungAlt: angabe("131 € im Monat", "sgb11-45b", null, ALT_BIS),
  entlastungNeu: angabe("393 € im Vierteljahr", "pnog-727", NEU_AB),
  entlastungGrad1Bis: angabe("30. Juni 2028", "pnog-727", NEU_AB, "2028-06-30"),
  /** § 42a SGB XI until 2026, § 39 SGB XI (Überbrückungsbetrag) from 2027: the same sum per calendar year. */
  vertretung: angabe("3 539 € im Kalenderjahr", "sgb11-42a"),
  vertretungNeu2: angabe("1 100 €", "pnog-727", NEU_AB),
  vertretungNeu5: angabe("3 000 €", "pnog-727", NEU_AB),
  vertretungDauer: angabe("acht Wochen", "sgb11-39"),
  /** § 39 Abs. 1 SGB XI: last day to hand in the receipts, the same in the version from 2027 (§ 39b). */
  vertretungAntrag: angabe("bis zum Ende des folgenden Kalenderjahres", "sgb11-39"),
  /** Below this absence of the carer on a day the Pflegegeld is not cut. */
  vertretungStundenweise: angabe("8 Stunden", "gb-verhinderung"),
  beratungTakt: angabe("alle sechs Monate", "sgb11-37"),

  /** §§ 2 to 5 PflegeZG and § 44a SGB XI. */
  akutTage: angabe("zehn Arbeitstage", "pflegezg-2"),
  unterstuetzungsgeld: angabe("zehn Arbeitstage je Kalenderjahr", "sgb11-44a"),
  pflegezeitAb: angabe("mehr als 15 Beschäftigten", "pflegezg-3"),
  pflegezeitVorlauf: angabe("zehn Arbeitstage", "pflegezg-3"),
  pflegezeitDauer: angabe("sechs Monate", "pflegezg-4"),
  kuendigungsschutz: angabe("zwölf Wochen", "pflegezg-5"),
  antwortKleinbetrieb: angabe("vier Wochen", "pflegezg-3"),
  /** §§ 2 and 2a FPfZG. */
  familienpflegezeitAb: angabe("mehr als 25 Beschäftigten", "fpfzg-2"),
  familienpflegezeitVorlauf: angabe("acht Wochen", "fpfzg-2a"),
  familienpflegezeitDauer: angabe("24 Monate", "fpfzg-2"),
  familienpflegezeitStunden: angabe("15 Stunden", "fpfzg-2"),

  /** §§ 19 and 44 SGB XI: pension contributions for people who care. */
  rentePflege: angabe("zehn Stunden", "sgb11-19"),
  renteTage: angabe("zwei Tage", "sgb11-19"),
  renteTageDativ: angabe("zwei Tagen", "sgb11-19"),
  renteErwerb: angabe("30 Stunden", "sgb11-44"),

  /** § 39e SGB V: Übergangspflege after a stay in hospital. */
  uebergangspflege: angabe("zehn Tage", "sgb5-39e"),

  /** § 40 Abs. 4 SGB XI: highest grant for one change to the home. */
  wohnumfeld: angabe("4 180 €", "sgb11-40"),
  /** Highest monthly share of the Pflegekasse in the basic tariff of an emergency call system. */
  hausnotruf: angabe("27 €", "vz-hausnotruf", "2026-04-01"),
  /** Pharmacy service for people with many medicines (§ 129 Abs. 5e SGB V, as described by the ABDA). */
  medikationsberatungAb: angabe("fünf", "abda-poly"),
  medikationsberatungTakt: angabe("alle zwölf Monate", "abda-poly"),

  /** Living with more help: live-in carers, § 43 and § 43c SGB XI, WBVG. */
  betreuungskraftZeit: angabe("8 Stunden", "gb-livein"),
  heim2: angabe("805 €", "sgb11-43"),
  heim3: angabe("1 319 €", "sgb11-43"),
  heim4: angabe("1 855 €", "sgb11-43"),
  heim5: angabe("2 096 €", "sgb11-43"),
  heimZuschlag: angabe("15 % im ersten Jahr, 30 % im zweiten, 50 % im dritten und danach 75 %", "sgb11-43c"),
  heimKuendigung: angabe("am dritten Werktag eines Monats", "wbvg-11"),
  heimProbezeit: angabe("zwei Wochen", "wbvg-11"),

  /** § 94 Abs. 1a SGB XII and §§ 528, 529 BGB: when children pay or give back. */
  elternunterhalt: angabe("100 000 €", "sgb12-94"),
  schenkungFrist: angabe("zehn Jahre", "bgb-529"),

  /** § 3 Abs. 6 and § 4 Abs. 3 PflegeZG: leave to be with a dying relative. */
  begleitungDauer: angabe("drei Monate", "pflegezg-4"),
  /** § 28 PStG: last day to report a death. */
  sterbefallFrist: angabe("am dritten Werktag nach dem Todestag", "pstg-28"),
  /** Time until a dead person has to leave the home. State law; this is the period of many states, not of all. */
  ueberfuehrung: angabe("36 Stunden", "test-todesfall"),
  /** § 1944 Abs. 1 BGB: how long an heir can refuse. Longer in some cases with a link to another country. */
  ausschlagung: angabe("sechs Wochen", "bgb-1944"),
} as const satisfies Readonly<Record<string, Angabe>>;

export type AngabeKey = keyof typeof ANGABEN;

/** The bare values for texts: `R.notruf` instead of `ANGABEN.notruf.wert`. */
export const R = Object.fromEntries(Object.entries(ANGABEN).map(([key, a]) => [key, a.wert])) as Readonly<
  Record<AngabeKey, string>
>;

/** The same thresholds as numbers, for the planner lab: a claim exists above, not at, the first two values. */
export const LIMITS = {
  pflegezeitMonths: 6,
  pflegezeitStaff: 15,
  familienpflegezeitStaff: 25,
  minWorkHours: 15,
  pensionCareHours: 10,
  pensionCareDays: 2,
  pensionMaxWork: 30,
} as const;

/** The two versions of § 15 Abs. 3 and Anlage 2 SGB XI: until ALT_BIS and from NEU_AB. */
export type RuleVersion = "old" | "new";
export type ModuleKey = "mobility" | "mind" | "behaviour" | "selfCare" | "illness" | "daily";

export interface GradeRules {
  readonly source: string;
  /** Lowest weighted total for Pflegegrad 1 to 5. */
  readonly grades: readonly [number, number, number, number, number];
  /** Per module the highest number of single points for the ranges 0 to 4 of Anlage 2. */
  readonly ranges: Readonly<Record<ModuleKey, readonly [number, number, number, number, number]>>;
}

export const GRADE_RULES: Readonly<Record<RuleVersion, GradeRules>> = {
  old: {
    source: "sgb11-anlage2",
    grades: [12.5, 27, 47.5, 70, 90],
    ranges: {
      mobility: [1, 3, 5, 9, 15],
      mind: [1, 5, 10, 16, 33],
      behaviour: [0, 2, 4, 6, 65],
      selfCare: [2, 7, 18, 36, 54],
      illness: [0, 1, 3, 5, 15],
      daily: [0, 3, 6, 11, 18],
    },
  },
  new: {
    source: "pnog-727",
    grades: [15, 30, 50, 70, 90],
    ranges: {
      mobility: [1, 3, 6, 9, 15],
      mind: [1, 5, 10, 16, 33],
      behaviour: [0, 2, 4, 6, 65],
      selfCare: [3, 9, 24, 39, 54],
      illness: [0, 1, 3, 5, 15],
      daily: [1, 3, 6, 11, 18],
    },
  },
};

/** Weighted points per range (Anlage 2). Of `mind` and `behaviour` only the higher value counts. Both versions agree. */
export const WEIGHTED: Readonly<Record<ModuleKey, readonly [number, number, number, number, number]>> = {
  mobility: [0, 2.5, 5, 7.5, 10],
  mind: [0, 3.75, 7.5, 11.25, 15],
  behaviour: [0, 3.75, 7.5, 11.25, 15],
  selfCare: [0, 10, 20, 30, 40],
  illness: [0, 5, 10, 15, 20],
  daily: [0, 3.75, 7.5, 11.25, 15],
};
