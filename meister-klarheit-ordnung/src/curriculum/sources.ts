import type { SourceRef, Stage } from "../model/types";

export const EDITORIAL_DATE = "2026-12-21";

export const STAGES: readonly Stage[] = [
  {
    lb: 1,
    topicCode: "etappe-1",
    title: "Klarheit als System: Visuelle Ruhe, Fluss und Reibung",
    shortTitle: "Klarheit als System",
    subtitle: "4 Lektionen · Fluss- & Ausfalltag-Labor",
    icon: "compass",
  },
  {
    lb: 2,
    topicCode: "etappe-2",
    title: "Gesunder Lebensraum: Raumklima, Hygiene und sichere Reinigungschemie",
    shortTitle: "Raumklima & Hygiene",
    subtitle: "4 Lektionen · Klima- & Chemie-Prüfstände",
    icon: "leaf",
  },
  {
    lb: 3,
    topicCode: "etappe-3",
    title: "Textil- & Waschmeisterschaft: Fasern, ISO 3758, Waschchemie und Trocknen",
    shortTitle: "Textil- & Waschmeisterschaft",
    subtitle: "4 Lektionen · Etikett- & Dosier-Prüfstand",
    icon: "shirt",
  },
  {
    lb: 4,
    topicCode: "etappe-4",
    title: "Kleidung dauerhaft in Form halten: Flecken, Pflege und Garderobe",
    shortTitle: "Flecken, Form & Garderobe",
    subtitle: "3 Lektionen · 12-Fälle-Flecken-Triage",
    icon: "hanger",
  },
  {
    lb: 5,
    topicCode: "etappe-5",
    title: "Informations-, Papier- und Digitale Grundordnung",
    shortTitle: "Papier & Digital",
    subtitle: "4 Lektionen · Fristen- & Resilienz-Prüfstände",
    icon: "shield",
  },
  {
    lb: 6,
    topicCode: "etappe-6",
    title: "Gemeinsame Ordnung im Alltag: Mental Load, Zonen und Langzeit-Stabilität",
    shortTitle: "Mental Load & Rhythmus",
    subtitle: "3 Lektionen · 4-Phasen-Vertretungs-Diagramm",
    icon: "users",
  },
];

