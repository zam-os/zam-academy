import type { Stage, Track } from "../model/types";

export const CURRICULUM_URLS: Record<Track, string> = {
  WWG: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/wirtschaft-und-recht/wwg",
  andere: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/wirtschaft-und-recht/andere",
};
export const EDITORIAL_DATE = "05.12.2026";

/** How the app names each Fachlehrplan. */
export const TRACK_LABELS: Record<Track, string> = {
  WWG: "Wirtschaftswissenschaftliches Gymnasium (WWG)",
  andere: "Andere Ausbildungsrichtungen (HG, SG, NTG, MuG, SWG)",
};
export const TRACK_SHORT: Record<Track, string> = { WWG: "WWG", andere: "HG · SG · NTG · MuG · SWG" };

/** The Lernbereiche of both plans, in the order of each plan; `accent` gives each its colour. */
export const STAGES: Stage[] = [
  {
    track: "WWG",
    lb: 1,
    title: "Unternehmen als Teil von Gesamtwirtschaft und Gesellschaft",
    subtitle: "Unternehmerpersönlichkeit, Unternehmenslandschaft, Arbeitswelt und Verantwortung",
    hours: 16,
    glyph: "🏢",
    accent: 1,
  },
  {
    track: "WWG",
    lb: 2,
    title: "Recht als Handlungsrahmen",
    subtitle: "Öffentliches Recht, Straftaten Jugendlicher und das Jugendstrafrecht",
    hours: 12,
    glyph: "⚖️",
    accent: 2,
  },
  {
    track: "WWG",
    lb: 3,
    title: "Ökonomisches Handeln auf Märkten",
    subtitle: "Marktmodell, digitale Märkte und Einkaufen im Internet",
    hours: 16,
    glyph: "📈",
    accent: 3,
  },
  {
    track: "WWG",
    lb: 4,
    title: "Entscheidungen aus verhaltensökonomischer Sicht",
    subtitle: "Homo Oeconomicus, Heuristiken, Verzerrungen und Nudges",
    hours: 12,
    glyph: "🧠",
    accent: 4,
  },
  {
    track: "WWG",
    lb: 5,
    title: "Profilbereich am WWG",
    subtitle: "Vertiefungen, ausgewählt von deiner Klasse",
    hours: null,
    glyph: "🎯",
    accent: 5,
  },
  {
    track: "andere",
    lb: 1,
    title: "Ökonomisches Handeln auf dem Markt",
    subtitle: "Konsum, Zahlungsarten, Geldanlage und das Marktmodell",
    hours: 18,
    glyph: "🛒",
    accent: 6,
  },
  {
    track: "andere",
    lb: 2,
    title: "Recht als Handlungsrahmen",
    subtitle: "Verträge, Käuferrechte, Haftung und Straftaten",
    hours: 18,
    glyph: "⚖️",
    accent: 7,
  },
  {
    track: "andere",
    lb: 3,
    title: "Entwicklung eines Geschäftsmodells",
    subtitle: "Eine Fahrradwerkstatt planen und eine Bilanz aufstellen",
    hours: 20,
    glyph: "🚲",
    accent: 8,
  },
];

/** The headings of the Fachlehrpläne, per unit. */
export const UNIT_TITLES: Record<Track, Record<string, string>> = {
  WWG: {
    "1": "Unternehmen als Teil von Gesamtwirtschaft und Gesellschaft",
    "2": "Recht als Handlungsrahmen",
    "3": "Ökonomisches Handeln auf Märkten",
    "4": "Entscheidungen aus verhaltensökonomischer Sicht",
    "5.1": "Unternehmen als Teil von Gesamtwirtschaft und Gesellschaft (Vertiefung)",
    "5.2": "Recht als Handlungsrahmen (Vertiefung)",
    "5.3": "Ökonomisches Handeln auf Märkten (Vertiefung)",
    "5.4": "Entscheidungen aus verhaltensökonomischer Sicht (Vertiefung)",
  },
  andere: {
    "1": "Ökonomisches Handeln auf dem Markt",
    "2": "Recht als Handlungsrahmen",
    "3": "Entwicklung eines Geschäftsmodells",
  },
};

