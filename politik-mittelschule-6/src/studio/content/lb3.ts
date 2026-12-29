// LB 3: Politik und Gesellschaft (7 lessons: burg, kloster, macht, bildung, staende, stadt-land, freiheit).
import {
	castleLife,
	freedomsNow,
	learningPlaces,
	marketLink,
	monasteryDay,
	threeEstates,
	twoPowers,
} from "../scenes/society";
import type { StudioLesson } from "../types";
import { c, choice, mark, place, talk, tap } from "./make";

export const LB3: StudioLesson[] = [
	/* ---------- 3.1 Wer lebte auf der Burg? ---------- */
	{
		id: "burg",
		picture: castleLife,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "tor",
					x: 134,
					y: 266,
					r: 62,
					label: "Bewachtes Burgtor",
					ask: "Wozu diente das bewachte Burgtor?",
					answer: "Mauern und *Tor* schützten die Burg – die Wache prüfte genau, wer eintreten durfte.",
				},
				{
					id: "kueche",
					x: 356,
					y: 266,
					r: 68,
					label: "Küche und Stall im Burghof",
					ask: "Wer sorgte für den Alltag auf der Burg?",
					answer: "Bedienstete in *Küche* und *Stall* beschafften Essen, Futter und Brennstoff für die vielen Bewohner.",
				},
				{
					id: "saal",
					x: 616,
					y: 256,
					r: 74,
					label: "Großer Saal für Empfänge",
					ask: "Wozu diente ein großer Saal wie in Burg Burghausen?",
					answer: "Im *Saal* empfing der Burgherr Abgesandte, zeigte seinen Rang und besprach politische Angelegenheiten (*Herrschaft*).",
				},
			],
		},
		finalLook: "tor kueche saal",
		hook: "Tippe *Tor*, *Küche* und *Saal* an! Welche drei großen Aufgaben vereinte eine mittelalterliche Burg?",
		found: "Eine Burg war zugleich *Wohnort*, *Schutzanlage* und *Sitz weltlicher Herrschaft* – getragen von vielen Menschen!",
		pieces: [
			{
				title: "Drei Aufgaben unter einem Dach",
				look: "tor kueche saal",
				text: "Auf einer Burg lebten nicht nur der Burgherr und seine Familie, sondern auch *Bedienstete*, *Wachen* und *Stallknechte*. Sie vereinte drei Aufgaben: *Schutz* (Mauern und Tor), *Versorgung* (Küche, Lager, Stall) und *Herrschaft* (Saal).",
				chips: [
					[
						c("water", "Schutz", "Tor, Mauer, Wache"),
						c("earth", "Versorgung", "Küche, Stall, Vorräte"),
					],
					[c("fire", "Herrschaft", "Empfänge & Briefe im Saal")],
				],
			},
			{
				title: "Beispiel: Burg Burghausen in Bayern",
				look: "saal",
				text: "In *Burg Burghausen* wohnten die bayerischen Herzöge zeitweise im *Fürstenbau*. Starke Mauern und Tore sicherten den Zugang, während große Säle Rang und politische Macht bei Empfängen sichtbar machten. Bauweise und Aufgaben waren von Burg zu Burg verschieden.",
				chips: [
					[
						c("fire", "Burghausen", "Fürstenbau bayerischer Herzöge"),
						c("law", "Wichtig", "nicht jede Burg war gleich groß"),
					],
				],
			},
			{
				title: "Was Mauern verraten – und was offen bleibt",
				look: "tor",
				text: "Stehen heute nur noch Tor und Saalreste, schließen Forschende auf *Zugangskontrolle* und mögliche *Empfänge*. Wer dort genau wohnte oder welche Gäste kamen, verraten bloße Steine allein aber nicht – dafür braucht es schriftliche Quellen.",
				chips: [
					[
						c("land", "Sichtbar", "Funktion von Tor & Saal"),
						c("people", "Offen", "Namen, Alltag & Gäste ohne Quellen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Was verrät der Burghof?",
				"Ordne die Beobachtungen auf der erfundenen Burg Falkenstein zu.",
				[
					["sch", "Schutz", "water"],
					["ver", "Versorgung", "earth"],
					["her", "Herrschaft", "fire"],
				],
				[
					["Eine Wache prüft am Tor, wer in den Hof darf.", "sch", "Zugangskontrolle schützt die Burg."],
					["Vor der Dunkelheit wird das Tor fest verschlossen.", "sch", "Das erschwert ungebetenen Zutritt."],
					["Die Köchin lässt Mehl für das Brot holen.", "ver", "Die Küche versorgt alle Bewohner."],
					["Der Stallknecht legt Heu für die Pferde bereit.", "ver", "Auch Tiere brauchen tägliche Versorgung."],
					["Der Burgherr empfängt den Gesandten eines Nachbarn.", "her", "Gespräche mit Gesandten sind politische Aufgaben."],
					["Ein Bote bringt einen versiegelten Brief eines Grafen.", "her", "Briefe zwischen Herrschern betreffen Herrschaft."],
				],
				"Genau erkannt! Schutz, Versorgung und Herrschaft liefen nebeneinander.",
			),
			talk(
				"Gespräch an der Burgruine",
				"Am erfundenen Burgmodell fragt dich eine Torwache nach den Aufgaben der Räume.",
				"guard",
				"samira",
				[
					[
						"Viele Besucher denken, eine Burg sei nur zum Kämpfen da gewesen. Stimmt das?",
						[
							["Nein, sie war zugleich Wohnort mit Küche und Stall sowie Sitz weltlicher Herrschaft.", "Genau – Kämpfe waren selten, Alltag und Verwaltung liefen täglich!", true],
							["Ja, auf einer Burg gab es weder Küche noch Wohnräume.", "Menschen lebten dort dauerhaft und brauchten Essen, Wärme und Platz."],
						],
					],
					[
						"Und woran erkennt man am ehesten die politische Aufgabe einer Burg?",
						[
							["An einem großen Saal für Empfänge und an Briefen von Gesandten.", "Richtig – dort wurde Rang gezeigt und Politik besprochen!", true],
							["Allein daran, dass im Stall Heu für die Pferde liegt.", "Heu dient der Versorgung, nicht unmittelbar politischen Gesprächen."],
						],
					],
				],
				"Du durchschaust die ganze Burg auf einen Blick!",
				"Super erklärt!",
			),
			mark(
				"text",
				"Was verraten Ruinen allein?",
				"Von einer Burg stehen nur Tor und Saalreste. Tippe die zwei *sauberen Urteile* an.",
				[
					["Das Tor legt nahe, dass der Zugang kontrolliert wurde.", "Stimmt – ein sinnvoller Schluss aus dem Bauwerk.", true],
					["Wer genau dort lebte und welche Gäste kamen, bleibt ohne weitere Quellen offen.", "Genau – Steine allein nennen keine Namen.", true],
					["Allein aus dem Tor wissen wir sicher, wie viele Köchinnen dort arbeiteten.", "Die Zahl der Bediensteten lässt sich am Tor nicht ablesen."],
					["Jede mittelalterliche Burg in Bayern war exakt genauso gebaut wie Burghausen.", "Burgen unterschieden sich stark in Größe und Aufgabe."],
				],
				"Sehr sauber geurteilt!",
			),
		],
		tip: "Welcher Raum diente politischen Gesprächen mit Vertretern anderer Orte?",
		slips: [
			"Die Küche gehört zur täglichen Versorgung, nicht zur politischen Herrschaft.",
			"Die Wache am Tor gehört vor allem zur Aufgabe Schutz.",
		],
		practice: [
			choice(
				"p1",
				"Welcher Teil einer Burg diente vor allem der *Kontrolle des Zugangs*?",
				"das bewachte Tor",
				[
					["die Schreibstube mit Büchern", "Schreibstuben (Skriptorien) gehörten typischerweise zu Klöstern."],
					["der Vorratskeller neben der Küche", "Vorratskeller dienten der Versorgung, nicht der Zugangskontrolle."],
				],
				"Am Tor prüften Wachen, wer ein- und ausging, und verschlossen den Zugang bei Dunkelheit.",
				"Wo mussten Besucher und Händler zuerst vorbei?",
			),
			choice(
				"p2",
				"Wofür ist *Burg Burghausen* in dieser Lektion ein Beispiel?",
				"einen zeitweisen Wohnsitz und Herrschaftssitz der bayerischen Herzöge",
				[
					["ein Frauenkloster mit großem Skriptorium", "Tegernsee ist das Klosterbeispiel; Burghausen war eine Herzogsburg."],
					["eine freie Reichsstadt mit eigenem Rat", "Burghausen zeigt herzogliche Herrschaft auf einer Burg."],
				],
				"In Burghausen zeigen Fürstenbau, Mauern und Säle das Zusammenspiel von Wohnen, Schutz und Herrschaft.",
				"Wer wohnte zeitweise im Fürstenbau von Burghausen?",
			),
			tap(
				"p3",
				"Welche zwei Paare ordnen *Ort* und *Aufgabe* auf einer Burg richtig zu?",
				[
					"Tor und Mauer → Schutz",
					"Küche und Stall → Versorgung",
					"Saal für Abgesandte → Feldarbeit der Bauern",
					"Wachturm → Abschreiben lateinischer Handschriften",
				],
				[0, 1],
				"Tor/Mauer sicherten Schutz, Küche/Stall die Versorgung und der Saal Empfänge und Herrschaft.",
				"Ordne jeden Ort seiner typischen Funktion zu.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum arbeiteten auf einer größeren Burg weit *mehr* Menschen als nur die Adelsfamilie?",
				"Schutz, Versorgung und Botendienste brauchten viele Hände.",
				[
					["Die Adelsfamilie musste laut Gesetz alle Dorfbewohner dauerhaft aufnehmen.", "Bedienstete und Wachen arbeiteten dauerhaft für den Betrieb des Hofs."],
					["Auf Burgen wurden sämtliche Handwerkswaren der umliegenden Städte gefertigt.", "Handwerksbetriebe lagen vor allem in den Städten."],
				],
				"Ohne Wachen, Köchinnen, Knechte und Boten wäre der Alltag einer Burg gar nicht möglich gewesen.",
				"Überlege, was jeden Tag auf einer Burg beschafft und erledigt werden musste.",
			),
			choice(
				"b2",
				"In einer Ruine findest du dicke Mauern und ein enges Tor, aber keine schriftliche Urkunde.\nWelche Aussage geht *zu weit*?",
				"„Hier empfing Herzog Heinrich jedes Jahr genau zwölf Kaufleute.“",
				[
					["„Das enge Tor spricht für Zugangskontrolle.“", "Das ist eine vorsichtige, am Bauwerk begründete Vermutung."],
					["„Über die genauen Namen der Bewohner sagen die bloßen Mauern nichts aus.“", "Das benennt die Grenze des Befunds sehr genau."],
				],
				"Namen, Jahreszahlen und genaue Gästezahlen lassen sich aus bloßen Mauern nicht ablesen.",
				"Suche nach der Aussage, die Fakten behauptet, die Steine gar nicht zeigen können.",
			),
		],
		jobs: [
			"Erkläre an Tor, Küche und Saal die drei Aufgaben einer Burg.",
			"Beurteile an Tor- und Saalresten, was sich schließen lässt und was offen bleibt.",
		],
		starts: [
			"Am Tor schützten Wachen die Burg, indem …",
			"Küche und Stall sorgten für …",
			"Im Saal zeigte der Burgherr …",
		],
		topic: "Schutz, Versorgung und Herrschaft am Beispiel Burghausen",
		note: "Burg: Wohnort, Schutz und weltliche Herrschaft zugleich.",
	},

	/* ---------- 3.2 Ein Tag im Kloster ---------- */
	{
		id: "kloster",
		picture: monasteryDay,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "kirche",
					x: 132,
					y: 230,
					r: 68,
					label: "Klosterkirche mit Glockenturm",
					ask: "Was ordnete den Tagesablauf der Mönche und Nonnen?",
					answer: "Eine *Ordensregel* und feste *Gebetszeiten* – geleitet von einem *Abt* oder einer *Äbtissin*.",
				},
				{
					id: "garten",
					x: 356,
					y: 280,
					r: 66,
					label: "Klostergarten und Versorgung",
					ask: "Wozu arbeiteten Mönche und Nonnen im Garten und in Werkstätten?",
					answer: "Für die eigene *Versorgung* – und je nach Kloster auch für *Gäste*, *Bedürftige* oder *Kranke*.",
				},
				{
					id: "skriptorium",
					x: 626,
					y: 256,
					r: 74,
					label: "Skriptorium (Schreibstube)",
					ask: "Wie bewahrten Klöster wie Tegernsee Wissen?",
					answer: "Im *Skriptorium* kopierten Schreiber (in *Tegernsee* um 1000 z. B. Froumund und Ellinger) Handschriften für die *Bibliothek*!",
				},
			],
		},
		finalLook: "kirche garten skriptorium",
		hook: "Tippe *Kirche*, *Garten* und *Skriptorium* an! Wie verband ein Kloster Gebet, Arbeit und Bücher?",
		found: "Nach der *Ordensregel* verbanden Klöster *Gebet*, *Versorgung* und *Wissen* – und waren oft zugleich *Grundherren*!",
		pieces: [
			{
				title: "Leben nach der Ordensregel",
				look: "kirche",
				text: "In einem *Kloster* lebten Mönche (unter einem *Abt*) oder Nonnen (unter einer *Äbtissin*) nach einer gemeinsamen *Ordensregel*. Die Glocke rief zu festen *Gebetszeiten* in der Kirche; dazwischen wurde gearbeitet.",
				chips: [
					[
						c("water", "Leitung", "Abt oder Äbtissin"),
						c("people", "Takt", "Ordensregel & feste Gebetszeiten"),
					],
				],
			},
			{
				title: "Versorgung und Hilfe für andere",
				look: "garten",
				text: "Im *Garten* und in Werkstätten sorgte die Gemeinschaft für Nahrung und Kleidung. Je nach Kloster nahmen Mönche und Nonnen auch *Reisende*, *Bedürftige* oder *Kranke* auf. Zugleich konnte ein Kloster Land besitzen und *Abgaben* von Höfen erhalten.",
				chips: [
					[
						c("land", "Alltag", "Garten, Werkstatt, Gäste, Kranke"),
						c("earth", "Besitz", "Kloster oft auch Grundherr"),
					],
				],
			},
			{
				title: "Skriptorium und Bibliothek (Beispiel Tegernsee)",
				look: "skriptorium",
				text: "Viele Klöster waren wichtige Orte der *Bildung*: In Schreibstuben (*Skriptorien*) kopierten Menschen wertvolle Texte von Hand und bewahrten sie in *Bibliotheken* auf. In *Tegernsee* arbeiteten um das Jahr 1000 bekannte Schreiber wie *Froumund* und sein Schüler *Ellinger*.",
				chips: [
					[
						c("sun", "Skriptorium", "Bücher von Hand abschreiben"),
						c("law", "Tegernsee", "Schreiber & Buchmaler um 1000"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Wozu dient diese Arbeit?",
				"Ordne die sechs Tätigkeiten im erfundenen Kloster ihrem Zweck zu.",
				[
					["geb", "Gebet", "water"],
					["ver", "Versorgung", "land"],
					["wis", "Wissen", "sun"],
				],
				[
					["Die Gemeinschaft versammelt sich zum Morgengebet.", "geb", "Feste Gebetszeiten gliederten den Tag."],
					["Am Abend läutet die Glocke zum Gebet in der Kirche.", "geb", "Die Glocke rief alle zusammen."],
					["Ein Bruder arbeitet im Gemüsegarten für die Küche.", "ver", "Das Gemüse diente der Ernährung."],
					["Die Nonnen bringen einer Reisenden warmes Essen.", "ver", "Auch Gäste wurden mitversorgt."],
					["Eine Nonne kopiert ein Buch für die Bibliothek.", "wis", "So blieb ein Text für weitere Leser erhalten."],
					["Ein Schreiber übt mit einem Schüler das Lesen einer Handschrift.", "wis", "Wissen wurde an Jüngere weitergegeben."],
				],
				"Alle drei Säulen des Klosterlebens sicher erkannt!",
			),
			talk(
				"Zu Besuch in der Schreibstube",
				"Im erfundenen Kloster leiht ein fremdes Kloster ein seltenes Buch für vier Wochen aus.",
				"monk",
				"toni",
				[
					[
						"In vier Wochen müssen wir dieses seltene Buch zurückschicken. Wie bleibt sein Wissen trotzdem in unserem Kloster?",
						[
							["Wir schreiben es im Skriptorium von Hand ab und legen die Kopie in die Bibliothek.", "Genau – durch das Kopieren wirkte ein geliehenes Buch dauerhaft weiter!", true],
							["Wir fotografieren die Seiten rasch mit einer Kamera.", "Im Mittelalter gab es keine Kameras – nur mühsame Handarbeit mit der Feder."],
						],
					],
					[
						"Und wer leitet eigentlich ein Frauenkloster nach der Ordensregel?",
						[
							["Eine Äbtissin leitet die Gemeinschaft der Nonnen.", "Richtig – ein Abt leitet ein Männerkloster, eine Äbtissin ein Frauenkloster.", true],
							["Immer der Burgherr der nächsten Ritterburg.", "Die geistliche Leitung lag bei Äbtissin oder Abt."],
						],
					],
				],
				"Gut aufgepasst im Skriptorium!",
				"Klasse beantwortet!",
			),
			mark(
				"text",
				"Typische Missverständnisse über Klöster prüfen",
				"Tippe die zwei *zutreffenden* Aussagen über mittelalterliche Klöster an.",
				[
					["Klöster konnten zugleich Orte des Gebets, der Bildung und Grundherren mit Landbesitz sein.", "Genau – geistliches Leben und Grundbesitz kamen oft zusammen.", true],
					["In Tegernsee kopierten und gestalteten Schreiber wie Froumund und Ellinger um 1000 Handschriften.", "Richtig – ein bekanntes bayerisches Beispiel.", true],
					["In einem Skriptorium wurden ausschließlich Getreidesäcke aus den Dörfern gelagert.", "Skriptorium bedeutet Schreibstube für Handschriften."],
					["Mönche und Nonnen beteten den ganzen Tag und verrichteten keinerlei praktische Arbeit.", "Gebet und praktische Arbeit in Garten, Küche oder Werkstatt gehörten zusammen."],
				],
				"Treffsicher geprüft!",
			),
		],
		tip: "Im Wort „Skriptorium“ steckt das lateinische Wort für „schreiben“.",
		slips: [
			"Vorräte lagerten in Kellern oder Scheunen, nicht in der Schreibstube.",
			"Das gemeinsame Gebet fand in der Kirche statt.",
		],
		practice: [
			choice(
				"p1",
				"Wie wurden Bücher in einem mittelalterlichen Kloster wie *Tegernsee* bewahrt und weitergegeben?",
				"Schreiber kopierten Handschriften von Hand für die Bibliothek.",
				[
					["Klöster druckten Bücher mit Metalllettern.", "Der Buchdruck mit Metalllettern entstand erst Jahrhunderte später um 1450."],
					["Mönche und Nonnen schickten geliehene Werke ungelesen an andere Klöster zurück.", "Gerade das Ausleihen und Abschreiben sicherte Texte über Jahrhunderte."],
				],
				"Durch sorgfältiges Abschreiben und Aufbewahren in Bibliotheken blieben alte Texte erhalten.",
				"Denk an die Aufgabe von Froumund und Ellinger im Skriptorium.",
			),
			choice(
				"p2",
				"Wer leitete die Gemeinschaft in einem mittelalterlichen *Frauenkloster*?",
				"eine Äbtissin",
				[
					["ein Zunftmeister", "Zunftmeister leiteten Handwerksgruppen in der Stadt."],
					["ein Königsbote", "Königsboten kontrollierten im Frankenreich die Grafen."],
				],
				"Eine Äbtissin leitete ein Frauenkloster, ein Abt ein Männerkloster – jeweils nach der Ordensregel.",
				"Wie heißt das weibliche Gegenstück zum Abt?",
			),
			tap(
				"p3",
				"Welche zwei Aufgaben gehörten neben dem *Gebet* oft zum Alltag eines Klosters?",
				[
					"Versorgung in Garten, Werkstatt oder für Kranke und Gäste",
					"Abschreiben und Bewahren von Büchern im Skriptorium",
					"Ausbildung von Rittern für Turniere im Burghof",
					"Wahl eines Gemeinderats nach bayerischer Gemeindeordnung",
				],
				[0, 1],
				"Arbeit zur Versorgung und Bildungsarbeit in Schreibstube und Bibliothek prägten viele Klöster.",
				"Trenne Klosteraufgaben von Burg und moderner Gemeinde.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum waren mittelalterliche *Handschriften* so selten und kostbar?",
				"Jedes einzelne Buch musste mühsam von Hand auf kostbarem Material abgeschrieben werden.",
				[
					["Weil im Mittelalter nur die Landesherren selbst Bücher lesen durften.", "In Klöstern wie Tegernsee arbeiteten geübte Schreiber und Gelehrte mit Büchern."],
					["Weil Handschriften nach einmaligem Vorlesen nicht aufbewahrt wurden.", "Bibliotheken bewahrten Handschriften im Gegenteil sorgfältig auf."],
				],
				"Ohne Buchdruck kostete eine einzige Handschrift viele Wochen Arbeit und teures Pergament.",
				"Überlege, wie lange man braucht, um ein ganzes Buch mit der Feder abzuschreiben.",
			),
			tap(
				"b2",
				"Welche zwei Punkte zeigen, dass Klöster nicht nur Gebetsorte, sondern auch *Wirtschafts- und Bildungszentren* waren?",
				[
					"Viele Klöster besaßen Land und erhielten als Grundherren Abgaben.",
					"In Skriptorien wurden Handschriften kopiert und in Bibliotheken bewahrt.",
					"Mönche und Nonnen verboten jede Arbeit in Garten und Werkstatt.",
					"Jedes Kloster schickte eigene Handelsflotten bis in die Anden.",
				],
				[0, 1],
				"Geistliche Gemeinschaften verbanden Gebet mit Grundbesitz, Versorgung und Schreibstuben.",
				"Suche nach einem Beispiel aus Besitz/Wirtschaft und einem aus Büchern/Wissen.",
			),
		],
		jobs: [
			"Beschreibe drei Tätigkeiten im Kloster und erkläre, wozu sie dienten.",
			"Erkläre, wie ein für vier Wochen geliehenes Buch im Skriptorium dauerhaft weiterwirken kann.",
		],
		starts: [
			"In der Kirche betete die Gemeinschaft …",
			"Im Garten und in der Küche sorgte das Kloster für …",
			"Im Skriptorium kopierten Schreibende …, sodass …",
		],
		topic: "Ordensregel, Gebet, Versorgung und Skriptorium (Tegernsee)",
		note: "Klöster verbanden Gebet, Versorgung, Wissen und Landbesitz.",
	},

	/* ---------- 3.3 Wer durfte bestimmen? ---------- */
	{
		id: "macht",
		picture: twoPowers,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Herzog (weltlich)",
					look: "1",
					say: "*Weltliche Herrschaft*: Ein *Herzog* verwaltete als Landesherr ein Gebiet, setzte Richter ein und forderte je nach Recht Abgaben.",
				},
				{
					text: "Abt / Äbtissin (geistlich)",
					look: "2",
					say: "*Geistliche Macht*: Ein *Abt* oder eine *Äbtissin* leitete das religiöse Leben des Klosters und achtete auf die Ordensregel.",
				},
				{
					text: "Überschneidung (Hofmark)",
					look: "3",
					say: "*Wichtig*: Bereiche überschnitten sich! Besaß ein Kloster Land oder eine *Hofmark*, konnte auch ein Abt *Abgaben* fordern oder kleine Dorffälle richten.",
				},
			],
		},
		finalLook: "0",
		hook: "Vergleiche *Herzog*, *Abt* und ihre *Überschneidung*! Verrät der Titel allein schon alle Rechte einer Person?",
		found: "*Geistliche Macht* beruhte auf dem kirchlichen Amt – doch durch Landbesitz und *Hofmark* konnten Klöster auch *weltliche Rechte* ausüben!",
		pieces: [
			{
				title: "Weltliche Herrschaft und geistliche Macht",
				look: "0",
				text: "*Weltliche Herrschaft* übte etwa ein *Herzog* aus: Gebiet verwalten, Abgaben fordern, Richter bestellen. *Geistliche Macht* beruhte auf einem kirchlichen Amt: Ein *Abt* oder eine *Äbtissin* leitete Gebet, Ordensregel und Gemeinschaft.",
				chips: [
					[
						c("fire", "Weltlich", "Herzog · Verwaltung · Gericht"),
						c("water", "Geistlich", "Abt/Äbtissin · Gebet · Regel"),
					],
				],
			},
			{
				title: "Wo sich beide Bereiche überschnitten",
				look: "3",
				text: "Ein Kloster konnte als *Grundherr* Land besitzen und Abgaben von Höfen verlangen. In Bayern besaßen manche Klöster zudem eine *Hofmark* – einen Bezirk, in dem der Abt für bestimmte kleine Streitfälle *weltliche Gerichtsrechte* (z. B. Geldbußen) ausüben durfte.",
				chips: [
					[
						c("earth", "Grundherr", "Landbesitz → Abgaben"),
						c("sun", "Hofmark", "Gerichtsrecht für bestimmte Fälle"),
					],
				],
			},
			{
				title: "Der Titel allein reicht nicht",
				look: "3",
				text: "Wer im Mittelalter richten durfte, hing immer vom *Ort*, den dort *geltenden Rechten* und der *Art des Streitfalls* ab. Darum reicht der Titel „Abt“ oder „Herzog“ allein nicht aus – man muss die Rechte vor Ort kennen.",
				chips: [
					[
						c("law", "Immer prüfen", "Welcher Ort? Welches Recht? Welcher Fall?"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welche Art von Macht siehst du?",
				"Ordne die sechs Fälle aus unserem erfundenen Beispiel zu.",
				[
					["gei", "Geistliche Aufgabe", "water"],
					["wel", "Weltliches Herrschaftsrecht", "fire"],
				],
				[
					["Der Abt ordnet die gemeinsamen Gebetszeiten im Kloster.", "gei", "Er leitet das religiöse Leben."],
					["Der Abt achtet auf die Einhaltung der Ordensregel.", "gei", "Die Regel gehört zum geistlichen Amt."],
					["Eine Äbtissin nimmt eine neue Nonne in die Gemeinschaft auf.", "gei", "Leitung des Ordens ist geistlich."],
					["Der Herzog bestellt einen Richter für sein Gebiet.", "wel", "Ein typisches weltliches Herrschaftsrecht."],
					["Das Kloster fordert von einem Hof die fällige Abgabe.", "wel", "Hier handelt das Kloster als Grundherr."],
					["Das Dorfgericht des Abtes entscheidet über einen Zaunstreit.", "wel", "Ein Gerichtsrecht ist weltlich – auch wenn ein Abt es ausübt."],
				],
				"Scharf getrennt! Entscheidend ist das Recht in der Situation.",
			),
			talk(
				"Aussage prüfen: „Ein Abt entscheidet jeden Streit!“",
				"Ein Mitschüler behauptet im erfundenen Gespräch, ein Abt dürfe überall über jeden Streit richten.",
				"abbot",
				"samira",
				[
					[
						"Mein Dorfgericht darf im Beispiel kleine Streitfälle behandeln. Heißt das, ich darf überall über jedes Verbrechen urteilen?",
						[
							["Nein – es kommt immer auf die Rechte des Ortes und die Art des Streitfalls an.", "Genau! Mein Gerichtsrecht galt nur für bestimmte Fälle im Dorf.", true],
							["Ja, jeder Abt stand im Mittelalter automatisch über allen Herzögen.", "Rechte waren örtlich begrenzt und genau verteilt."],
						],
					],
					[
						"Und wenn mein Kloster von einem Hof Getreideabgaben verlangt – ist das eine geistliche oder eine weltliche Handlung?",
						[
							["Ein weltliches Recht, weil das Kloster hier als Grundherr handelt.", "Perfekt unterschieden!", true],
							["Eine geistliche Aufgabe wie das Morgengebet.", "Abgaben beruhen auf Landbesitz, nicht auf dem Gebet."],
						],
					],
				],
				"Du trennst Titel und konkretes Recht messerscharf!",
				"Klasse geprüft!",
			),
			mark(
				"text",
				"Was stimmt über Herzog, Abt und Hofmark?",
				"Tippe die zwei *zutreffenden* Aussagen an.",
				[
					["In einer bayerischen Hofmark konnte auch ein Kloster bestimmte Gerichtsrechte besitzen.", "Genau – das zeigt die Überschneidung beider Bereiche.", true],
					["Um zu wissen, wer richten durfte, muss man Ort, geltende Rechte und Streitfall kennen.", "Richtig – der bloße Titel reicht nicht.", true],
					["Klöster durften im Mittelalter niemals Land besitzen oder Abgaben einnehmen.", "Viele Klöster waren sogar bedeutende Grundherren."],
					["Herzöge leiteten im Mittelalter die Gebetszeiten in den Klöstern.", "Das geistliche Leben leiteten Abt oder Äbtissin."],
				],
				"Alles richtig erkannt!",
			),
		],
		tip: "Trenne religiöse Leitung im Kloster von Besitz, Pacht und Abgaben.",
		slips: [
			"Abgaben von einem Hof beruhen auf Grundbesitz – das ist ein weltliches Recht.",
			"Ein Pachtvertrag betrifft Besitz und Wirtschaft, nicht das geistliche Amt.",
		],
		practice: [
			choice(
				"p1",
				"Welche Aufgabe gehört eindeutig zur *weltlichen Herrschaft* eines Herzogs?",
				"Gebiete verwalten und Richter bestellen",
				[
					["Gebetszeiten im Kloster ordnen", "Das gehört zur geistlichen Leitung durch Abt oder Äbtissin."],
					["neue Nonnen in eine Ordensgemeinschaft aufnehmen", "Die Leitung eines Ordens ist eine geistliche Aufgabe."],
				],
				"Ein Herzog übte weltliche Herrschaft aus: Er verwaltete ein Gebiet, bestellte Richter und konnte je nach Recht Abgaben fordern.",
				"Trenne die Aufgaben des Herzogs von der Leitung eines Klosters.",
			),
			choice(
				"p2",
				"Was war in Bayern eine mittelalterliche *Hofmark*?",
				"ein Bezirk, in dem ein Grundherr – auch ein Kloster – bestimmte Gerichtsrechte hatte",
				[
					["ein ummauerter Marktplatz im Zentrum einer Stadt", "Die Hofmark war ein ländlicher Gerichts- und Herrschaftsbezirk."],
					["eine Versammlung aller wahlberechtigten Bürger vor Ort", "Eine Hofmark beruhte auf Grundherrschaft, nicht auf Wahlen."],
				],
				"In einer Hofmark übten Adelige oder Klöster für bestimmte Streitfälle eigene Gerichtsrechte aus.",
				"Denk an das Beispiel, wie ein Kloster zu weltlichen Gerichtsrechten kam.",
			),
			tap(
				"p3",
				"Welche zwei Beispiele zeigen, dass ein *Kloster* auch *weltliche Rechte* ausüben konnte?",
				[
					"Es verlangte als Grundherr Abgaben von dazugehörigen Bauernhöfen.",
					"Ein Dorfgericht des Abtes entschied in einer Hofmark über kleine Streitfälle.",
					"Die Mönche trafen sich morgens zum gemeinsamen Gebet in der Kirche.",
					"Die Äbtissin achtete auf die Einhaltung der Ordensregel.",
				],
				[0, 1],
				"Abgaben aus Grundbesitz und Gerichtsrechte in einer Hofmark sind weltliche Rechte, auch wenn Geistliche sie nutzen.",
				"Achte auf Besitz, Abgaben und Gericht – nicht auf Gebet.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum reicht es im Mittelalter *nicht*, nur den Titel „Abt“ zu kennen, um zu wissen, ob er über einen Streit richten darf?",
				"Rechte hingen von Ort, Urkunde und Streitfall ab.",
				[
					["Ein Abt durfte im Mittelalter niemals über weltliche Streitfälle richten.", "In einer Hofmark konnten Äbte sehr wohl über bestimmte Fälle richten."],
					["In jedem Dorf urteilte grundsätzlich immer der Herzog in eigener Person.", "Gerichtsrechte waren im Mittelalter auf verschiedene Herrschaftsträger verteilt."],
				],
				"Mittelalterliche Rechte waren örtlich sehr verschieden – man muss immer die konkreten Rechte vor Ort prüfen.",
				"Welche zwei Informationen brauchst du über den bloßen Titel hinaus?",
			),
			choice(
				"b2",
				"Ein Kloster erhält von einem Dorf Getreideabgaben und verhängt im Dorfgericht eine Geldbuße.\nWelche Beschreibung trifft diese Rolle am genauesten?",
				"Es handelt in weltlichen Grund- und Gerichtsrechten.",
				[
					["Es übt hier reine Seelsorge aus.", "Abgaben und Geldbußen sind weltliche Herrschaftsrechte."],
					["Das Kloster entscheidet hier nach der modernen bayerischen Gemeindeordnung.", "Die heutige Gemeindeordnung gilt erst in der modernen Demokratie."],
				],
				"Entscheidend für „geistlich“ oder „weltlich“ ist die ausgeübte Befugnis, nicht allein das Gewand der Person.",
				"Frage dich: Beruhen Abgaben und Geldbuße auf dem Gebet oder auf Grund- und Gerichtsrechten?",
			),
		],
		jobs: [
			"Stelle Herzog und Abt gegenüber und erkläre, warum ein Abt Abgaben verlangen konnte.",
			"Prüfe die Behauptung „Wo ein Abt lebt, entscheidet er über jeden Streit“ mit dem Fall aus der Werkstatt.",
		],
		starts: [
			"Der Herzog übte weltliche Herrschaft aus, indem …",
			"Der Abt hatte geistliche Macht, weil …",
			"Durch Landbesitz oder eine Hofmark konnte das Kloster aber auch …",
		],
		topic: "Weltliche Herrschaft, geistliche Macht und Hofmark",
		note: "Geistliche Ämter und weltliche Rechte konnten sich überschneiden.",
	},

	/* ---------- 3.4 Wer konnte etwas lernen? ---------- */
	{
		id: "bildung",
		picture: learningPlaces,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "hof",
					x: 140,
					y: 250,
					r: 84,
					label: "Lernen am Adelshof",
					ask: "Was lernte ein Kind an einem adeligen Hof?",
					answer: "Je nach Aufgabe gehörten *höfische Umgangsformen* und *Reiten* zur Ausbildung am Adelshof.",
				},
				{
					id: "skript",
					x: 400,
					y: 250,
					r: 84,
					label: "Lernen in Schreibstube oder Klosterschule",
					ask: "Wo lernte man im Mittelalter Lesen, Schreiben und Latein?",
					answer: "Vor allem in *Kloster-* oder *Stadtschulen* und Schreibstuben – auch Mädchen konnten etwa im *Frauenkloster* lesen lernen.",
				},
				{
					id: "werk",
					x: 660,
					y: 250,
					r: 84,
					label: "Lernen in der Handwerkswerkstatt",
					ask: "Wie lernte ein Lehrling in der Handwerkswerkstatt?",
					answer: "Durch *Zuschauen*, *Üben* und Rückmeldung von Meisterin oder Meister – etwa Leder zuschneiden und Schuhe nähen!",
				},
			],
		},
		finalLook: "hof skript werk",
		hook: "Tippe *Adelshof*, *Schreibstube* und *Werkstatt* an! Warum wuchsen zwei gleichaltrige Kinder ganz verschieden auf?",
		found: "Es gab im Mittelalter *keine allgemeine Schulpflicht* – Familie, Wohnort, Besitz und Geschlecht bestimmten die Lernwege!",
		pieces: [
			{
				title: "Keine allgemeine Schulpflicht im Mittelalter",
				look: "hof skript werk",
				text: "Eine *allgemeine Schulpflicht* wie heute gab es im Mittelalter nicht. Viele Kinder lernten durch *Zuschauen und Mithelfen* in der Familie. Je nach *Familie*, *Wohnort*, *Besitz* und *Geschlecht* sahen ihre Lernwege völlig verschieden aus.",
				chips: [
					[
						c("fire", "Unterschied zu heute", "kein gemeinsamer Pflichtunterricht"),
						c("people", "Einflüsse", "Familie · Wohnort · Besitz · Geschlecht"),
					],
				],
			},
			{
				title: "Drei Lernorte: Hof, Schreibstube, Werkstatt",
				look: "skript",
				text: "Am *Adelshof* übte man Reiten und Umgangsformen. In *Kloster-* oder *Stadtschulen* lernte man Lesen, Schreiben und Latein. In der *Handwerkswerkstatt* erwarben Lehrlinge praktische Fertigkeiten – etwa Leder zuschneiden und nähen.",
				chips: [
					[
						c("water", "Schreibstube", "Lesen, Schreiben & Latein"),
						c("land", "Werkstatt", "Handgriffe durch Üben"),
					],
				],
			},
			{
				title: "Hindernisse und Chancen im Alltag",
				look: "werk",
				text: "Auch Mädchen lernten – etwa Lesen im *Frauenkloster* oder Handwerk in der *Familienwerkstatt*. Ein Dorfkind, das früh auf dem Hof mitarbeiten musste und weit weg von jeder Schule lebte, hatte dagegen kaum Gelegenheit zum Schulbesuch.",
				chips: [
					[
						c("sun", "Gemeinsamkeit", "Zuschauen, Üben & Rückmeldung"),
						c("earth", "Hürde", "weite Wege & Arbeit auf dem Hof"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Drei Lernorte",
				"Ordne die Berichte dreier erfundener Kinder ihrem Lernort zu.",
				[
					["hof", "Am Adelshof", "fire"],
					["skr", "In der Schreibstube", "water"],
					["wrk", "In der Werkstatt", "land"],
				],
				[
					["Ich lerne, wie man Gäste beim Empfang des Herzogs begrüßt.", "hof", "Höfische Umgangsformen lernte man am Hof."],
					["Auf dem Burghof übe ich unter Anleitung das Reiten.", "hof", "Reiten gehörte zur adeligen Ausbildung."],
					["Ich kopiere mit der Feder eine Seite aus einem Klosterbuch.", "skr", "Handschriften entstanden in der Schreibstube."],
					["Mein Lehrer hilft mir, lateinische Wörter der Vorlage zu lesen.", "skr", "Die Buchvorlage verweist auf die Schreibstube."],
					["Ich übe mit meiner Meisterin, Leder für Schuhe zuzuschneiden.", "wrk", "Handwerkliche Fertigkeiten lernte man in der Werkstatt."],
					["Der Meister zeigt mir eine feste Naht für die Schuhe.", "wrk", "Praktisches Üben am Werkstück."],
				],
				"Alle drei Lernorte klar zugeordnet!",
			),
			talk(
				"Wie lerne ich im Dorf lesen?",
				"In einem erfundenen Dorf weit weg von der nächsten Schule will ein Kind lesen lernen, muss aber tagsüber mitarbeiten.",
				"pupil",
				"toni",
				[
					[
						"Ich muss tagsüber auf dem Hof helfen, und die nächste Schule ist viele Kilometer entfernt. Was ist mein größtes Hindernis?",
						[
							["Der weite Weg und die tägliche Arbeit auf dem Hof lassen kaum Zeit für eine Schule.", "Genau – Wohnort und Arbeitspflichten begrenzten oft die Chancen.", true],
							["Im Mittelalter war es Kindern unter zwölf Jahren streng verboten, Buchstaben anzuschauen.", "Es fehlten eher Zeit, Nähe zur Schule und eine allgemeine Schulpflicht."],
						],
					],
					[
						"Gibt es trotzdem eine mögliche Chance, Buchstaben zu lernen?",
						[
							["Nur, wenn jemand im Dorf lesen kann und abends Zeit hat, es dir beizubringen.", "Richtig – ohne so eine Person und freie Zeit blieb es sehr schwer.", true],
							["Ja, jedes mittelalterliche Dorf hatte einen kostenlosen Schulbus zur nächsten Stadt.", "Weder Schulpflicht noch Schulbusse gab es damals."],
						],
					],
				],
				"Du siehst die Hürden und Bedingungen sehr realistisch!",
				"Gut überlegt!",
			),
			mark(
				"text",
				"Gemeinsamkeiten und Unterschiede prüfen",
				"Tippe die zwei *zutreffenden* Aussagen über Bildung im Mittelalter an.",
				[
					["In Werkstatt und Schreibstube lernte man durch Zuschauen, Üben und Rückmeldung Erfahrener.", "Genau – das verbindet beide Lernorte.", true],
					["Mädchen konnten etwa in einem Frauenkloster lesen oder in der Familienwerkstatt Handwerk lernen.", "Richtig – Lernwege hingen aber stark von Familie und Ort ab.", true],
					["Im Mittelalter gingen alle Kinder ab sechs Jahren in dieselbe Grundschule.", "Eine allgemeine Schulpflicht entstand erst Jahrhunderte später."],
					["Nur Kinder auf Bauernhöfen lernten im Mittelalter das Reiten und höfische Begrüßungen.", "Reiten und höfische Umgangsformen gehörten zum Adelshof."],
				],
				"Prima geprüft!",
			),
		],
		tip: "Frag dich: Gab es im Mittelalter schon eine gemeinsame Schule für alle Kinder?",
		slips: [
			"Es gab gerade keine allgemeine Schulpflicht mit einheitlichem Unterricht.",
			"Auch ältere Kinder und Jugendliche lernten in Werkstätten, Klöstern oder am Hof.",
		],
		practice: [
			choice(
				"p1",
				"Wo lernte ein *Schuhmacherlehrling* das Zuschneiden und Nähen von Leder?",
				"in einer Handwerkswerkstatt",
				[
					["beim Empfang von Gesandten am Adelshof", "Am Adelshof lernte man höfische Umgangsformen und Reiten."],
					["in der allgemeinen Pflichtschule des Dorfes", "Eine allgemeine Schulpflicht gab es im Mittelalter noch nicht."],
				],
				"Handwerkliche Fertigkeiten lernten Lehrlinge direkt bei Meisterin oder Meister in der Werkstatt.",
				"Wo wurden Schuhe hergestellt und genäht?",
			),
			choice(
				"p2",
				"Warum hatten Kinder im Mittelalter *sehr verschiedene Möglichkeiten* zu lernen?",
				"Wohnort, Familie, Besitz und fehlende Schulpflicht prägten ihren Weg.",
				[
					["Jedes Kind wählte sein Schulfach selbst.", "Es gab gar kein freies Schulsystem für alle Kinder."],
					["Es gab im ganzen Mittelalter noch keine einzige Kloster- oder Stadtschule.", "Es gab durchaus Kloster- und Stadtschulen, aber nur für wenige Kinder erreichbar."],
				],
				"Ohne allgemeine Schulpflicht entschieden Herkunft, Wohnort, Arbeitspflichten und Geschlecht über Lernchancen.",
				"Nenne Gründe, warum ein Dorfkind anders lernte als ein Adels- oder Stadtkind.",
			),
			tap(
				"p3",
				"Welche zwei Aussagen über *Lernen im Mittelalter* stimmen?",
				[
					"Viele Kinder lernten zuerst durch Zuschauen und Mithelfen in der Familie.",
					"In Kloster- oder Stadtschulen wurden Lesen und Schreiben unterrichtet.",
					"Jedes Dorfkind hatte Anspruch auf täglichen Lateinunterricht.",
					"Mädchen durften weder im Kloster noch in der Familie etwas lernen.",
				],
				[0, 1],
				"Familie, Werkstatt, Hof und einzelne Kloster- oder Stadtschulen bildeten ein sehr ungleiches Netz an Lernwegen.",
				"Prüfe genau, wo man damals wirklich lernen konnte.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Was haben das Lernen in einer *Schusterwerkstatt* und das Lernen in einer *Schreibstube* trotz verschiedener Inhalte gemeinsam?",
				"An beiden Orten lernten junge Menschen durch Zuschauen, eigenes Üben und Rückmeldung.",
				[
					["An beiden Orten wurde vor allem die lateinische Sprache geübt.", "Latein prägte Schreibstube und Klosterschule, nicht die Schusterwerkstatt."],
					["Beide Orte standen jedem Dorfkind ab dem sechsten Lebensjahr offen.", "Der Zugang hing stark von Wohnort, Familie und freien Plätzen ab."],
				],
				"Ob Handgriff mit der Nadel oder Buchstaben mit der Feder: Übung unter erfahrener Anleitung prägte beide Orte.",
				"Schau nicht auf das Produkt, sondern auf die Art des Lernens.",
			),
			choice(
				"b2",
				"Warum ist unsere heutige *allgemeine Schulpflicht* ein großer Schritt im Vergleich zum Mittelalter?",
				"Alle Kinder erhalten Zugang zu Grundbildung.",
				[
					["Weil Kinder heute überhaupt nicht mehr in Handwerksbetrieben lernen.", "Im Gegenteil: Nach der Schule steht die duale Ausbildung im Handwerk offen."],
					["Weil heute alle Kinder verbindlich denselben Beruf wie ihre Eltern wählen.", "Gerade heute gilt die freie Berufswahl nach dem Grundgesetz."],
				],
				"Allgemeine Schulpflicht macht Lesen, Schreiben und Grundbildung zu einem Recht für alle Kinder.",
				"Vergleiche die Chancen eines Dorfkinds damals und heute.",
			),
		],
		jobs: [
			"Vergleiche das Lernen in der Werkstatt und in der Schreibstube (Unterschied & Gemeinsamkeit).",
			"Beschreibe für ein Dorfkind ohne nahe Schule ein Hindernis und einen möglichen Lernweg.",
		],
		starts: [
			"In der Handwerkswerkstatt lernt ein Lehrling …, in der Schreibstube …",
			"Gemeinsam ist beiden Lernorten, dass …",
			"Für ein Dorfkind war der Weg schwer, weil …",
		],
		topic: "Lernorte im Mittelalter: Familie, Hof, Schreibstube, Werkstatt",
		note: "Ohne Schulpflicht bestimmten Herkunft und Ort die Lernchancen.",
	},

	/* ---------- 3.5 Die Ständegesellschaft ---------- */
	{
		id: "staende",
		picture: threeEstates,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "klerus",
					x: 202,
					y: 100,
					r: 56,
					label: "Oberste Stufe: Klerus",
					ask: "Wer gehört im Drei-Stände-Modell zum Klerus?",
					answer: "Der *Klerus* ist die *Geistlichkeit* (Priester, Mönche, Nonnen) – seine Aufgabe im Modell war das *Beten*.",
				},
				{
					id: "adel",
					x: 202,
					y: 200,
					r: 68,
					label: "Mittlere Stufe: Adel",
					ask: "Welche Aufgabe hatte der Adel im Modell?",
					answer: "Der *Adel* (z. B. Herzöge, Grafen) sollte *herrschen und schützen* – er hatte besondere Rechte und Einfluss.",
				},
				{
					id: "arbeit",
					x: 202,
					y: 312,
					r: 82,
					label: "Unterste Stufe: Arbeitende Menschen",
					ask: "Wer sorgte für Nahrung und Waren?",
					answer: "Die *arbeitenden Menschen*: vor allem *Bauern und Bäuerinnen*, in vereinfachten Modellen auch *Handwerker* und *Kaufleute*.",
				},
				{
					id: "grenze",
					x: 598,
					y: 344,
					r: 56,
					label: "Grenze des Modells",
					ask: "Zeigt das Drei-Stände-Modell die ganze Wirklichkeit genau?",
					answer: "Nein! Es ist eine *Vereinfachung*: Eine reiche Kaufmannsfamilie hatte viel mehr Einfluss als ein abhängiger Bauer – und ein Eintritt ins Kloster konnte den Stand wechseln.",
				},
			],
		},
		finalLook: "klerus adel arbeit grenze",
		hook: "Tippe die drei *Stände* und die *Modell-Grenze* an! Warum hatten Menschen damals so ungleiche Rechte?",
		found: "Das *Drei-Stände-Modell* ordnet *Klerus*, *Adel* und *Arbeitende* – zeigt aber nicht jeden Lebensweg genau!",
		pieces: [
			{
				title: "Die drei Stände und ihre Aufgaben",
				look: "klerus adel arbeit",
				text: "Ein verbreitetes mittelalterliches Modell teilte die Gesellschaft in drei *Stände*: Der *Klerus* (Geistlichkeit) sollte *beten*, der *Adel* sollte *herrschen und schützen*, und die *arbeitenden Menschen* (Bauern, vereinfacht auch Handwerker und Kaufleute) sorgten für *Nahrung und Waren*.",
				chips: [
					[
						c("people", "Klerus", "Geistlichkeit · beten"),
						c("fire", "Adel", "herrschen & schützen"),
					],
					[c("land", "Arbeitende", "Nahrung & Waren erzeugen")],
				],
			},
			{
				title: "Hierarchie: ungleiche Rechte durch Herkunft",
				look: "adel",
				text: "Die Ordnung war *hierarchisch*: *Klerus* und *Adel* besaßen häufig besondere Rechte und verlangten etwa Abgaben von abhängigen Bauern. Meist prägte schon die *Herkunft* den Stand und die Möglichkeiten eines Kindes.",
				chips: [
					[
						c("law", "Hierarchie", "Rechte & Pflichten ungleich verteilt"),
						c("earth", "Herkunft", "prägte Chancen von Geburt an"),
					],
				],
			},
			{
				title: "Was das Modell vereinfacht",
				look: "grenze",
				text: "Das Modell zeigt ein Wunschbild, keine genauen Bevölkerungszahlen. Innerhalb des dritten Stands lebten Menschen sehr verschieden: Ein wohlhabender *Kaufmann* hatte oft weit mehr Einfluss als eine abhängige *Bauernfamilie*. Und der Eintritt ins *Kloster* öffnete manchen einen Wechsel.",
				chips: [
					[
						c("sun", "Unterschied", "reicher Kaufmann ≠ abhängiger Bauer"),
						c("water", "Wechselweg", "Eintritt ins Kloster möglich"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Ordne die Beispiele in das Modell ein",
				"Wohin gehört jede Person aus dem erfundenen Beispiel?",
				[
					["kle", "Klerus", "people"],
					["ade", "Adel", "fire"],
					["arb", "Arbeitende Menschen", "land"],
				],
				[
					["Eine Äbtissin leitet eine Gemeinschaft von Nonnen.", "kle", "Sie gehört im Modell zur Geistlichkeit."],
					["Ein Priester betreut eine Gemeinde.", "kle", "Priester zählen zum Klerus."],
					["Ein Graf verwaltet Ländereien seiner Familie.", "ade", "Der Titel Graf verweist auf den Adel."],
					["Eine Herzogin empfängt Gäste am Hof.", "ade", "Sie gehört zur weltlichen Adelsfamilie."],
					["Eine Bäuerin bestellt das Feld und gibt Korn ab.", "arb", "Feldarbeit gehört zum dritten Stand."],
					["Ein Kaufmann verkauft Salz auf dem Markt.", "arb", "Im vereinfachten Modell zählt auch Handel zu den Arbeitenden."],
				],
				"Das Modell sitzt sicher!",
			),
			talk(
				"Reicht das Drei-Stände-Modell aus?",
				"Ein wohlhabender Kaufmann auf dem Markt diskutiert mit dir über die Ständepyramide.",
				"merchant",
				"samira",
				[
					[
						"Im Modell stehe ich zusammen mit einem unfreien Bauern in derselben Gruppe „Arbeitende“. Lebten wir denn wirklich gleich?",
						[
							["Nein – du konntest durch Handel reich und einflussreich sein, während abhängige Bauern streng gebunden waren.", "Genau! Darum fasst das Modell sehr unterschiedliche Menschen zusammen.", true],
							["Ja, im dritten Stand verdienten alle Menschen exakt gleich viel Geld.", "Einkommen und Rechte unterschieden sich innerhalb dieser Gruppe enorm."],
						],
					],
					[
						"Und war es wirklich unmöglich, jemals in einen anderen Stand zu wechseln?",
						[
							["Meist prägte die Herkunft den Stand, doch etwa der Eintritt ins Kloster war ein möglicher Weg.", "Richtig – die Ordnung war streng, aber nicht ganz ohne Ausnahmen!", true],
							["Jeder durfte jedes Jahr per Abstimmung seinen Stand neu wählen.", "Freie Wahl der Stellung gab es in der Ständegesellschaft nicht."],
						],
					],
				],
				"Du liest Modelle kritisch statt blind!",
				"Hervorragend erklärt!",
			),
			mark(
				"text",
				"Ständemodell genau prüfen",
				"Tippe die zwei *zutreffenden* Aussagen über das Drei-Stände-Modell an.",
				[
					["Das Modell zeigt, wie Rechte und Aufgaben ungleich verteilt sein sollten, nennt aber keine genauen Einwohnerzahlen.", "Richtig – ein Modell vereinfacht immer.", true],
					["Klerus und Adel hatten oft mehr politischen Einfluss als abhängige Bauernfamilien.", "Genau das macht die Ordnung hierarchisch.", true],
					["Im Drei-Stände-Modell bezeichnet „Klerus“ die Handwerker in den Städten.", "Klerus bedeutet Geistlichkeit (Priester, Mönche, Nonnen)."],
					["Ein Ständemodell beweist, dass alle Bauern und Kaufleute dieselben Rechte besaßen.", "Gerade das Beispiel des Kaufmanns zeigt die Unterschiede innerhalb der Gruppe."],
				],
				"Klasse geurteilt!",
			),
		],
		tip: "Denk an Priester, Mönche und Nonnen.",
		slips: [
			"Adelsfamilien bildeten im Modell einen eigenen, zweiten Stand.",
			"Handwerker gehörten im vereinfachten Modell zu den arbeitenden Menschen.",
		],
		practice: [
			choice(
				"p1",
				"Welche drei Gruppen unterscheidet das mittelalterliche *Drei-Stände-Modell*?",
				"Klerus, Adel und Arbeitende",
				[
					["Gemeinderat, Bürgermeisterin und Bauamt", "Das sind Organe einer heutigen bayerischen Gemeinde."],
					["Pharao, Schreiber und abhängige Bauern", "Das gehört zur ägyptischen Gesellschaft aus GPG 5, nicht ins europäische Mittelalter."],
				],
				"Im europäischen Mittelalter ordnete das Modell Geistlichkeit (Klerus), Adel und Arbeitende (Bauern, Handwerker, Kaufleute).",
				"Ordne den drei Aufgaben Beten – Schützen – Versorgen ihre Gruppen zu.",
			),
			choice(
				"p2",
				"Warum bezeichnet man die Ständegesellschaft als *hierarchisch*?",
				"weil Rechte, Pflichten und politischer Einfluss nach Rang ungleich verteilt waren",
				[
					["weil alle drei Stände dieselben Rechte besaßen", "Gerade Sonderrechte von Adel und Klerus machten die Ungleichheit aus."],
					["weil die Gruppen ihre Aufgaben regelmäßig tauschten", "Die Stellung wurde meist vererbt, nicht regelmäßig getauscht."],
				],
				"Oben standen Gruppen mit besonderen Rechten (wie Abgabenforderungen), unten Menschen mit vielen Pflichten.",
				"Was bedeutet eine Rangordnung von oben nach unten?",
			),
			tap(
				"p3",
				"Welche zwei Aussagen beschreiben *Grenzen* des vereinfachten Drei-Stände-Modells?",
				[
					"Es fasst reiche Stadtkaufleute und abhängige Bauern in einer Gruppe zusammen.",
					"Es nennt keine genauen Bevölkerungszahlen und zeigt nicht jeden Lebensweg.",
					"Es behauptet, dass alle Menschen damals freie Berufswahl hatten.",
					"Es stammt aus dem Grundgesetz der Bundesrepublik Deutschland.",
				],
				[0, 1],
				"Modelle helfen beim Überblick, vereinfachen aber die vielfältige Wirklichkeit.",
				"Woran merkst du, dass das Modell die Realität stark vereinfacht?",
			),
		],
		bonus: [
			choice(
				"b1",
				"Aus GPG 5 kennst du schon die Gesellschaftspyramide im Alten Ägypten.\nWas hilft dir beim Lesen *beider* Modelle?",
				"Prüfen, wer Macht hat – und was das Modell vereinfacht.",
				[
					["Beide zeigen exakt dieselben Gruppen.", "Ägypten und europäisches Mittelalter unterscheiden sich stark in Religion und Aufbau."],
					["Beide Modelle bilden die exakten Einwohnerzahlen jedes Standes maßstäblich ab.", "Historische Modelle ordnen Rechte und Aufgaben, liefern aber keine exakten Volkszählungen."],
				],
				"Ein historisches Modell ist immer ein Werkzeug zum Ordnen, kein genaues Abbild jedes einzelnen Lebens.",
				"Überlege, welche Frage du an jedes Gesellschaftsmodell stellen solltest.",
			),
			choice(
				"b2",
				"Warum ist das Beispiel einer *wohlhabenden Kaufmannsfamilie* besonders nützlich, um das Ständemodell zu ergänzen?",
				"Sie zeigt, dass wirtschaftlicher Einfluss und Vermögen das einfache Dreiermodell sprengten.",
				[
					["Weil wohlhabende Kaufleute im Mittelalter automatisch zum Klerus zählten.", "Kaufleute waren weltliche Händler, keine Geistlichen."],
					["Weil Kaufleute in mittelalterlichen Städten keine Steuern zahlen mussten.", "Auch Stadtbürger zahlten Abgaben; entscheidend ist ihr wachsender Einfluss im dritten Stand."],
				],
				"Wer nur die drei Stufen sieht, übersieht die wachsende Bedeutung wohlhabender Stadtbürger.",
				"Vergleiche Stellung und Einfluss eines reichen Kaufmanns mit einem abhängigen Bauern.",
			),
		],
		jobs: [
			"Beschreibe die drei Stände und erkläre an einem Beispiel, was daran hierarchisch war.",
			"Erkläre am Beispiel einer wohlhabenden Kaufmannsfamilie, warum sie das Ständemodell ergänzt.",
		],
		starts: [
			"Das Ständemodell unterscheidet Klerus (…), Adel (…) und …",
			"Hierarchisch war diese Ordnung, weil …",
			"Das Beispiel einer Kaufmannsfamilie ergänzt das Modell, denn …",
		],
		topic: "Klerus, Adel, Arbeitende – Hierarchie und Grenzen des Modells",
		note: "Das Drei-Stände-Modell ordnet ungleiche Rechte, vereinfacht aber.",
	},

	/* ---------- 3.6 Bauern, Handwerker und Kaufleute ---------- */
	{
		id: "stadt-land",
		picture: marketLink,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "land",
					x: 136,
					y: 256,
					r: 72,
					label: "Bauernhof auf dem Land",
					ask: "Wie lebten viele Bauernfamilien auf dem Land?",
					answer: "Sie bauten *Korn* an; wer Land eines *Grundherrn* nutzte, schuldete Abgaben oder Arbeit – bei *Unfreiheit* war sogar der Wegzug eingeschränkt.",
				},
				{
					id: "handel",
					x: 400,
					y: 266,
					r: 74,
					label: "Marktstand und Salzhändler",
					ask: "Wie verband der Markt Dorf und Stadt?",
					answer: "Auf dem *Markt* brachten Bauern Korn, *Kaufleute* verkauften Waren wie *Salz* von auswärts und Handwerker boten ihre Stücke an!",
				},
				{
					id: "handwerk",
					x: 660,
					y: 256,
					r: 74,
					label: "Werkstatt der Schusterin",
					ask: "Wer ordnete das Handwerk in vielen Städten?",
					answer: "Eine *Zunft* regelte *Ausbildung* und Zugang zum Handwerk; das *Bürgerrecht* gab zusätzliche Rechte – aber nicht jeder Stadtbewohner besaß es!",
				},
			],
		},
		finalLook: "land handel handwerk",
		hook: "Tippe *Bauernhof*, *Marktstand* und *Werkstatt* an! Wie hingen Dorf und Stadt über Waren und Regeln zusammen?",
		found: "*Landwirtschaft*, *Handwerk* und *Handel* brauchten einander – doch *Besitz*, *Zunft* und *Bürgerrecht* bestimmten die Spielräume!",
		pieces: [
			{
				title: "Bauernfamilien zwischen eigenem Hof und Abhängigkeit",
				look: "land",
				text: "Auf dem Land bestellten Bauernfamilien Felder und bewahrten Saatgut auf. Wer Land eines *Grundherrn* bewirtschaftete, schuldete Teile der Ernte, Geld oder Arbeit. Bei *persönlicher Unfreiheit* durfte man den Hof oft nicht einfach verlassen.",
				chips: [
					[
						c("earth", "Landwirtschaft", "Korn, Ernte & Saatgut"),
						c("fire", "Bindung", "Abgaben · Wegzug oft eingeschränkt"),
					],
				],
			},
			{
				title: "Handwerk, Zunft und Bürgerrecht in der Stadt",
				look: "handwerk",
				text: "In Werkstätten stellten Handwerkerinnen und Handwerker wie eine *Schusterin* neue Produkte her. *Zünfte* regelten Ausbildung und Zugang zum Beruf. Das städtische *Bürgerrecht* brachte wichtige Rechte, aber längst nicht alle Stadtbewohner besaßen es.",
				chips: [
					[
						c("water", "Handwerk", "Werkstatt & Zunftregeln"),
						c("law", "Bürgerrecht", "besondere Rechte, nicht für alle"),
					],
				],
			},
			{
				title: "Handel auf dem Markt als Brücke",
				look: "handel",
				text: "Ein *Kaufmann* stellte Waren nicht selbst her, sondern kaufte etwa *Salz* auswärts ein und verkaufte es weiter. Über den *Markt* griffen alle drei Rollen ineinander: Bauern lieferten Lebensmittel, Handwerker fertigten Waren und Händler brachten Güter aus der Ferne.",
				chips: [
					[
						c("sun", "Handel", "Einkauf, Transport & Weiterverkauf"),
						c("land", "Markt", "verbindet Dorf und Stadt"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Folge den Waren und Pflichten",
				"Ordne jeden Satz aus dem erfundenen Marktort der passenden Rolle zu.",
				[
					["lan", "Landwirtschaft", "earth"],
					["han", "Handwerk", "water"],
					["hdl", "Handel", "sun"],
				],
				[
					["Die Familie erntet Korn und gibt einen Teil dem Grundherrn.", "lan", "Feldbau und Abgaben prägen den Hof."],
					["Eine Bäuerin bringt die Ernte ein und sichert Saatgut.", "lan", "Saatgut sichert das nächste Erntejahr."],
					["Eine Schusterin verarbeitet Leder zu Schuhen.", "han", "In der Werkstatt entsteht ein neues Produkt."],
					["Ein Lehrling übt bei der Schusterin eine feste Naht.", "han", "Hier wird das Handwerk erlernt."],
					["Ein Kaufmann kauft Salz in einer anderen Stadt und verkauft es hier.", "hdl", "Einkauf und Weiterverkauf sind typischer Handel."],
					["Ein Händler organisiert den Transport von Salzsäcken zum Markt.", "hdl", "Handel bewegt Waren zwischen Orten."],
				],
				"Stark! Alle drei Rollen greifen sauber ineinander.",
			),
			talk(
				"Umzug in eine andere Stadt?",
				"Ein unfreier Bauer und ein Kaufmann überlegen im erfundenen Fall, in eine andere Stadt zu ziehen.",
				"cobbler",
				"toni",
				[
					[
						"Warum kann der unfreie Bauer nicht einfach seine Sachen packen und in die nächste Stadt ziehen?",
						[
							["Er ist seinem Grundherrn persönlich verpflichtet – sein Wegzug kann eingeschränkt sein.", "Genau – Unfreiheit band Menschen oft an den Hof.", true],
							["Weil Bauern in mittelalterlichen Städten niemals Lebensmittel verkaufen durften.", "Auf Märkten verkauften Bauern sehr wohl Korn – das Problem war die persönliche Bindung."],
						],
					],
					[
						"Und was müssten wir beim Kaufmann noch prüfen, bevor er am neuen Ort arbeiten kann?",
						[
							["Ob ihn die neue Stadt aufnimmt und unter welchen Regeln er dort handeln oder Bürger werden darf.", "Richtig – auch in Städten galten eigene Aufnahme- und Bürgerregeln!", true],
							["Ob der Kaufmann vorher in einem Kloster das Lateinische ablegt.", "Für städtischen Handel galten Stadtrecht und Bürgerrecht, kein Klostergelübde."],
						],
					],
				],
				"Du vergleichst Spielräume und Grenzen sehr genau!",
				"Prima abgewogen!",
			),
			mark(
				"text",
				"Stadt und Land im Mittelalter prüfen",
				"Tippe die zwei *zutreffenden* Aussagen an.",
				[
					["Nicht alle Menschen, die in einer mittelalterlichen Stadt wohnten, besaßen das volle Bürgerrecht.", "Genau – Rechte waren auch in der Stadt abgestuft.", true],
					["Ein Markt verband Land und Stadt, weil Bauern Lebensmittel und Handwerker/Händler Waren tauschten.", "Richtig – beide Seiten waren aufeinander angewiesen.", true],
					["Ein Kaufmann stellte alle seine Waren grundsätzlich selbst aus rohem Leder her.", "Waren herzustellen war Aufgabe des Handwerks; Kaufleute handelten damit."],
					["Zünfte schafften alle Regeln für Lehrlinge ab, damit jeder sofort Meister wurde.", "Zünfte regelten Ausbildung und Zugang gerade sehr streng."],
				],
				"Genau erkannt!",
			),
		],
		tip: "Zünfte waren Zusammenschlüsse eines Handwerks in der Stadt.",
		slips: [
			"Den Gottesdienst im Kloster regelte die Ordensregel, keine Zunft.",
			"Abgaben von Bauernhöfen legten Grundherren fest, nicht städtische Zünfte.",
		],
		practice: [
			choice(
				"p1",
				"Wie unterscheidet sich die Arbeit eines *Kaufmanns* von der Arbeit einer *Schusterin*?",
				"Er handelt mit Waren, sie fertigt Schuhe selbst an.",
				[
					["Beide stellen ihre Waren selbst her.", "Handwerk fertigt neue Produkte; Kaufleute handeln mit Waren."],
					["Der Kaufmann baut Korn an, die Schusterin verkauft nur importiertes Salz.", "Felder bestellten Bauern; die Schusterin verarbeitete Leder."],
				],
				"Handwerk stellt neue Produkte her, Handel transportiert und verkauft Waren weiter.",
				"Wer stellt ein neues Produkt her, und wer bewegt fertige Waren?",
			),
			choice(
				"p2",
				"Was stimmt über das *Bürgerrecht* in einer mittelalterlichen Stadt?",
				"Es gab besondere Rechte in der Stadt, aber längst nicht alle Bewohner besaßen es.",
				[
					["Jeder Bewohner erhielt es beim Einzug sofort.", "Für das Bürgerrecht galten bestimmte Bedingungen."],
					["Es galt ausschließlich für Bauern außerhalb der Mauer.", "Es war gerade ein städtisches Recht."],
				],
				"Auch innerhalb der Stadt waren Rechte ungleich verteilt – das Bürgerrecht hatten nicht alle Einwohner.",
				"Lies den Unterschied zwischen „Stadtbewohner“ und „Bürger“ genau.",
			),
			tap(
				"p3",
				"Welche zwei Beispiele gehören typischerweise zur *Verbindung von Stadt und Land* über den Markt?",
				[
					"Bauernfamilien bieten Korn und Lebensmittel aus dem Umland an.",
					"Handwerker verkaufen Schuhe und kaufen dafür Lebensmittel ein.",
					"Grundherren schließen den Markt für alle Bauernfamilien dauerhaft.",
					"Kaufleute verbieten jeden Transport von Salz in die Stadt.",
				],
				[0, 1],
				"Dorf und Stadt brauchten einander: Nahrungsmittel vom Land, Handwerkswaren und Fernhandelsgüter aus der Stadt.",
				"Welche Waren wandern vom Dorf in die Stadt und umgekehrt?",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum schützte eine *Zunft* ihre Meister – schränkte aber zugleich junge Handwerker ein?",
				"Sie schützte Mitglieder, begrenzte aber Neulinge.",
				[
					["Sie verbot Meistern die Lehre.", "Gerade die Ausbildung von Lehrlingen regelte die Zunft."],
					["Sie zwang alle Handwerksbetriebe dazu, ihre Werkstätten aufs Dorf zu verlegen.", "Zünfte waren typisch für das städtische Handwerk."],
				],
				"Zunftregeln gaben Sicherheit und Qualität, machten es Außenstehenden aber schwer, selbstständig zu werden.",
				"Betrachte die Zunftregel aus zwei Blickwinkeln: Mitglied vs. Neuling.",
			),
			choice(
				"b2",
				"Warum ist der Satz „Alle Bauern im Mittelalter lebten genau gleich“ ungenau?",
				"Es gab freie Höfe und unfreie mit Abgaben.",
				[
					["Weil alle Bauernfamilien im Mittelalter eigenes Land ohne Abgaben besaßen.", "Viele Höfe nutzten Land eines Grundherrn und schuldeten Abgaben oder Dienste."],
					["Weil die Hälfte aller Bauern damals als Kaufleute im Fernhandel arbeitete.", "Bauern blieben auf dem Land – doch ihre Eigentums- und Rechtsverhältnisse unterschieden sich."],
				],
				"Auch auf dem Land gab es große Unterschiede zwischen freien Bauern und persönlich unfreien Höfen.",
				"Prüfe, wem das Land gehörte und welche Bindungen galten.",
			),
		],
		jobs: [
			"Erkläre am Marktbesuch, wie Bauernfamilie, Schusterin und Kaufmann zusammenhängen.",
			"Vergleiche die Umzugschancen eines unfreien Bauern und eines Kaufmanns.",
		],
		starts: [
			"Auf dem Markt bringt die Bauernfamilie …, während die Schusterin …",
			"Der Kaufmann ergänzt das Angebot, indem …",
			"Beim Umzug stößt der unfreie Bauer auf …, beim Kaufmann muss man prüfen, ob …",
		],
		topic: "Landwirtschaft, Handwerk, Zunft, Handel und Bürgerrecht",
		note: "Markt verband Dorf und Stadt; Rechte blieben ungleich.",
	},

	/* ---------- 3.7 Welche Freiheiten hast du heute? ---------- */
	{
		id: "freiheit",
		picture: freedomsNow,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Art. 3 GG: Gleichheit",
					look: "1",
					say: "*Gleichheit vor dem Gesetz (Art. 3 GG)*: Niemand bekommt Sonderrechte wegen adeliger Herkunft – Gesetze gelten für alle gleich.",
				},
				{
					text: "Art. 4 GG: Glaube",
					look: "2",
					say: "*Glaubensfreiheit (Art. 4 GG)*: Jeder Mensch entscheidet selbst, ob und welcher Religion er angehört – anders als 1555!",
				},
				{
					text: "Art. 12 GG: Beruf",
					look: "3",
					say: "*Berufsfreiheit (Art. 12 GG)*: Die Herkunft schreibt keinen Beruf vor – für manche Berufe braucht man aber eine *Ausbildung* oder Zulassung.",
				},
				{
					text: "Recht & Hürden im Alltag",
					look: "4",
					say: "*Wichtig*: Dass alle ein Recht haben, heißt nicht immer gleiche Hürden – ein fehlender *Busanschluss* erschwert den Zugang praktisch!",
				},
			],
		},
		finalLook: "0",
		hook: "Vergleiche *Ständegesellschaft* und *Grundgesetz*! Was darfst du heute selbst entscheiden – und welche Hürden bleiben?",
		found: "Heute schützen *Gleichheit*, *Glaubens-* und *Berufsfreiheit* im Grundgesetz deine Rechte – praktische Hürden müssen wir trotzdem abbauen!",
		pieces: [
			{
				title: "Drei zentrale Freiheiten im Grundgesetz",
				look: "1",
				text: "Anders als in der mittelalterlichen Ständegesellschaft schützt unser *Grundgesetz* heute die *Gleichheit vor dem Gesetz* (Art. 3), die *Glaubensfreiheit* (Art. 4) und für Deutsche die *freie Berufswahl* (Art. 12). Herkunft verleiht keine Sonderrechte mehr.",
				chips: [
					[
						c("water", "Art. 3 GG", "Gleichheit vor dem Gesetz"),
						c("people", "Art. 4 GG", "Glaubensfreiheit"),
					],
					[c("land", "Art. 12 GG", "freie Berufswahl")],
				],
			},
			{
				title: "Freie Berufswahl mit Voraussetzungen",
				look: "3",
				text: "*Freie Berufswahl* heißt: Niemand zwingt dich rechtlich in den Beruf deiner Eltern. Dennoch gelten sinnvolle *Voraussetzungen*: Wer Ärztin oder Bäckermeister werden möchte, muss zuerst die vorgeschriebene *Ausbildung* oder ein Studium abschließen.",
				chips: [
					[
						c("land", "Freiheit", "eigene Wahl unabhängig von Herkunft"),
						c("law", "Voraussetzung", "Ausbildung, Prüfung oder Zulassung"),
					],
				],
			},
			{
				title: "Recht haben vs. Recht leicht nutzen können",
				look: "4",
				text: "Zwei Jugendliche dürfen sich beide auf dieselbe Ausbildung bewerben. Hat einer aber keine passende *Busverbindung*, entsteht eine *praktische Hürde* – kein rechtliches Verbot wie bei Unfreiheit, aber ein Problem, bei dem bessere Verbindungen helfen können.",
				chips: [
					[
						c("sun", "Verbrieftes Recht", "beide dürfen sich bewerben"),
						c("fire", "Praktische Hürde", "z. B. fehlender Busanschluss"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welches Recht ist hier gemeint?",
				"Ordne jeden erfundenen Fall dem passenden Grundrecht zu.",
				[
					["gle", "Gleichheit vor dem Gesetz", "water"],
					["gla", "Glaubensfreiheit", "people"],
					["ber", "Berufsfreiheit", "land"],
				],
				[
					["Eine Behörde will Sonderrechte für Adelige einführen.", "gle", "Herkunft darf vor dem Gesetz kein Sonderrecht geben."],
					["Vor Gericht beruft sich jemand auf seinen alten Adelstitel.", "gle", "Für alle gilt dasselbe Gesetz."],
					["Ein Erwachsener entscheidet selbst über seine Religionszugehörigkeit.", "gla", "Die Glaubensfreiheit schützt diese Wahl."],
					["Eine Familie entscheidet selbst, ob und wie sie religiöse Feste feiert.", "gla", "Auch das Ausleben einer Religion ist geschützt."],
					["Ein Kind wählt später einen anderen Beruf als seine Eltern.", "ber", "Die Berufswahl hängt nicht mehr von der Herkunft ab."],
					["Eine Jugendliche macht zuerst die nötige Ausbildung für ihren Wunschberuf.", "ber", "Voraussetzungen gelten trotz freier Berufswahl."],
				],
				"Sicher zugeordnet!",
			),
			talk(
				"Busverbindung und Berufsfreiheit",
				"Im erfundenen Fall möchte eine Jugendliche einen Beruf lernen, aber aus ihrem Dorf fährt morgens kein passender Bus.",
				"pupil",
				"samira",
				[
					[
						"Ohne Bus komme ich kaum zum Ausbildungsbetrieb. Ist das dasselbe wie bei einem unfreien Bauern im Mittelalter?",
						[
							["Nein: Rechtlich darfst du dich frei bewerben – der fehlende Bus ist eine praktische Hürde, keine rechtliche Bindung.", "Genau! Das Recht besteht, aber wir sollten praktische Hürden abbauen.", true],
							["Ja, ein fehlender Bus verbietet dir per Gesetz genau wie früher jede freie Berufswahl.", "Das Grundrecht gilt trotzdem – das Problem liegt in der Erreichbarkeit."],
						],
					],
					[
						"Und heißt freie Berufswahl, dass ein Betrieb mich ganz ohne Abschluss sofort einstellen muss?",
						[
							["Nein, Voraussetzungen wie ein Abschluss oder eine Ausbildung bleiben möglich.", "Richtig – Wahlfreiheit und fachliche Voraussetzungen gehören zusammen!", true],
							["Ja, jede Bewerbung muss ohne Prüfung sofort angenommen werden.", "Ausbildung und Auswahlverfahren bleiben zulässig."],
						],
					],
				],
				"Klar unterschieden zwischen Recht, Voraussetzung und Alltagshürde!",
				"Top argumentiert!",
			),
			mark(
				"text",
				"Mittelalter und Grundgesetz vergleichen",
				"Tippe die zwei *zutreffenden* Aussagen an.",
				[
					["Heute schützt das Grundgesetz Gleichheit vor dem Gesetz sowie Glaubens- und Berufsfreiheit.", "Genau – ein tiefer Wandel gegenüber der Ständegesellschaft.", true],
					["Unterschiedliche praktische Chancen (wie Verkehrsanbindung) gibt es auch bei gleichen Rechten weiterhin.", "Richtig – genau hinsehen bleibt wichtig.", true],
					["Freie Berufswahl bedeutet, dass Ärztinnen heute keine Ausbildung mehr abschließen müssen.", "Für verantwortungsvolle Berufe gelten weiterhin klare fachliche Voraussetzungen."],
					["Vor deutschen Gerichten genießen Adelsfamilien heute noch besondere Vorrechte.", "Art. 3 GG sichert die Gleichheit aller Menschen vor dem Gesetz."],
				],
				"Sehr genau geurteilt!",
			),
		],
		tip: "Trenne das Recht zu wählen von fachlichen Voraussetzungen für einen Beruf.",
		slips: [
			"Betriebe dürfen Bewerberinnen und Bewerber weiterhin auswählen und Abschlüsse verlangen.",
			"Eltern beraten zwar, aber sie legen den Beruf rechtlich nicht mehr fest.",
		],
		practice: [
			choice(
				"p1",
				"Welches Grundrecht schützt die freie Entscheidung, ob und welcher *Religion* ein Mensch angehört?",
				"Glaubensfreiheit (Art. 4 GG)",
				[
					["die Berufsfreiheit (Art. 12 GG)", "Art. 12 GG schützt die Wahl von Beruf und Ausbildungsstätte."],
					["das Zunftrecht mittelalterlicher Städte", "Zunftrechte regelten Handwerksberufe im Mittelalter."],
				],
				"Art. 4 Grundgesetz schützt die Freiheit des Glaubens und das freie Ausleben einer Religion.",
				"Welches Wort steckt direkt in der Frage?",
			),
			choice(
				"p2",
				"Warum darf eine Behörde heute *keine Sonderrechte für Adelige* einführen?",
				"weil Art. 3 GG Gleichheit vor dem Gesetz schützt",
				[
					["weil es heute keinen Adel mehr gibt", "Entscheidend ist Art. 3 GG: Herkunft gibt vor dem Gesetz keine Sonderrechte mehr."],
					["weil Behörden heute für jeden Ort eigene Sonderregeln erfinden dürfen", "Behörden wenden Gesetze an – und diese gelten ohne Rangvorrechte für alle."],
				],
				"Nach Art. 3 GG sind alle Menschen vor dem Gesetz gleich – Herkunft gibt keine Vorrechte.",
				"Welches Grundrecht verbietet Vorrechte nach Herkunft?",
			),
			tap(
				"p3",
				"Welche zwei Aussagen beschreiben *Berufsfreiheit heute* im Vergleich zum Mittelalter richtig?",
				[
					"Die Herkunft der Eltern schreibt rechtlich keinen Beruf mehr vor.",
					"Für manche Berufe bleiben Ausbildung, Abschluss oder Zulassung nötig.",
					"Jede Bewerbung muss unabhängig von jeder Eignung angenommen werden.",
					"Ein fehlender Bus beweist, dass es in Deutschland kein Grundgesetz gibt.",
				],
				[0, 1],
				"Freie Berufswahl befreit von ständischer Bindung, lässt aber sinnvolle fachliche Voraussetzungen zu.",
				"Achte auf das Zusammenspiel von Freiheit und Voraussetzung.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum ist es wichtig, zwischen einem *verbrieften Recht* und *praktischen Hindernissen* im Alltag zu unterscheiden?",
				"So erkennt man, dass trotz gültigem Recht konkrete Hilfen wie Busse nötig sind.",
				[
					["Rechte gelten nur mit eigenem Auto.", "Grundrechte gelten für alle; praktische Hürden lassen sich durch bessere Verbindungen abbauen."],
					["Weil praktische Hürden beweisen, dass die Berufsfreiheit rechtlich nicht mehr gilt.", "Das Grundrecht besteht weiterhin – der fehlende Bus ist ein praktisches Problem."],
				],
				"Wer Recht und praktische Hürde trennt, kann gezielt Lösungen vorschlagen (z. B. bessere Busverbindungen).",
				"Was hilft dem Jugendlichen ohne Busanschluss am meisten?",
			),
			choice(
				"b2",
				"Vergleiche *1555* (Augsburger Religionsfrieden) mit *heute* (Art. 4 GG).\nWas hat sich bei der Religionswahl grundlegend verändert?",
				"1555 legten vielfach die Landesherren das Bekenntnis fest, heute entscheidet jeder Mensch selbst.",
				[
					["1555 wählten alle frei, heute entscheidet der Gemeinderat.", "Es ist genau umgekehrt: Heute schützt Art. 4 GG die persönliche Entscheidung."],
					["Weder 1555 noch heute durften mehrere Bekenntnisse nebeneinander bestehen.", "Gerade die Vielfalt von Glauben und Überzeugungen wird heute geschützt."],
				],
				"Die persönliche Glaubensfreiheit ist eine große historische Errungenschaft gegenüber der frühen Neuzeit.",
				"Erinnere dich an die Lektion zur Reformation: Wer entschied 1555?",
			),
		],
		jobs: [
			"Vergleiche die Berufsmöglichkeiten eines abhängigen Bauernhofs im Mittelalter mit heute.",
			"Beurteile am Bus-Beispiel den Unterschied zwischen rechtlicher Bindung und praktischem Hindernis.",
		],
		starts: [
			"Auf einem abhängigen Hof im Mittelalter war die Berufswahl …, heute …",
			"Trotz freier Berufswahl braucht man heute …",
			"Ein schlechter Busanschluss ist ein praktisches Hindernis, weil …",
		],
		topic: "Art. 3, 4 und 12 GG: Gleichheit, Glaubens- und Berufsfreiheit",
		note: "Grundrechte sichern Freiheiten – praktische Hürden bleiben Thema.",
	},
];
