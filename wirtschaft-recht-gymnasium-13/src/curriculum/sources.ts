import type { Stage, Track } from "../model/types";

export const EDITORIAL_DATE = "2026-12-12";
const BASE = "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/wirtschaft-und-recht";
export const CURRICULUM_URLS = { gA: `${BASE}/grundlegend`, eA: `${BASE}/erhoeht` };
export const TRACK_SHORT = { gA: "gA", eA: "eA" };
export const TRACK_LABELS = { gA: "Grundlegendes Niveau (gA)", eA: "Erhöhtes Niveau (eA)" };

const VWL_UNITS = {
  "2.1": "Geld und Preisniveau",
  "2.2": "Außenhandel und Währung",
};
/** The unit titles as each Fachlehrplan writes them; the numbering of the law units differs between the plans. */
export const UNIT_TITLES: Record<Track, Record<string, string>> = {
  gA: {
    "1.1": "Zivilrecht – Interessenausgleich beim Kauf",
    "1.2": "Strafrecht",
    ...VWL_UNITS,
  },
  eA: {
    "1.1": "Zivilrecht – Interessenausgleich bei vertraglichen Schuldverhältnissen",
    "1.2": "Zivilrecht – Interessenausgleich beim Kauf",
    "1.3": "Strafrecht",
    ...VWL_UNITS,
    "2.3": "Vertiefte und vernetzende Betrachtung aktueller gesamtwirtschaftlicher Problemstellungen",
  },
};

/** Hours per unit as the plans state them ("ca. … Std."). */
const HOURS: Record<Track, Record<string, number>> = {
  gA: { "1.1": 18, "1.2": 6, "2.1": 10, "2.2": 8 },
  eA: { "1.1": 6, "1.2": 26, "1.3": 16, "2.1": 14, "2.2": 16, "2.3": 6 },
};

const STAGE_DETAILS = [
  {
    lb: 1,
    key: "zivil",
    units: { gA: ["1.1"], eA: ["1.1", "1.2"] },
    title: "Zivilrecht",
    subtitle: "Leistungsstörungen, Mängel und Verbraucherschutz",
    glyph: "§",
    accent: 1,
  },
  {
    lb: 1,
    key: "straf",
    units: { gA: ["1.2"], eA: ["1.3"] },
    title: "Strafrecht",
    subtitle: "Aufbau der Straftat, Strafzwecke und Strafzumessung",
    glyph: "⚖",
    accent: 3,
  },
  {
    lb: 2,
    key: "geld",
    units: { gA: ["2.1"], eA: ["2.1"] },
    title: "Geld und Preisniveau",
    subtitle: "Inflation, Zinsen und die Geldpolitik der EZB",
    glyph: "€",
    accent: 2,
  },
  {
    lb: 2,
    key: "aussen",
    units: { gA: ["2.2"], eA: ["2.2"] },
    title: "Außenhandel und Währung",
    subtitle: "Leistungsbilanz, Wechselkurse und Handelspolitik",
    glyph: "⇄",
    accent: 5,
  },
  {
    lb: 2,
    key: "vernetzt",
    units: { gA: [], eA: ["2.3"] },
    title: "Vernetzt denken",
    subtitle: "Aktuelle gesamtwirtschaftliche Probleme",
    glyph: "◎",
    accent: 4,
  },
];
export const STAGES: Stage[] = (["gA", "eA"] as const).flatMap((track) =>
  STAGE_DETAILS.filter((stage) => stage.units[track].length).map(({ units, key: _key, ...stage }) => ({
    ...stage,
    track,
    units: units[track],
    hours: units[track].reduce((sum, unit) => sum + HOURS[track][unit], 0),
  })),
);

export const SOURCES = [
  { id: "ga", label: "LehrplanPLUS · Wirtschaft und Recht 13 (gA)", url: CURRICULUM_URLS.gA },
  { id: "ea", label: "LehrplanPLUS · Wirtschaft und Recht 13 (eA)", url: CURRICULUM_URLS.eA },
  {
    id: "bgb",
    label: "Bürgerliches Gesetzbuch · Inhaltsverzeichnis",
    url: "https://www.gesetze-im-internet.de/bgb/",
  },
  {
    id: "stgb",
    label: "Strafgesetzbuch · Inhaltsverzeichnis",
    url: "https://www.gesetze-im-internet.de/stgb/",
  },
  {
    id: "owig",
    label: "Gesetz über Ordnungswidrigkeiten · Inhaltsverzeichnis",
    url: "https://www.gesetze-im-internet.de/owig_1968/",
  },
  {
    id: "basiszins",
    label: "Deutsche Bundesbank · Basiszinssatz nach § 247 BGB",
    url: "https://www.bundesbank.de/de/bundesbank/organisation/agb-und-regelungen/basiszinssatz-607820",
  },
  {
    id: "vpi",
    label: "Statistisches Bundesamt · Verbraucherpreisindex und Inflationsrate",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Verbraucherpreisindex/_inhalt.html",
  },
  {
    id: "ezb-geldpolitik",
    label: "EZB · Geldpolitik und Märkte – ein Überblick",
    url: "https://www.ecb.europa.eu/mopo/html/index.de.html",
  },
  {
    id: "ezb-strategie",
    label: "EZB · Monetary policy strategy (englisch)",
    url: "https://www.ecb.europa.eu/mopo/strategy/html/index.de.html",
  },
  {
    id: "ezb-transmission",
    label: "EZB · Transmission mechanism (englisch)",
    url: "https://www.ecb.europa.eu/mopo/intro/transmission/html/index.de.html",
  },
  {
    id: "ezb-unabhaengigkeit",
    label: "EZB · Unabhängigkeit",
    url: "https://www.ecb.europa.eu/ecb/orga/independence/html/index.de.html",
  },
  {
    id: "digitaler-euro",
    label: "EZB · Der digitale Euro",
    url: "https://www.ecb.europa.eu/euro/digital_euro/html/index.de.html",
  },
  {
    id: "zahlungsbilanz",
    label: "Deutsche Bundesbank · Zahlungsbilanz",
    url: "https://www.bundesbank.de/de/statistiken/aussenwirtschaft/zahlungsbilanz",
  },
  {
    id: "referenzkurse",
    label: "EZB · Euro foreign exchange reference rates (englisch)",
    url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.de.html",
  },
  {
    id: "wto",
    label: "WTO · What is the WTO? (englisch)",
    url: "https://www.wto.org/english/thewto_e/whatis_e/whatis_e.htm",
  },
];
