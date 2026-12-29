import { powerStage, themistokles } from "../scenes/gymnasium";
import {
	helpers,
	imageMaker,
	march,
	monument,
	punt,
	reign,
	successors,
	twoViews,
} from "../scenes/lives";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, talk, tap, tune } from "./make";

export const LB4: StudioLesson[] = [
	/* ---------- 4.1 Hatschepsut ---------- */
	{
		id: "gg6-hatschepsut-herrscherin",
		span: [-1479, -1458],
		picture: reign,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "bart",
					x: 420,
					y: 230,
					r: 48,
					label: "Künstlicher Königsbart",
					ask: "Welches ungewöhnliche Zeichen trägt die Pharaonin im Gesicht?",
					answer: "Den künstlichen *Königsbart* samt *Nemes-Kopftuch* – Zeichen des rechtmäßigen Pharaos!",
				},
				{
					id: "schiff",
					x: 165,
					y: 315,
					r: 62,
					label: "Handelsschiff nach Punt",
					ask: "Was bringen ihre Schiffe aus dem fernen Land Punt?",
					answer: "*Weihrauchbäume*, Gold und Gewürze – Erfolg durch *Handel* statt Krieg!",
				},
				{
					id: "tempel",
					x: 370,
					y: 165,
					r: 64,
					label: "Terrassentempel Deir el-Bahari",
					ask: "Wo ließ Hatschepsut ihre Taten für alle sichtbar einmeißeln?",
					answer: "In ihrem Terrassentempel von *Deir el-Bahari*.",
				},
				{
					id: "helfer",
					x: 548,
					y: 290,
					r: 52,
					label: "Beamte und Priester",
					ask: "Auf wen stützte sie sich in der Regierung?",
					answer: "Auf loyale *Beamte* (wie Senenmut) und mächtige *Priester*.",
				},
				{
					id: "mauer",
					x: 706,
					y: 280,
					r: 58,
					label: "Ausgehackte Wandinschrift",
					ask: "Was geschah Jahrzehnte nach ihrem Tod an vielen Wänden?",
					answer: "Ihr Name und viele ihrer Bilder wurden *ausgehackt* – Zeichen der Grenzen ihrer Stellung.",
				},
			],
		},
		finalLook: "tempel schiff bart helfer mauer",
		hook: "Eine Frau als Pharao? Tippe die fünf Spuren rund um *Hatschepsut* an!",
		found: "*Hatschepsut* sicherte ihre Macht durch Königssymbole, Handel und Helfer – blieb aber an Traditionen gebunden.",
		pieces: [
			{
				title: "Kriterienkatalog: Herrscherbildnisse erschließen",
				picture: imageMaker,
				look: "k1 t1 b1",
				text: "Prüfe jedes Herrscherbildnis in vier Schritten: Wer ist dargestellt und wer gab es in Auftrag? Wie wirken Haltung und Kleidung? Welche *Herrschaftszeichen* (*Nemes*, *Zeremonialbart*, *Königsschurz*) trägt die Figur – und welche *politische Botschaft* soll das senden?",
				chips: [
					[
						c("law", "1. Person & Auftrag", "Hatschepsut · ca. 1470"),
						c("earth", "2. Haltung & Kleidung", "würdevoll, idealisiert"),
					],
					[
						c("sun", "3. Insignien", "Nemes, Bart, Schurz"),
						c("fire", "4. Botschaft", "rechtmäßiger Pharao!"),
					],
				],
			},
			{
				title: "Handlungsspielraum: Handel nach Punt und Helfer",
				picture: punt,
				look: "0",
				text: "Eigentlich war der Thron für ihren jungen Stiefsohn *Thutmosis III.* vorgesehen. Doch *Hatschepsut* nutzte Bündnisse mit *Beamten und Priestern*, baute den Tempel *Deir el-Bahari* und schickte eine berühmte *Handelsexpedition nach Punt* – ein friedlicher Prestige-Erfolg.",
				chips: [
					[
						c("people", "Bündnisse", "Beamte & Amun-Priester"),
						c("water", "Punt-Handel", "Weihrauch & Gold"),
					],
				],
			},
			{
				title: "Wandinschrift kritisch lesen & Grenzen ihrer Macht",
				picture: helpers,
				look: "0",
				text: "Die *Wandinschrift in der Punt-Halle* feiert Hatschepsuts Zug als Wunsch des Gottes Amun – sie ist eine gezielte *Selbstdarstellung*, keine neutrale Nachricht! Dass ihre Bilder Jahrzehnte später teils ausgehackt wurden, zeigt zugleich ihre *Grenzen* gegenüber Tradition und Thronfolge.",
				chips: [
					[
						c("law", "Tempelinschrift", "bewusste Propaganda"),
						c("fire", "Grenzen", "Tradition & Thronfolge"),
					],
				],
			},
		],
		rounds: [
			tune(
				"In der Bildhauer-Werkstatt von Deir el-Bahari",
				"Stelle die Statue zuerst wie eine gewöhnliche Königin ein – und dann als vollen Pharao!",
				[
					{ id: "k", label: "Kleidung", stops: ["langes Kleid", "Königsschurz"] },
					{ id: "t", label: "Kopf", stops: ["Perücke", "Nemes-Kopftuch"] },
					{ id: "b", label: "Bart", stops: ["ohne Bart", "Königsbart"] },
				],
				[0, 0, 0],
				([k, t, b]) =>
					k === 1 && t === 1 && b === 1
						? "Volle Pharaonen-Insignien: So erkennen alle Untertanen die rechtmäßige Herrschaft."
						: k === 0 && t === 0 && b === 0
							? "Als einfache Königin wirkt sie wie die Frau eines Herrschers, nicht wie der Pharao selbst."
							: "Einzelne Zeichen sind schon königlich – doch erst alle zusammen ergeben das klassische Pharaonenbild.",
				[
					[
						"Rüste die Statue vollständig mit allen drei traditionellen Pharaonen-Zeichen aus.",
						([k, t, b]) => k === 1 && t === 1 && b === 1,
						"Wähle Königsschurz, Nemes-Kopftuch und künstlichen Königsbart.",
					],
				],
				"Genau! Gerade weil Hatschepsut eine Frau war, nutzte sie die gewohnten Symbole besonders bewusst.",
				{ picture: imageMaker },
			),
			place(
				"boxes",
				"Was gab Hatschepsut Spielraum – was setzte ihr Grenzen?",
				"Ordne jeden Befund richtig ein.",
				[
					["spiel", "machte ihre Herrschaft möglich", "land"],
					["grenz", "setzte ihr Grenzen", "fire"],
					["bild", "gezielte Selbstdarstellung", "sun"],
				],
				[
					["Hohe Beamte und die Amun-Priester unterstützten sie.", "spiel", "Ohne mächtige Helfer konnte kein Pharao regieren."],
					["Sie war selbst Tochter eines angesehenen Pharaos.", "spiel", "Ihre königliche Herkunft stärkte ihren Anspruch."],
					["Traditionell galt das Pharaonenamt als männliche Rolle.", "grenz", "Deshalb musste sie männliche Königssymbole übernehmen."],
					["Der Thron war eigentlich für ihren Stiefsohn Thutmosis III. gedacht.", "grenz", "Nach ihrem Tod sicherte seine Linie den Thron neu ab."],
					["Reliefs in Deir el-Bahari rühmen ihre Punt-Fahrt als göttlichen Auftrag.", "bild", "Die Inschrift wirbt gezielt um Anerkennung."],
				],
				"Stark! Du erkennst Möglichkeiten, Grenzen und Propaganda an einem Beispiel.",
			),
			mark(
				"text",
				"Wandinschrift aus Deir el-Bahari kritisch prüfen",
				"Tippe die zwei *quellkritischen* Aussagen zur Punt-Inschrift an.",
				[
					["Hatschepsut ließ die Inschrift selbst anbringen – sie zeigt ihre eigene Sicht und Absicht.", "Richtig: Auftraggeber und Zweck gehören immer zur Quellenprüfung!", true],
					["Alles, was an einer Tempelwand steht, muss ohne jede Prüfung wörtlich stimmen.", "Nein – Herrscherinschriften verherrlichen oft und verschweigen Probleme."],
					["Die Berufung auf den Gott Amun sollte ihre Herrschaft unangreifbar machen.", "Genau: Religion diente hier als politische Absicherung.", true],
					["Die Inschrift beweist, dass ganz Ägypten damals demokratisch wählte.", "Ägypten blieb eine strenge Monarchie."],
				],
				"Sehr scharfsinnig geprüft!",
			),
		],
		tip: "Überlege, woran Untertanen im Alten Ägypten einen rechtmäßigen Pharao sofort erkannten.",
		slips: [
			"Ägyptische Künstler schufen meisterhafte Frauenstatuen – hier ging es um das politische Amt.",
			"Jeder am Hof wusste, wer Hatschepsut war – die Symbole betonten ihre Amtswürde.",
		],
		practice: [
			choice(
				"p1",
				"Wofür war Hatschepsuts Expedition in das Land *Punt* besonders bekannt?",
				"für friedlichen Fernhandel mit Weihrauchbäumen und Gold",
				[
					["für die Eroberung von Athen und Rom mit ägyptischen Streitwagen", "Punt lag weit im Süden am Roten Meer, nicht in Europa."],
					["für die Abschaffung der Hieroglyphen in ganz Ägypten", "Ihre Taten wurden gerade in prachtvollen Hieroglyphen verewigt."],
				],
				"Statt großer Eroberungskriege nutzte Hatschepsut prestigeträchtigen Fernhandel und Bauten zur Sicherung ihrer Macht.",
				"Schau auf das Schiff mit den kleinen Bäumen in Körben.",
			),
			choice(
				"p2",
				"Warum darf man Hatschepsuts eigene Tempelinschrift in Deir el-Bahari nicht ungeprüft als neutrale Wahrheit übernehmen?",
				"Sie stellt Hatschepsut gezielt im besten Licht dar und schönt vieles.",
				[
					["Weil die Inschrift erst im Jahr 1990 von Touristen erfunden wurde.", "Die Inschrift ist eine echte altägyptische Quelle – aber eben parteiisch."],
					["Weil man altägyptische Hieroglyphen bis heute überhaupt nicht lesen kann.", "Hieroglyphen sind seit über 200 Jahren entziffert."],
				],
				"Herrscherinschriften sind bewusste Überlieferungen mit politischer Aussageabsicht – sie müssen kritisch gedeutet werden.",
				"Denk an den letzten Schritt des Kriterienkatalogs: Wer war der Auftraggeber?",
			),
			tap(
				"p3",
				"Welche zwei Faktoren zeigen die *Grenzen* von Hatschepsuts Handlungsspielraum?",
				[
					"Sie musste traditionelle männliche Königssymbole nutzen, um anerkannt zu werden.",
					"Später wurden ihr Name und ihre Bilder an vielen Denkmälern ausgehackt.",
					"Die Volksversammlung in Theben wählte sie nach einem Jahr ab.",
					"Sie durfte als Frau überhaupt keinen Tempel errichten.",
				],
				[0, 1],
				"Die Bindung an männliche Amtszeichen und die spätere Tilgung ihrer Bilder zeigen die engen Grenzen der Tradition.",
				"Trenne echte altägyptische Grenzen von demokratischen Verfahren.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Archäologen stellten fest, dass Hatschepsuts Name erst etwa zwanzig Jahre nach ihrem Tod aus Wänden herausgemeißelt wurde.\nWas spricht gegen die einfache Erklärung „blinde Wut ihres Stiefsohns gleich nach ihrem Tod“?",
				"Der große Zeitabstand spricht eher für spätere Thronfolge-Politik.",
				[
					["Dass Thutmosis III. zwanzig Jahre lang überhaupt nicht lesen konnte.", "Der Zeitabstand weist auf nüchterne politische Gründe bei der nächsten Thronfolge."],
					["Dass Hatschepsut gar keine Tempel oder Statuen hinterlassen hat.", "Ihre gewaltigen Bauten stehen bis heute in Deir el-Bahari."],
				],
				"Forschung prüft Befunde genau: Die späte Tilgung sollte vermutlich die eigene Thronlinie von Thutmosis’ Sohn unangreifbar machen.",
				"Achte auf das Wort „erst zwanzig Jahre nach ihrem Tod“.",
			),
			order(
				"b2",
				"Ordne die vier Schritte beim Auswerten eines Herrscherbildnisses in die richtige Folge.",
				[
					"Dargestellte Person, Zeit und Auftraggeber bestimmen",
					"Haltung, Kleidung und Gesicht genau beschreiben",
					"Herrschaftszeichen (Krone, Bart, Schurz) deuten",
					"Politische Aussageabsicht kritisch beurteilen",
				],
				"Erst benennen, dann genau beschreiben, Symbole entschlüsseln und schließlich die politische Absicht beurteilen.",
				"Beginne mit den Grunddaten und schließe mit dem Urteil über die Absicht.",
			),
		],
		jobs: [
			"Untersuche Hatschepsuts Statue nach dem Kriterienkatalog (Insignien & politische Botschaft).",
			"Prüfe die Punt-Wandinschrift kritisch: Was betont sie, und warum braucht man Quellenkritik?",
		],
		starts: [
			"Auf der Statue aus Deir el-Bahari trägt Hatschepsut …",
			"Damit wollte sie ihren Untertanen vermitteln, dass …",
		],
		topic: "Hatschepsut, Herrscherbildnis-Katalog und Grenzen der Monarchie",
		note: "Königsbart und Punt-Handel – stark, doch gebunden an Tradition.",
	},

	/* ---------- 4.2 Themistokles ---------- */
	{
		id: "gg6-themistokles-politik",
		span: [-483, -471],
		picture: themistokles,
		explore: {
			kind: "beats",
			calls: [
				"Auf der Pnyx überzeugen",
				"200 Trieren bauen & siegen",
				"Scherbengericht erleben",
			],
			captions: [
				"*483 v. Chr.*: In den Silberminen von *Laurion* findet Athen eine riesige Silberader. Viele wollen das Geld verteilen!",
				"*Themistokles* hält eine zündende Rede in der *Volksversammlung* – und gewinnt die Mehrheit für seinen Flottenplan.",
				"*480 v. Chr.*: Seine *200 Trieren* schlagen die Perser bei *Salamis* und retten Athen!",
				"Trotz des Triumphs verbannen die Bürger ihn um *471 v. Chr.* per *Scherbengericht* – Macht in der Demokratie bleibt auf Zeit!",
			],
		},
		finalLook: "1",
		hook: "Verfolge Aufstieg und Fall des *Themistokles*! Warum konnte er nicht einfach befehlen wie ein Pharao?",
		found: "In der Demokratie setzt nur *Überzeugen* Pläne durch – und *Abwahl oder Scherbengericht* beenden jede Macht!",
		pieces: [
			{
				title: "Das Silber von Laurion (483/482 v. Chr.)",
				look: "0",
				text: "Als Athen reiche Silbervorkommen bei *Laurion* entdeckte, schlugen viele vor, das Geld an alle Bürger auszuzahlen. *Themistokles* erkannte die drohende persische Gefahr – doch er konnte das Geld nicht einfach befehlen.",
				chips: [
					[
						c("sun", "Silberfund 483", "Laurion in Attika"),
						c("people", "Streitfrage", "verteilen oder Flotte bauen?"),
					],
				],
			},
			{
				title: "Spielraum in der Demokratie: Überzeugen statt Befehlen",
				look: "1",
				text: "Anders als Hatschepsut musste *Themistokles* die *Mehrheit der Volksversammlung* durch kluge *Argumente* überzeugen. Seine Rede gelang: Athen baute rund *200 Trieren* – die Grundlage für den Seesieg von *Salamis* (480 v. Chr.).",
				chips: [
					[
						c("law", "Volksversammlung", "Mehrheit überzeugen"),
						c("water", "200 Trieren", "Rettung bei Salamis"),
					],
				],
			},
			{
				title: "Grenzen der Macht: Das Scherbengericht",
				look: "3",
				text: "Wenige Jahre nach seinem größten Sieg wuchs in Athen das Misstrauen gegen seinen Einfluss und Ehrgeiz. Um *471 v. Chr.* verbannten die Bürger Themistokles per *Scherbengericht* – ein drastisches Beispiel für die *Kontrolle* von Politikern in der Demokratie.",
				chips: [
					[
						c("fire", "Ostrakismos um 471", "10 Jahre verbannt"),
						c("law", "Macht auf Zeit", "abhängig von den Bürgern"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Stationen des Themistokles",
				"Ordne die vier Ereignisse im politischen Leben des Themistokles zeitlich.",
				[
					["s1", "1.", "sun"],
					["s2", "2.", "law"],
					["s3", "3.", "water"],
					["s4", "4.", "fire"],
				],
				[
					["In Laurion entdeckt Athen eine reiche Silberader.", "s1", "Ohne das Silber fehlte das Geld für den Flottenbau."],
					["Themistokles überzeugt die Volksversammlung vom Bau einer Kriegsflotte.", "s2", "Erst durch die Mehrheit wurde der Plan beschlossen."],
					["Die athenischen Trieren siegen 480 v. Chr. bei Salamis.", "s3", "Der Flottenplan rettete Athen im Perserkrieg."],
					["Misstrauische Bürger verbannen Themistokles per Scherbengericht.", "s4", "Später verlor er Mehrheit und Vertrauen."],
				],
				"Genau! Vom umjubelten Retter bis zur Verbannung lag nur ein Jahrzehnt.",
			),
			place(
				"boxes",
				"Pharaonin Hatschepsut oder Stratege Themistokles?",
				"Vergleiche die Bedingungen politischer Macht in Monarchie und Demokratie.",
				[
					["hat", "Hatschepsut (Monarchie)", "sun"],
					["them", "Themistokles (Demokratie)", "law"],
				],
				[
					["Braucht für jeden großen Plan die Mehrheit in der Volksversammlung.", "them", "Auf der Pnyx entschieden die abstimmenden Bürger."],
					["Kann nach einem Jahr abgewählt oder per Scherbengericht verbannt werden.", "them", "Kontrolle und Macht auf Zeit prägten Athen."],
					["Stützt ihre Herrschaft auf göttliche Herkunft und Königssymbole.", "hat", "Das Gottkönigtum legitimierte den Pharao."],
					["Wird von keiner Volksversammlung gewählt oder abgewählt.", "hat", "In Ägypten fehlten freie Abstimmungen."],
					["Nutzt Redekunst auf der Pnyx, um das Silber von Laurion für Schiffe einzusetzen.", "them", "Ohne überzeugende Rede hätte es keine Flotte gegeben."],
				],
				"Stark! Der Unterschied zwischen beiden Herrschaftsformen wird sofort greifbar.",
			),
			talk(
				"Rede auf der Pnyx (483 v. Chr.)",
				"Du bist Themistokles auf der Pnyx. Überzeuge die Bürger vom Flottenbau!",
				"citizen",
				"themistokles",
				[
					[
						"Warum sollen wir das schöne Silber von Laurion nicht einfach an jeden Bürger auszahlen?",
						[
							["Weil eine starke Flotte unsere ganze Stadt vor drohenden Angriffen schützt!", "Genau: Du stellst langfristige Sicherheit über kurzfristigen Gewinn!", true],
							["Weil ich als alleiniger König euch das Auszahlen einfach verbiete!", "Ein Stratege kann nicht befehlen – damit verlierst du sofort jede Stimme."],
						],
					],
					[
						"Und wer soll all die neuen Trieren überhaupt rudern?",
						[
							["Unsere eigenen Bürger – gerade die Theten stärken damit unsere Freiheit!", "Treffer! Jetzt heben immer mehr Bürger die Hand für deinen Antrag!", true],
							["Wir lassen die Schiffe einfach leer im Hafen als Schmuck liegen.", "Ohne Ruderer nützt kein einziges Kriegsschiff."],
						],
					],
				],
				"Überzeugt! Wir stimmen für den Bau von 200 Trieren!",
				"Klasse geredet! In der Demokratie zählt das bessere Argument.",
			),
		],
		tip: "Vergleiche das Entscheidungsverfahren in Athen mit einem Befehl eines ägyptischen Pharaos.",
		slips: [
			"In Athen entschieden Bürger auf der Pnyx, kein erblicher Hochpriester.",
			"Ein Söldnerheer gegen Abstimmungen wäre eine Tyrannis – Themistokles nutzte die Volksversammlung.",
		],
		practice: [
			choice(
				"p1",
				"Wofür wollte die Mehrheit der Athener das Silber von *Laurion* zuerst verwenden, bevor Themistokles sie umstimmte?",
				"Es sollte als Geldbetrag direkt an die Bürger ausgezahlt werden.",
				[
					["Es sollte als Geschenk an den persischen Großkönig geschickt werden.", "Athen stand im Konflikt mit Persien."],
					["Es sollte zum Bau einer Pyramide nach ägyptischem Vorbild dienen.", "Pyramiden gehörten ins Alte Ägypten, nicht nach Athen."],
				],
				"Themistokles bewies Weitsicht, indem er die Bürger überzeugte, das Silber in 200 Kriegsschiffe zu investieren.",
				"Überlege, was Menschen oft am liebsten sofort mit gefundenem Geld tun wollen.",
			),
			choice(
				"p2",
				"Was zeigt die Verbannung des Themistokles über die Rolle einzelner Politiker in einer Demokratie?",
				"Selbst große Verdienste schützen Politiker in der Demokratie nie vor Abwahl.",
				[
					["Demokratien belohnen erfolgreiche Feldherren stets mit erblicher Königswürde.", "Genau das wollte Athen verhindern."],
					["Ein einzelner Politiker kann in einer Demokratie überhaupt nichts bewegen.", "Sein Flottenplan zeigt gerade, dass ein Politiker wichtige Weichen stellen kann."],
				],
				"Politiker können in einer Demokratie durch kluge Reden Großes anstoßen, bleiben aber stets von Vertrauen und Mehrheiten abhängig.",
				"Denke an beide Seiten: seinen Erfolg 483/480 und seinen Sturz um 471.",
			),
			tap(
				"p3",
				"Welche zwei Mittel nutzte Themistokles erfolgreich in der athenischen Politik?",
				[
					"überzeugende Reden vor der Volksversammlung",
					"strategische Planung beim Bau der Trieren-Flotte",
					"Abschaffung der Volksversammlung durch eigene Leibwachen",
					"Krönung zum Gottkönig durch ägyptische Priester",
				],
				[0, 1],
				"Redekunst und strategischer Weitblick ermöglichten seinen Erfolg innerhalb der demokratischen Regeln.",
				"Suche Mittel, die zu einem gewählten Strategen in Athen passen.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Manche nennen die Verbannung des Themistokles „undankbar“, andere nennen sie „kluge Vorsicht“.\nWelches Argument stützt die Sicht „kluge Vorsicht“?",
				"Eine Demokratie bremst übermächtige Einzelne zum Schutz der Gesetze.",
				[
					["Themistokles hatte bei Salamis überhaupt keine Schiffe nach Griechenland geschickt.", "Er war gerade der Hauptplaner des Seesiegs."],
					["Durch die Verbannung wurden sofort alle Gesetze und Gerichte abgeschafft.", "Die Verbannung sollte die Verfassung bewahren, nicht abschaffen."],
				],
				"Im historischen Urteil stehen Dank für frühere Verdienste und Wachsamkeit gegen Machtfülle in echter Spannung.",
				"Überlege, warum freie Bürger auch einen gefeierten Helden kritisch sehen können.",
			),
			choice(
				"b2",
				"Stell dir vor, Themistokles hätte 483 v. Chr. dieselbe Rede in einer *Monarchie* ohne Volksversammlung gehalten.\nWas wäre der entscheidende Unterschied für seinen politischen Erfolg gewesen?",
				"Er hätte statt vieler Bürger nur einen Herrscher überzeugen müssen.",
				[
					["In einer Monarchie hätten noch mehr Bürger auf der Pnyx per Handzeichen abgestimmt.", "In einer Monarchie gibt es keine freie Volksversammlung."],
					["In einer Monarchie hätte niemand jemals Kriegsschiffe bauen können.", "Auch Monarchien wie Persien bauten gewaltige Flotten."],
				],
				"Die Herrschaftsform bestimmt den Weg zu Entscheidungen: öffentliche Mehrheitsgewinnung versus Einfluss am Herrscherhof.",
				"Frag dich, wer in einer Monarchie allein das letzte Wort hat.",
			),
		],
		jobs: [
			"Erkläre am Silber von Laurion (483/482), wie Themistokles seinen Spielraum in der Demokratie nutzte.",
			"Bewerte die Verbannung des Themistokles durch das Scherbengericht: klug oder undankbar?",
		],
		starts: [
			"Als 483 v. Chr. Silber in Laurion gefunden wurde, wollten viele Bürger …",
			"Themistokles nutzte seinen Spielraum in der Demokratie, indem er …",
		],
		topic: "Themistokles, Silber von Laurion, Flotte und Ostrakismos",
		note: "In der Demokratie zählen Mehrheiten – nie Macht für immer.",
	},

	/* ---------- 4.3 Alexander der Große ---------- */
	{
		id: "gg6-alexander-weltreich",
		span: [-336, -323],
		picture: march,
		explore: {
			kind: "beats",
			calls: [
				"333 v. Chr.: Sieg bei Issos",
				"330 v. Chr.: Persepolis fällt",
				"326 v. Chr.: Halt am Indus",
				"323 v. Chr.: Tod in Babylon",
			],
			captions: [
				"*336 v. Chr.*: Mit 20 Jahren wird *Alexander* König von Makedonien und plant den Zug gegen Persien.",
				"*333–331 v. Chr.*: Er schlägt die Perser bei *Issos*, erobert Ägypten und gründet *Alexandria*.",
				"*330 v. Chr.*: Nach dem Sieg über Dareios III. brennt der persische Königspalast *Persepolis* nieder.",
				"*326 v. Chr.*: Nach jahrelangem Marsch über tausende Kilometer verweigern seine erschöpften Soldaten am *Hyphasis* (im Indus-Gebiet) den Weiterzug!",
				"*323 v. Chr.*: Alexander stirbt mit 32 Jahren in *Babylon* – ohne klaren Nachfolger zerfällt sein Riesenreich!",
			],
		},
		finalLook: "4 staedte",
		hook: "Verfolge *Alexanders Feldzug* auf der Weltkarte! Wo stößt selbst der größte Eroberer an Grenzen?",
		found: "Riesige Entfernungen, die *Meuterei am Hyphasis* im Indus-Gebiet (326 v. Chr.) und sein früher Tod (323 v. Chr.) begrenzten Alexanders Macht!",
		pieces: [
			{
				title: "Kartenanalyse: Ein Weltreich in zehn Jahren",
				look: "3",
				text: "In nur einem Jahrzehnt eroberte *Alexander* (336–323 v. Chr.) das gesamte Perserreich bis nach Ägypten und ins *Indus-Gebiet*. Tausende Kilometer Marsch zeigten extreme Kühnheit – aber auch gewaltige Nachschubprobleme.",
				chips: [
					[
						c("fire", "336–323 v. Chr.", "Eroberung Persiens"),
						c("earth", "Tausende km", "Makedonien bis Indus-Gebiet"),
					],
				],
			},
			{
				title: "Grenzen der Macht und Zerfall des Reichs",
				picture: successors,
				look: "0",
				text: "Selbst ein siegreicher Eroberer stößt an Grenzen: *326 v. Chr.* zwangen seine erschöpften Soldaten ihn am *Hyphasis* (östlich des Indus) zur Umkehr. Als er *323 v. Chr.* jung in Babylon starb, kämpften seine Generäle gegeneinander – das Reich zerfiel in Nachfolgereiche (u. a. Ägypten, Asien, Makedonien).",
				chips: [
					[
						c("fire", "326: Meuterei", "Heer verweigert Weiterzug"),
						c("law", "323: Zerfall", "keine geregelte Nachfolge"),
					],
				],
			},
			{
				title: "Hellenismus und zwei Sichtweisen auf „den Großen“",
				picture: twoViews,
				look: "0",
				text: "Alexanders Städtegründungen (besonders *Alexandria* mit Bibliothek und Leuchtturm) verbreiteten griechische Sprache und Kultur im Osten – das Zeitalter des *Hellenismus*. Doch seine Kriege brachten auch Zerstörung (wie *Persepolis*) und zehntausende Tote.",
				chips: [
					[
						c("water", "Alexandria", "Hellenismus & Wissenschaft"),
						c("fire", "Persepolis", "Krieg, Brand & Leid"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Stationen des Alexanderzugs",
				"Ordne fünf Schlüsseljahre von Alexanders Herrschaft zeitlich.",
				[
					["s1", "1.", "sun"],
					["s2", "2.", "fire"],
					["s3", "3.", "water"],
					["s4", "4.", "earth"],
					["s5", "5.", "law"],
				],
				[
					["336 v. Chr.: Alexander wird König von Makedonien.", "s1", "Mit dem Thronantritt begann sein Aufstieg."],
					["333 v. Chr.: Sieg gegen das Perserheer bei Issos.", "s2", "Der Weg nach Ägypten und ins Perserreich war frei."],
					["331 v. Chr.: Gründung von Alexandria in Ägypten.", "s3", "Alexandria wurde ein weltberühmtes Wissenszentrum."],
					["326 v. Chr.: Erschöpfte Soldaten erzwingen am Hyphasis (Indus-Gebiet) die Umkehr.", "s4", "Die geografische und menschliche Grenze war erreicht."],
					["323 v. Chr.: Alexander stirbt in Babylon, das Reich zerfällt.", "s5", "Sein früher Tod beendete die Einheit des Weltreichs."],
				],
				"Perfekt geordnet! Alle fünf Daten sitzen.",
				march,
				"4",
			),
			place(
				"boxes",
				"War er „der Große“? Perspektiven trennen",
				"Ordne jede Aussage der passenden historischen Perspektive zu.",
				[
					["mak", "Makedone / Alexandria", "water"],
					["pers", "Perserin damals", "fire"],
					["heute", "heutiges Urteil", "law"],
				],
				[
					["Unsere neue Stadt Alexandria blüht mit Hafen und Wissenschaft auf!", "mak", "Aus Sicht der neuen Bildungszentren brachte die Zeit Aufschwung."],
					["Unser König hat das mächtigste Reich besiegt und Ruhm gewonnen.", "mak", "Aus Sicht begeisterter Anhänger wirkte er ruhmreich."],
					["Fremde Soldaten haben unsere Königsstadt Persepolis niedergebrannt.", "pers", "Besiegte erlebten Zerstörung und Fremdherrschaft."],
					["Unzählige Familien verloren durch die endlosen Kriege ihre Angehörigen.", "pers", "Die menschlichen Kosten der Eroberungen waren riesig."],
					["Der Beiname „der Große“ zeigt nur eine Sicht – Ruhm und Leid müssen zusammen geprüft werden.", "heute", "Historisches Urteilen wägt beide Seiten kritisch ab."],
				],
				"Stark! Perspektivwechsel schützt vor einseitiger Heldenverehrung.",
				twoViews,
				"0",
			),
			mark(
				"text",
				"Grenzen von Alexanders Macht prüfen",
				"Tippe die zwei *Grenzen* an, an denen Alexanders Macht spürbar scheiterte.",
				[
					["Nach tausenden Kilometern verweigerte das erschöpfte Heer 326 v. Chr. im Indus-Gebiet den Weitermarsch.", "Richtig: Ohne die Soldaten war selbst der König machtlos.", true],
					["Die Entfernung und fehlende Nachfolge ließen das Reich nach 323 v. Chr. rasch zerfallen.", "Genau: Ein persönliches Eroberungsreich ohne stabile Ordnung zerbrach.", true],
					["Die Demokratie in Athen verbot Alexander 326 v. Chr. schriftlich den Sieg.", "Athen stand selbst unter makedonischer Vorherrschaft."],
					["Alexander verlor jede einzelne Schlacht gegen die Perser.", "Militärisch gewann er seine großen Schlachten – die Grenzen lagen woanders."],
				],
				"Genau erkannt!",
			),
		],
		tip: "Denke an den jahrelangen Marsch über tausende Kilometer und die Stimmung in seinem eigenen Lager.",
		slips: [
			"Athen war längst unter makedonischer Herrschaft und konnte Alexander nichts befehlen.",
			"Ägypten hatte Alexander schon 332/331 v. Chr. kampflos übernommen.",
		],
		practice: [
			choice(
				"p1",
				"Was geschah mit Alexanders riesigem Weltreich unmittelbar nach seinem frühen Tod 323 v. Chr.?",
				"Ohne geregelte Nachfolge stritten seine Generäle und das Reich zerfiel.",
				[
					["Es blieb als friedliche Republik über tausend Jahre unverändert bestehen.", "Schon kurz nach 323 v. Chr. brachen blutige Diadochenkriege aus."],
					["Es wurde sofort friedlich an den römischen Kaiser Augustus übergeben.", "Augustus lebte erst rund 300 Jahre nach Alexander."],
				],
				"Weil alles an Alexanders Person hing und ein handlungsfähiger Nachfolger fehlte, teilten Generäle das Reich unter sich auf.",
				"Prüfe, was passiert, wenn ein riesiges Reich ohne stabile Institutionen seinen einzigen Anführer verliert.",
			),
			choice(
				"p2",
				"Was bezeichnet der historische Begriff *Hellenismus*?",
				"die Verschmelzung griechischer und orientalischer Kultur",
				[
					["die Rückkehr aller Griechen in die Lebensweise der Altsteinzeit", "Hellenismus war eine hochentwickelte Epoche mit Bibliotheken und Städten."],
					["die Eroberung Süddeutschlands durch römische Legionen am Limes", "Das geschah erst Jahrhunderte später in der römischen Kaiserzeit."],
				],
				"Städte wie Alexandria verbanden griechische Sprache und Wissenschaft mit ägyptischer und orientalischer Kultur.",
				"In „Hellenismus“ steckt „Hellenen“ – der Eigenname der Griechen.",
			),
			tap(
				"p3",
				"Welche zwei Belege zeigen, warum ein kritisches Urteil über Alexander beide Seiten beachten muss?",
				[
					"Er förderte Städte, Handel und Wissensaustausch wie in Alexandria.",
					"Seine endlosen Feldzüge forderten zehntausende Tote und zerstörten Städte wie Persepolis.",
					"Er führte in ganz Asien das gleiche Wahlrecht für Frauen und Männer ein.",
					"Er schaffte alle Kriege und Armeen dauerhaft ab.",
				],
				[0, 1],
				"Kulturelle Impulse des Hellenismus stehen neben brutalem Eroberungskrieg und Zerstörung.",
				"Suche eine Leistung und eine schwerwiegende Schattenseite.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Alexanders Heer zog tausende Kilometer von Makedonien bis ins Indus-Gebiet.\nWarum war so ein Riesenreich ohne moderne Technik kaum dauerhaft regierbar?",
				"Nachrichten und Heere brauchten Monate – Statthalter entzogen sich leicht.",
				[
					["Weil es in Asien keine Flüsse oder Wege gab, die Schiffe oder Pferde nutzen konnten.", "Es gab berühmte persische Königsstraßen, aber Botschaften dauerten trotzdem Monate."],
					["Weil die eroberten Gebiete gar keine eigenen Städte oder Verwaltungen kannten.", "Persien hatte Städte und Straßen – doch die Steuerung aus der Ferne blieb extrem schwer."],
				],
				"Ohne schnelle Kommunikation und gewachsene Verwaltung überforderte ein Riesenreich die Möglichkeiten eines einzelnen Königs.",
				"Überlege, wie lange ein Bote von Babylon bis zum Indus oder nach Makedonien ritt.",
			),
			choice(
				"b2",
				"Ein alter Geschichtstext nennt Alexander ohne jede Einschränkung „den größten Helden aller Zeiten“.\nWelcher fachliche Einwand ist am stärksten?",
				"Er zeigt nur die Siegersicht und blendet Opfer und Zerfall aus.",
				[
					["Alexander war gar kein König, sondern nur ein einfacher Ruderer in Athen.", "Alexander war tatsächlich König von Makedonien und Eroberer Persiens."],
					["Ein Historiker darf in einem Urteil niemals Quellen aus der Antike lesen.", "Quellen sind unverzichtbar – aber sie müssen aus mehreren Perspektiven geprüft werden."],
				],
				"Ein sachliches Urteil prüft immer mehrere Perspektiven (Sieger, Besiegte, Soldaten) und Folgen.",
				"Denk an den Grundsatz der Multiperspektivität.",
			),
		],
		jobs: [
			"Werte die Alexander-Karte aus und nenne zwei Grenzen seiner riesigen Herrschaft.",
			"Erkläre aus Sicht eines Bewohners von Alexandria und eines Betroffenen einer zerstörten Stadt, wie verschieden Alexander beurteilt wird.",
		],
		starts: [
			"Die Karte seines Feldzugs zeigt zwei klare Grenzen: …",
			"Aus Sicht von Alexandria wirkt Alexander …, aus Sicht der Besiegten dagegen …",
		],
		topic: "Alexander der Große, Grenzen des Weltreichs und Hellenismus",
		note: "Bis ins Indus-Gebiet (Hyphasis) – und 323 v. Chr. zerfällt das Reich.",
	},

	/* ---------- 4.4 „Machen“ Menschen Geschichte? ---------- */
	{
		id: "gg6-einfluss-persoenlichkeiten",
		span: [-1479, -323],
		picture: powerStage,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Hatschepsut (Monarchie)",
					say: "Viel direkte Macht am Nil – aber gebunden an *Tradition*, *Priester* und *Thronfolge*.",
				},
				{
					text: "Themistokles (Demokratie)",
					say: "Kann durch kluge *Reden* Weichen stellen – aber abhängig von *Mehrheiten* und *Scherbengericht*!",
				},
				{
					text: "Alexander (Weltreich)",
					say: "Kühner Eroberer mit gewaltiger Durchsetzung – gestoppt durch *erschöpfte Soldaten* und *fehlende Nachfolge*.",
				},
			],
		},
		finalLook: "0",
		hook: "„Machen“ einzelne Menschen Geschichte ganz allein? Vergleiche unsere drei Persönlichkeiten!",
		found: "Einzelne können wichtige *Weichen stellen*, bleiben aber immer von *Herrschaftsform*, *Mitmenschen* und *Bedingungen* abhängig.",
		pieces: [
			{
				title: "Handlungsspielraum hängt von der Herrschaftsform ab",
				look: "0",
				text: "In einer *Monarchie* (*Hatschepsut*, *Alexander*) bündelt ein Herrscher viel Macht in seiner Hand, stößt aber an Traditionen, Eliten und Nachfolge. In der *Demokratie* (*Themistokles*) entscheiden öffentliche *Mehrheiten* – und Ämter bleiben auf Zeit.",
				chips: [
					[
						c("sun", "Monarchie", "direkte Macht · Traditionsgrenzen"),
						c("law", "Demokratie", "Überzeugen · Kontrolle"),
					],
				],
			},
			{
				title: "Ohne Mitmenschen und Verhältnisse geht nichts",
				picture: monument,
				look: "0",
				text: "Hatschepsut brauchte Beamte und Priester, Themistokles brauchte das Silber von Laurion und tausende Ruderer, Alexander brauchte sein geschultes makedonisches Heer. Niemand „macht“ Geschichte völlig allein!",
				chips: [
					[
						c("people", "Mitstreiter", "Bürger, Beamte, Soldaten"),
						c("earth", "Bedingungen", "Silber, Klima, Entfernungen"),
					],
				],
			},
			{
				title: "Das alte Sprichwort „Männer machen Geschichte“ prüfen",
				look: "1",
				text: "Das alte Sprichwort irrt gleich doppelt: Erstens prägten auch *Frauen* wie Hatschepsut Geschichte; zweitens wirken stets breite Bevölkerungsgruppen, Technik, Wirtschaft und Verfassungen mit – nie nur einzelne „große Männer“.",
				chips: [
					[
						c("fire", "zu einseitig", "blendet Frauen & Volk aus"),
						c("land", "historisch klug", "Person + Bedingungen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Drei Persönlichkeiten im Epochenvergleich",
				"Ordne jedes Beispiel dem passenden historischen Vergleichspunkt zu.",
				[
					["hat", "Hatschepsut", "sun"],
					["them", "Themistokles", "law"],
					["alex", "Alexander", "fire"],
				],
				[
					["nutzt männliche Pharaonen-Symbole und den Punt-Handel", "hat", "Typisch für Hatschepsuts Politik in Ägypten."],
					["überzeugt die Volksversammlung vom Bau von 200 Trieren", "them", "Das zeigt Handeln in der athenischen Demokratie."],
					["wird trotz Sieges per Scherbengericht aus Athen verbannt", "them", "Demokratische Kontrolle traf Themistokles."],
					["erobert Persien bis zum Indus und stößt an die Meuterei seines Heeres", "alex", "Alexanders Eroberungszug endete am Indus."],
					["Name und Bilder werden Jahrzehnte nach dem Tod teils ausgehackt", "hat", "Das belegt Traditionsgrenzen am ägyptischen Hof."],
				],
				"Stark! Du hast alle drei Biografien sicher im Kopf.",
			),
			place(
				"boxes",
				"Persönliche Weichenstellung oder äußere Bedingung?",
				"Trenne persönliche Entscheidungen von äußeren Voraussetzungen und Grenzen.",
				[
					["person", "Entscheidung einer Person", "sun"],
					["bed", "äußere Bedingung / Grenze", "earth"],
				],
				[
					["Themistokles schlägt den Bau einer Flotte statt Geldauszahlung vor.", "person", "Das war seine eigene politische Initiative."],
					["In Laurion wird zufällig eine riesige Silberader gefunden.", "bed", "Das Silbervorkommen war eine äußere Voraussetzung."],
					["Hatschepsut schickt eine große Handelsexpedition nach Punt.", "person", "Eine gezielte Entscheidung ihrer Regierung."],
					["Soldaten im Indus-Gebiet sind nach jahrelangem Marsch erschöpft.", "bed", "Körperliche Grenzen und Entfernungen setzten Schranken."],
					["Athen besitzt eine demokratische Verfassung mit Volksversammlung.", "bed", "Die Verfassung gab den politischen Rahmen vor."],
				],
				"Genau! Erst beides zusammen erklärt geschichtliche Entwicklungen.",
			),
			mark(
				"text",
				"Das Sprichwort „Männer machen Geschichte“ kritisch prüfen",
				"Tippe die zwei treffenden Einwände gegen diesen alten Satz an.",
				[
					["Auch Frauen wie Hatschepsut handelten politisch wirksam in der Geschichte.", "Richtig: Der Satz blendet Frauen einfach aus.", true],
					["Einzelne hängen stets von Mitmenschen, Gesellschaftsordnung und Umständen ab.", "Genau: Niemand handelt im luftleeren Raum.", true],
					["Einzelne Menschen haben in der Geschichte noch nie irgendeine Entscheidung getroffen.", "Das wäre das andere Extrem – Persönlichkeiten stellen sehr wohl Weichen."],
					["Nur Könige dürfen in Geschichtsbüchern vorkommen, niemals normale Bürger.", "Moderne Geschichtswissenschaft untersucht alle Gruppen der Gesellschaft."],
				],
				"Hervorragend geurteilt!",
			),
		],
		tip: "Vermeide beide Extreme: weder „allmächtige Einzelhelden“ noch „völlig machtlose Menschen“.",
		slips: [
			"Selbst Pharaonen und Eroberer stießen auf Traditionen, Berater und Grenzen ihres Heers.",
			"Wenn niemand etwas bewirken könnte, hätten Solons Reformen oder Themistokles’ Flottenplan nichts geändert.",
		],
		practice: [
			choice(
				"p1",
				"Was zeigt der Vergleich zwischen Hatschepsut und Themistokles am deutlichsten?",
				"Die Herrschaftsform prägt Spielraum und Kontrolle stark.",
				[
					["Beide regierten genau gleichzeitig in derselben griechischen Stadt.", "Zwischen Hatschepsut und Themistokles lagen fast tausend Jahre und verschiedene Länder."],
					["Beide wurden vom selben Parlament gewählt und nach einem Jahr abgelöst.", "Hatschepsut regierte in einer Monarchie ohne Parlament."],
				],
				"Während Hatschepsut über Hof, Kult und Symbole regierte, brauchte Themistokles Mehrheiten in der Volksversammlung.",
				"Vergleiche Monarchie und Demokratie als Rahmen für politisches Handeln.",
			),
			choice(
				"p2",
				"Welche Gruppe war für den Erfolg *aller drei* Persönlichkeiten (Hatschepsut, Themistokles, Alexander) unverzichtbar?",
				"Mitmenschen wie Beamte, Bürger, Ruderer und Soldaten",
				[
					["eine gemeinsame internationale Organisation mit Sitz in Rom", "So eine Organisation gab es in keiner der drei Zeiten."],
					["niemand – alle drei führten ihre Vorhaben im Alleingang aus", "Kein Schiff fährt und kein Tempel steht ohne tausende Beteiligte."],
				],
				"Geschichte entsteht immer im Zusammenspiel von führenden Personen und vielen mitwirkenden Menschen.",
				"Frag dich: Wer baute den Tempel, wer ruderte die Schiffe, wer marschierte zum Indus?",
			),
			tap(
				"p3",
				"Tippe die zwei *Grenzen* an, die im Längsschnitt für mächtige Persönlichkeiten sichtbar wurden.",
				[
					"Abhängigkeit von Mehrheiten, Vertrauen oder Loyalität anderer",
					"Grenzen durch Traditionen, Entfernungen und fehlende Nachfolge",
					"Vorschrift, dass Herrscher niemals Gebäude errichten durften",
					"Verbot jeder Handelspolitik in der gesamten Antike",
				],
				[0, 1],
				"Macht braucht Zustimmung oder Loyalität und stößt an Tradition, Geografie und Lebenszeit.",
				"Denke an Themistokles’ Verbannung, Hatschepsuts Tradition und Alexanders Indus-Halt.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Ein Geschichtsfilm zeigt nur einen einzigen Herrscher als alleinigen Schöpfer aller Erfolge seiner Zeit.\nWas fehlt für eine sachgerechte historische Darstellung?",
				"Gesellschaft, wirtschaftliche Bedingungen und die vielen Mitwirkenden",
				[
					["noch lautere Musik und mehr prächtige Kostüme für den Hauptdarsteller", "Das würde die Einseitigkeit sogar noch verstärken."],
					["der vollständige Verzicht auf jede Erwähnung von Namen oder Jahreszahlen", "Namen und Daten gehören dazu, müssen aber in Zusammenhänge eingeordnet werden."],
				],
				"Eine ausgewogene Darstellung zeigt sowohl einzelne Entscheidungen als auch Strukturen, Gruppen und Grenzen.",
				"Prüfe, was im Vergleich zur „Einzelhelden“-Sicht fehlt.",
			),
			choice(
				"b2",
				"Warum ordnet der Lehrplan dieses Thema als *Längsschnitt* (über mehr als tausend Jahre) an?",
				"Im Epochenvergleich zeigt sich, wie Herrschaftsformen Spielräume prägen.",
				[
					["Weil Hatschepsut, Themistokles und Alexander alle miteinander verwandt waren.", "Sie lebten in verschiedenen Ländern und Jahrhunderten ohne Verwandtschaft."],
					["Weil man sonst in Klasse 6 gar keine einzelnen Jahreszahlen lernen müsste.", "Daten bleiben wichtig – der Längsschnitt vergleicht ein Grundproblem durch die Zeit."],
				],
				"Ein Längsschnitt verfolgt eine Leitfrage durch verschiedene Epochen und macht Muster und Unterschiede sichtbar.",
				"Überlege, was ein Vergleich über drei Epochen leistet, den ein einzelnes Beispiel nicht schafft.",
			),
		],
		jobs: [
			"Vergleiche den Handlungsspielraum von Themistokles (Demokratie) und Hatschepsut (Monarchie).",
			"Bewerte das alte Sprichwort „Männer machen Geschichte“ anhand von Hatschepsut, Themistokles und Alexander.",
		],
		starts: [
			"In der athenischen Demokratie konnte Themistokles nur handeln, wenn …",
			"Hatschepsut hatte in der Monarchie zwar …, stieß aber an …",
			"Insgesamt zeigt der Vergleich, dass …",
		],
		topic: "Längsschnitt: Handlungsspielraum und Grenzen von Persönlichkeiten",
		note: "Persönlichkeiten stellen Weichen – aber nie allein.",
	},
];