export const SOURCES = [
  { id: "lp-wwg", label: "LehrplanPLUS · Wirtschaft und Recht 10 (WWG)", url: CURRICULUM_URLS.WWG },
  {
    id: "lp-andere",
    label: "LehrplanPLUS · Wirtschaft und Recht 10 (HG, SG, NTG, MuG, SWG)",
    url: CURRICULUM_URLS.andere,
  },
  { id: "gg", label: "Grundgesetz", url: "https://www.gesetze-im-internet.de/gg/" },
  { id: "bgb", label: "Bürgerliches Gesetzbuch (BGB)", url: "https://www.gesetze-im-internet.de/bgb/" },
  { id: "stgb", label: "Strafgesetzbuch (StGB)", url: "https://www.gesetze-im-internet.de/stgb/" },
  { id: "jgg", label: "Jugendgerichtsgesetz (JGG)", url: "https://www.gesetze-im-internet.de/jgg/" },
  { id: "stvg", label: "Straßenverkehrsgesetz (StVG)", url: "https://www.gesetze-im-internet.de/stvg/" },
  { id: "stvo", label: "Straßenverkehrs-Ordnung (StVO)", url: "https://www.gesetze-im-internet.de/stvo_2013/" },
  { id: "owig", label: "Gesetz über Ordnungswidrigkeiten (OWiG)", url: "https://www.gesetze-im-internet.de/owig_1968/" },
  { id: "btmg", label: "Betäubungsmittelgesetz (BtMG)", url: "https://www.gesetze-im-internet.de/btmg_1981/" },
  { id: "stpo", label: "Strafprozessordnung (StPO)", url: "https://www.gesetze-im-internet.de/stpo/" },
  { id: "zpo", label: "Zivilprozessordnung (ZPO)", url: "https://www.gesetze-im-internet.de/zpo/" },
  { id: "urhg", label: "Urheberrechtsgesetz (UrhG)", url: "https://www.gesetze-im-internet.de/urhg/" },
  { id: "gmbhg", label: "GmbH-Gesetz (GmbHG)", url: "https://www.gesetze-im-internet.de/gmbhg/" },
  { id: "hgb", label: "Handelsgesetzbuch (HGB)", url: "https://www.gesetze-im-internet.de/hgb/" },
  { id: "uwg", label: "Gesetz gegen den unlauteren Wettbewerb (UWG)", url: "https://www.gesetze-im-internet.de/uwg_2004/" },
  { id: "pangv", label: "Preisangabenverordnung (PAngV)", url: "https://www.gesetze-im-internet.de/pangv_2022/" },
  { id: "einsig", label: "Einlagensicherungsgesetz (EinSiG)", url: "https://www.gesetze-im-internet.de/einsig/" },
  {
    id: "destatis-ur",
    label: "Statistisches Bundesamt · Statistisches Unternehmensregister",
    url: "https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Unternehmen/Unternehmensregister/_inhalt.html",
  },
  {
    id: "destatis-kmu",
    label: "Statistisches Bundesamt · Kleine und mittlere Unternehmen",
    url: "https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Unternehmen/Kleine-Unternehmen-Mittlere-Unternehmen/_inhalt.html",
  },
  {
    id: "destatis-vpi",
    label: "Statistisches Bundesamt · Verbraucherpreisindex und Inflationsrate",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Verbraucherpreisindex/_inhalt.html",
  },
  { id: "bkarta", label: "Bundeskartellamt", url: "https://www.bundeskartellamt.de/DE/Home/home_node.html" },
  { id: "bafin", label: "BaFin · Verbraucherinnen und Verbraucher", url: "https://www.bafin.de/DE/Verbraucher/verbraucher_node.html" },
  { id: "organspende", label: "BIÖG · Informationen zur Organ- und Gewebespende", url: "https://www.organspende-info.de/" },
  { id: "lobbyregister", label: "Lobbyregister beim Deutschen Bundestag", url: "https://www.lobbyregister.bundestag.de/startseite" },
  { id: "vz", label: "Verbraucherzentralen", url: "https://www.verbraucherzentrale.de/" },
  { id: "vz-fakeshop", label: "Verbraucherzentrale · Fakeshop-Finder", url: "https://www.verbraucherzentrale.de/fakeshopfinder-71560" },
  {
    id: "vz-anlegen",
    label: "Verbraucherzentrale · Sparen und Anlegen",
    url: "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen",
  },
  {
    id: "vz-schulden",
    label: "Verbraucherzentrale · Kredit, Schulden, Insolvenz",
    url: "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/kredit-schulden-insolvenz",
  },
  { id: "schuldnerberatung", label: "meine-schulden.de · Schuldnerberatung", url: "https://www.meine-schulden.de/" },
  { id: "test", label: "Stiftung Warentest", url: "https://www.test.de/" },
  { id: "uba", label: "Umweltbundesamt", url: "https://www.umweltbundesamt.de/" },
  { id: "bbk-geldpolitik", label: "Deutsche Bundesbank · Geldpolitik", url: "https://www.bundesbank.de/de/aufgaben/geldpolitik" },
  {
    id: "bbk-zahlungsverkehr",
    label: "Deutsche Bundesbank · Unbarer Zahlungsverkehr",
    url: "https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr",
  },
  { id: "bbk-bargeld", label: "Deutsche Bundesbank · Bargeld", url: "https://www.bundesbank.de/de/aufgaben/bargeld" },
  {
    id: "ezb",
    label: "Europäische Zentralbank · Two per cent inflation target",
    url: "https://www.ecb.europa.eu/mopo/strategy/pricestab/html/index.de.html",
  },
  {
    id: "bsi-phishing",
    label: "BSI · Passwortdiebstahl durch Phishing",
    url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Cyber-Sicherheitslage/Methoden-der-Cyber-Kriminalitaet/Spam-Phishing-Co/Passwortdiebstahl-durch-Phishing/passwortdiebstahl-durch-phishing_node.html",
  },
  { id: "klicksafe", label: "klicksafe · Sicherheit im Netz", url: "https://www.klicksafe.de/" },
  { id: "cc", label: "Creative Commons · Lizenzen", url: "https://creativecommons.org/licenses/?lang=de" },
];
