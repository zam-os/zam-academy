// Stage 8 (Methodik & Übersetzen — Tabulārium): 5 studio lessons.
import {
	fehlerScene,
	lernenScene,
	satzanalyseScene,
	teamScene,
	technikenScene,
} from "../scenes/tabularium";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	talk,
} from "./make";

export const TABULARIUM: StudioLesson[] = [
	/* ---------- 40. l6-satzanalyse-pc-nebensaetze ---------- */
	{
		id: "l6-satzanalyse-pc-nebensaetze",
		picture: satzanalyseScene,
		finalLook: "3",
		hook: "Keine Angst vor langen Sätzen! Klick Schritt für Schritt durch den 3-Stufen-Satzknacker im Staatsarchiv.",
		found: "1. Nebensätze bis zu ihrem eigenen Verb abtrennen · 2. Hauptsatzgerüst sichern · 3. [PC]- und AcI-Klammern nach KNG abgrenzen!",
		explore: {
			kind: "beats",
			calls: [
				"Schritt 1: Nebensatz abtrennen",
				"Schritt 2: Hauptsatzgerüst zeigen",
				"Schritt 3: PC-Klammer setzen",
			],
			captions: [
				"Ein langer lateinischer Satz auf einen Blick – statt drauflos zu übersetzen, zerlegen wir ihn optisch.",
				"Schritt 1: Ein *ut*- oder *cum*-Nebensatz endet fast immer genau bei seinem eigenen konjugierten Verb (*trānsīsset*).",
				"Schritt 2: Das Hauptsatzgerüst steht frei: Subjekt *cōnsul* + Objekt *mīlitēs* + Prädikat *dūxit*.",
				"Schritt 3: Die KNG-Brücke (*cōnsul ↔ commōtus*) grenzt die PC-Klammer *[perīculō commōtus]* sauber ab!",
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Schritt 1 & 2: Nebensätze abtrennen, Hauptsatz sichern",
				look: "1",
				text: "Markiere zuerst alle Subjunktionen (*ut, nē, cum, quod, sī*) – ein eingeschobener *ut*- oder *cum*-Nebensatz endet fast immer genau bei seinem eigenen konjugierten Verb! Danach sicherst du Hauptprädikat und Subjekt.",
				chips: [
					[c("verb", "Cum … trānsīsset,", "endet beim eigenen Verb"), c("nom", "cōnsul … dūxit", "Hauptsatz")],
				],
			},
			{
				kind: "text",
				title: "Schritt 3: PC-Klammern über KNG finden",
				look: "3",
				text: "Entdeckst du ein Partizip ohne *esse*, suchst du sein KNG-Bezugswort rückwärts: In *Hostēs urbēs [ā cīvibus fortiter dēfēnsās] oppugnant* verweist *dēfēnsās* (Akk. Pl. f.) genau auf *urbēs* – alles dazwischen gehört in die PC-Klammer!",
				chips: [
					[c("acc", "urbēs", "Akk. Pl. f."), c("abl", "[ā cīvibus fortiter", "im PC"), c("acc", "dēfēnsās]", "PPP Akk. Pl. f.")],
				],
			},
			{
				kind: "text",
				title: "Auch den AcI sauber einklammern",
				look: "2",
				text: "Genauso grenzt du einen AcI nach dem Kopfverb ein – auch wenn *esse* einmal ausgelassen ist: In *Plīnius scrīpsit [Pompēiōs cinere opertōs (esse)]* passen *Pompēiōs* (Akk. Pl. m.) und *opertōs* in KNG zusammen.",
				chips: [
					[c("nom", "Plīnius scrīpsit", "Kopfverb"), c("acc", "[Pompēiōs cinere opertōs]", "AcI-Klammer")],
				],
			},
		],
		rounds: [
			mark(
				"text",
				"Die PC-Brücke im Satz finden",
				"Tippe genau das Bezugswort und das zugehörige Partizip an, die in KNG zusammenpassen.",
				[
					["Hostēs", "Nominativ Plural – passt nicht zu *dēfēnsās* (Akk. Pl. f.)."],
					["urbēs", "Treffer: Akkusativ Plural Femininum (Bezugswort!).", true],
					["ā", "Gehört in die PC-Klammer dazwischen."],
					["cīvibus", "Ablativ – Urheber in der PC-Klammer."],
					["fortiter", "Adverb in der PC-Klammer."],
					["dēfēnsās", "Treffer: PPP Akkusativ Plural Femininum passend zu *urbēs*!", true],
					["oppugnant.", "Hauptprädikat."],
				],
				"KNG-Brücke *urbēs ↔ dēfēnsās* perfekt gefunden!",
			),
			place(
				"boxes",
				"Satzbausteine sortieren",
				"Ordne jeden Baustein der Beispielperiode in die richtige Schublade.",
				[
					["ns", "Nebensatz (endet beim Verb)", "verb"],
					["hs", "Hauptsatzgerüst", "nom"],
					["kl", "[PC]- oder AcI-Klammer", "gen"],
				],
				[
					["Cum Hannibal Alpēs trānsīsset,", "ns", "Subjunktion *cum* bis zum Verb *trānsīsset*."],
					["ut urbem dēfenderent.", "ns", "Subjunktion *ut* bis zum Konjunktiv *dēfenderent*."],
					["cōnsul mīlitēs dūxit", "hs", "Subjekt + Objekt + Hauptprädikat."],
					["Plīnius scrīpsit", "hs", "Subjekt + Kopfverb des Hauptsatzes."],
					["[perīculō magnō commōtus]", "kl", "PC-Klammer zu *cōnsul*."],
					["[Pompēiōs cinere opertōs]", "kl", "AcI-Klammer nach *scrīpsit*."],
				],
				"Du zerlegst selbst lange Perioden mühelos!",
			),
			mixer(
				"Klammern sicher abgrenzen",
				"Wähle dreimal die genaue Abgrenzung.",
				["0", "1", "2", "3"],
				[
					[
						"Ein eingeschobener *ut*- oder *cum*-Nebensatz endet fast immer",
						[
							["~genau bei seinem eigenen konjugierten Verb.", "Richtig: so kannst du ihn sofort sauber abtrennen!", true],
							["~immer vor dem ersten Substantiv des Satzes.", "Subjekt und Objekte stehen innerhalb des Nebensatzes vor seinem Verb."],
						],
					],
					[
						"In *Plīnius scrīpsit Pompēiōs cinere opertōs* umfasst der AcI-Block:",
						[
							["[Pompēiōs cinere opertōs (esse)]", "Genau: *Pompēiōs* (Akk. Pl. m.) passt in KNG zu *opertōs*!", true],
							["[Plīnius scrīpsit Pompēiōs]", "*Plīnius scrīpsit* ist der Hauptsatz mit dem Kopfverb."],
						],
					],
					[
						"In *Hostēs urbēs ā cīvibus fortiter dēfēnsās oppugnant* gehört in die PC-Klammer:",
						[
							["[ā cīvibus fortiter dēfēnsās]", "Treffer: alles zwischen Bezugswort *urbēs* und Partizip *dēfēnsās*!", true],
							["[Hostēs … oppugnant]", "*Hostēs oppugnant* ist das Hauptsatzgerüst."],
						],
					],
				],
				"Jede Satzklammer sitzt!",
			),
		],
		tips: [
			"Bezugsnomen und Partizip rahmen ihre Erweiterungen wie zwei Buchstützen ein.",
			"Suche das Wort im Nominativ Singular Maskulinum, das zu *monitus* passt.",
			"In welchem Modus steht das Schlussverb *dēfenderent* nach *ut*?",
		],
		slips: [
			"Das Hauptprädikat am Satzende gehört zum Hauptsatzgerüst, nicht in die PC-Klammer.",
			"Satzzeichen des vorangehenden Absatzes gehören zu einem anderen Satz.",
		],
		extra: reqChoice(
			"p3",
			"Wo endet ein in den Hauptsatz eingeschobener *ut*- oder *cum*-Nebensatz fast immer?",
			"~Genau bei seinem eigenen konjugierten Verb",
			[
				["~Direkt hinter der Subjunktion ut oder cum", "Nach *ut* oder *cum* kommen erst noch Subjekt, Objekte und das Verb des Nebensatzes."],
				["~Erst hinter dem letzten Wort des übergeordneten Hauptsatzes", "Ein eingeschobener Nebensatz schließt schon bei seinem eigenen Verb ab."],
			],
			"Genau: Das eigene konjugierte Verb markiert fast immer das Ende des *ut*- oder *cum*-Nebensatzes.",
			"Wo steht das Prädikat im lateinischen Nebensatz fast immer?",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Grenze in *Plīnius scrīpsit Pompēiōs cinere opertōs* den AcI-Inhalt sauber ab.",
				"[Pompēiōs cinere opertōs (esse)]",
				[
					["[Plīnius scrīpsit]", "*Plīnius scrīpsit* ist das übergeordnete Kopfverb, nicht der AcI-Inhalt."],
					["[scrīpsit Pompēiōs]", "Das Kopfverb *scrīpsit* steht außerhalb der AcI-Klammer, *cinere opertōs* gehört hinein!"],
				],
				"Genau: *[Pompēiōs cinere opertōs (esse)]* – *Pompēiōs* (Akk. Pl. m.) kongruiert in KNG mit *opertōs*.",
			),
			bonusType(
				"b2",
				"Auf welches Bezugswort verweist *dēfēnsās* in *Hostēs urbēs ā cīvibus fortiter dēfēnsās oppugnant*?",
				["urbēs", "urbes"],
				"Richtig: *urbēs* (Akkusativ Plural Femininum) kongruiert in KNG mit *dēfēnsās*.",
				"Suche das Wort im Akkusativ Plural Femininum vor der Klammer *ā cīvibus fortiter*.",
			),
		],
		again: "Beispiel-Periode noch einmal öffnen",
		jobs: [
			"Zerlege den Satz über die Bürger optisch in Nebensatz, Hauptsatz und PC und übersetze ihn",
			"Erkläre an zwei Leitfragen, wie du den Gedankenzusammenhang eines ganzen Absatzes erschließt",
		],
		starts: [
			"~Nebensatz: cum nāvēs …",
			"~PC-Klammer: Cīvēs [clāmōre …]",
			"~Übersetzung: …",
		],
		topic: "Komplexe Sätze knacken (PC & Nebensätze)",
		card: ["urbēs [ā cīvibus dēfēnsās]", "KNG-Klammer im Participium Coniunctum"],
	},

	/* ---------- 41. l6-uebersetzungstechniken ---------- */
	{
		id: "l6-uebersetzungstechniken",
		picture: technikenScene,
		finalLook: "2",
		hook: "Ein Satz, drei Werkzeuge: Klick alle drei Übersetzungstechniken durch und prüfe, wann welches Werkzeug glänzt!",
		found: "Konstruktionsmethode gibt Sicherheit bei Schachtelsätzen, Wortblockmethode liest flüssig in Sinnblöcken; Wort-für-Wort ist nur ein Roh-Entwurf.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Wort-für-Wort",
					say: "Nur als erster Vokabel-Roh-Entwurf brauchbar: Wegen Endstellung des Verbs, KNG-Sperrung und deutscher Klammerregeln muss sie immer umgebaut werden!",
				},
				{
					text: "~Wortblockmethode",
					say: "Fasst KNG-Gruppen und Präpositionalausdrücke von links nach rechts zu Sinnblöcken zusammen: *[Hāc vōce excitātī mīlitēs]* + *[ad portās]*.",
				},
				{
					text: "~Konstruktionsmethode",
					say: "Beginnt systematisch beim Hauptprädikat (*cucurrērunt*) und fragt von dort nach Subjekt (*mīlitēs*), Objekten und Adverbialen.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "1. Die Konstruktionsmethode (bei Schachtelsätzen)",
				look: "3",
				text: "Bei langen, verschachtelten Sätzen gibt die klassische Konstruktionsmethode maximale Sicherheit: Du bestimmst zuerst das Hauptprädikat und fragst von dort systematisch nach Subjekt, Objekten und Ergänzungen.",
				chips: [
					[c("verb", "~1. Hauptprädikat"), c("nom", "~2. Subjekt erfragen"), c("acc", "~3. Objekte & PC")],
				],
			},
			{
				kind: "text",
				title: "2. Die Wortblockmethode (von links nach rechts)",
				look: "2",
				text: "Die Wortblockmethode fasst KNG-Gruppen (*Hāc vōce excitātī mīlitēs*) und Präpositionalausdrücke (*statim ad portās urbis*) von links nach rechts zu Sinnblöcken zusammen und spannt den Bogen flüssig zum Verb.",
				chips: [
					[c("gen", "[Hāc vōce excitātī mīlitēs]", "Block 1"), c("abl", "[ad portās urbis]", "Block 2"), c("verb", "cucurrērunt", "Verb")],
				],
			},
			{
				kind: "text",
				title: "3. Warum Wort-für-Wort allein scheitert",
				look: "1",
				text: "Eine unverbesserte Wort-für-Wort-Übertragung scheitert fast immer: Wegen der Endstellung des Verbs im Lateinischen, der KNG-Sperrung und deutscher Satzklammerregeln verliert man sonst Bezüge und Sinn.",
				chips: [
					[c("verb", "~Endstellung des Verbs"), c("dat", "~KNG-Sperrung"), c("acc", "~deutsche Satzklammer")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Die Konstruktionsmethode anwenden",
				"Ordne die vier Arbeitsschritte der Konstruktionsmethode in die richtige Reihenfolge.",
				[
					["s1", "Schritt 1", "verb"],
					["s2", "Schritt 2", "nom"],
					["s3", "Schritt 3", "acc"],
					["s4", "Schritt 4", "gen"],
				],
				[
					["~Hauptprädikat bestimmen (Person, Numerus, Tempus, Aktiv/Passiv)", "s1", "Die Konstruktionsmethode beginnt immer beim Hauptprädikat."],
					["~Vom Prädikat aus das passende Subjekt erfragen", "s2", "Nach dem Verb folgt die Frage „Wer oder was?“."],
					["~Objekte, Adverbiale und PC-Klammern erfragen", "s3", "Jetzt ordnest du die übrigen Satzglieder ein."],
					["~Alles in flüssige deutsche Wortstellung bringen", "s4", "Ganz am Schluss steht sauberes Deutsch."],
				],
				"Den Ablauf der Konstruktionsmethode beherrschst du!",
			),
			place(
				"rows",
				"Das richtige Werkzeug wählen",
				"Verbinde jede Methode mit ihrer genauen Arbeitsweise.",
				[
					["kons", "beginnt beim Hauptprädikat und erfragt Subjekt & Objekte", "nom"],
					["block", "fasst KNG-Gruppen und Präpositionalausdrücke von links nach rechts zusammen", "gen"],
					["wfw", "nur erster Vokabelentwurf – muss wegen Verb-Endstellung umgebaut werden", "verb"],
				],
				[
					["~Konstruktionsmethode", "kons", "Besonders zuverlässig bei verschachtelten Perioden."],
					["~Wortblockmethode", "block", "Schult flüssiges lateinisches Leseverständnis."],
					["~Wort-für-Wort-Methode", "wfw", "Scheitert unverbessert an Sperrungen und Satzklammern."],
				],
				"Alle drei Übersetzungstechniken klar abgegrenzt!",
			),
			mixer(
				"Sinnblöcke richtig schneiden",
				"Wähle dreimal die saubere Gruppierung nach der Wortblockmethode.",
				["0", "1", "2", "3"],
				[
					[
						"Welcher Block bildet in *Hāc vōce excitātī mīlitēs statim ad portās urbis cucurrērunt* das erste KNG-Paket?",
						[
							["[Hāc vōce excitātī mīlitēs]", "Genau: *excitātī* (Nom. Pl. m.) gehört direkt zu *mīlitēs*!", true],
							["[Hāc vōce] [excitātī] [mīlitēs statim ad]", "*ad* gehört zu *portās urbis*, nicht zu *mīlitēs*."],
						],
					],
					[
						"Und welcher Präpositionalblock gehört dahinter zusammen?",
						[
							["[statim ad portās urbis]", "Richtig: *ad portās* + Genitivattribut *urbis*.", true],
							["[portās] [urbis cucurrērunt]", "*urbis* hängt als Genitiv von *portās* ab, nicht von *cucurrērunt*."],
						],
					],
					[
						"Wie lautet die flüssige deutsche Übersetzung statt Wort-für-Wort?",
						[
							["~Die von dieser Stimme aufgeschreckten Soldaten liefen sofort zu den Toren der Stadt.", "Treffer: einwandfreies Deutsch!", true],
							["~Durch diese Stimme aufgeschreckt Soldaten sofort zu den Toren der Stadt liefen.", "Das wäre noch eine unverbesserte Wort-für-Wort-Rohfassung!"],
						],
					],
				],
				"Wortblock- und Konstruktionsmethode perfekt beherrscht!",
			),
		],
		tips: [
			"Überlege, was im Lateinischen ganz anders steht als im Deutschen (Verbstellung, Sperrung, AcI/PC).",
			"Von welchem zentralen Satzglied aus fragst du nach Subjekt und Objekten?",
			"KNG-Pakete und Präpositionalgruppen von links nach rechts bilden die ___methode.",
		],
		slips: [
			"Gerade bei normalen Sätzen mit Verb am Ende funktioniert Wort-für-Wort kaum.",
			"Latein und Deutsch haben eine sehr unterschiedliche Wortstellung (z. B. Verb-Endstellung und Sperrungen).",
		],
		extra: reqChoice(
			"p3",
			"Wie arbeitet die Wortblockmethode beim ersten Lesen eines lateinischen Satzes?",
			"~Sie bündelt KNG-Gruppen und Präpositionalblöcke links → rechts.",
			[
				["~Sie streicht zuerst alle Adjektive und Präpositionen aus dem Satz.", "Gerade KNG-Gruppen und Präpositionalausdrücke bilden die tragenden Sinnblöcke!"],
				["~Sie übersetzt jedes Wort mechanisch genau in der lateinischen Reihenfolge ohne Umstellung.", "Das wäre die rohe Wort-für-Wort-Methode, nicht die Wortblockmethode."],
			],
			"Genau: Die Wortblockmethode fasst KNG-Gruppen und Präpositionalausdrücke von links nach rechts zu Sinnblöcken zusammen.",
			"Denke an die Klammerung *[Hāc vōce excitātī mīlitēs]* + *[ad portās urbis]*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Warum scheitert eine unverbesserte Wort-für-Wort-Übertragung meist an lateinischen Texten?",
				"~Wegen Verb-Endstellung, KNG-Sperrung und Satzklammer.",
				[
					["~Weil lateinische Wörter überhaupt keine Kasusendungen besitzen.", "Gerade wegen der Kasusendungen ist die lateinische Wortstellung so frei – und weicht vom Deutschen ab!"],
					["~Weil es im Deutschen keine Nebensätze und keine Verben gibt.", "Gerade die deutschen Satzklammerregeln verlangen eine Umstellung der Wörter."],
				],
				"Richtig: Verb-Endstellung, KNG-Sperrung und deutsche Klammerregeln machen ein Umbauen fast immer nötig.",
			),
			bonusTap(
				"b2",
				"Tippe genau die zwei Wörter an, die du mit der Konstruktionsmethode als Allererstes bestimmst (Hauptprädikat und Subjekt).",
				["Hāc", "vōce", "excitātī", "mīlitēs", "ad", "portās", "cucurrērunt."],
				[3, 6],
				"Genau: Zuerst Hauptprädikat *cucurrērunt* („liefen“) bestimmen, dann nach dem Subjekt fragen → *mīlitēs* („die Soldaten“)!",
				"Suche das gebeugte Verb am Satzende und das passende Nomen im Nominativ Plural.",
			),
		],
		again: "Methoden-Übersicht noch einmal öffnen",
		jobs: [
			"Übersetze den Satz über die Pompejaner sichtbar nach der Konstruktionsmethode",
			"Begründe, wann du in einer Klassenarbeit Wortblock- und wann Konstruktionsmethode wählst",
		],
		starts: [
			"~Prädikat: petīvērunt (sie steuerten an) → Wer? …",
			"~PC-Klammer: [clāmōre territī] …",
		],
		topic: "Übersetzungstechniken (Konstruktion & Wortblock)",
		card: ["Prädikat → Subjekt · Sinnblöcke", "Konstruktions- und Wortblockmethode"],
	},

	/* ---------- 42. l6-fehleranalyse-textaufbau ---------- */
	{
		id: "l6-fehleranalyse-textaufbau",
		picture: fehlerScene,
		finalLook: "3",
		hook: "Selbst prüfen wie ein Profi: Klick alle vier typischen Klasse-6-Stolpersteine auf der Korrekturtafel an!",
		found: "Prüfe jeden Entwurf auf 4 Fragen: 1. Aktiv/Passiv? 2. *est* = Vergangenheit? 3. PC-KNG-Brücke? 4. *tam … ut nōn* vs. *nē* & Textaufbau!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Passiv-Dreher",
					say: "*Urbs ā mīlitibus servāta est* ≠ „Die Stadt rettet“, sondern „Die Stadt wurde von den Soldaten gerettet“!",
				},
				{
					text: "~est-Zeitfalle",
					say: "*Templum captum est* = Perfekt Passiv („wurde / ist eingenommen worden“), nie Präsens „wird“ (= *capitur*)!",
				},
				{
					text: "~PC-Kasusfalle",
					say: "In *Puer fīliam rīdentem vīdit* steht *rīdentem* im Akkusativ (zu *fīliam*!) – also lacht die Tochter, nicht der Junge!",
				},
				{
					text: "~ut-nōn-Falle",
					say: "Bei *tam … ut nōn* prüfe stets den Konsekutivsinn „so …, dass … nicht“ statt finalem „damit … nicht“ (*nē*)!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Stolperstein 1 & 2: Passiv-Dreher und est-Zeitfalle",
				look: "2",
				text: "Schau bei PPP + *est* immer doppelt hin: Erstens ist der Satz PASSIV (*ā/ab* = Urheber, Subjekt erleidet). Zweitens droht bei *Templum captum est* die Präsensfalle wegen *est* – richtig heißt Perfekt Passiv immer „wurde / ist eingenommen worden“!",
				chips: [
					[c("verb", "Templum captum est", "wurde eingenommen!"), c("nom", "Templum capitur", "wird eingenommen")],
				],
			},
			{
				kind: "text",
				title: "Stolperstein 3: Wer handelt im PC? KNG beweist es!",
				look: "3",
				text: "Wer lacht in *Puer fīliam rīdentem vīdit*? Die Tochter (*fīliam*, Akk. Sg. f.) lacht, denn *rīdentem* steht im Akkusativ und nicht im Nominativ wie *puer* (sonst stünde *rīdēns*)!",
				chips: [
					[c("nom", "Puer", "Nom."), c("acc", "fīliam rīdentem", "Akk. ↔ Akk. (Tochter lacht!)")],
				],
			},
			{
				kind: "text",
				title: "Stolperstein 4: tam … ut nōn & Textaufbau prüfen",
				look: "4",
				text: "Prüfe bei *tam … ut nōn* sofort den Konsekutivsinn („so …, dass … nicht“) statt finalem „damit … nicht“. Kontrolliere zuletzt den roten Faden: Stimmen Zeiten, Personen (*hic/ille/is*) und Ton zum ganzen Abschnitt?",
				chips: [
					[c("dat", "tam … ut nōn", "so …, dass … nicht"), c("gen", "~Textaufbau", "Personen & Zeitfolge prüfen")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Fehlerdiagnose am Entwurf",
				"Verbinde jeden fehlerhaften Entwurf mit seiner genauen Diagnose.",
				[
					["pass", "Passiv-Dreher: Subjekt und Täter vertauscht", "verb"],
					["zeit", "est-Zeitfalle: Perfekt Passiv als Präsens übersetzt", "acc"],
					["kng", "PC-Kasusfalle: Akkusativ-Partizip aufs Subjekt bezogen", "nom"],
					["ut", "Konsekutivsatz (ut nōn) mit Finalsatz verwechselt", "dat"],
				],
				[
					["~Urbs ā mīlitibus servāta est → *Die Stadt rettet die Soldaten.*", "pass", "*servāta est* + *ā mīlitibus* ist Passiv!"],
					["~Templum captum est → *Der Tempel wird eingenommen.*", "zeit", "PPP + *est* heißt „wurde eingenommen“."],
					["~Puer fīliam rīdentem vīdit → *Lachend sah der Junge die Tochter.*", "kng", "*rīdentem* kongruiert im Akkusativ mit *fīliam*!"],
					["~Tanta tempestās erat, ut nōn nāvigārent → *… damit sie nicht segelten.*", "ut", "*tanta … ut nōn* heißt „so groß …, sodass nicht“."],
				],
				"Alle vier Fehlerarten treffsicher diagnostiziert!",
			),
			mark(
				"text",
				"Beweiswörter im Original finden",
				"Tippe genau die drei Wörter an, die im jeweiligen Satz die falsche Übersetzung widerlegen.",
				[
					["Urbs", "Subjekt."],
					["ā", "Treffer: *ā* + Ablativ beweist das Passiv („von …“)!", true],
					["mīlitibus", "Urheber."],
					["servāta", "PPP."],
					["est.", "Treffer: PPP + *est* beweist Perfekt Passiv (Vergangenheit!)!", true],
					["Puer", "Nominativ."],
					["fīliam", "Akkusativ."],
					["rīdentem", "Treffer: Akkusativ *-em* beweist den Bezug auf *fīliam*!", true],
					["vīdit.", "Verb."],
				],
				"Alle drei Grammatik-Beweise sicher markiert!",
			),
			mixer(
				"Entwürfe gezielt reparieren",
				"Wähle dreimal die fehlerfrei korrigierte Fassung.",
				["0", "1", "2", "4"],
				[
					[
						"*Templum captum est* richtig übersetzt:",
						[
							["~Der Tempel wurde / ist eingenommen worden.", "Richtig: Perfekt Passiv (Vergangenheit)!", true],
							["~Der Tempel wird eingenommen.", "Das wäre Präsens Passiv (*capitur*)."],
						],
					],
					[
						"*Puer fīliam rīdentem vīdit* richtig übersetzt:",
						[
							["~Der Junge sah die lachende Tochter.", "Genau: *rīdentem* (Akk.) gehört zu *fīliam*!", true],
							["~Der lachende Junge sah die Tochter.", "Für „der lachende Junge“ müsste Nominativ *rīdēns* stehen!"],
						],
					],
					[
						"*Tanta erat tempestās, ut nautae nōn nāvigārent* richtig übersetzt:",
						[
							["~Der Sturm war so groß, dass die Seeleute nicht segelten.", "Treffer: *tanta … ut nōn* = Konsekutivsatz!", true],
							["~Der Sturm war so groß, damit die Seeleute nicht segelten.", "„damit nicht“ hieße *nē*, nicht *tanta … ut nōn*!"],
						],
					],
				],
				"Alle drei Entwürfe makellos berichtigt!",
			),
		],
		tips: [
			"Achte auf das PPP *victī* und *ā Hannibale*: Wer hat wen besiegt?",
			"PPP + *est* steht in der Vergangenheit („wurde / ist … worden“)!",
			"Vergleiche *fīlium clāmantem* (beide enden auf *-m*!) mit Nominativ *Māter*.",
		],
		slips: [
			"*victī* ist ein PPP (3. Stammform), kein PPA (*vincentēs*), und gehört zu *Rōmānī*.",
			"*Rōmānī* steht im Nominativ Plural (Subjekt), nicht im Akkusativ (*Rōmānōs*).",
		],
		extra: reqChoice(
			"p3",
			"Welcher typische Tempusfehler droht beim Übersetzen von *Templum captum est*?",
			"~Präsens „wird“ statt Vergangenheit „wurde“ (wegen est)",
			[
				["~Verwechslung mit dem Futur I („wird einnehmen“) wegen captum", "Futur I Passiv hieße *capiētur*; die Falle bei *captum est* ist das Präsens „wird“."],
				["~Verwechslung mit einem Imperativ („Nimm die Stadt ein!“)", "Ein Imperativ hat gar kein *est* und kein PPP."],
			],
			"Genau: Wegen *est* schreiben viele fälschlich „wird“ statt Perfekt Passiv „wurde / ist eingenommen worden“.",
			"Schau auf das Hilfsverb *est* neben dem PPP *captum*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wer lacht im Satz *Puer fīliam rīdentem vīdit* – und wie beweist du es sicher?",
				"~Die Tochter (fīliam), weil rīdentem Akkusativ ist.",
				[
					["~Der Junge (puer) lacht, weil rīdentem im Nominativ Singular Maskulinum steht.", "Der Nominativ Singular hieße *rīdēns*! Die Endung *-em* beweist den Akkusativ (*fīliam*)."],
					["~Beide lachen gleichzeitig, weil rīdentem im Plural steht.", "Der Plural wäre *rīdentēs*; *rīdentem* ist Akkusativ Singular."],
				],
				"Richtig: Die KNG-Endung *-em* bindet *rīdentem* eindeutig an *fīliam* (Akk. Sg. f.), nicht an *puer*.",
			),
			bonusChoice(
				"b2",
				"Worauf prüfst du jede Stelle mit *tam … ut nōn* bei der Korrektur des eigenen Entwurfs?",
				"~Konsekutiv „so …, dass … nicht“ statt „damit … nicht“",
				[
					["~Auf einen aktiven Imperativ oder Ausruf im übergeordneten Hauptsatz", "*tam … ut nōn* hat nichts mit Imperativen zu tun."],
					["~Darauf, dass im Deutschen unbedingt das Wort „obwohl“ steht", "„obwohl“ gehört zu *cum … tamen*, nicht zu *tam … ut nōn*."],
				],
				"Genau: *tam … ut nōn* verlangt konsekutives „so …, dass … nicht“ (im Deutschen Indikativ).",
			),
		],
		again: "Fehler-Checkliste noch einmal öffnen",
		jobs: [
			"Finde und korrigiere die Grammatikfehler in den beiden fehlerhaften Entwürfen",
			"Entwirf deine eigene 4-Punkte-Checkliste zur Kontrolle eines Übersetzungstexts",
		],
		starts: [
			"~a) Fehler: Aktiv statt passivem AcI → Richtig: …",
			"~b) Fehler: Final statt konsekutiv → Richtig: …",
		],
		topic: "Fehleranalyse am Entwurf & Textaufbau",
		card: ["Puer fīliam rīdentem vīdit.", "KNG entscheidet: die lachende Tochter!"],
	},

	/* ---------- 43. l6-lernstrategien-pruefung ---------- */
	{
		id: "l6-lernstrategien-pruefung",
		picture: lernenScene,
		finalLook: "captum scriptum missum lexikon",
		hook: "Stammformen clever merken statt stur pauken: Tippe alle vier Lernkarten auf dem Studiertisch an!",
		found: "Analogien zu Englisch/Deutsch (*capture, Skript, Mission*), Zurückführen auf die Grundform (*veterum → vetus*) und kurze Lern-Etappen sichern Erfolg.",
		explore: {
			kind: "finds",
			spots: [
				{
					id: "captum",
					x: 210,
					y: 108,
					w: 164,
					r: 72,
					label: "~captum und capture",
					ask: "*capiō, cēpī, captum*:",
					answer: "Englisch *capture / captive* verrät dir sofort den PPP-Stamm *capt-*!",
				},
				{
					id: "scriptum",
					x: 590,
					y: 108,
					w: 164,
					r: 72,
					label: "~scrīptum und Skript",
					ask: "*scrībō, scrīpsī, scrīptum*:",
					answer: "Deutsch *Skript / Manuskript / Inschrift* hält den PPP-Stamm *scrīpt-* fest.",
				},
				{
					id: "missum",
					x: 210,
					y: 292,
					w: 164,
					r: 72,
					label: "~missum und Mission",
					ask: "*mittō, mīsī, missum*:",
					answer: "Deutsch/Englisch *Mission* („Sendung / Auftrag“) speichert *miss-* direkt im Kopf.",
				},
				{
					id: "lexikon",
					x: 590,
					y: 292,
					w: 164,
					r: 72,
					label: "~Nachschlagen im Wörterbuch",
					ask: "Wörterbuch-Grundform:",
					answer: "Nomen/Adjektive im Nom. Sg. (*veterum → vetus, veteris*), Verben im Präs./Inf. (*captī → capere*, *iērunt → īre*)!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Stammformen über Englisch & Deutsch verankern",
				look: "captum scriptum missum",
				text: "Statt trockener Listen verknüpfst du das PPP mit bekannten Fremd- und Englischwörtern: *capiō, cēpī, captum* → engl. *capture / captive*; *mittō, mīsī, missum* → *Mission*; *scrībō, scrīpsī, scrīptum* → *Skript*; *videō, vīdī, vīsum* → *Vision / Visum*.",
				chips: [
					[c("nom", "captum", "EN: capture"), c("verb", "scrīptum", "DE: Skript"), c("dat", "missum", "Mission")],
				],
			},
			{
				kind: "text",
				title: "Clever nachschlagen: zurück zur Grundform!",
				look: "lexikon",
				text: "Im Wörterbuch findest du deklinierte oder konjugierte Formen nie direkt – führe sie immer auf die Grundform zurück: *veterum* (Gen. Pl.) schlägst du unter *vetus, veteris* nach; *captī sunt* unter *capiō / capere*; *iērunt* unter *īre*.",
				chips: [
					[c("gen", "veterum → vetus, veteris", "Nom. Sg."), c("abl", "iērunt → īre", "Infinitiv")],
				],
			},
			{
				kind: "text",
				title: "Prüfungen in kurzen Etappen planen",
				look: "captum scriptum missum lexikon",
				text: "Plane vor einer Schulaufgabe 5 kurze Etappen statt einer langen Nachtschicht: regelmäßig Stammformen mit englischen Brücken abrufen, Passiv/Konjunktiv/AcI/PC trainieren und einen Probetext mit gezielter Fehlerdiagnose (Passivzeit, KNG, Nebensatz) auswerten!",
				chips: [
					[c("nom", "~Kurze Etappen", "5 Tage statt 1 Abend"), c("verb", "~Fehlerdiagnose", "Passivzeit · KNG · Nebensatz")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Eselsbrücken zu den Stammformen",
				"Ordne jedem PPP-Stamm seine passende deutsche oder englische Gedächtnisbrücke zu.",
				[
					["cap", "engl. *capture / captive* (einfangen)", "nom"],
					["scr", "dt. *Skript / Manuskript*", "verb"],
					["mis", "dt./engl. *Mission* (Sendung)", "dat"],
					["vis", "dt./engl. *Vision / Visum*", "abl"],
				],
				[
					["capiō, cēpī, captum", "cap", "Der Stamm *capt-* lebt in *capture* fort."],
					["scrībō, scrīpsī, scrīptum", "scr", "Der Stamm *scrīpt-* steckt in *Skript*."],
					["mittō, mīsī, missum", "mis", "Der Stamm *miss-* steckt in *Mission*."],
					["videō, vīdī, vīsum", "vis", "Der Stamm *vīs-* steckt in *Vision*."],
				],
				"Mit diesen Brücken sitzen die Stammformen dauerhaft!",
			),
			place(
				"rows",
				"Zurück zur Wörterbuch-Grundform",
				"Führe jede Textform auf das Stichwort zurück, unter dem sie im Wörterbuch steht.",
				[
					["cap", "capiō / capere", "nom"],
					["ire", "īre", "verb"],
					["vet", "vetus, veteris", "dat"],
					["ger", "gerō / gerere", "abl"],
				],
				[
					["captī sunt", "cap", "PPP *captus* gehört zu *capiō / capere*."],
					["iērunt / euntibus", "ire", "Alle *i-* und *eunt-*Formen stehen unter *īre*."],
					["veterum", "vet", "Gen. Pl. *veterum* schlägt man unter *vetus, veteris* nach."],
					["rēs gestae", "ger", "PPP *gestus* gehört zu *gerō / gerere*."],
				],
				"Nachschlagen klappt jetzt in Sekunden!",
			),
			place(
				"steps",
				"Den 5-Tage-Prüfungsplan bauen",
				"Bringe die vier sinnvollen Vorbereitungsschritte vor einer Schulaufgabe in eine kluge Reihenfolge.",
				[
					["s1", "Tag 1–2", "nom"],
					["s2", "Tag 3", "dat"],
					["s3", "Tag 4", "verb"],
					["s4", "Tag 5", "gen"],
				],
				[
					["~Stammformen mit englischen Brücken & Passiv-/Konjunktiv-Endungen üben", "s1", "Zuerst sichert man Wortschatz und Formen-Fundament."],
					["~Passiven AcI und PC-Klammern gezielt an Beispielsätzen trainieren", "s2", "Darauf bauen die großen Satzkonstruktionen auf."],
					["~Einen ganzen Probetext mit Zeitlimit übersetzen", "s3", "Kurz vor der Arbeit testest du das Zusammenspiel am Text."],
					["~Gezielte Fehlerdiagnose (Passivzeit, KNG, Nebensatz) & Kulturfakten wiederholen", "s4", "Zum Schluss schließt du gezielt deine letzten Lücken."],
				],
				"Mit diesem Plan gehst du entspannt in jede Schulaufgabe!",
			),
		],
		tips: [
			"Verben stehen im Lexikon immer unter der Präsens-Grundform (1. Sg. / Infinitiv).",
			"Aus *missum* („das Ausgesandte“) stammt welches bekannte Wort auf *M-*?",
			"Alle Formen *iī, īstī, iit, iērunt* gehören zu welchem ganz kurzen Verb für „gehen“?",
		],
		slips: [
			"*sunt* ist nur das Hilfsverb von *esse*, nicht das Stichwort für *captī*.",
			"Partizipien schlägst du unter ihrem Verb nach, nicht bei den Zahlen.",
		],
		extra: reqChoice(
			"p3",
			"Unter welchem Stichwort schlägst du eine deklinierte Form wie *veterum* (Gen. Pl.) im Wörterbuch nach?",
			"vetus, veteris",
			[
				["veterum, -ī", "Im Wörterbuch steht nie der Genitiv Plural, sondern immer der Nominativ Singular!"],
				["vetāre", "*vetāre* heißt „verbieten“ (*Vetō!*) – *veterum* gehört zum Adjektiv „alt“."],
			],
			"Genau: Adjektive und Substantive stehen immer unter der Grundform im Nominativ Singular (*vetus, veteris*).",
			"Wie lautet der Nominativ Singular zum Stamm *veter-* („alt“)?",
		),
		bonus: [
			bonusType(
				"b1",
				"Welches englische Lehnwort hilft beim Einprägen der Stammformen *capiō, cēpī, captum*?",
				["capture", "captive"],
				"Richtig: *capture* oder *captive* verraten dir sofort den PPP-Stamm *capt-*!",
				"Das englische Wort für „einfangen / Gefangener“ beginnt mit *capt-*.",
			),
			bonusChoice(
				"b2",
				"Welche Arbeitsschritte gehören in eine wirksame Vorbereitung vor einer Schulaufgabe?",
				"~Kurze Stammformen-Etappen mit Brücken & Fehlerdiagnose",
				[
					["~Alles erst spät am letzten Abend vor der Arbeit auf einmal auswendig starren", "Verteiltes Lernen in kurzen Etappen haftet deutlich besser als Stopfen am Vorabend."],
					["~Nur Kulturfakten lesen und Formen sowie Satzkonstruktionen völlig weglassen", "Gute Vorbereitung verbindet Stammformen, Satzkonstruktionen, Textpraxis und Fehlerdiagnose."],
				],
				"Genau: Regelmäßig kurze Etappen mit englischen Brücken und gezielte Fehlerdiagnose (Passivzeit, KNG, Nebensatz) sichern nachhaltiges Können.",
			),
		],
		again: "Lernbrücken noch einmal öffnen",
		jobs: [
			"Erfinde drei eigene Eselsbrücken oder Analogien für schwierige Phänomene aus Klasse 6",
			"Erstelle deinen konkreten 5-Tage-Plan vor einer Schulaufgabe",
		],
		starts: [
			"~1. dīves/pauper/vetus: …",
			"~2. Konjunktiv Imperfekt: …",
		],
		topic: "Stammformen lernen, Hilfsmittel & Prüfungsplan",
		card: ["captum → capture · veterum → vetus", "Brücken und Grundformen beim Lernen"],
	},

	/* ---------- 44. l6-kreativ-praesentation-team ---------- */
	{
		id: "l6-kreativ-praesentation-team",
		picture: teamScene,
		finalLook: "1",
		hook: "Latein auf die Bühne und ans Plakat: Klick alle drei Bausteine für starke Präsentationen und faires Teamwork durch!",
		found: "Ein gutes Plakat zeigt klare Leitbegriffe, Bild/Zeitstrahl und kurze korrekte Zitate; faires Feedback lobt zuerst und begründet Hinweise konkret.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Museumsplakat",
					say: "Klare Leitbegriffe, Schaubild oder Zeitstrahl und kurze, grammatisch richtige lateinische Unterschriften (*Pompēiī annō LXXIX cinere opertī*).",
				},
				{
					text: "~Comic & Hörszene",
					say: "Ein 4-Felder-Comic (Ikarus) oder eine kurze Plinius-Hörszene verankert Texte und Zitate lebendig im Gedächtnis.",
				},
				{
					text: "~Faires Team-Feedback",
					say: "Selbständig nachschlagen statt abschreiben – und Rückmeldungen wertschätzend, konkret und mit Grammatikbeleg formulieren!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Wirkungsvolle Lernplakate statt Textwände",
				look: "1",
				text: "Ein gutes Lernplakat im Fach Latein verzichtet auf dicht kopierten Fließtext: Klare Leitbegriffe, ein passendes Schaubild oder Zeitstrahl und kurze, prägnante Beispielsätze geben dem Publikum beim Zuhören sofort Orientierung.",
				chips: [
					[c("nom", "~Leitbegriffe"), c("gen", "~Bild / Zeitstrahl"), c("verb", "~kurze Kernzitate")],
				],
			},
			{
				kind: "text",
				title: "Fehlerfreie lateinische Bildunterschriften",
				look: "2",
				text: "Prüfe vor dem Aufschreiben jede kurze Schlagzeile nach KNG: *Pompēiī* ist Maskulinum Plural – darum heißt es auf dem Pompeji-Plakat *Pompēiī annō LXXIX cinere opertī* (oder *dēlētī*), während *urbs* (Femininum Singular) *Urbs cinere operta est* verlangt!",
				chips: [
					[c("nom", "Pompēiī … opertī", "m. Pl."), c("verb", "Urbs … operta est", "f. Sg.")],
				],
			},
			{
				kind: "text",
				title: "Stationenlernen und wertschätzendes Team-Feedback",
				look: "3",
				text: "Beim Stationenlernen und bei Partner-Feedback schlägst du selbständig im Lernpfad oder Wörterbuch nach und begründest Fehler gemeinsam, statt Lösungen bloß abzuschreiben. Nenne zuerst, was fachlich gelungen ist, und gib dann einen konkreten Form- oder Sachhinweis.",
				chips: [
					[c("gen", "~1. Anerkennung"), c("dat", "~2. Konkreter Beleg"), c("abl", "~selbst nachschlagen")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Starkes Projekt oder lieber vermeiden?",
				"Sortiere die sechs Arbeitsweisen beim Präsentieren und im Team.",
				[
					["gut", "Stark & hilfreich", "gen"],
					["meiden", "Lieber vermeiden", "verb"],
				],
				[
					["~Wenige klare Leitbegriffe + Zeitstrahl auf dem Plakat", "gut", "Gibt dem Publikum klare Struktur."],
					["~Kurze, nach KNG geprüfte lateinische Bildunterschriften", "gut", "Bleiben im Gedächtnis und zeigen Fachsicherheit."],
					["~Erst Anerkennung, dann konkreter Formhinweis im Team", "gut", "Wertschätzendes, konstruktives Feedback hilft weiter."],
					["~Zehn Buchseiten kleingedruckt auf eine Folie kopieren", "meiden", "Textwände lenken vom Zuhören ab."],
					["~Lösungen beim Stationenlernen unbesehen abschreiben", "meiden", "Ohne eigenes Nachschlagen und Begründen lernt man nichts."],
					["~Pauschale Kritik ohne Begründung („Alles schlecht!“)", "meiden", "Verletzt statt konkret zu helfen."],
				],
				"Du weißt genau, wie gute Teamarbeit und Visualisierung gelingen!",
			),
			mixer(
				"Plakat-Unterschriften feinschleifen",
				"Wähle dreimal die grammatisch saubere lateinische Bildunterschrift.",
				["0", "1", "2", "3"],
				[
					[
						"Unterschrift unter dem Pompeji-Plakat (*Pompēiī* = m. Pl.!):",
						[
							["Pompēiī annō LXXIX cinere opertī", "Genau: Maskulinum Plural → *opertī*!", true],
							["Pompēiī annō LXXIX cinere operta", "*Pompēiī* ist Maskulinum Plural, nicht Femininum Singular!"],
						],
					],
					[
						"Unterschrift mit *urbs* (f. Sg.):",
						[
							["Urbs cinere operta est.", "Richtig: *urbs* (f. Sg.) verlangt *operta est*.", true],
							["Urbs cinere opertī sunt.", "*urbs* steht im Singular, nicht im Plural!"],
						],
					],
					[
						"Sprechblase im Ikarus-Comic (Daedalus’ Warnung):",
						[
							["Inter utrumque volā!", "Treffer: echtes Ovid-Zitat (*Met. 8,206*)!", true],
							["Inter utrumque volāte!", "Daedalus spricht nur seinen einen Sohn Ikarus an (Singular *volā!*)."],
						],
					],
				],
				"Alle drei Ausstellungs-Zitate sind druckreif!",
			),
			talk(
				"Faires Partner-Feedback geben",
				"Marcus zeigt Lucia seinen Entwurf für ein Orpheus-Plakat. Wähle dreimal konstruktives, fachliches Feedback.",
				"marcus",
				"lucia",
				[
					[
						"~Wie findest du mein Plakat? Ich habe Orpheus mit Leier gezeichnet, aber unten steht „Orpheus Eurydikē vīdit“.",
						[
							["~Deine Zeichnung mit der Leier ist super! Bei „Eurydikē“ brauchen wir nur den Akkusativ „Eurydicēn“.", "Genau so geht wertschätzendes, konkretes Feedback!", true],
							["~Dein ganzes Plakat ist unbrauchbar, schreib alles noch einmal ab!", "Pauschale Kritik ohne konkreten Tipp hilft niemandem."],
						],
					],
					[
						"~Soll ich beim Stationenlernen einfach schnell deine Antworten für die PC-Aufgabe abschreiben?",
						[
							["~Lass uns lieber zusammen im Lernpfad nachschlagen und die KNG-Endungen begründen.", "Richtig: nur gemeinsames Begründen hilft vor der Arbeit!", true],
							["~Klar, schreib einfach ohne Nachdenken alles ab.", "Bloßes Abschreiben bringt keinen Lerneffekt."],
						],
					],
					[
						"~Und welche Form passt unter unser zweites Bild von Pompeji (Pompēiī = m. Pl.)?",
						[
							["Pompēiī annō LXXIX cinere opertī.", "Treffer – KNG sitzt und das Plakat ist fertig!", true],
							["Pompēiī annō LXXIX cinere opertum.", "*Pompēiī* ist Plural Maskulinum, nicht Neutrum Singular."],
						],
					],
				],
				"~Danke für das faire Feedback – zusammen wird das Plakat richtig stark!",
				"Team-Feedback perfekt gemeistert!",
				{ look: "3" },
			),
		],
		tips: [
			"Denke an Struktur für das Publikum statt dichter Textwände.",
			"*urbs* ist Nominativ Singular Femininum – passe *opertus* in KNG an!",
			"Wie nennt man sachliche, respektvolle Kritik mit konkretem Hinweis?",
		],
		slips: [
			"Abgeschriebener Kleindruck ist schwer lesbar und lenkt vom Vortrag ab.",
			"Gerade prägnante antike Begriffe und Namen machen ein Lateinplakat stark.",
		],
		extra: reqChoice(
			"p3",
			"Wie lautet die grammatisch richtige lateinische Unterschrift für ein Pompeji-Plakat (*Pompēiī* = m. Pl.)?",
			"Pompēiī annō LXXIX cinere opertī",
			[
				["Pompēiī annō LXXIX cinere opertum", "*Pompēiī* ist ein Pluralwort im Maskulinum, kein Neutrum Singular (*-um*)."],
				["Pompēiī annō LXXIX cinere operta", "*-a* wäre Femininum Singular oder Neutrum Plural – *Pompēiī* verlangt Maskulinum Plural (*-ī*)."],
			],
			"Genau: *Pompēiī* ist Maskulinum Plural → *opertī* (oder *dēlētī*): „Pompeji, im Jahr 79 von Asche bedeckt“.",
			"Prüfe Genus und Numerus des Stadtnamens *Pompēiī, -ōrum m. Pl.*!",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Was macht ein Lernplakat im Fach Latein übersichtlich und wirksam?",
				"~Klare Leitbegriffe, Bild/Zeitstrahl & kurze Beispielsätze",
				[
					["~Lange, abgeschriebene Absätze ohne Bilder und ohne Zwischenüberschriften", "Dichte Textwände überfordern das Publikum und geben keine Struktur."],
					["~Ausschließlich bunte Dekoration ohne jedes lateinische Stichwort", "Fachliche Leitbegriffe und kurze geprüfte Zitate gehören zu jedem Lateinplakat."],
				],
				"Richtig: Klare Leitbegriffe, Schaubild/Zeitstrahl und kurze, prägnante Beispielsätze wirken am stärksten.",
			),
			bonusChoice(
				"b2",
				"Worauf achtet man beim Stationenlernen und bei Partner-Feedback im Team?",
				"~Selbst nachschlagen & Fehler gemeinsam begründen",
				[
					["~Aufgaben so schnell wie möglich ohne Begründung vom Nachbarn übernehmen", "Nur selbständiges Nachschlagen und Begründen baut eigenes Wissen auf."],
					["~Fehler der Partner aus Höflichkeit komplett verschweigen", "Wertschätzendes Feedback benennt Anerkennung UND konkrete, begründete Verbesserungshinweise."],
				],
				"Genau: Selbständig im Lernpfad oder Wörterbuch nachschlagen und Fehler gemeinsam begründen, statt Lösungen bloß abzuschreiben.",
			),
		],
		again: "Projektideen & Feedback-Regeln öffnen",
		jobs: [
			"Entwirf ein 4-Felder-Konzept zu Hannibal ODER Ikarus mit mindestens zwei lateinischen Schlagzeilen",
			"Formuliere eine konkrete, wertschätzende Partner-Rückmeldung zum Orpheus-Plakatentwurf",
		],
		starts: [
			"~Feld 1: …",
			"~Feld 2: …",
			"~Lateinische Schlagzeile: …",
		],
		topic: "Kreativ umsetzen, visualisieren & Teamwork",
		card: ["Pompēiī annō LXXIX cinere opertī.", "Pompeji, im Jahr 79 von Asche bedeckt."],
	},
];
