import type { StageId } from "./model/types";
import { esc } from "./workshop";

export interface VisualPart {
  short: string;
  tag?: string;
  detail: string;
}

export type VisualKind = "flow" | "compare" | "timeline" | "hub" | "pillars";

export interface VisualSpec {
  kind: VisualKind;
  title: string;
  caption: string;
  center?: string;
  leftTitle?: string;
  rightTitle?: string;
  parts: VisualPart[];
}

export interface ModelState {
  scaleBaseline: number;
  polisMode: "athen" | "gg";
  osloIssue: number;
  osloEscalation: boolean;
}

export const DEFAULT_MODEL_STATE: ModelState = {
  scaleBaseline: 0,
  polisMode: "athen",
  osloIssue: -1,
  osloEscalation: false,
};

/** Consistent inline SVG icons for the four learning-path stages. */
export function stageIconSvg(stage: StageId): string {
  switch (stage) {
    case "1":
      return `<svg class="stage-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><line x1="15" y1="15" x2="20.5" y2="20.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="8" y1="10.5" x2="13" y2="10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
    case "2":
      return `<svg class="stage-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5h16M6 16.5V9M10 16.5V9M14 16.5V9M18 16.5V9M4 8.5 12 4l8 4.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
    case "3.1":
      return `<svg class="stage-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M6 8h12M6 8l-2.5 5h5L6 8zm12 0-2.5 5h5L18 8zM8 19h8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
    case "3.2":
      return `<svg class="stage-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="4" ry="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="3.8" y1="9.5" x2="20.2" y2="9.5" stroke="currentColor" stroke-width="1.4"/><line x1="3.8" y1="14.5" x2="20.2" y2="14.5" stroke="currentColor" stroke-width="1.4"/></svg>`;
  }
}

/** One interactive SVG explorer specification per lesson (33 lessons). */
const visuals: Record<string, VisualSpec> = {
  // LB 1 · Methodenkompetenzen
  "wissenschaftstexte-quellen": {
    kind: "flow",
    title: "Vom Fachaufsatz und Quellenbeleg zum historischen Urteil",
    caption: "Klicke auf einen Schritt im Schaubild, um die zugehörige Prüffrage zu öffnen.",
    parts: [
      { short: "Textsorte & Urheber", tag: "01", detail: "Trenne Primärquelle und wissenschaftliche Darstellung. Prüfe Autor, Zeitpunkt, Adressaten und fachliche Einbettung." },
      { short: "These & Belege", tag: "02", detail: "Arbeite die Leitfrage, die zentrale These und die zitierten Quellen oder Daten heraus." },
      { short: "Perspektive prüfen", tag: "03", detail: "Welche Akteure kommen zu Wort, welche fehlen, und welche Interessen oder Werturteile steuern die Auswahl?" },
      { short: "Gegenprüfung", tag: "04", detail: "Vergleiche mit weiteren Quellen und Darstellungen, bevor du ein eigenes begründetes Urteil formulierst." },
    ],
  },
  "visuelle-quellen-analysieren": {
    kind: "hub",
    title: "Vier Prüfebenen visueller Quellen",
    caption: "Bilder, Wahlplakate und Statistiken wirken sofort. Die vier Ebenen verlangsamen den ersten Eindruck.",
    center: "Visuelle Quelle",
    parts: [
      { short: "Bildbestand", detail: "Beschreibe zuerst sachlich, was zu sehen ist: Figuren, Bildausschnitt, Farben, Text, Achsen und Einheiten." },
      { short: "Entstehung", detail: "Klärung von Auftraggeber, Entstehungszeit, Medium und Zielgruppe des Plakats, Fotos oder Diagramms." },
      { short: "Gestaltung", detail: "Untersuche Kameraperspektive, Symbole, Farbkontraste oder Skalenwahl bei statistischen Grafiken." },
      { short: "Intention", detail: "Erörtere, welche Haltung oder Entscheidung das Bild nahelegen soll, und prüfe sie am historischen Kontext." },
    ],
  },
  "karikaturen-argumentation": {
    kind: "flow",
    title: "Karikaturen entschlüsseln und argumentativ prüfen",
    caption: "Eine Karikatur spitzt bewusst zu. Die vier Schritte führen von der Beschreibung zur begründeten Stellungnahme.",
    parts: [
      { short: "Beschreiben", tag: "01", detail: "Erfasse Personen, Gegenstände, Größenverhältnisse, Bildunterschrift und Sprechblasen ohne vorzeitige Deutung." },
      { short: "Kontextualisieren", tag: "02", detail: "Ordne Zeichner, Zeitung, Erscheinungsdatum und den konkreten historischen oder aktuellen Anlass ein." },
      { short: "Symbole deuten", tag: "03", detail: "Entschlüssle Bildzeichen, Übertreibungen und Ironie und fasse die Kernaussage in einem klaren Satz zusammen." },
      { short: "Bewerten", tag: "04", detail: "Prüfe mit Sachwissen, ob die Zuspitzung den Konflikt trifft oder wichtige Ursachen und Akteure ausblendet." },
    ],
  },
  "thematische-karten-thesen": {
    kind: "pillars",
    title: "Thematische Karten lesen und Thesen entwickeln",
    caption: "Jede Karte trifft eine Auswahl. Vier Prüfpunkte verhindern Fehlschlüsse aus Farben und Grenzen.",
    parts: [
      { short: "Titel & Ausschnitt", tag: "Rahmen", detail: "Welcher Raum, welcher Zeitpunkt und welches Thema werden gezeigt? Was liegt bewusst außerhalb des Rahmens?" },
      { short: "Legende & Klassen", tag: "Zeichen", detail: "Welche Farben, Signaturen und Klassengrenzen werden verwendet? Grobe Klassen verdecken regionale Unterschiede." },
      { short: "Raummuster", tag: "Muster", detail: "Wo liegen Schwerpunkte, Grenzen, Handelswege oder Konfliktzonen, und wie hängen sie zusammen?" },
      { short: "These prüfen", tag: "Diskurs", detail: "Leite eine begründete These ab und prüfe sie mit zusätzlichen historischen oder sozialwissenschaftlichen Daten." },
    ],
  },
  "medienkritik-nachrichten": {
    kind: "hub",
    title: "Medienkritik an Film, Ton und Nachrichten",
    caption: "Nachrichten und Filme zeigen Ausschnitte von Wirklichkeit. Vier Kriterien sichern eine selbständige Meinungsbildung.",
    center: "Medienquelle",
    parts: [
      { short: "Quelle & Finanzierung", detail: "Wer veröffentlicht den Beitrag, nach welchen journalistischen Standards wird gearbeitet, und wer finanziert ihn?" },
      { short: "Bild, Ton & Schnitt", detail: "Prüfe Kameraausschnitt, Musik, Kommentar aus dem Off und Schnittrhythmus getrennt von den belegbaren Fakten." },
      { short: "Belege & Stimmen", detail: "Werden Originaldokumente, Gegenseiten und unabhängige Quellen genannt oder nur Behauptungen zugespitzt?" },
      { short: "Eigene Prüfung", detail: "Hinterfrage, ob der Beitrag eigene Vorannahmen bestätigt, und vergleiche ihn mit mindestens einer zweiten Quelle." },
    ],
  },
  "politische-reden-diskussion": {
    kind: "flow",
    title: "Politische Reden prüfen und sachlich diskutieren",
    caption: "Reden wollen überzeugen und handeln anstoßen. Analysiere ihre Wirkung, bevor du selbst Stellung nimmst.",
    parts: [
      { short: "Sprecher & Anlass", tag: "01", detail: "Wer spricht in welcher Funktion, vor welchem Publikum und in welcher politischen Situation?" },
      { short: "Argumente & Mittel", tag: "02", detail: "Unterscheide überprüfbare Tatsachen, Werturteile, Appelle an Gefühle und rhetorische Zuspitzungen." },
      { short: "Lebenswirklichkeit", tag: "03", detail: "Welche Folgen hätte die geforderte Politik für die eigene Lebenswelt und für andere betroffene Gruppen?" },
      { short: "Eigener Beitrag", tag: "04", detail: "Formuliere eine sachliche Position mit Belegen, höre Gegenargumente an und trenne Sachkritik von Personen." },
    ],
  },

  // LB 2.1 · Attische Polis
  "attische-polis-demokratie": {
    kind: "timeline",
    title: "Entwicklung der attischen Demokratie",
    caption: "In rund 150 Jahren verschob sich die politische Macht vom Geburtsadel zur Volksversammlung der Vollbürger.",
    parts: [
      { short: "Solon", tag: "594 v. Chr.", detail: "Abschaffung der Schuldknechtschaft und Einteilung nach Vermögensklassen (Timokratie) statt reinem Geburtsadel." },
      { short: "Kleisthenes", tag: "508/07 v. Chr.", detail: "Neue Phylen-Ordnung mischt Regionen, stärkt den Rat der 500 und führt das Scherbengericht (Ostrakismos) ein." },
      { short: "Ephialtes", tag: "462/61 v. Chr.", detail: "Entmachtung des adligen Areopags zugunsten von Volksversammlung, Rat und Volksgerichten." },
      { short: "Perikles", tag: "ab ca. 450", detail: "Diäten (Tagegelder) ermöglichen ärmeren Vollbürgern den Besuch von Ämtern und Gerichten; Bürgerrecht wird enger gefasst." },
    ],
  },
  "isonomie-und-erbe-griechenlands": {
    kind: "compare",
    title: "Grenzen der Isonomie und geistiges Erbe",
    caption: "Politische Gleichheit galt in Athen nur für eine Minderheit. Dennoch prägen griechische Konzepte Europa bis heute.",
    leftTitle: "Grenzen in der Polis",
    rightTitle: "Fortwirkendes Erbe",
    parts: [
      { short: "Exklusives Bürgerrecht", detail: "Nur freie, volljährige Männer mit attischen Eltern besaßen Stimmrecht in der Ekklesia." },
      { short: "Ausgeschlossene Gruppen", detail: "Frauen, Metöken (ansässige Fremde) und versklavte Menschen blieben von politischer Mitbestimmung ausgeschlossen." },
      { short: "Öffentlicher Diskurs", detail: "Offene Debatte, Rechenschaftspflicht von Amtsträgern und Rechtsbindung prägen moderne Demokratievorstellungen." },
      { short: "Philosophie & Kultur", detail: "Philosophie, Geschichtsschreibung, Theater und Architektur wurden zu Grundlagen des europäischen Kulturraums." },
    ],
  },

  // LB 2.2 · Rom
  "rom-republik-prinzipat": {
    kind: "compare",
    title: "Herrschaftslegitimation: Republik und Prinzipat",
    caption: "Mit dem Aufstieg zur Weltmacht geriet die republikanische Ordnung in die Krise. Augustus baute sie zum Prinzipat um.",
    leftTitle: "Römische Republik",
    rightTitle: "Prinzipat seit Augustus",
    parts: [
      { short: "Ämterprinzipien", detail: "Annuität (ein Jahr) und Kollegialität (zwei Konsuln mit Vetorecht) sollten Alleinherrschaft verhindern." },
      { short: "Senat & Volk", detail: "Der Senat lenkte Außenpolitik und Finanzen; Volksversammlungen wählten Beamte und beschlossen Gesetze." },
      { short: "Fassade & Macht", detail: "Augustus ließ republikanische Ämter formal bestehen, bündelte aber Militärgewalt und tribunizische Gewalt bei sich." },
      { short: "Imperiales Vorbild", detail: "Das Kaisertum und die Idee eines universalen Weltreichs dienten späteren Reichen als Legitimationsmuster." },
    ],
  },
  "rom-gesellschaft-pax-romana": {
    kind: "pillars",
    title: "Römische Gesellschaft, Pax Romana und Romanisierung",
    caption: "Die innere Stabilität des Imperiums beruhte auf sozialer Ordnung, Recht, Infrastruktur und kultureller Integration.",
    parts: [
      { short: "Stände & Klientel", tag: "Ordnung", detail: "Patrizier, Plebejer, Ritter, Freigelassene und Sklaven bildeten eine stark gestufte Gesellschaft mit Patron-Klient-Bindungen." },
      { short: "Römisches Recht", tag: "Recht", detail: "Schriftliches Recht, Eigentumsschutz und das schrittweise erweiterte Bürgerrecht (212 n. Chr.) schufen Berechenbarkeit." },
      { short: "Pax Romana", tag: "Frieden", detail: "Innerer Frieden an gesicherten Grenzen förderte Fernhandel, Städtebau und Straßennetze im gesamten Mittelmeerraum." },
      { short: "Romanisierung", tag: "Raetien", detail: "In Provinzen wie Raetien (z. B. Castra Regina / Regensburg) verbanden sich lateinische Sprache, Verwaltung und lokale Traditionen." },
    ],
  },

  // LB 2.3 · Mittelalter
  "mittelalter-reiche-kirche": {
    kind: "compare",
    title: "Kaisertum und Papsttum: Von der Symbiose zum Konflikt",
    caption: "Geistliche und weltliche Gewalt stützten einander zunächst, gerieten aber im Investiturstreit in einen Grundsatzkonflikt.",
    leftTitle: "Weltliche Gewalt",
    rightTitle: "Geistliche Gewalt",
    parts: [
      { short: "Reichskirchensystem", detail: "Könige und Kaiser setzten Bischöfe als verlässliche Amtsträger ein, um das riesige Reich zu verwalten." },
      { short: "Zentralgewalt & Fürsten", detail: "Reisekönigtum, Wahlmonarchie und später die Goldene Bulle (1356) begrenzten eine zentrale Monarchie." },
      { short: "Investiturstreit", detail: "Papst Gregor VII. bestritt König Heinrich IV. das Recht, Bischöfe einzusetzen; Canossa 1077 und Wormser Konkordat 1122." },
      { short: "Weg zur Trennung", detail: "Die Unterscheidung zwischen geistlichem Amt und weltlichem Besitz bereitete langfristig die Trennung von Staat und Kirche vor." },
    ],
  },
  "mittelalter-alltag-stadt-kultur": {
    kind: "pillars",
    title: "Lebenswirklichkeiten und kulturelles Erbe im Mittelalter",
    caption: "Landwirtschaft, Lehnswesen und aufblühende Städte prägten Alltag und Kultur über tausend Jahre hinweg.",
    parts: [
      { short: "Lehnswesen", tag: "Herrschaft", detail: "Persönliche Treuebindung zwischen Lehnsherr und Vasall sicherte Militärdienst und Verwaltung ohne Geldwirtschaft." },
      { short: "Bauern & Grundherrschaft", tag: "Land", detail: "Der Großteil der Bevölkerung lebte auf dem Land, leistete Abgaben und Frondienste und erhielt dafür Schutz." },
      { short: "Mittelalterliche Stadt", tag: "Stadt", detail: "Marktrecht, Zünfte und Stadtrat schufen eigene Freiheitsräume („Stadtluft macht frei“), z. B. in Regensburg oder Nürnberg." },
      { short: "Kultur & Gegenwart", tag: "Erbe", detail: "Romanik, Gotik, Universitäten und mittelhochdeutsche Dichtung wirken in Bauwerken und Populärkultur bis heute fort." },
    ],
  },

  // LB 2.4 · Beginn der Neuzeit bis Westfälischer Friede
  "renaissance-reformation-frieden": {
    kind: "timeline",
    title: "Vom neuen Menschenbild zum Westfälischen Frieden",
    caption: "Humanismus, Buchdruck und Reformation veränderten Religion, Wissen und politische Ordnung Europas grundlegend.",
    parts: [
      { short: "Renaissance & Druck", tag: "ab ca. 1450", detail: "Humanismus stellt den vernunftbegabten Menschen ins Zentrum; Gutenbergs Buchdruck verbreitet Ideen in neuer Geschwindigkeit." },
      { short: "Reformation", tag: "1517", detail: "Luthers Kritik an Ablasshandel und Kirchenautorität spaltet die westliche Christenheit dauerhaft in Konfessionen." },
      { short: "Dreißigjähriger Krieg", tag: "1618–1648", detail: "Konfessioneller und machtpolitischer Konflikt verwüstet weite Teile Mitteleuropas und vernichtet ganze Landstriche." },
      { short: "Westfälischer Friede", tag: "1648", detail: "Anerkennung von drei Konfessionen im Reich, Stärkung der Landesherren und Prinzip souveräner Staaten in Europa." },
    ],
  },
  "europa-und-die-welt-fruehe-neuzeit": {
    kind: "hub",
    title: "Europa und die Welt in der Frühen Neuzeit",
    caption: "Überseeische Expansion und Begegnung mit dem Osmanischen Reich schufen globale Verflechtungen mit tiefen Folgen.",
    center: "Kulturkontakt",
    parts: [
      { short: "Motive der Expansion", detail: "Suche nach neuen Seewegen nach Asien, Handelsgewinn, Edelmetalle, Machtrivalität und christliche Mission." },
      { short: "Koloniale Gewalt", detail: "Eroberung indigener Reiche in Amerika, eingeschleppte Krankheiten, Ausbeutung und Beginn des transatlantischen Sklavenhandels." },
      { short: "Osmanisches Reich", detail: "Südosteuropa und Mittelmeer als Raum von militärischer Rivalität, Diplomatie, Handel und kulturellem Austausch." },
      { short: "Langzeitfolgen", detail: "Globale Handelsströme (Columbian Exchange), neue Kulturpflanzen sowie wirtschaftliche und kulturelle Ungleichgewichte bis heute." },
    ],
  },

  // LB 2.5 · Aufklärung und napoleonisches Zeitalter
  "aufklaerung-franzoesische-revolution": {
    kind: "flow",
    title: "Aufklärung, Revolution und bürgerliche Öffentlichkeit",
    caption: "Staatsphilosophische Ideen trafen 1789 auf eine tiefe Krise des Absolutismus und formten moderne Grundrechte.",
    parts: [
      { short: "Aufklärung", tag: "Ideen", detail: "Vernunft, Menschenrechte, Gesellschaftsvertrag (Locke, Rousseau) und Gewaltenteilung (Montesquieu) hinterfragen Geburtsprivilegien." },
      { short: "Öffentlichkeit", tag: "Kultur", detail: "Zeitschriften, Verlage, Lesegesellschaften, Kaffeehäuser und Theater schaffen eine kritische bürgerliche Öffentlichkeit." },
      { short: "Multikausalität 1789", tag: "Krise", detail: "Staatsbankrott, Missernten, Steuerlast des Dritten Standes und Reformblockade lösen den politischen Umbruch aus." },
      { short: "Werte & Gefährdung", tag: "Erbe", detail: "Die Erklärung der Menschen- und Bürgerrechte (1789) begründet Freiheit und Rechtsgleichheit; Terror 1793/94 zeigt ihre Gefährdung." },
    ],
  },
  "napoleon-und-montgelas-bayern": {
    kind: "timeline",
    title: "Weltpolitik verändert Bayern: Napoleon und Montgelas",
    caption: "Die Neuordnung Europas unter Napoleon beendete das Alte Reich und machte Bayern zum modernen Flächenstaat.",
    parts: [
      { short: "Säkularisation", tag: "1802/03", detail: "Reichsdeputationshauptschluss hebt geistliche Fürstentümer und Reichsstädte auf; Bayern gewinnt Franken und Schwaben." },
      { short: "Königreich & Ende HRR", tag: "1806", detail: "Bayern wird am 1. Januar 1806 Königreich, tritt im Juli dem Rheinbund bei; Kaiser Franz II. legt die Krone des Heiligen Römischen Reiches nieder." },
      { short: "Reformen Montgelas’", tag: "1799–1817", detail: "Zentrale Verwaltung, Gleichheit vor dem Gesetz, Religionsfreiheit, allgemeines Schulwesen, Abschaffung der Leibeigenschaft." },
      { short: "Verfassungen", tag: "1808 / 1818", detail: "Die Konstitution von 1808 und die Verfassung von 1818 verankern Grundrechte und Ständeversammlung im modernen Bayern." },
    ],
  },

  // LB 2.6 · 19. Jahrhundert
  "neunzehntes-jahrhundert-herrschaft": {
    kind: "compare",
    title: "Herrschaftsmodelle und Leitideen im 19. Jahrhundert",
    caption: "Monarchische Legitimation traf auf Liberalismus, Demokratie und Nationalismus – zwischen Reform und Revolution.",
    leftTitle: "Monarchische Ordnung",
    rightTitle: "Aufbruch & Leitideen",
    parts: [
      { short: "Gottesgnadentum", detail: "Konservative Kräfte und der Wiener Kongress (1815) stützten Herrschaft auf Dynastie und fürstliche Souveränität." },
      { short: "Konstitutionelle Monarchie", detail: "Verfassungen (wie Bayern 1818 oder das Kaiserreich 1871) banden den Monarchen an Recht, beließen ihm aber zentrale Macht." },
      { short: "Liberalismus & 1848", detail: "Bürger forderten Grundrechte, Pressefreiheit, Parlament und Nationalstaat (Hambacher Fest 1832, Paulskirche 1848/49)." },
      { short: "Parlamentarisierung", detail: "Die Bindung der Regierung an Parlamentsmehrheiten setzte sich in Deutschland erst spät durch und prägt Europa heute." },
    ],
  },
  "neunzehntes-jahrhundert-wandel-kultur": {
    kind: "pillars",
    title: "Industrieller Wandel, Soziale Frage und Kultur",
    caption: "Fabrikarbeit, Urbanisierung und politische Kämpfe veränderten Gesellschaft und Kunst tiefgreifend.",
    parts: [
      { short: "Industrialisierung", tag: "Wirtschaft", detail: "Dampfmaschine, Eisenbahn und Fabriken steigerten Produktivität, verdrängten aber traditionelles Handwerk." },
      { short: "Soziale Frage", tag: "Gesellschaft", detail: "Lohnabhängigkeit, Wohnungsnot und Kinderarbeit führten zu Arbeiterbewegung, Gewerkschaften und Bismarcks Sozialgesetzen." },
      { short: "Emanzipation", tag: "Teilhabe", detail: "Bürgerliche und proletarische Frauenbewegung, jüdische Gleichberechtigung und Parteien forderten politische Rechte." },
      { short: "Kulturströmungen", tag: "Kultur", detail: "Klassizismus (z. B. München), Romantik, Biedermeier und Historismus spiegelten politische Hoffnungen und Rückzug wider." },
    ],
  },

  // LB 2.7 · Längsschnitt durch die Epochen
  "laengsschnitt-herrschaft": {
    kind: "timeline",
    title: "Längsschnitt: Womit wird Herrschaft begründet?",
    caption: "Von der antiken Bürgerversammlung bis zum Grundgesetz wandelte sich die Quelle politischer Legitimität grundlegend.",
    parts: [
      { short: "Antike Polis & Rom", tag: "Antike", detail: "In Athen entscheidet die Versammlung der Vollbürger; in Rom verbindet die Republik Senat und Volk, der Prinzipat stützt sich auf Macht und Schutz." },
      { short: "Gottesgnadentum", tag: "Mittelalter", detail: "Könige und Kaiser begründen Herrschaft sakral und durch persönliche Lehnstreue im Spannungsfeld mit dem Papsttum." },
      { short: "Volkssouveränität", tag: "Aufklärung", detail: "Gesellschaftsvertrag, Menschenrechte und Gewaltenteilung ersetzen Geburtsrecht durch Zustimmung der Regierten." },
      { short: "Verfassungsstaat", tag: "Gegenwart", detail: "Art. 20 GG bindet alle Staatsgewalt an freie Wahlen, Grundrechte, Gewaltenteilung und unabhängige Gerichte." },
    ],
  },
  "laengsschnitt-individuum-gesellschaft": {
    kind: "timeline",
    title: "Längsschnitt: Individuum und Gesellschaft im Wandel",
    caption: "Wie frei eine Person entscheiden darf, hängt stark von rechtlicher Ordnung, Geschlechterrollen und sozialer Einbindung ab.",
    parts: [
      { short: "Antike Bindung", tag: "Antike", detail: "Zugehörigkeit zu Polis oder Familia bestimmte Status; Frauen und Sklaven hatten eng begrenzte Rechtsräume." },
      { short: "Ständeordnung", tag: "Mittelalter", detail: "Geburt, Zunft, Dorfgemeinschaft und Kirche gaben Sicherheit, ließen aber wenig individuelle Mobilität." },
      { short: "Bürgerliche Freiheit", tag: "Neuzeit / 19. Jh.", detail: "Aufklärung und Emanzipationsbewegungen kämpften für persönliche Freiheitsrechte, Bildung und Gleichberechtigung." },
      { short: "Selbstbestimmung", tag: "Gegenwart", detail: "Menschenwürde und Gleichberechtigung schützen individuelle Lebensentwürfe im Ausgleich mit gesellschaftlicher Verantwortung." },
    ],
  },
  "laengsschnitt-kultur": {
    kind: "timeline",
    title: "Längsschnitt: Kulturelle Leistungen im historischen Kontext",
    caption: "Architektur, Literatur, Musik und Kunst drücken politische Ordnungen, Weltbilder und gesellschaftliche Konflikte aus.",
    parts: [
      { short: "Antikes Maß", tag: "Antike", detail: "Theater in Athen und Monumentalbauten in Rom stifteten politischen Zusammenhalt und repräsentierten Macht." },
      { short: "Sakrale Ordnung", tag: "Mittelalter", detail: "Romanische und gotische Kathedralen sowie höfische Dichtung verbanden Glauben, Herrschaft und Handwerkskunst." },
      { short: "Bürgerliche Kultur", tag: "Neuzeit / 19. Jh.", detail: "Buchdruck, Aufklärungstheater, Romantik und Historismus machten Kultur zum Raum öffentlicher Debatte und Identität." },
      { short: "Kultur heute", tag: "Gegenwart", detail: "Historische Formen leben in Architektur, Film, Musik und Erinnerungskultur fort – geschützt durch die Kunstfreiheit." },
    ],
  },

  // LB 3.1 · Lebenswirklichkeiten im Nahen Osten
  "nahost-wurzeln-weichenstellungen": {
    kind: "timeline",
    title: "Historische Weichenstellungen im Nahen Osten bis 1947",
    caption: "Widersprüchliche Zusagen der Großmächte und nationale Bewegungen prägten den Konflikt schon vor 1948.",
    parts: [
      { short: "Zionismus & Panarabismus", tag: "spätes 19. Jh.", detail: "Antisemitismus in Europa lässt den politischen Zionismus entstehen; zugleich wächst im Osmanischen Reich arabischer Nationalismus." },
      { short: "Sykes-Picot", tag: "1916", detail: "Großbritannien und Frankreich teilen im Geheimabkommen künftige Interessensphären im Nahen Osten auf." },
      { short: "Balfour-Deklaration", tag: "1917", detail: "Großbritannien unterstützt eine „nationale Heimstätte für das jüdische Volk“ in Palästina bei Wahrung der Rechte anderer Gruppen." },
      { short: "Britisches Mandat", tag: "1922–1947", detail: "Zuwanderung, Bodenkonflikte, Verfolgung in Europa und Gewalt zwischen jüdischer und arabischer Bevölkerung überfordern die Mandatsmacht." },
    ],
  },
  "nahost-staatsgruendung-kriege": {
    kind: "timeline",
    title: "Staatsgründung Israels und zentrale Kriege",
    caption: "Seit 1948 veränderten Kriege, Fluchtbewegungen und Besatzung Grenzen und Lebenswirklichkeiten dauerhaft.",
    parts: [
      { short: "Teilungsplan & 1948", tag: "1947 / 1948", detail: "UN-Resolution 181 schlägt zwei Staaten vor; Staatsgründung Israels am 14. Mai 1948, Krieg mit Nachbarstaaten, Flucht und Vertreibung (Nakba)." },
      { short: "Sechstagekrieg", tag: "Juni 1967", detail: "Israel erobert Westjordanland, Ost-Jerusalem, Gazastreifen, Sinai und Golanhöhen; Beginn der Besatzung palästinensischer Gebiete (Sinai 1979 zurückgegeben)." },
      { short: "Jom-Kippur-Krieg", tag: "Oktober 1973", detail: "Ägypten und Syrien greifen an; schwerer Schock führt später zu Verhandlungen zwischen Israel und Ägypten." },
      { short: "Camp David", tag: "1978 / 1979", detail: "Erster Friedensvertrag zwischen Israel und einem arabischen Staat (Ägypten) gegen Rückgabe der Sinai-Halbinsel." },
    ],
  },
  "nahost-narrative-lebensbedingungen": {
    kind: "compare",
    title: "Gegensätzliche Narrative und Lebenswirklichkeiten",
    caption: "Dasselbe Datum wird in israelischer und palästinensischer Erinnerung völlig anders gedeutet. Quellenkritik macht das sichtbar.",
    leftTitle: "Jüdisch-israelisches Narrativ",
    rightTitle: "Palästinensisches Narrativ",
    parts: [
      { short: "1948 als Überleben", detail: "Staatsgründung nach jahrhundertelanger Verfolgung und Schoa; „Unabhängigkeitskrieg“ zur Sicherung eines Schutzraums." },
      { short: "Sicherheit & Existenz", detail: "Fokus auf Anerkennung des Existenzrechts, Schutz vor Terror und Raketen sowie historische Bindung an das Land." },
      { short: "1948 als Nakba", detail: "Flucht und Vertreibung von über 700 000 Palästinenserinnen und Palästinensern als „Katastrophe“ und Verlust der Heimat." },
      { short: "Selbstbestimmung", detail: "Fokus auf Ende der Besatzung, Bewegungsfreiheit im Alltag, Siedlungsbau im Westjordanland und eigenen souveränen Staat." },
    ],
  },
  "nahost-internationale-dimension": {
    kind: "hub",
    title: "Internationale Akteure und Interessen im Nahen Osten",
    caption: "Der Konflikt wirkt weit über die Region hinaus, weil Großmächte, Regionalstaaten und internationale Organisationen beteiligt sind.",
    center: "Nahostkonflikt",
    parts: [
      { short: "USA & Westen", detail: "Enges Sicherheitsbündnis der USA mit Israel, Vermittlungsversuche sowie strategische Interessen an Stabilität und Seewegen." },
      { short: "UN & Europa", detail: "UN-Resolutionen (z. B. 181, 242), Hilfswerke, europäische Diplomatie und Eintreten für Völkerrecht und Zweistaatenlösung." },
      { short: "Arabische Staaten", detail: "Von Konfrontation (1948–1973) über Friedensverträge (Ägypten, Jordanien) bis zu Normalisierungsabkommen und innenpolitischem Druck." },
      { short: "Iran & Großmächte", detail: "Iran unterstützt militante Gruppen gegen Israel; Russland und China suchen eigenen diplomatischen und wirtschaftlichen Einfluss." },
    ],
  },
  "nahost-friedensprozess-radikalisierung": {
    kind: "flow",
    title: "Chancen und Gefährdungen im Friedensprozess seit 1993",
    caption: "Abkommen schufen Vertrauen, doch Gewalt, Siedlungsausbau und Radikalisierung blockierten dauerhafte Lösungen.",
    parts: [
      { short: "Oslo-Abkommen", tag: "1993 / 1995", detail: "Gegenseitige Anerkennung von Israel und PLO, Einrichtung der Palästinensischen Autonomiebehörde und Stufenplan." },
      { short: "Gegner & Gewalt", tag: "1995–2005", detail: "Ermordung Jitzchak Rabins, Anschläge von Hamas und anderen Extremisten sowie Zweite Intifada zerstören gegenseitiges Vertrauen." },
      { short: "Verhandlungsstopp", tag: "ab 2000", detail: "Scheitern in Camp David (2000), Spaltung zwischen Fatah (Westjordanland) und Hamas (Gaza) sowie wachsender Siedlungsbau." },
      { short: "Radikalisierung", tag: "Gefahr", detail: "Der Terrorangriff der Hamas am 7. Oktober 2023 und der folgende Gaza-Krieg zeigen, wie Extremismus zivile Perspektiven zerstört." },
    ],
  },

  // LB 3.2 · Weltpolitische Dynamik als Bestimmungsfaktor für die Lebenswirklichkeit
  "weltregionen-analysekompass": {
    kind: "hub",
    title: "Fünf Analysefragen für jede Weltregion",
    caption: "Mit denselben fünf Dimensionen kannst du jede der sechs Wahlregionen systematisch untersuchen und vergleichen.",
    center: "Weltregion",
    parts: [
      { short: "Historische Wurzeln", detail: "Welche Prägungen durch Staatsbildung, Kolonialismus, Grenzen oder Systemumbrüche wirken bis heute fort?" },
      { short: "Machtverteilung", detail: "Welche Staaten, Bündnisse oder nichtstaatlichen Akteure bestimmen die Spielräume innerhalb der Region?" },
      { short: "Soziales & Wirtschaft", detail: "Wie beeinflussen Wachstum, Rohstoffe, Demografie und Ungleichheit den Alltag verschiedener Gruppen?" },
      { short: "Perspektiven & Zukunft", detail: "Wie bewerten Akteure vor Ort Herausforderungen, und welche Folgen haben Entscheidungen für die Weltgemeinschaft?" },
    ],
  },
  "weltregion-nordamerika": {
    kind: "pillars",
    title: "USA und Nordamerika im weltpolitischen Wandel",
    caption: "Außenpolitische Leitbilder, innerer Wandel und globale Verflechtung bestimmen die Rolle Nordamerikas.",
    parts: [
      { short: "Außenpolitik", tag: "Konzepte", detail: "Spannungsfeld zwischen Internationalismus (Bündnisse, NATO) und Isolationismus bzw. „America First“." },
      { short: "Nachbarn", tag: "Kontinent", detail: "Enge wirtschaftliche Verflechtung mit Kanada und Mexiko (USMCA), zugleich Konflikte um Migration und Zölle." },
      { short: "Demografie", tag: "Gesellschaft", detail: "Wandel zu einer vielfältigeren Bevölkerung („Minderheiten in der Mehrheit“) und starke politische Polarisierung." },
      { short: "Weltmachtrolle", tag: "Global", detail: "Nach 1991 führende Supermacht, heute im strategischen Wettbewerb mit China sowie in Klima- und Handelsfragen." },
    ],
  },
  "weltregion-lateinamerika": {
    kind: "pillars",
    title: "Lateinamerika zwischen Ressourcen, Geschichte und Urbanisierung",
    caption: "Koloniales Erbe, Diktaturaufarbeitung und ungleiche Entwicklung prägen die Staaten Süd- und Mittelamerikas.",
    parts: [
      { short: "Indigene & Kolonie", tag: "Geschichte", detail: "Koloniale Landverteilung und Ausgrenzung indigener Gruppen wirken bis in heutige Rechts- und Landkonflikte fort." },
      { short: "Demokratie & Erbe", tag: "Politik", detail: "Aufarbeitung von Militärdiktaturen des 20. Jahrhunderts und wechselvolle Beziehungen zur Regionalmacht USA." },
      { short: "Ressourcen & Umwelt", tag: "Ökologie", detail: "Rohstoffexporte (Lithium, Öl, Soja) bringen Devisen, verschärfen aber Konflikte um Regenwald und indigene Gebiete." },
      { short: "Megacitys", tag: "Alltag", detail: "Metropolen wie Mexiko-Stadt oder São Paulo bieten Bildung und Arbeit, kämpfen aber mit sozialer Spaltung und Infrastruktur." },
    ],
  },
  "weltregion-osteuropa": {
    kind: "timeline",
    title: "Osteuropa: Transformation, Integration und neue Konflikte",
    caption: "Nach 1989 wählten osteuropäische Staaten sehr unterschiedliche Wege zwischen Demokratisierung, EU-Beitritt und Autoritarismus.",
    parts: [
      { short: "Umbruch", tag: "1989–1991", detail: "Ende der kommunistischen Einparteienherrschaft und Zerfall der Sowjetunion schaffen souveräne Staaten." },
      { short: "Transformation", tag: "1990er", detail: "Übergang zur Marktwirtschaft und Rechtsstaatlichkeit gelingt ungleich – mit Chancen, aber auch sozialer Verunsicherung." },
      { short: "EU & NATO", tag: "1999 / 2004", detail: "NATO- und EU-Osterweiterung verankern Staaten wie Polen und das Baltikum sicherheitspolitisch und wirtschaftlich im Westen." },
      { short: "Sicherheitskrise", tag: "seit 2014 / 2022", detail: "Russlands Annexion der Krim (2014) und der Angriffskrieg gegen die Ukraine (2022) verändern die europäische Sicherheitsordnung." },
    ],
  },
  "weltregion-arabische-welt": {
    kind: "hub",
    title: "Arabische Welt: Vielfalt, Spannungen und globale Rolle",
    caption: "Zwischen Nordafrika und dem Persischen Golf bestehen sehr unterschiedliche Staatsformen, Wirtschaftsmodelle und Konfliktlagen.",
    center: "Arabische Welt",
    parts: [
      { short: "Staaten & Systeme", detail: "Grenzziehungen nach dem Ersten Weltkrieg; heute nebeneinander Monarchien (z. B. Golfstaaten) und autoritäre Republiken." },
      { short: "Machtverteilung", detail: "Rivalitäten um regionalen Einfluss (z. B. Golfstaaten, Ägypten, Iran als nichtarabischer Akteur) und Stellvertreterkonflikte." },
      { short: "Demografie & Arbeit", detail: "Sehr junge Bevölkerung trifft auf hohe Jugendarbeitslosigkeit und den Umbau rohstoffabhängiger Volkswirtschaften." },
      { short: "Globale Bedeutung", detail: "Energieexporte, strategische Seewege (Sueskanal, Straße von Hormus) sowie Auswirkungen von Flucht und Klimastress." },
    ],
  },
  "weltregion-afrika": {
    kind: "flow",
    title: "Afrika: Von vorkolonialen Reichen zu globalen Zukunftsfragen",
    caption: "Ein Kontinent mit 54 Staaten lässt sich nicht pauschal bewerten. Historische Brüche und heutige Dynamiken gehören zusammen.",
    parts: [
      { short: "Vorkolonial & Kolonie", tag: "01", detail: "Vielfältige vorkoloniale Reiche wurden im Imperialismus durch willkürliche Grenzen und Rohstoffausbeutung überformt." },
      { short: "Unabhängigkeit", tag: "02", detail: "Dekolonisierung seit den 1950er-Jahren brachte souveräne Staaten, aber oft schwache Institutionen und Kalter-Krieg-Einflüsse." },
      { short: "Staat & Migration", tag: "03", detail: "Neben stabilen Demokratien und Wachstumszentren stehen fragile Staaten; der Großteil der Migration findet innerhalb Afrikas statt." },
      { short: "Kooperation", tag: "04", detail: "Debatte über wirksame Entwicklungszusammenarbeit, fairen Handel, Klimafolgen und wachsende junge Arbeitsmärkte." },
    ],
  },
  "weltregion-asien-pazifik": {
    kind: "pillars",
    title: "Asien und der pazifische Raum im 21. Jahrhundert",
    caption: "Wirtschaftlicher Aufstieg, technologische Dynamik und sicherheitspolitische Rivalitäten prägen den Indopazifik.",
    parts: [
      { short: "Historischer Wandel", tag: "Wurzeln", detail: "Koloniale Erfahrungen, Dekolonisierung und nach 1945 staatlich gelenkte Industrialisierung veränderten die Region." },
      { short: "Tigerstaaten & China", tag: "Wirtschaft", detail: "Südkorea, Taiwan, Singapur und Hongkong wuchsen exportorientiert; China und Indien wurden globale Wirtschaftsschwergewichte." },
      { short: "Disparitäten", tag: "Gesellschaft", detail: "Rasante Armutsreduktion steht neben sozialer Ungleichheit, Umweltbelastung und demografischer Alterung in Ostasien." },
      { short: "Macht & Sicherheit", tag: "Pazifik", detail: "Wettbewerb zwischen China und den USA, Seehandelswege und die Rolle von ASEAN, Japan, Indien und Australien." },
    ],
  },
};

function wrapLines(text: string, max = 18): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if (cur.length + 1 + w.length <= max) cur += ` ${w}`;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 2);
}

function svgText(x: number, y: number, text: string, cls: string, max = 18): string {
  const lines = wrapLines(text, max);
  const startY = lines.length === 2 ? y - 7 : y;
  return `<text class="${cls}" x="${x}" y="${startY}" text-anchor="middle">${lines
    .map((line, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : 16}">${esc(line)}</tspan>`)
    .join("")}</text>`;
}

function wrapPart(index: number, active: number, label: string, body: string): string {
  const pressed = index === active;
  return `<g class="svg-part${pressed ? " is-active" : ""}" data-part="${index}" tabindex="0" role="button" aria-label="${esc(label)}" aria-pressed="${pressed}">${body}</g>`;
}

function renderFlowSvg(spec: VisualSpec, active: number): string {
  const xs = [20, 195, 370, 545];
  const arrows = [175, 350, 525]
    .map(
      (x) =>
        `<path class="svg-arrow" d="M${x} 126h14m-5-5 5 5-5 5" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    )
    .join("");
  const nodes = spec.parts
    .map((part, i) => {
      const x = xs[i];
      const tag = part.tag ?? `0${i + 1}`;
      const pw = Math.max(56, Math.min(128, Math.round(tag.length * 7.6 + 20)));
      const px = Math.round(x + 76 - pw / 2);
      return wrapPart(
        i,
        active,
        part.short,
        `<rect class="svg-card" x="${x}" y="60" width="152" height="132" rx="14"/>
         <rect class="svg-pill" x="${px}" y="76" width="${pw}" height="22" rx="11"/>
         <text class="svg-pill-text" x="${x + 76}" y="91" text-anchor="middle">${esc(tag)}</text>
         ${svgText(x + 76, 134, part.short, "svg-node-label", 16)}`,
      );
    })
    .join("");
  return `<svg class="lesson-svg" viewBox="0 0 720 240" role="group" aria-label="${esc(spec.title)}">
    <line class="svg-axis" x1="40" y1="126" x2="680" y2="126"/>
    ${arrows}${nodes}
  </svg>`;
}

function renderCompareSvg(spec: VisualSpec, active: number): string {
  const left = spec.leftTitle ?? "Perspektive A";
  const right = spec.rightTitle ?? "Perspektive B";
  const coords = [
    { x: 24, y: 66 },
    { x: 24, y: 152 },
    { x: 392, y: 66 },
    { x: 392, y: 152 },
  ];
  const nodes = spec.parts
    .map((part, i) => {
      const { x, y } = coords[i];
      const side = i < 2 ? "left" : "right";
      return wrapPart(
        i,
        active,
        part.short,
        `<rect class="svg-card svg-card-${side}" x="${x}" y="${y}" width="304" height="72" rx="12"/>
         ${svgText(x + 152, y + 40, part.short, "svg-node-label", 28)}`,
      );
    })
    .join("");
  return `<svg class="lesson-svg" viewBox="0 0 720 245" role="group" aria-label="${esc(spec.title)}">
    <rect class="svg-lane-bg" x="14" y="16" width="324" height="218" rx="16"/>
    <rect class="svg-lane-bg svg-lane-alt" x="382" y="16" width="324" height="218" rx="16"/>
    <text class="svg-lane-title" x="176" y="45" text-anchor="middle">${esc(left)}</text>
    <text class="svg-lane-title" x="544" y="45" text-anchor="middle">${esc(right)}</text>
    <line class="svg-divider" x1="360" y1="30" x2="360" y2="224" stroke-dasharray="5 5"/>
    <circle class="svg-center-badge" cx="360" cy="128" r="17"/>
    <text class="svg-pill-text" x="360" y="132" text-anchor="middle">vs.</text>
    ${nodes}
  </svg>`;
}

function renderTimelineSvg(spec: VisualSpec, active: number): string {
  const xs = [95, 272, 448, 625];
  const nodes = spec.parts
    .map((part, i) => {
      const cx = xs[i];
      const top = i % 2 === 0;
      const boxY = top ? 22 : 148;
      const lineY1 = top ? 102 : 134;
      const lineY2 = top ? 124 : 148;
      return wrapPart(
        i,
        active,
        `${part.tag ?? ""} ${part.short}`.trim(),
        `<line class="svg-stem" x1="${cx}" y1="${lineY1}" x2="${cx}" y2="${lineY2}"/>
         <circle class="svg-dot" cx="${cx}" cy="126" r="8"/>
         <rect class="svg-card" x="${cx - 82}" y="${boxY}" width="164" height="80" rx="12"/>
         <text class="svg-tag-text" x="${cx}" y="${boxY + 23}" text-anchor="middle">${esc(part.tag ?? "")}</text>
         ${svgText(cx, boxY + 51, part.short, "svg-node-label", 18)}`,
      );
    })
    .join("");
  return `<svg class="lesson-svg" viewBox="0 0 720 250" role="group" aria-label="${esc(spec.title)}">
    <line class="svg-axis-strong" x1="32" y1="126" x2="684" y2="126"/>
    <path class="svg-arrow" d="M676 119 688 126 676 133" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${nodes}
  </svg>`;
}

function renderHubSvg(spec: VisualSpec, active: number): string {
  const boxes = [
    { x: 22, y: 24, lx: 222, ly: 66 },
    { x: 498, y: 24, lx: 498, ly: 66 },
    { x: 22, y: 152, lx: 222, ly: 194 },
    { x: 498, y: 152, lx: 498, ly: 194 },
  ];
  const spokes = boxes
    .map((b) => `<line class="svg-spoke" x1="360" y1="125" x2="${b.lx}" y2="${b.ly}"/>`)
    .join("");
  const nodes = spec.parts
    .map((part, i) => {
      const b = boxes[i];
      return wrapPart(
        i,
        active,
        part.short,
        `<rect class="svg-card" x="${b.x}" y="${b.y}" width="200" height="74" rx="14"/>
         ${svgText(b.x + 100, b.y + 42, part.short, "svg-node-label", 20)}`,
      );
    })
    .join("");
  return `<svg class="lesson-svg" viewBox="0 0 720 250" role="group" aria-label="${esc(spec.title)}">
    ${spokes}
    <ellipse class="svg-hub-core" cx="360" cy="125" rx="92" ry="44"/>
    ${svgText(360, 129, spec.center ?? "Kern", "svg-hub-label", 16)}
    ${nodes}
  </svg>`;
}

function renderPillarsSvg(spec: VisualSpec, active: number): string {
  const xs = [24, 198, 372, 546];
  const heights = [148, 162, 154, 168];
  const nodes = spec.parts
    .map((part, i) => {
      const x = xs[i];
      const h = heights[i];
      const y = 206 - h;
      return wrapPart(
        i,
        active,
        part.short,
        `<rect class="svg-card" x="${x}" y="${y}" width="150" height="${h}" rx="12"/>
         <rect class="svg-pill" x="${x + 25}" y="${y + 16}" width="100" height="22" rx="11"/>
         <text class="svg-pill-text" x="${x + 75}" y="${y + 31}" text-anchor="middle">${esc(part.tag ?? "")}</text>
         ${svgText(x + 75, y + 86, part.short, "svg-node-label", 16)}`,
      );
    })
    .join("");
  return `<svg class="lesson-svg" viewBox="0 0 720 245" role="group" aria-label="${esc(spec.title)}">
    <rect class="svg-base" x="18" y="210" width="684" height="18" rx="9"/>
    ${nodes}
  </svg>`;
}

function renderSvgByKind(spec: VisualSpec, active: number): string {
  switch (spec.kind) {
    case "flow":
      return renderFlowSvg(spec, active);
    case "compare":
      return renderCompareSvg(spec, active);
    case "timeline":
      return renderTimelineSvg(spec, active);
    case "hub":
      return renderHubSvg(spec, active);
    case "pillars":
      return renderPillarsSvg(spec, active);
  }
}

export function fmtDe(value: number, digits = 2): string {
  return value.toFixed(digits).replace(".", ",").replace("-", "−");
}

/** Pure model 1 (LB 1): Truncated y-axis distortion for fixed 48 % vs. 52 % data. */
export function scaleDistortionMetrics(baseline: number): {
  baseline: number;
  valA: number;
  valB: number;
  trueRatio: number;
  visualRatio: number;
  heightA: number;
  heightB: number;
  assessment: string;
} {
  const safe = Math.max(0, Math.min(45, Math.round(baseline)));
  const valA = 48;
  const valB = 52;
  const span = 60 - safe;
  const heightA = ((valA - safe) / span) * 140;
  const heightB = ((valB - safe) / span) * 140;
  const trueRatio = valB / valA;
  const visualRatio = (valB - safe) / (valA - safe);
  const assessment =
    safe === 0
      ? "Maßstäblich ab 0 %: Der Unterschied von 4 Prozentpunkten erscheint realistisch klein."
      : safe < 30
        ? "Leicht abgeschnittene Achse: Der Vorsprung wirkt schon merklich größer als im Original."
        : "Stark verzerrte Achse: Derselbe 4-Prozentpunkte-Abstand wirkt dramatisch überhöht.";
  return { baseline: safe, valA, valB, trueRatio, visualRatio, heightA, heightB, assessment };
}

export function renderScaleSvg(baseline: number): string {
  const m = scaleDistortionMetrics(baseline);
  const yBase = 176;
  const yTop = 36;
  const barAY = yBase - m.heightA;
  const barBY = yBase - m.heightB;
  const midVal = Math.round((m.baseline + 60) / 2);
  return `<svg class="model-svg" viewBox="0 0 560 220" role="img" aria-label="Balkendiagramm mit y-Achsenstart bei ${m.baseline} Prozent">
      <line class="svg-axis" x1="76" y1="${yTop}" x2="500" y2="${yTop}" stroke-dasharray="3 4"/>
      <line class="svg-axis" x1="76" y1="${(yTop + yBase) / 2}" x2="500" y2="${(yTop + yBase) / 2}" stroke-dasharray="3 4"/>
      <line class="svg-axis-strong" x1="76" y1="${yTop - 8}" x2="76" y2="${yBase}"/>
      <line class="svg-axis-strong" x1="76" y1="${yBase}" x2="500" y2="${yBase}"/>
      <text class="svg-small" x="66" y="${yTop + 4}" text-anchor="end">60 %</text>
      <text class="svg-small" x="66" y="${(yTop + yBase) / 2 + 4}" text-anchor="end">${midVal} %</text>
      <text class="svg-small" x="66" y="${yBase + 4}" text-anchor="end">${m.baseline} %</text>
      <rect class="svg-bar-a" x="150" y="${barAY.toFixed(1)}" width="92" height="${m.heightA.toFixed(1)}" rx="6"/>
      <rect class="svg-bar-b" x="318" y="${barBY.toFixed(1)}" width="92" height="${m.heightB.toFixed(1)}" rx="6"/>
      <text class="svg-bar-val" x="196" y="${(barAY - 8).toFixed(1)}" text-anchor="middle">48 %</text>
      <text class="svg-bar-val" x="364" y="${(barBY - 8).toFixed(1)}" text-anchor="middle">52 %</text>
      <text class="svg-node-label" x="196" y="200" text-anchor="middle">Vorschlag A</text>
      <text class="svg-node-label" x="364" y="200" text-anchor="middle">Vorschlag B</text>
    </svg>`;
}

function renderScaleModel(baseline: number): string {
  const m = scaleDistortionMetrics(baseline);
  return `<div class="interactive-model" data-model="scale">
    <div class="model-head">
      <strong>Interaktives Labor: Achsen-Verzerrung prüfen</strong>
      <p>Beide Werte bleiben unverändert (48 % und 52 %). Verschiebe den Beginn der y-Achse und beobachte die Balkenhöhe.</p>
    </div>
    <div data-scale-chart>${renderScaleSvg(m.baseline)}</div>
    <label class="model-control">y-Achse startet bei <strong data-scale-value>${m.baseline} %</strong>
      <input type="range" min="0" max="45" step="5" value="${m.baseline}" data-scale-slider aria-label="Startwert der y-Achse in Prozent"/>
    </label>
    <p class="model-metrics" data-scale-metrics>Reales Verhältnis: <strong>${fmtDe(m.trueRatio)} : 1</strong> · Optisches Balkenverhältnis: <strong>${fmtDe(m.visualRatio)} : 1</strong></p>
    <p class="feedback" role="status" data-scale-status>${esc(m.assessment)}</p>
  </div>`;
}

/** Pure model 2 (LB 2.1): Political participation in classical Athens vs. Basic Law rules. */
export const POLIS_DATA = {
  athen: {
    title: "Klassisches Athen (ca. 450 v. Chr., historische Schätzwerte)",
    segments: [
      { label: "Vollbürger", share: 15, vote: true, cls: "svg-seg-1" },
      { label: "Frauen & Kinder", share: 35, vote: false, cls: "svg-seg-2" },
      { label: "Metöken", share: 15, vote: false, cls: "svg-seg-3" },
      { label: "Versklavte", share: 35, vote: false, cls: "svg-seg-4" },
    ],
    note: "Nach historischen Schätzungen besaßen nur rund 15 % der Gesamtbevölkerung (männliche Vollbürger) Stimmrecht in der Ekklesia. Rund 85 % blieben rechtlich ausgeschlossen.",
  },
  gg: {
    title: "Grundgesetz für die Bundesrepublik Deutschland (Art. 38 GG)",
    rules: [
      {
        heading: "Wahlberechtigt (Art. 38 Abs. 1–2 GG)",
        detail: "Alle deutschen Staatsbürgerinnen und Staatsbürger ab 18 Jahren – allgemein, unmittelbar, frei, gleich und geheim, unabhängig von Geschlecht, Herkunft oder Vermögen.",
        vote: true,
        cls: "svg-seg-1",
      },
      {
        heading: "Gesetzliche Grenzen des Wahlrechts",
        detail: "Minderjährige unter 18 Jahren sowie Einwohnerinnen und Einwohner ohne deutsche Staatsangehörigkeit (bei Bundestagswahlen; aktuelle Bevölkerungszahlen liefert das Statistische Bundesamt).",
        vote: false,
        cls: "svg-seg-3",
      },
    ],
    note: "Art. 38 GG regelt Wahlgrundsätze und das Wahlalter ab 18 Jahren ohne Ausgrenzung nach Geschlecht oder Vermögen; das Wahlrecht bleibt jedoch an Staatsangehörigkeit und Volljährigkeit gebunden.",
  },
} as const;

function renderPolisModel(mode: "athen" | "gg"): string {
  let svgMarkup: string;
  let legend: string;
  let note: string;
  if (mode === "athen") {
    const data = POLIS_DATA.athen;
    let x = 30;
    const totalW = 500;
    const bars = data.segments
      .map((seg) => {
        const w = (seg.share / 100) * totalW;
        const mid = x + w / 2;
        const rect = `<rect class="${seg.cls}" x="${x.toFixed(1)}" y="56" width="${w.toFixed(1)}" height="54" rx="4"/>
          <text class="svg-seg-text ${seg.cls === "svg-seg-3" || seg.cls === "svg-seg-4" ? "svg-seg-text-ink" : ""}" x="${mid.toFixed(1)}" y="88" text-anchor="middle">${seg.share} %</text>`;
        x += w;
        return rect;
      })
      .join("");
    svgMarkup = `<svg class="model-svg" viewBox="0 0 560 140" role="img" aria-label="${esc(data.title)}">
      <text class="svg-lane-title" x="280" y="34" text-anchor="middle">${esc(data.title)}</text>
      ${bars}
    </svg>`;
    legend = data.segments
      .map(
        (seg) =>
          `<li><span class="legend-swatch ${seg.cls}"></span><strong>${esc(seg.label)}</strong> (ca. ${seg.share} %) – ${seg.vote ? "Stimmrecht" : "kein Stimmrecht"}</li>`,
      )
      .join("");
    note = data.note;
  } else {
    const data = POLIS_DATA.gg;
    svgMarkup = `<svg class="model-svg" viewBox="0 0 560 148" role="img" aria-label="${esc(data.title)}">
      <text class="svg-lane-title" x="280" y="30" text-anchor="middle">${esc(data.title)}</text>
      <rect class="svg-seg-1" x="24" y="48" width="246" height="82" rx="10"/>
      <text class="svg-seg-text" x="147" y="76" text-anchor="middle">Allgemeines Wahlrecht</text>
      <text class="svg-pill-text" x="147" y="96" text-anchor="middle">Deutsche Staatsbürger ab 18</text>
      <text class="svg-pill-text" x="147" y="114" text-anchor="middle">gleich · frei · geheim</text>
      <rect class="svg-seg-3" x="290" y="48" width="246" height="82" rx="10"/>
      <text class="svg-seg-text svg-seg-text-ink" x="413" y="76" text-anchor="middle">Gesetzliche Grenzen</text>
      <text class="svg-small" x="413" y="96" text-anchor="middle">Unter 18 Jahren (Bundestag)</text>
      <text class="svg-small" x="413" y="114" text-anchor="middle">Ohne deutsche Staatsangehörigkeit</text>
    </svg>`;
    legend = data.rules
      .map(
        (rule) =>
          `<li><span class="legend-swatch ${rule.cls}"></span><strong>${esc(rule.heading)}:</strong> ${esc(rule.detail)}</li>`,
      )
      .join("");
    note = data.note;
  }
  return `<div class="interactive-model" data-model="polis">
    <div class="model-head">
      <strong>Interaktives Modell: Wer darf mitentscheiden?</strong>
      <p>Vergleiche die politische Teilhabe in der attischen Polis mit den Wahlrechtsgrundsätzen im Grundgesetz.</p>
    </div>
    <div class="model-toggle" role="group" aria-label="Vergleichsmodell wählen">
      <button type="button" class="button ${mode === "athen" ? "accent" : "secondary"}" data-polis-mode="athen" aria-pressed="${mode === "athen"}">Athen (ca. 450 v. Chr.)</button>
      <button type="button" class="button ${mode === "gg" ? "accent" : "secondary"}" data-polis-mode="gg" aria-pressed="${mode === "gg"}">Grundgesetz (Art. 38 GG)</button>
    </div>
    ${svgMarkup}
    <ul class="model-legend">${legend}</ul>
    <p class="feedback" role="status">${esc(note)}</p>
  </div>`;
}

/** Pure model 3 (LB 3.1): Core permanent-status issues of the Oslo peace process. */
export const OSLO_ISSUES = [
  {
    label: "Grenzen und Siedlungen",
    israel: "Sichere Grenzen und Einbindung großer Siedlungsblöcke",
    palestine: "Zusammenhängender Staat in den Grenzen von 1967, Siedlungsstopp",
    bridge: "Gebietstausch im gegenseitigen Einvernehmen als möglicher Kompromiss",
  },
  {
    label: "Status von Jerusalem",
    israel: "Jerusalem als ungeteilte Hauptstadt mit Zugang zu heiligen Stätten",
    palestine: "Ost-Jerusalem als Hauptstadt eines palästinensischen Staates",
    bridge: "Geteilte Zuständigkeiten und internationale Garantien für die Altstadt",
  },
  {
    label: "Palästinensische Geflüchtete",
    israel: "Keine unbegrenzte Rückkehr in israelisches Staatsgebiet",
    palestine: "Anerkennung des Rechts auf Rückkehr oder gerechte Entschädigung",
    bridge: "Symbolische Anerkennung, Entschädigungsfonds und Rückkehr in einen palästinensischen Staat",
  },
  {
    label: "Sicherheit und Souveränität",
    israel: "Verlässlicher Schutz vor Terror und militärischer Bedrohung",
    palestine: "Volle politische Souveränität ohne militärische Besatzung",
    bridge: "Stufenweiser Rückzug, Sicherheitskooperation und internationale Überwachung",
  },
] as const;

export function osloCorridorWidth(issueIndex: number, escalation: boolean): number {
  if (issueIndex < 0) return 0;
  return escalation ? 54 : 138;
}

function renderOsloModel(issueIndex: number, escalation: boolean): string {
  const issue = OSLO_ISSUES[issueIndex];
  const corridor = osloCorridorWidth(issueIndex, escalation);
  const cx = 280;
  return `<div class="interactive-model" data-model="oslo">
    <div class="model-head">
      <strong>Interaktiver Kompass: Offene Kernfragen seit Oslo</strong>
      <p>Wähle eine der vier ungelösten Statusfragen und prüfe, wie sich Gewalt und Radikalisierung auf den Verhandlungsraum auswirken.</p>
    </div>
    <label class="model-control">Kernfrage auswählen
      <select data-oslo-issue>
        <option value="-1" ${issue ? "" : "selected"}>Bitte eine Kernfrage wählen</option>
        ${OSLO_ISSUES.map((entry, idx) => `<option value="${idx}" ${idx === issueIndex ? "selected" : ""}>${esc(entry.label)}</option>`).join("")}
      </select>
    </label>
    <label class="model-check">
      <input type="checkbox" data-oslo-escalation ${escalation ? "checked" : ""}/>
      <span>Eskalation durch Radikalisierung und Gewalt simulieren</span>
    </label>
    <svg class="model-svg" viewBox="0 0 560 155" role="img" aria-label="Verhandlungskorridor im Nahost-Friedensprozess">
      <rect class="svg-lane-bg" x="20" y="24" width="166" height="96" rx="12"/>
      <rect class="svg-lane-bg svg-lane-alt" x="374" y="24" width="166" height="96" rx="12"/>
      <text class="svg-lane-title" x="103" y="54" text-anchor="middle">Israelische Seite</text>
      <text class="svg-lane-title" x="457" y="54" text-anchor="middle">Palästinensische Seite</text>
      <text class="svg-small" x="103" y="80" text-anchor="middle">${issue ? esc(issue.label) : "Sicherheitsinteressen"}</text>
      <text class="svg-small" x="457" y="80" text-anchor="middle">${issue ? esc(issue.label) : "Selbstbestimmung"}</text>
      ${
        issue
          ? `<rect class="${escalation ? "svg-corridor-narrow" : "svg-corridor-open"}" x="${cx - corridor / 2}" y="34" width="${corridor}" height="76" rx="10"/>
             <text class="svg-pill-text" x="${cx}" y="68" text-anchor="middle">${escalation ? "Eng" : "Korridor"}</text>
             <text class="svg-small" x="${cx}" y="90" text-anchor="middle">${escalation ? "blockiert" : "Verhandlung"}</text>`
          : `<text class="svg-small" x="${cx}" y="78" text-anchor="middle">Kernfrage wählen</text>`
      }
      <text class="svg-small" x="${cx}" y="142" text-anchor="middle">${escalation ? "Gewalt und Extremismus verengen den Spielraum für Kompromisse drastisch." : "Vertrauensbildende Schritte halten einen Verhandlungskorridor offen."}</text>
    </svg>
    <div class="feedback" role="status">${
      issue
        ? `<p><strong>Israelische Position:</strong> ${esc(issue.israel)}</p><p><strong>Palästinensische Position:</strong> ${esc(issue.palestine)}</p><p><strong>Kompromissansatz:</strong> ${esc(issue.bridge)}</p>`
        : "<p>Wähle zuerst eine der vier ungelösten Oslo-Kernfragen aus.</p>"
    }</div>
  </div>`;
}

export const visualKind = (id: string): VisualKind | undefined => visuals[id]?.kind;
export const hasVisual = (id: string): boolean => id in visuals;

export function renderVisual(
  id: string,
  activePart = 0,
  modelState: ModelState = DEFAULT_MODEL_STATE,
): string {
  const spec = visuals[id];
  if (!spec) return "";
  const safePart = Math.max(0, Math.min(spec.parts.length - 1, activePart));
  const current = spec.parts[safePart];
  const titleId = `visual-title-${id}`;
  const modelHtml =
    id === "visuelle-quellen-analysieren"
      ? renderScaleModel(modelState.scaleBaseline)
      : id === "isonomie-und-erbe-griechenlands"
        ? renderPolisModel(modelState.polisMode)
        : id === "nahost-friedensprozess-radikalisierung"
          ? renderOsloModel(modelState.osloIssue, modelState.osloEscalation)
          : "";
  return `<figure class="history-visual visual-${spec.kind}" aria-labelledby="${titleId}">
    <figcaption><span>${esc(spec.caption)}</span><strong id="${titleId}">${esc(spec.title)}</strong></figcaption>
    <div class="visual-stage" role="group" aria-label="${esc(spec.title)}">
      ${renderSvgByKind(spec, safePart)}
      <div class="svg-tabs" role="tablist" aria-label="Bereiche des Schaubilds">
        ${spec.parts
          .map(
            (part, idx) =>
              `<button type="button" role="tab" class="svg-tab${idx === safePart ? " is-active" : ""}" data-part="${idx}" aria-selected="${idx === safePart}">${esc(part.short)}</button>`,
          )
          .join("")}
      </div>
      <div class="svg-detail" role="status">
        <strong>${esc(current.short)}</strong>
        <p>${esc(current.detail)}</p>
      </div>
    </div>
    ${modelHtml}
  </figure>`;
}

export interface HeroStage {
  id: StageId;
  title: string;
  subtitle: string;
  complete: number;
  total: number;
}

/** Path overview with inline SVG banner graphic and stage progress bars. */
export function renderHeroAtlas(stages: HeroStage[]): string {
  const total = stages.reduce((sum, stage) => sum + stage.total, 0);
  const complete = stages.reduce((sum, stage) => sum + Math.min(stage.complete, stage.total), 0);
  const barY = [24, 62, 100, 138];
  const svgBars = stages
    .map((stage, i) => {
      const y = barY[i];
      const pct = stage.total > 0 ? Math.min(1, stage.complete / stage.total) : 0;
      const fillW = Math.max(pct > 0 ? 10 : 0, Math.round(pct * 220));
      return `<g data-lb="${stage.id}">
        <text class="hero-svg-lbl" x="14" y="${y + 13}">${esc(`LB ${stage.id}`)}</text>
        <rect class="hero-svg-track" x="78" y="${y}" width="220" height="18" rx="9"/>
        ${fillW > 0 ? `<rect class="hero-svg-fill" x="78" y="${y}" width="${fillW}" height="18" rx="9"/>` : ""}
        <text class="hero-svg-cnt" x="312" y="${y + 13}">${stage.complete}/${stage.total}</text>
      </g>`;
    })
    .join("");
  return `<figure class="hero-atlas" role="group" aria-label="Lernpfad aus ${total} Lektionen in ${stages.length} Bereichen">
    <svg class="hero-svg" viewBox="0 0 360 176" role="img" aria-label="Fortschritt in den vier Lernbereichen">
      ${svgBars}
    </svg>
    ${stages
      .map(
        (stage) => `<div class="atlas-lane" data-lb="${stage.id}">
      <div class="atlas-lane-label"><span>Lernbereich ${stage.id}</span><strong>${esc(stage.title)}</strong><small>${esc(stage.subtitle)}</small></div>
      <div class="atlas-count">${Math.min(stage.complete, stage.total)} / ${stage.total}</div>
    </div>`,
      )
      .join("")}
    <figcaption><strong>${complete} / ${total}</strong><span>Lektionen abgeschlossen (inkl. Wahlmodule)</span></figcaption>
  </figure>`;
}