export const SOURCES: readonly SourceRef[] = [
  {
    id: "mcmains-kastner-2011",
    label:
      "McMains & Kastner (2011): Interactions of Top-Down and Bottom-Up Mechanisms in Human Visual Cortex (J. Neurosci., PMC)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3072218/",
  },
  {
    id: "hagger-2016",
    label:
      "Hagger et al. (2016): A Multilab Preregistered Replication of the Ego-Depletion Effect (Perspect. Psychol. Sci., KOPS)",
    url: "https://kops.uni-konstanz.de/handle/123456789/38961",
  },
  {
    id: "gollwitzer-sheeran-2006",
    label:
      "Gollwitzer & Sheeran (2006): Implementation Intentions and Goal Achievement – Meta-Analysis (Adv. Exp. Soc. Psychol., KOPS)",
    url: "https://kops.uni-konstanz.de/handle/123456789/10973",
  },
  {
    id: "sheeran-2025",
    label:
      "Sheeran, Listrom & Gollwitzer (2025): Meta-Analysis of Implementation Intentions in 642 Tests (Eur. Rev. Soc. Psychol., KOPS)",
    url: "https://kops.uni-konstanz.de/handle/123456789/69905",
  },
  {
    id: "gardner-lally-2012",
    label:
      "Gardner, Lally & Wardle (2012): Making health habitual: the psychology of ‘habit-formation’ and general practice (BJGP, PMC; Überblick inkl. Lally et al. 2010)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3505409/",
  },
  {
    id: "uba-reinigung",
    label:
      "Umweltbundesamt (UBA): Weniger ist mehr – umweltfreundlich reinigen (4 Grundmittel, Mechanik, Kindersicherheit)",
    url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/reinigung-im-haushalt",
  },
  {
    id: "uba-lueften",
    label:
      "Umweltbundesamt (UBA): Wie lüfte ich richtig? – Tipps und Tricks zur Schimmelvermeidung",
    url: "https://www.umweltbundesamt.de/themen/gesundheit/umwelteinfluesse-auf-den-menschen/schimmel/wie-luefte-ich-richtig-tipps-tricks-zur",
  },
  {
    id: "uba-schimmel-pdf",
    label:
      "Umweltbundesamt (UBA, 2024): Leitfaden zur Vorbeugung, Erfassung und Sanierung von Schimmelbefall in Gebäuden (PDF)",
    url: "https://www.umweltbundesamt.de/system/files/medien/4031/publikationen/240513_uba_fb_schimmelleitfaden_0.pdf",
  },
  {
    id: "who-dampness",
    label:
      "World Health Organization (WHO, 2009): WHO guidelines for indoor air quality: dampness and mould",
    url: "https://www.who.int/publications/i/item/9789289041683",
  },
  {
    id: "allen-2016",
    label:
      "Allen et al. (2016): Associations of Cognitive Function Scores with Carbon Dioxide, Ventilation, and VOC Exposures (EHP, PMC)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4892924/",
  },
  {
    id: "uba-inhaltsstoffe",
    label:
      "Umweltbundesamt (UBA): Inhaltsstoffe in Wasch- und Reinigungsmitteln (Alkalien, Säuren, Natriumhypochlorit / Chlorgas)",
    url: "https://www.umweltbundesamt.de/themen/chemikalien/wasch-reinigungsmittel/inhaltsstoffe",
  },
  {
    id: "bfr-vergiftung",
    label:
      "Bundesinstitut für Risikobewertung (BfR, 2017): Risiko Vergiftungsunfälle bei Kindern (PDF)",
    url: "https://www.bfr.bund.de/cm/350/risiko-vergiftungsunfaelle-bei-kindern.pdf",
  },
  {
    id: "bfr-kuehlen",
    label:
      "Bundesinstitut für Risikobewertung (BfR): Korrektes Kühlen von Lebensmitteln im Privathaushalt",
    url: "https://www.bfr.bund.de/fragen-und-antworten/thema/korrektes-kuehlen-von-lebensmitteln-im-privathaushalt/",
  },
  {
    id: "bfr-lebensmittel",
    label:
      "Bundesinstitut für Risikobewertung (BfR, 2020): Verbrauchertipps – Schutz vor Lebensmittelinfektionen im Privathaushalt (PDF)",
    url: "https://www.bfr.bund.de/cm/350/verbrauchertipps_schutz_vor_lebensmittelinfektionen_im_privathaushalt.pdf",
  },
  {
    id: "cardinale-2017",
    label:
      "Cardinale et al. (2017): Microbiome analysis and confocal microscopy of used kitchen sponges (Scientific Reports, PMC)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5517580/",
  },
  {
    id: "apa-hoarding",
    label: "American Psychiatric Association (APA): What is Hoarding Disorder?",
    url: "https://www.psychiatry.org/patients-families/hoarding-disorder/what-is-hoarding-disorder",
  },
  {
    id: "callewaert-2014",
    label:
      "Callewaert et al. (2014): Microbial Odor Profile of Polyester and Cotton Clothes after a Fitness Session (Appl. Environ. Microbiol., PMC)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4249026/",
  },
  {
    id: "laitala-2018",
    label:
      "Laitala, Klepp & Henry (2018): Does Use Matter? Comparison of Environmental Impacts of Clothing Based on Fiber Type (Sustainability, Open Access)",
    url: "https://www.mdpi.com/2071-1050/10/7/2524",
  },
  {
    id: "din-iso3758",
    label:
      "DIN EN ISO 3758:2024-04: Textilien – Pflegekennzeichnungs-Code mit Symbolen (DIN Media)",
    url: "https://doi.org/10.31030/3516077",
  },
  {
    id: "ginetex-de",
    label:
      "GINETEX Germany: Pflegesymbole (Waschen, Bleichen, Trocknen, Bügeln 120 / 160 / 210 °C)",
    url: "https://ginetex.de/pflegekennzeichnung/pflegesymbole/",
  },
  {
    id: "uba-waschen",
    label:
      "Umweltbundesamt (UBA): Klimabewusstes Wäschewaschen entlastet die Umwelt und spart Kosten",
    url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/waesche-waschen-waschmittel",
  },
  {
    id: "warentest-fein",
    label:
      "Stiftung Warentest (26. Juni 2024): Wäsche waschen – Was, wie, womit (Feinwaschmittel-Test)",
    url: "https://www.test.de/Feinwaschmittel-im-Test-4494903-4494880/",
  },
  {
    id: "forum-waschen",
    label: "Forum Waschen: Empfehlungen zum nachhaltigen Waschen und Reinigen",
    url: "https://www.forum-waschen.de/",
  },
  {
    id: "bzga-hygiene",
    label: "BZgA / BIÖG (infektionsschutz.de): Haushaltshygiene & Wäschehygiene",
    url: "https://www.infektionsschutz.de/hygienetipps/haushaltshygiene/",
  },
  {
    id: "napper-thompson-2016",
    label:
      "Napper & Thompson (2016): Release of synthetic microplastic plastic fibres from domestic washing machines (PEARL, University of Plymouth)",
    url: "https://pearl.plymouth.ac.uk/bms-research/1144",
  },
  {
    id: "uba-motten",
    label:
      "Umweltbundesamt (UBA): Kleidermotten (Biologie, Schadpotential und Vorbeugung)",
    url: "https://www.umweltbundesamt.de/kleidermotte",
  },
  {
    id: "ustg-14b",
    label: "Umsatzsteuergesetz (§ 14b UStG): Aufbewahrung von Rechnungen (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/ustg_1980/__14b.html",
  },
  {
    id: "bgb-195",
    label: "Bürgerliches Gesetzbuch (§ 195 BGB): Regelmäßige Verjährungsfrist (3 Jahre)",
    url: "https://www.gesetze-im-internet.de/bgb/__195.html",
  },
  {
    id: "bgb-199",
    label: "Bürgerliches Gesetzbuch (§ 199 BGB): Beginn der regelmäßigen Verjährungsfrist (Schluss des Jahres)",
    url: "https://www.gesetze-im-internet.de/bgb/__199.html",
  },
  {
    id: "bgb-438",
    label: "Bürgerliches Gesetzbuch (§ 438 BGB): Verjährung der Mängelansprüche im Kaufrecht (2 / 5 Jahre)",
    url: "https://www.gesetze-im-internet.de/bgb/__438.html",
  },
  {
    id: "bgb-634a",
    label: "Bürgerliches Gesetzbuch (§ 634a BGB): Verjährung der Mängelansprüche im Werkvertragsrecht (2 / 5 Jahre ab Abnahme)",
    url: "https://www.gesetze-im-internet.de/bgb/__634a.html",
  },
  {
    id: "bmf-erechnung",
    label: "Bundesfinanzministerium (BMF): Fragen und Antworten zur E-Rechnung (Vermieter § 2 UStG & 8-Jahres-Pflicht § 14b UStG)",
    url: "https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html",
  },
  {
    id: "vz-aufbewahrung",
    label: "Verbraucherzentrale: Aufbewahrungspflichten – Welche Unterlagen muss ich wie lange behalten?",
    url: "https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/aufbewahrungspflichten-welche-unterlagen-muss-ich-wie-lange-behalten-84296",
  },
  {
    id: "bbk-nina",
    label: "Bundesamt für Bevölkerungsschutz und Katastrophenhilfe (BBK): Warn-App NINA – Funktionen und Inhalte",
    url: "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warn-App-NINA/Funktion-Inhalt/funktion-inhalt_node.html",
  },
  {
    id: "bsi-backup",
    label: "Bundesamt für Sicherheit in der Informationstechnik (BSI): Datensicherung und Datenverlust",
    url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Daten-sichern-verschluesseln-und-loeschen/Datensicherung-und-Datenverlust/datensicherung-und-datenverlust_node.html",
  },
  {
    id: "bsi-backup-praxis",
    label: "BSI: Datensicherung – wie geht das? (räumlich getrennte Aufbewahrung & Sicherungsturnus)",
    url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Daten-sichern-verschluesseln-und-loeschen/Datensicherung-und-Datenverlust/Datensicherung-wie-geht-das/datensicherung-wie-geht-das_node.html",
  },
  {
    id: "bsi-passwoerter",
    label: "BSI: Sichere Passwörter erstellen (Passwortmanager & Zwei-Faktor-Authentisierung)",
    url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Sichere-Passwoerter-erstellen/sichere-passwoerter-erstellen_node.html",
  },
  {
    id: "bsi-2fa-bewertung",
    label: "BSI: Vergleich gängiger Verfahren der 2FA (Echtzeit-Phishing bei TOTP/SMS vs. Passkeys & Wiederherstellung)",
    url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Zwei-Faktor-Authentisierung/Bewertung-2FA-Verfahren/bewertung-2fa-verfahren_node.html",
  },
  {
    id: "bsi-passkeys",
    label: "BSI: Passkeys – anmelden ohne Passwort (inkl. Geräteverlust & Wiederherstellung)",
    url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Passkeys/passkeys-anmelden-ohne-passwort_node.html",
  },
  {
    id: "bsi-200-4-pdf",
    label: "BSI (2023): Hilfsmittel zu BSI-Standard 200-4 BCM – Vorschläge zu BC-Strategien (u. a. 3-2-1-Backup-Regel, PDF)",
    url: "https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/Hilfsmittel/Standard200_4_BCM/Standard_200-4_Vorschlaege_zu_BC_Strategien.pdf?__blob=publicationFile&v=5",
  },
  {
    id: "bzfe-haltbarkeit",
    label: "Bundeszentrum für Ernährung (BZfE): Haltbarkeit von Lebensmitteln (MHD vs. Verbrauchsdatum)",
    url: "https://www.bzfe.de/kueche-und-alltag/kochen/haltbarkeit-von-lebensmitteln",
  },
  {
    id: "uba-lebensmittel",
    label: "Umweltbundesamt (UBA): Lebensmittelabfälle in Deutschland (Berichtsjahr 2024)",
    url: "https://www.umweltbundesamt.de/themen/abfall-ressourcen/abfallwirtschaft/abfallvermeidung/lebensmittelabfaelle",
  },
  {
    id: "destatis-zve",
    label: "Statistisches Bundesamt (Destatis, Stand 6. Juni 2025): Zeitverwendungserhebung (ZVE) 2022 – Unbezahlte Arbeit",
    url: "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/Zeitverwendung/Tabellen/erwerbsarbeit-unbezahlte-arbeit-geschlecht-zve.html",
  },
];

