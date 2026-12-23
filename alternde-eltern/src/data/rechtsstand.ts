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

const angabe = (wert: string, quelle: string, gueltigAb: string | null = null): Angabe => ({
  wert,
  gueltigAb,
  gueltigBis: null,
  quelle,
});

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
  /** § 1358 Abs. 1 Nr. 3 BGB: longest measure that deprives of liberty a spouse may decide on, per case. */
  notvertretungFreiheit: angabe("sechs Wochen", "bgb-1358", "2023-01-01"),
  /** § 7 Abs. 4 BtOG: fee of the Betreuungsbehörde for one certified signature. */
  beglaubigung: angabe("10 Euro", "btog-7"),
  /** § 31a SGB V: number of prescribed medicines from which a Medikationsplan is due. */
  medikationsplan: angabe("drei", "sgb5-31a"),
  /** Agreement under § 31a Abs. 1 Satz 2 SGB V: shortest time these medicines have to be taken. */
  medikationsplanDauer: angabe("28 Tage", "kbv-medikationsplan"),
} as const satisfies Readonly<Record<string, Angabe>>;

export type AngabeKey = keyof typeof ANGABEN;

/** The bare values for texts: `R.notruf` instead of `ANGABEN.notruf.wert`. */
export const R = Object.fromEntries(Object.entries(ANGABEN).map(([key, a]) => [key, a.wert])) as Readonly<
  Record<AngabeKey, string>
>;