export const TERMS: readonly (readonly [string, string])[] = [
  [
    "Visuelle Reizkonkurrenz",
    "Mehrere gleichzeitig sichtbare Gegenstände konkurrieren im visuellen Kortex um Aufmerksamkeit (McMains & Kastner, 2011) und erhöhen die kognitive Grundlast.",
  ],
  [
    "Cognitive Offloading",
    "Auslagerung von Erinnerungs- und Steuerungsaufgaben aus dem Arbeitsgedächtnis in feste Orte und sichtbare Ablagen (Risko & Gilbert, 2016).",
  ],
  [
    "Little’s Law (L = λ · W)",
    "Zusammenhang zwischen mittlerem Bestand L, Ankunftsrate λ und mittlerer Verweildauer W (bei periodischem Reset alle T Tage gilt W = T / 2 und damit L = λ · T / 2).",
  ],
  [
    "WIP-Limit",
    "Physische oder visuelle Mengenbegrenzung (z. B. ein Korb oder eine Schublade), die unkontrolliertes Anwachsen von Stapeln stoppt.",
  ],
  [
    "Wenn-Dann-Plan (Implementation Intention)",
    "Verknüpfung eines konkreten Auslösers mit einer genau definierten Handlung („Wenn X eintritt, dann tue ich Y“). Die Wirkung auf das Verhalten ist belegt, aber klein (d = 0,27).",
  ],
  [
    "3-Minuten-Niedrigenergie-Modus",
    "Geplante Minimalversion des Tagesresets für Tage mit wenig Zeit oder Energie (Müll, Geschirr, Kleidung für morgen), damit die Routine nicht abbricht.",
  ],
  [
    "Sunk-Cost-Falle",
    "Fehlschluss, ungenutzte Gegenstände nur deshalb zu behalten, weil sie früher Geld gekostet haben — obwohl das Geld bereits ausgegeben ist.",
  ],
  [
    "Taupunkt & UBA-Schimmelzone (70–80 %)",
    "Temperatur, bei der Luft wassergesättigt (100 %) ist und flüssiges Kondenswasser ausfällt. Laut UBA-Schimmelleitfaden kann Schimmel an kalten Wänden bereits ab 70 bis 80 % Oberflächenfeuchte wachsen (ab 80 % für viele Arten erfüllt).",
  ],
  [
    "Sinnerscher Kreis (1960)",
    "Zusammenspiel von Chemie, Mechanik, Temperatur und Zeit bei der Reinigung: Einweichzeit und gute Werkzeuge (Mikrofaser, Bürste, Abzieher) sparen scharfe Chemie.",
  ],
  [
    "Chlorgas- & Rückstands-Stopp",
    "Natriumhypochlorit (Chlorreiniger) bildet mit Säuren giftiges Chlorgas (Cl₂) und mit Ammoniak Chloramine — auch über Rückstände im Schwamm oder Becken. Bei unklarem Rückstand: Stopp und spülen!",
  ],
  [
    "Gezielte Hygiene (Targeted Hygiene)",
    "Risikobasierte Hygiene an realen Übertragungsknoten (Hände, rohes Fleisch, feuchte Spüllappen, Sanitär) statt pauschaler Desinfektionsmittel auf trockenen Wohnflächen.",
  ],
  [
    "Proteinfaser (Wolle & Seide)",
    "Tierische Faser aus Keratin bzw. Fibroin; reagiert empfindlich auf Wärme, Alkali, starke Trommelmechanik und eiweißspaltende Proteasen — und ist Hauptnahrung von Kleidermottenlarven.",
  ],
  [
    "Obergrenzen-Prinzip (DIN EN ISO 3758:2024-04)",
    "Pflegeangaben nennen immer die schärfste schadlos zulässige Behandlung; eine mildere Pflege ist stets sicher. Aktuelle Bügelgrenzen: 120 / 160 / 210 °C.",
  ],
  [
    "Vollwaschpulver vs. Colorwaschmittel",
    "Vollwaschpulver enthält Sauerstoffbleiche und optische Aufheller (für Weißes & 60-°C-Hygienewäsche); Colorwaschmittel verzichtet darauf zum Farbschutz.",
  ],
  [
    "Eiweiß- vs. Fett- vs. Tanninfleck",
    "Eiweiß (Blut, Ei) immer zuerst kalt spülen (Wärme fixiert!); Fett mit Tensiden vorbehandeln; Tannin (Kaffee, Beeren) nur bei erlaubtem Bleichdreieck mit Sauerstoffbleiche behandeln.",
  ],
  [
    "Triage nach Konsequenz und Frist",
    "Sortierregel für Post, E-Mails und Push-Meldungen („Was passiert, wenn ich bis Sonntag warte?“): schützt Fristen und amtliche Warn-Apps wie NINA, bündelt Unwichtiges.",
  ],
  [
    "3-Säulen-Fristenmodell (§ 14b UStG · BGB · VZ)",
    "Trennung von gesetzlicher Pflicht (2 Jahre privat nach § 14b Abs. 1 Satz 5 UStG; 8 Jahre für Unternehmer inkl. Vermieter nach Satz 1), zivilrechtlicher Verjährung (§§ 195/199 BGB 3 J. ab Jahresende; § 438 Kauf / § 634a Werkvertrag 2 bzw. 5 Jahre) und VZ-Empfehlungen.",
  ],
  [
    "3-2-1-Backup & Passkeys",
    "3 Kopien, 2 Medien, 1 externer Ort plus vom Netz getrennte Offline-Kopie gegen Ransomware; Passwortmanager, 2FA und gegen Echtzeit-Phishing resistente Passkeys (BSI) mit getrennt gesichertem Wiederherstellungsweg.",
  ],
  [
    "Kognitive Hausarbeit (Mental Load · 4 Phasen)",
    "Antizipieren, Identifizieren, Entscheiden und Überwachen (Daminger, 2019): unsichtbare Planungs- und Kontrollarbeit, die getrennt von der sichtbaren Ausführung liegt.",
  ],
  [
    "FIFO mit Datums-Ausnahme & Kaltzone (BZfE / BfR)",
    "Ältere Vorräte zuerst aufbrauchen — außer ein Produkt hat ein früheres Verbrauchsdatum („zu verbrauchen bis“): Verbrauchsdatum schlägt beim Verzehr das Kaufdatum; rohes Fleisch, Geflügel und Fisch bleiben abgedeckt im untersten Fach über dem Gemüsefach bzw. 0-°C-Fach (BfR).",
  ],
];
