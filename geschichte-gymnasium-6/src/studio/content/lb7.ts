import { athensOikos, familyMirror, modernFamily } from "../scenes/gymnasium";
import { familia, homes, tenement, values } from "../scenes/rome";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap } from "./make";

export const LB7: StudioLesson[] = [
	/* ---------- 7.1 Familie im antiken Athen (Oikos) ---------- */
	{
		id: "gg6-familie-athen",
		span: [-499, -400],
		picture: athensOikos,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "agora",
					x: 98,
					y: 248,
					r: 68,
					label: "Agora links draußen",
					ask: "Wer bewegt sich hier frei auf der Agora und in der Volksversammlung?",
					answer: "Nur der erwachsene *Ehemann (Vollbürger)* – Außenwelt, Recht und Politik waren Männersache.",
				},
				{
					id: "andron",
					x: 286,
					y: 286,
					r: 62,
					label: "Andron im Erdgeschoss",
					ask: "Wozu diente dieser Raum im Erdgeschoss (Andron)?",
					answer: "Der *Männerraum*: Hier empfing der Hausherr männliche Gäste zu Gesprächen und Gelagen.",
				},
				{
					id: "hof",
					x: 446,
					y: 286,
					r: 58,
					label: "Innenhof mit Sklave",
					ask: "Wer trug im Hof und im Haushalt einen Großteil der schweren Arbeit?",
					answer: "*Haussklavinnen und Haussklaven* – sie gehörten rechtlos mit zum *Oikos*!",
				},
				{
					id: "webstuhl",
					x: 416,
					y: 152,
					r: 72,
					label: "Frauenbereich mit Webstuhl",
					ask: "Wer lenkte den inneren Bereich (Gynaikonitis) mit Vorräten und Webstuhl?",
					answer: "Die *Ehefrau (Bürgerin)* – sie leitete den Haushalt, besaß aber *keine politischen Rechte* in der Polis.",
				},
				{
					id: "schule",
					x: 724,
					y: 292,
					r: 56,
					label: "Junge auf dem Schulweg",
					ask: "Wer ging im Athen des 5. Jh. v. Chr. zum Privatlehrer und auf den Sportplatz?",
					answer: "Die *Jungen* wohlhabender Familien – *Mädchen* lernten vor allem daheim Weben und Haushaltsführung.",
				},
			],
		},
		finalLook: "agora andron hof webstuhl schule",
		hook: "Demokratie draußen – und wie sah es drinnen aus? Entdecke alle fünf Bereiche des athenischen *Oikos*!",
		found: "Im athenischen *Oikos* des *5. Jh. v. Chr.* spiegelte die Trennung von *Polis* (Mann) und *Haus* (Frau) die ungleiche Bürgerordnung.",
		pieces: [
			{
				title: "Der Oikos: Hausgemeinschaft samt Sklaven",
				look: "hof",
				text: "Im klassischen Athen des *5. Jh. v. Chr.* (Wiederholung aus LB 3) umfasste der *Oikos* nicht nur Eltern und Kinder, sondern den ganzen Haus- und Wirtschaftsbetrieb samt *Haussklaven*, Besitz und Vorräten. Ohne Sklavenarbeit hätten viele Bürger kaum Zeit für die Pnyx gehabt.",
				chips: [
					[
						c("earth", "Oikos (5. Jh. v. Chr.)", "Eltern, Kinder & Sklaven"),
						c("people", "Wirtschaftsbetrieb", "Haus, Vorräte & Arbeit"),
					],
				],
			},
			{
				title: "Getrennte Welten: Agora, Andron und Gynaikonitis",
				look: "agora webstuhl",
				text: "Der Grundriss verrät die Rollen: Der *Ehemann* handelte als *Vollbürger* draußen auf Agora, Pnyx und im Heer und empfing Gäste im *Andron* (Männerraum). Die *Ehefrau* leitete Vorräte, Spinnen und Weben im inneren Bereich (*Gynaikonitis*), besaß aber *kein Stimmrecht* und keinen freien Zugang zu Politik.",
				chips: [
					[
						c("law", "Vollbürger (Mann)", "Polis, Agora & Andron"),
						c("fire", "Bürgerin (Frau)", "Gynaikonitis, ohne Wahlrecht"),
					],
				],
			},
			{
				title: "Kindheit und Erziehung nach Geschlecht und Reichtum",
				look: "schule",
				text: "Eine Staatsschule für alle gab es nicht. *Jungen* lernten bei Privatlehrern Lesen, Musik und Sport für ihre künftige Rolle als Bürger; *Mädchen* lernten daheim für eine früh vereinbarte Ehe. Ärmere Bürgerfrauen arbeiteten freilich oft auf dem Markt mit, und auch wohlhabende besuchten religiöse Feste.",
				chips: [
					[
						c("land", "Jungen", "Privatlehrer & Sportplatz"),
						c("sun", "Mädchen", "Haushalt & Weben daheim"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Rollen im athenischen Oikos",
				"Ordne jede Aufgabe der passenden Gruppe zu.",
				[
					["mann", "Ehemann", "law"],
					["frau", "Ehefrau", "fire"],
					["ks", "Kinder & Sklaven", "earth"],
				],
				[
					["Vertritt die Familie auf der Agora und im Heer.", "mann", "Politik, Recht und Militär waren Sache der Vollbürger."],
					["Hat alleiniges Stimmrecht in der Volksversammlung.", "mann", "Nur erwachsene Männer mit athenischen Eltern waren Vollbürger."],
					["Leitet Vorräte, Webarbeit und den Innenbereich.", "frau", "Wichtige wirtschaftliche Aufgabe – ohne politisches Amt."],
					["Braucht für große Verträge einen männlichen Vormund.", "frau", "Zeigt die enge rechtliche Bindung an Vater oder Ehemann."],
					["Privatlehrer (Jungen) oder Weben daheim (Mädchen).", "ks", "Erziehung richtete sich klar nach der späteren Rolle."],
					["Erledigen rechtlos harte Haus- und Hofarbeit.", "ks", "Haussklaven gehörten als Unfreie mit zum Oikos."],
				],
				"Genau getroffen! Der Alltag im Haus spiegelt die ganze Polis.",
			),
			talk(
				"Geschwistergespräch um 440 v. Chr.",
				"Wähle historisch stimmige Antworten!",
				"pupil",
				"daughter",
				[
					[
						"Heute übte ich Homer beim Lehrer – bald darf ich mit Vater auf die Pnyx!",
						[
							["Ich lerne daheim Weben und Vorräte – zur Pnyx darf ich nie.", "Historisch genau! So streng waren die Rollen getrennt.", true],
							["Morgen komme ich mit und lasse mich zur Strategin wählen!", "Frauen besaßen in der attischen Demokratie kein Stimm- und Amtsrecht."],
							["Nächste Woche gehe ich in unsere staatliche Mädchenschule.", "Eine allgemeine Staatsschule gab es im antiken Athen nicht."],
						],
					],
					[
						"Aber unsere Mutter hat im Oikos doch auch viel Verantwortung, oder?",
						[
							["Ja, sie lenkt Haus und Vorräte – bleibt aber politisch ohne Rechte.", "Treffend und differenziert beschrieben!", true],
							["Sie entscheidet über Krieg und Frieden der Flotte.", "Über Politik entschieden ausschließlich die männlichen Vollbürger."],
							["Sie arbeitet nie, weil es in Athen keine Haushalte gab.", "Der Oikos war zugleich Lebensraum und wichtiger Wirtschaftsbetrieb."],
						],
					],
				],
				"Merkwürdig: Draußen reden alle von Gleichheit, drinnen gelten ungleiche Rechte.",
				"Stark in die historische Perspektive eingefühlt!",
			),
			mark(
				"text",
				"Zusammenhang zwischen Oikos und Demokratie",
				"Tippe die zwei *historisch schlüssigen* Aussagen zum Athen des 5. Jh. v. Chr. an.",
				[
					["Weil Frauen und Sklaven viel Arbeit im Oikos übernahmen, hatten Bürger Zeit für Volksversammlungen.", "Genau – der Alltag im Haus ermöglichte erst die aktive Politik auf der Pnyx!", true],
					["Im athenischen Wohnhaus durften fremde Männer jederzeit frei durch alle Frauenräume spazieren.", "Nein – Andron (Männerraum) und Gynaikonitis waren bewusst getrennt."],
					["Die Trennung zwischen Männer-Außenwelt und Frauen-Hausbereich spiegelte die männliche Bürgerordnung wider.", "Richtig! Darum nennt man die Familie einen Spiegel der Gesellschaft.", true],
					["Sklaven galten im Oikos als gleichberechtigte Stimmbürger der Polis.", "Sklaven besaßen keinerlei Bürgerrechte."],
				],
				"Perfekt verknüpft!",
			),
		],
		tip: "Das griechische Wort bedeutet wörtlich „Haus“ – gedacht als ganze Lebens- und Wirtschaftsgemeinschaft.",
		slips: [
			"Die Volksversammlung auf der Pnyx hieß Ekklesia, nicht Oikos.",
			"Der Oikos war kein Künstlerbund, sondern der gesamte Haushalt.",
		],
		practice: [
			choice(
				"p1",
				"Wofür diente der *Andron* in einem athenischen Wohnhaus des 5. Jh. v. Chr.?",
				"als Männerraum für Gespräche und Gäste des Hausherrn",
				[
					["als öffentliche Schule für alle Mädchen und Sklavenkinder der Stadt", "Eine solche Schule gab es im Haus nicht."],
					["als geheimes Wahllokal für die athenischen Bürgerinnen", "Frauen durften in Athen nicht abstimmen."],
				],
				"Die Trennung in Andron (Männerraum) und Gynaikonitis (innerer Bereich der Frauen) zeigt die Rollenverteilung direkt im Grundriss.",
				"Schau noch einmal auf den Raum links unten im Hausbild!",
			),
			choice(
				"p2",
				"Wie spiegelte der athenische *Oikos* die Gesellschaftsordnung der *Polis* wider?",
				"Nur der Mann hatte politische Rechte außen; Frau und Sklaven trugen den Haushalt.",
				[
					["Alle Mitglieder des Hauses – auch Kinder und Sklaven – stimmten gemeinsam über Gesetze ab.", "Stimmrecht hatten nur erwachsene männliche Vollbürger."],
					["Frauen lenkten die Volksversammlung, während Männer den Webstuhl bedienten.", "Die Aufgabenverteilung war genau umgekehrt geregelt."],
				],
				"Die männliche Bürgerdemokratie nach außen beruhte auf klaren Hierarchien im Inneren des Hauses.",
				"Verbinde Agora (außen) und Gynaikonitis (innen).",
			),
			tap(
				"p3",
				"Welche zwei Aussagen zur *Kindheit und Bildung* im Athen des 5. Jh. v. Chr. stimmen?",
				[
					"Jungen wohlhabender Familien besuchten Privatlehrer und den Sportplatz.",
					"Mädchen lernten vor allem daheim Weben und Haushaltsführung.",
					"Alle Kinder – auch Sklaven – besuchten dieselbe kostenlose Staatsschule.",
					"Mädchen wurden mit 18 Jahren automatisch Mitglieder im Rat der 500.",
				],
				[0, 1],
				"Bildung war Privatsache und bereitete Jungen und Mädchen auf sehr unterschiedliche Lebenswege vor.",
				"Achte auf den Unterschied zwischen Jungen und Mädchen im Text!",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum ist der Satz „Keine einzige athenische Frau durfte jemals das Haus verlassen“ zu pauschal?",
				"Ärmere Frauen arbeiteten auf dem Markt mit, und auch Bürgerinnen besuchten religiöse Feste.",
				[
					["Weil athenische Frauen regelmäßig als Soldatinnen auf den Trieren ruderten.", "Auf den Trieren ruderten männliche Bürger."],
					["Weil Frauen in Athen das Amt des obersten Feldherrn innehatten.", "Politische und militärische Ämter blieben Männern vorbehalten."],
				],
				"Auch innerhalb Athens hing der Alltag stark vom Reichtum ab – nur wohlhabende Familien konnten sich völlige Arbeitsteilung im Haus leisten.",
				"Vergleiche das Leben einer reichen Bürgerfrau mit dem einer armen Familie.",
			),
			choice(
				"b2",
				"Welcher versteckte Zusammenhang bestand zwischen *Sklavenarbeit im Oikos* und der *attischen Demokratie*?",
				"Die Arbeit Unfreier verschaffte vielen Bürgern erst die nötige Zeit für Politik.",
				[
					["Sklaven durften für ihre Herren stellvertretend auf der Pnyx abstimmen.", "Abstimmen durften nur freie Vollbürger persönlich."],
					["Durch die Demokratie wurde die Sklaverei im 5. Jh. v. Chr. komplett abgeschafft.", "Gerade im klassischen Athen blieb die Sklaverei fest verankert."],
				],
				"Demokratische Mitsprache der Vollbürger und Unfreiheit der Sklaven existierten im antiken Athen unmittelbar nebeneinander.",
				"Überlege: Wer hielt Hof und Werkstatt am Laufen, wenn der Mann Stunden auf der Pnyx debattierte?",
			),
		],
		jobs: [
			"Beschreibe die Rollen von Mann, Frau und Sklaven im Oikos.",
			"Verfasse ein kurzes Gespräch zwischen Bruder und Schwester im Athen um 440 v. Chr. und ordne es historisch ein.",
		],
		starts: [
			"Der Grundriss des Oikos im 5. Jh. v. Chr. zeigt …",
			"Das spiegelt die Polis wider, weil …",
		],
		topic: "Athenischer Oikos im 5. Jh. v. Chr. und Geschlechterrollen",
		note: "Agora und Andron für den Bürger, Gynaikonitis für die Frau, harte Arbeit für Sklaven.",
	},

	/* ---------- 7.2 Römische „familia“ & Pater familias ---------- */
	{
		id: "gg6-familie-rom-familia",
		span: [-100, 14],
		picture: familia,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Pater familias",
					say: "Der *Hausvater* mit strenger Rechtsgewalt (*patria potestas*) über Vermögen, Ehen, Kinder und Sklaven.",
				},
				{
					text: "Matrona",
					say: "Die *Mater familias* leitete den Haushalt und war im Alltag sichtbarer als in Athen – blieb aber ohne politisches Amt.",
				},
				{
					text: "Erwachsener Sohn",
					say: "Selbst verheiratete Söhne blieben rechtlich dem *Pater familias* unterstellt, bis dieser starb!",
				},
				{
					text: "Tochter",
					say: "Über ihre Ehe entschied meist der Vater – oft spielten Familienansehen und politische Bündnisse mit.",
				},
				{
					text: "Sklave",
					say: "Alle *Sklaven*, oft auch *Freigelassene* (Klientel) und der Hausbesitz zählten mit zur römischen *familia*!",
				},
			],
		},
		finalLook: "1",
		hook: "Wer gehörte im Rom um *Christi Geburt* alles zur *familia*? Tippe alle fünf Personen im Hof an!",
		found: "Die römische *familia* war ein großer Hausverband samt *Sklaven* unter der strengen Hausgewalt (*patria potestas*) des *Pater familias*.",
		pieces: [
			{
				title: "Pater familias und patria potestas",
				look: "1",
				text: "Im 1. Jh. v. Chr. und um *Christi Geburt* (Wiederholung aus LB 5) umfasste die römische *familia* Ehefrau, Kinder, erwachsene Söhne, *Sklaven*, *Freigelassene* und Besitz. Über allem stand der *Pater familias* mit weitreichender Rechtsgewalt (*patria potestas*) über Vermögen, Erziehung und Ehen.",
				chips: [
					[
						c("fire", "Pater familias", "strenge Hausgewalt"),
						c("earth", "familia", "Eltern, Kinder, Sklaven & Gut"),
					],
				],
			},
			{
				title: "Aufgaben der familia: Versorgung, Bildung & Ahnenkult",
				picture: values,
				look: "0",
				text: "Die *familia* übernahm vieles, was heute der Staat regelt: *Altersversorgung* und Schutz Kranker, *Erziehung* und Berufsausbildung (bei Reichen oft durch griechische Hauslehrer) sowie den gemeinsamen *Ahnenkult* am Hausaltar (*Lararium*) samt Werten wie Pflichtgefühl (*Pietas*) und Treue (*Fides*).",
				chips: [
					[
						c("land", "Soziales Netz", "Alters- & Krankenversorgung"),
						c("sun", "Ahnenkult", "Hausaltar & Vorfahren"),
					],
				],
			},
			{
				title: "Riesige Unterschiede nach Stand und Reichtum",
				picture: tenement,
				look: "dach laden",
				text: "Römische Frauen (*Mater familias*) nahmen öfter an Gastmählern teil als in Athen, blieben aber rechtlich untergeordnet. Vor allem der *Stand* prägte den Alltag: Während Senatorenkinder in großen Stadthäusern lernten, lebten arme Plebejer in engen Mietshäusern – und Sklaven durften nicht einmal rechtsgültig heiraten.",
				chips: [
					[
						c("sun", "Senatorenvilla", "Hauslehrer & viele Sklaven"),
						c("fire", "Mietshaus (Insula)", "enge Kammern, frühe Arbeit"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Die Hierarchie im römischen Haus",
				"Tippe im Innenhof genau die Person an, nach der gefragt wird!",
				"0",
				[
					["vater", 400, 295, "Pater familias", 58],
					["mutter", 262, 300, "Matrona", 54],
					["sohn", 540, 300, "Erwachsener Sohn", 54],
					["tochter", 146, 325, "Tochter", 48],
					["sklave", 676, 305, "Sklave", 54],
				],
				[
					["Wer trägt die volle rechtliche Hausgewalt (patria potestas) über alle?", "vater", "Tippe auf den großen Hausvater genau in der Mitte."],
					["Wer gehört rechtlos als Unfreier trotzdem zur römischen „familia“?", "sklave", "Schau ganz rechts im Bild."],
					["Wer bleibt selbst als erwachsener Mann rechtlich unter der Aufsicht seines Vaters?", "sohn", "Schau rechts neben dem Vater."],
				],
				"Sicher erkannt! Der Aufbau der familia zeigt eine strenge Rangordnung.",
			),
			place(
				"boxes",
				"Aufbau der römischen „familia“",
				"Ordne jede Aussage richtig zu.",
				[
					["macht", "Pater familias", "fire"],
					["aufg", "Aufgaben", "land"],
					["stand", "Stand & Rolle", "sun"],
				],
				[
					["Entscheidet über Vermögen, Ehen und Neugeborene.", "macht", "Kern der weitreichenden patria potestas."],
					["Behält Aufsicht selbst über verheiratete Söhne.", "macht", "Endete erst mit dem Tod des Hausvaters."],
					["Pflegt Hausaltar und Erinnerung an Vorfahren.", "aufg", "Ahnenkult stiftete Zusammenhalt und Ansehen."],
					["Versorgt kranke und alte Angehörige ohne Rente.", "aufg", "Die Familie war das wichtigste Sicherheitsnetz."],
					["Mater familias nimmt öfter an Gastmählern teil.", "stand", "Mehr Sichtbarkeit im Alltag – dennoch kein politisches Amt."],
					["Reiche haben Hauslehrer, Arme arbeiten früh mit.", "stand", "Die Ständegesellschaft prägte die ganze Kindheit."],
				],
				"Stark sortiert!",
			),
			talk(
				"Gibt es „die“ römische Familie?",
				"Antworte dem reichen Senator genau!",
				"father",
				"matron",
				[
					[
						"Alle römischen Kinder lernen doch sicher wie unsere mit Hauslehrer in einer Villa!",
						[
							["Nein, arme Plebejer wohnen in engen Mietshäusern und Kinder arbeiten früh mit.", "Ganz genau – der Stand entschied massiv über den Alltag!", true],
							["Ja, unter Augustus bekam jeder Römer gratis eine eigene Villa.", "Wohnen und Bildung hingen extrem vom Vermögen ab."],
							["Im alten Rom gab es überhaupt keine Sklaven oder armen Familien.", "Die Mehrheit in der Millionenstadt Rom lebte in einfachen Verhältnissen."],
						],
					],
					[
						"Und wie steht es um unsere Haussklaven in der familia?",
						[
							["Sie gehören zur familia, bleiben aber unfrei ohne Eherecht.", "Richtig! Das Wort familia klang nicht nach Gleichberechtigung.", true],
							["Sie stimmen im Senat ab und wählen den Hausvater ab.", "Sklaven hatten keine politischen Rechte."],
							["Sie wohnen alle frei in eigenen Landhäusern.", "Sie unterstanden vollständig dem Hausherrn."],
						],
					],
				],
				"Stimmt – man muss immer nach dem Stand der Familie fragen.",
				"Stark und differenziert geurteilt!",
			),
		],
		tip: "„famuli“ hieß ursprünglich die Dienerschaft!",
		slips: [
			"Natürlich gehörten die Eltern dazu – aber noch weit mehr Menschen als heute.",
			"Das volle Entscheidungsrecht lag allein beim Pater familias, nicht bei den Kindern.",
		],
		practice: [
			choice(
				"p1",
				"Was bezeichnete in Rom die *patria potestas*?",
				"die weitreichende Rechtsgewalt des Hausvaters über Familie und Besitz",
				[
					["das gemeinsame Wahlrecht aller Kinder und Sklaven im Haushalt", "Weder Kinder noch Sklaven besaßen dieses Recht."],
					["eine staatliche Rentenkasse für arme Bauernfamilien", "Altersversorgung leistete die Familie selbst, nicht der Staat."],
				],
				"Als Pater familias entschied der Vater über Vermögen, Ehen und Erziehung aller Mitglieder der familia.",
				"Übersetze sinngemäß: „väterliche Gewalt“.",
			),
			tap(
				"p2",
				"Welche zwei wichtigen Aufgaben übernahm die römische *familia*, die heute oft Staat oder Schulen leisten?",
				[
					"Versorgung alter und kranker Angehöriger",
					"Erziehung und Ausbildung der Kinder",
					"Bau von Eisenbahnen zwischen Rom und Augsburg",
					"Wahl des Bürgermeisters durch alle Sklaven",
				],
				[0, 1],
				"Ohne staatliche Schulen oder Rentenkassen war die familia das wichtigste Lern- und Sicherheitsnetz.",
				"Denk an das soziale Netz und den Hauslehrer.",
			),
			choice(
				"p3",
				"Worin unterschied sich der Alltag vieler römischer Bürgerinnen (*Mater familias*) vom Leben wohlhabender Athenerinnen?",
				"Sie waren bei Gastmählern und im Alltag sichtbarer, blieben aber politisch rechtlos.",
				[
					["Sie durften in Rom als Konsuln das Heer in den Krieg führen.", "Hohe Staatsämter blieben auch in Rom Männern vorbehalten."],
					["Sie durften das Haus niemals betreten und schliefen auf dem Forum.", "Sie leiteten die Hauswirtschaft im eigenen Haus."],
				],
				"Römische Bürgerinnen genossen im Alltag etwas mehr Bewegungsfreiheit als in Athen, doch politische Ämter blieben ihnen versperrt.",
				"Vergleiche das Hausleben in Athen und Rom!",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum warnen Historiker davor, pauschal von *„der“* römischen Familie zu sprechen?",
				"Reiche Senatoren, arme Plebejer und rechtlose Sklaven lebten völlig verschieden.",
				[
					["Weil es in Rom im 1. Jh. v. Chr. überhaupt keine Familien mit Kindern gab.", "Familien bildeten den Kern der Gesellschaft – aber in sehr ungleichen Lebenslagen."],
					["Weil die Römer das Wort „familia“ erst im 19. Jahrhundert erfanden.", "Das Wort ist echt lateinisch aus der Antike."],
				],
				"Die strenge römische Ständegesellschaft prägte Wohnen, Arbeit, Bildung und Heiratschancen bis in die Kinderstube hinein.",
				"Vergleiche das Stadthaus eines Senators mit dem engen Mietshaus (Insula).",
			),
			choice(
				"b2",
				"Wann wurde ein erwachsener, verheirateter römischer Sohn rechtlich selbst ein eigener *Pater familias*?",
				"erst nach dem Tod seines eigenen Vaters",
				[
					["sobald er am 18. Geburtstag einen eigenen Ausweis beantragte", "Die patria potestas endete nicht einfach mit der Volljährigkeit."],
					["immer dann, wenn er einmal eine Rede auf dem Forum hielt", "Solange der Vater lebte, blieb er rechtlich das Oberhaupt."],
				],
				"Die Hausgewalt des Pater familias galt grundsätzlich lebenslang – selbst über erwachsene Söhne und deren Kinder.",
				"Schau auf die Karte „Erwachsener Sohn“ im Entdeckerbild!",
			),
		],
		jobs: [
			"Erkläre den Aufbau der römischen „familia“ und nenne zwei wichtige Aufgaben, die sie übernahm.",
			"Vergleiche eine reiche Senatorenfamilie mit einer armen Plebejer- oder Sklavenfamilie im Zeitalter des Augustus.",
		],
		starts: [
			"Zur römischen „familia“ um Christi Geburt gehörten unter dem Pater familias …",
			"Sie übernahm zentrale Aufgaben wie …",
		],
		topic: "Römische „familia“, Pater familias und Ständegesellschaft",
		note: "Hausverband mit Sklaven unter dem Pater familias – geprägt von Stand und Hierarchie.",
	},

	/* ---------- 7.3 Familien im Wandel heute ---------- */
	{
		id: "gg6-familie-wandel-heute",
		span: [1949, 2026],
		picture: modernFamily,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Gleichberechtigung",
					say: "*Art. 3 Grundgesetz* (seit 1949): Frauen und Männer sind *rechtlich gleichberechtigt* – niemand steht als Pater familias über dem anderen.",
				},
				{
					text: "Kinderrechte & Schule",
					say: "Kinder sind keine bloße Arbeitskraft mehr: Sie haben *Kinderrechte*, Schutz vor Gewalt und *allgemeine Schulpflicht* für Mädchen wie Jungen.",
				},
				{
					text: "Vielfalt der Formen",
					say: "Neben der Kernfamilie sind heute *Alleinerziehende*, *Patchwork-Familien*, gleichgeschlechtliche Elternpaare und Mehrgenerationenhaushalte anerkannt.",
				},
				{
					text: "Laufender Wandel",
					say: "Gesetze sichern Gleichheit – doch im Alltag wird über *Elternzeit*, Teilzeit und faire Hausarbeit immer neu verhandelt!",
				},
			],
		},
		finalLook: "4",
		hook: "Was unterscheidet heutige Familien grundlegend von Athen und Rom? Tippe alle vier Felder an!",
		found: "Heutige Familien beruhen auf *Gleichberechtigung*, *Kinderrechten* und *Vielfalt* – und neue Rollenbilder bleiben im Wandel.",
		pieces: [
			{
				title: "Gleichberechtigung und Kinderrechte statt Hausgewalt",
				look: "1",
				text: "In Deutschland gilt nach dem *Grundgesetz (seit 1949)* volle *Gleichberechtigung* von Frau und Mann; Sklaverei ist verboten. Mütter wie Väter entscheiden gemeinsam über Beruf, Wohnort und Erziehung – und alle Kinder haben Recht auf *gewaltfreie Erziehung* und *Schulbildung*.",
				chips: [
					[
						c("land", "Art. 3 GG", "Frau & Mann gleichberechtigt"),
						c("law", "Kinderrechte", "Schutz & Schulpflicht"),
					],
				],
			},
			{
				title: "Vielfältige Familienformen und staatliche Netze",
				look: "3",
				text: "Neben Mutter, Vater und Kindern leben heute selbstverständlich *Alleinerziehende*, *Patchwork-Familien*, unverheiratete oder gleichgeschlechtliche Elternpaare und Mehrgenerationenhaushalte. Aufgaben wie *Schule*, *Krankenhaus* und *Altersrente* sichern heute Staat und Gesellschaft mit ab.",
				chips: [
					[
						c("people", "Vielfalt", "Kern-, Patchwork-, Alleinerziehend"),
						c("sun", "Staat & Netz", "Schule, Medizin, Rente"),
					],
				],
			},
			{
				title: "Recht und Alltag: Wandel, der weitergeht",
				picture: homes,
				look: "0",
				text: "Im Vergleich zur Antike ist der Fortschritt gewaltig – doch Rollenbilder verändern sich weiter. Bis heute übernehmen im Alltag oft mehr Mütter Teilzeit und unbezahlte Haus- oder Pflegearbeit. Wie Familien *Beruf und Sorgearbeit* fair teilen, handelt jede Generation neu aus.",
				chips: [
					[
						c("law", "Im Gesetz", "volle Gleichstellung"),
						c("fire", "Im Alltag", "faire Teilung weiter im Gespräch"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Alte starre Rollen oder heutige Gleichberechtigung?",
				"Ordne jedes Beispiel richtig zu!",
				[
					["alt", "Traditionelles Rollenbild (früher oft starr)", "fire"],
					["neu", "Heutige Vielfalt & Gleichberechtigung", "land"],
				],
				[
					["Beide Elternteile können Elternzeit nehmen und Beruf sowie Haushalt teilen.", "neu", "Zeigt offene, partnerschaftliche Aufteilung."],
					["Mädchen und Jungen haben dasselbe Recht auf Bildung und Berufswahl.", "neu", "Gesichert durch Grundgesetz und allgemeine Schulpflicht."],
					["Neben Kernfamilien sind Patchwork-Familien und Alleinerziehende anerkannt.", "neu", "Spiegelt die Vielfalt heutiger Lebensformen."],
					["Allein der Ehemann vertritt den Haushalt in Recht und Öffentlichkeit.", "alt", "Typisch für die Ungleichheit in Antike und langer Vergangenheit."],
					["Kinder unterstehen widerspruchslos der unbegrenzten Gewalt des Vaters.", "alt", "Heute gilt das Recht auf gewaltfreie Erziehung."],
					["Frauen bleiben zeitlebens unter der Vormundschaft von Vater oder Ehemann.", "alt", "Selbst im 20. Jh. dauerte es lange, bis Reste davon fielen."],
				],
				"Klar getrennt! Du erkennst den historischen Wandel auf einen Blick.",
			),
			talk(
				"Am Küchentisch heute: Aufgaben fair verteilen",
				"Zwei Eltern planen Beruf, Elternzeit und Haushalt – finde partnerschaftliche Lösungen!",
				"worker",
				"nurse",
				[
					[
						"Wenn unser Baby da ist, können wir beide abwechselnd Elternzeit nehmen, statt alles automatisch nur einer Person aufzubürden!",
						[
							["Gute Idee – rechtlich sind wir gleichberechtigt und können Beruf und Familie gemeinsam aufteilen.", "Genau das ermöglicht das moderne Familienrecht!", true],
							["Das geht nicht: Laut Gesetz darf nur der Ehemann allein einen Beruf ausüben.", "Seit Jahrzehnten entscheiden beide Ehepartner frei und gleichberechtigt."],
							["Lass doch einfach die Kinder ab sechs Jahren statt der Schule den Haushalt allein führen.", "Kinder haben heute Recht auf Schulbildung und Kindheit."],
						],
					],
					[
						"Warum reden trotzdem noch viele Familien darüber, wer wie viel in Teilzeit arbeitet?",
						[
							["Weil alte Gewohnheiten, Löhne und Betreuungszeiten sich langsamer ändern als das Gesetz.", "Treffend! Rechtliche Gleichheit und Alltag fallen nicht immer sofort zusammen.", true],
							["Weil das Grundgesetz nur für Großstädte gilt, nicht auf dem Land.", "Das Grundgesetz gilt selbstverständlich in ganz Deutschland."],
							["Weil heute niemand mehr über Rollenbilder nachdenkt.", "Gerade die offene Diskussion zeigt den laufenden Wandel."],
						],
					],
				],
				"Stimmt – gute Kitas, faire Bezahlung und offene Absprachen helfen uns dabei sehr!",
				"Klug und lebensnah argumentiert!",
			),
			mark(
				"text",
				"Warum ist der Wandel von Rollenbildern noch nicht fertig?",
				"Tippe die zwei *begründeten* Aussagen zum Alltag heutiger Familien an.",
				[
					["Rechtliche Gleichheit im Grundgesetz bedeutet noch nicht automatisch, dass Hausarbeit überall genau halbiert wird.", "Genau – Gesetz und gelebter Alltag entwickeln sich verschieden schnell!", true],
					["In Deutschland sind Mädchen bis heute vom Besuch eines Gymnasiums ausgeschlossen.", "Alle Mädchen und Jungen haben dasselbe Bildungsrecht."],
					["Gute Betreuungsangebote, faire Löhne und gemeinsame Elternzeit helfen Familien, Rollen frei zu gestalten.", "Richtig: Rahmenbedingungen entscheiden stark mit.", true],
					["Alte Rollenbilder lassen sich in der Geschichte niemals verändern.", "Der Vergleich von Athen und Rom bis heute zeigt genau das Gegenteil!"],
				],
				"Stark durchdacht!",
			),
		],
		tip: "Denk an Grundgesetz, Kinderrechte und das Verbot jeder Unfreiheit.",
		slips: [
			"Alle Kinder haben heute gleiche Bildungs- und Erbrechte, unabhängig vom Geschlecht.",
			"Freie Berufswahl gehört heute zu den Grundrechten jedes Menschen.",
		],
		practice: [
			choice(
				"p1",
				"Welche wichtigen Aufgaben, die im alten Rom allein die *familia* trug, sichern heute *Staat und Gesellschaft* mit ab?",
				"Schulbildung, Gesundheitsversorgung und Altersrente",
				[
					["die Auswahl der Ehepartner durch den Bürgermeister", "Wen man heiratet, entscheiden heute zwei Menschen frei selbst."],
					["die Verteilung von Haussklaven an jede Familie", "Sklaverei ist weltweit geächtet und streng verboten."],
				],
				"Allgemeine Schulen, Krankenhäuser und Rentenversicherungen entlasten heute die Familien gegenüber der Antike enorm.",
				"Denk an Schule, Arzt und Rente.",
			),
			tap(
				"p2",
				"Welche zwei Familienformen sind heute neben der klassischen Kernfamilie selbstverständlich anerkannt?",
				[
					"Alleinerziehende mit Kindern",
					"Patchwork-Familien",
					"Haushalte mit rechtlosen Haussklaven",
					"Häuser mit unbegrenzter väterlicher Strafgewalt",
				],
				[0, 1],
				"Vielfältige Lebensformen gehören heute gleichberechtigt zu unserer Gesellschaft – ohne Unfreie.",
				"Wähle echte moderne Familienformen aus.",
			),
			choice(
				"p3",
				"Warum sind Gespräche über *Elternzeit* und *Hausarbeit* ein Zeichen für laufenden Wandel?",
				"weil Gewohnheiten im Alltag sich oft langsamer ändern als Gesetze",
				[
					["weil das Grundgesetz Gleichberechtigung wieder abgeschafft hat", "Art. 3 GG garantiert weiterhin volle Gleichberechtigung."],
					["weil früher im antiken Rom schon beide Eltern Elternzeit nahmen", "Elternzeit ist eine moderne gesellschaftliche Errungenschaft."],
				],
				"Gesetze bilden den Rahmen – wie fair Aufgaben im Alltag geteilt werden, gestalten Familien und Gesellschaft ständig weiter.",
				"Unterscheide zwischen Gesetzestext und Alltagsgewohnheit!",
			),
		],
		bonus: [
			choice(
				"b1",
				"Welche Unterscheidung hilft besonders, wenn man über Gleichberechtigung in Familien heute urteilt?",
				"zwischen rechtlicher Gleichstellung im Gesetz und praktischer Aufteilung im Alltag",
				[
					["zwischen der Anzahl der Buchstaben in „Oikos“ und „familia“", "Es geht um Rechte und gelebte Wirklichkeit, nicht um Wortlängen."],
					["zwischen antiken Göttersagen und römischen Straßenkarten", "Hier prüfen wir den Zusammenhang von Recht und gesellschaftlichem Alltag."],
				],
				"Wer Gesetzestext und gelebten Alltag getrennt prüft, erkennt sowohl den enormen Fortschritt seit der Antike als auch offene Baustellen.",
				"Denk an das Gespräch am Küchentisch!",
			),
			choice(
				"b2",
				"Vergleiche eine Zwölfjährige in Athen (5. Jh. v. Chr.) und heute.\nWas ist der tiefste rechtliche Unterschied?",
				"Heute sichern Schulpflicht und Grundrechte gleiche Bildung und freie Wahl.",
				[
					["In Athen stimmte sie ab zwölf Jahren in der Volksversammlung ab.", "Frauen und Kinder hatten in Athen kein Stimmrecht."],
					["Heute entscheidet allein der Vater gesetzlich über ihre spätere Ehe.", "In Deutschland entscheiden Menschen frei über Beruf und Partnerschaft."],
				],
				"Eigene Kinderrechte, gleiche Schulbildung und freie Berufswahl markieren einen tiefen historischen Wandel.",
				"Vergleiche Bildung und Selbstbestimmung damals und heute.",
			),
		],
		jobs: [
			"Nenne drei Veränderungen im Familienleben heute gegenüber der Antike.",
			"Beurteile, warum der Wandel von Rollenbildern heute noch nicht vollständig abgeschlossen ist.",
		],
		starts: [
			"Gegenüber Athen und Rom hat sich heute geändert: Erstens …",
			"Trotzdem bleibt der Wandel im Gange, weil …",
		],
		topic: "Familien im Wandel heute: Gleichberechtigung, Kinderrechte & Vielfalt",
		note: "Grundrechte und Vielfalt statt Hausgewalt – und faire Teilung bleibt Aufgabe jeder Generation.",
	},

	/* ---------- 7.4 Längsschnitt: Familie als Spiegel ---------- */
	{
		id: "gg6-familie-laengsschnitt",
		span: [-450, 2026],
		picture: familyMirror,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Athen (5. Jh. v. Chr.)",
					say: "*Männliche Polis-Demokratie* draußen ↔ *Oikos* drinnen: Mann auf der Agora, Frau im Haus, Sklaven als Stütze.",
				},
				{
					text: "Rom (um Chr. Geb.)",
					say: "*Strenge Stände- und Befehlsherrschaft* im Reich ↔ *familia* unter der Alleingewalt des *Pater familias*.",
				},
				{
					text: "Heute (Rechtsstaat)",
					say: "*Demokratischer Rechtsstaat* mit Menschenwürde ↔ *partnerschaftliche, vielfältige Familien* mit Kinderrechten.",
				},
			],
		},
		finalLook: "3",
		hook: "Oben die Gesellschaft, unten die Familie! Schalte im *Längsschnitt* alle drei Epochen durch.",
		found: "Im *Längsschnitt* zeigt sich: Die *Familie* ist stets ein *Spiegel der Gesellschaftsordnung im Kleinen*!",
		pieces: [
			{
				title: "Was ein historischer Längsschnitt sichtbar macht",
				look: "0",
				text: "Ein *historischer Längsschnitt* untersucht *ein einzelnes Thema* – hier das Familienleben – quer durch mehrere Epochen vom *5. Jh. v. Chr.* über *um Christi Geburt* bis *heute*. So erkennt man langfristigen *Wandel* und Zusammenhänge viel klarer als im Einzelbild.",
				chips: [
					[
						c("law", "Längsschnitt", "ein Thema durch die Zeit"),
						c("sun", "Drei Stationen", "Athen · Rom · Heute"),
					],
				],
			},
			{
				title: "Antike Spiegel: Athen und Rom",
				look: "2",
				text: "In *Athen (5. Jh. v. Chr.)* spiegelte der *Oikos* die Demokratie allein für männliche Bürger: Drinnen arbeiteten Frauen und Sklaven, damit Männer draußen politisch handeln konnten. In *Rom (1. Jh. v. Chr. / Augustus)* spiegelte die *familia* unter dem *Pater familias* die strenge Stände- und Befehlsherrschaft des Imperiums.",
				chips: [
					[
						c("earth", "Athen", "Polis ↔ Oikos"),
						c("fire", "Rom", "Ständereich ↔ Pater familias"),
					],
				],
			},
			{
				title: "Gegenwart: Grundrechte bis ins Wohnzimmer",
				look: "3",
				text: "Auch *heute* gilt der Zusammenhang: Unsere *partnerschaftlichen, vielfältigen Familien* mit *Gleichberechtigung*, *Kinderrechten* und allgemeiner Bildung spiegeln die Werte unseres demokratischen Rechtsstaats. Wer die Rechte in der Familie kennt, versteht die ganze Gesellschaft!",
				chips: [
					[
						c("land", "Rechtsstaat", "Menschenwürde & Gleichheit"),
						c("people", "Familie heute", "Partnerschaft & Kinderrechte"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Stationen des Längsschnitts Familie",
				"Ordne die vier Zeitstufen vom antiken Athen bis heute in der richtigen Folge!",
				[
					["s0", "5. Jh. v. Chr.", "law"],
					["s1", "um Chr. Geb.", "fire"],
					["s2", "Spätantike / Frühmittelalter", "sun"],
					["s3", "Gegenwart", "land"],
				],
				[
					["Athenischer Oikos mit Trennung von Polis-Bürger und Hausbereich der Frau.", "s0", "Blütezeit Athens in der griechischen Antike."],
					["Strenge römische „familia“ unter dem Pater familias im Zeitalter des Augustus.", "s1", "Übergang von der Republik ins römische Kaisertum."],
					["Christliche Werte stärken den Schutz der Ehe; Ständeordnung bleibt jedoch bestehen.", "s2", "Übergangszeit zwischen Antike und Mittelalter."],
					["Partnerschaftlichkeit, Kinderrechte und vielfältige Familienformen im Rechtsstaat.", "s3", "Unsere Gegenwart im demokratischen Rechtsstaat."],
				],
				"Exakt! Du siehst die große Linie durch zweieinhalb Jahrtausende.",
			),
			place(
				"boxes",
				"Gesellschaft und Familie im Epochenvergleich",
				"Ordne jede Aussage dem richtigen Zeitraum im Längsschnitt zu!",
				[
					["ath", "Athen (5. Jh. v. Chr.)", "law"],
					["rom", "Rom (um Chr. Geb.)", "fire"],
					["heu", "Deutschland heute", "land"],
				],
				[
					["Männerraum (Andron) und Frauenbereich (Gynaikonitis) spiegeln die männliche Polis.", "ath", "Typisch für das klassische Athen."],
					["Sklaven im Oikos ermöglichen Vollbürgern Zeit für die Pnyx.", "ath", "Unmittelbarer Bezug zur attischen Demokratie."],
					["Pater familias hält lebenslange Hausgewalt (patria potestas) über alle.", "rom", "Spiegelte die strenge römische Rangordnung."],
					["Sklaven, Freigelassene und Landgut gehören mit zum Hausverband.", "rom", "Die weite Bedeutung des lateinischen Worts „familia“."],
					["Unsere Gesetze schützen Gleichberechtigung, Kinderrechte und gewaltfreie Erziehung.", "heu", "Art. 3 GG sichert Gleichberechtigung; seit 2000 schützt § 1631 BGB gewaltfreie Erziehung."],
					["Schule, Gesundheitswesen und Altersrente entlasten die Familien.", "heu", "Aufgaben, die früher fast nur der Haushalt trug."],
				],
				"Großartig verglichen!",
			),
			mark(
				"text",
				"Vortrags-Gliederung prüfen",
				"Tippe die zwei *stärksten Leitgedanken* für „Familie gestern und heute“ an!",
				[
					["Zeige an Athen, Rom und heute, wie Rechte im Haus die Gesellschaft spiegeln.", "Stark! Das trifft den Kern des Längsschnitts genau.", true],
					["Zähle nur Schlachten auf, ohne über Frauen, Männer oder Kinder zu sprechen.", "Ein Längsschnitt zur Familie stellt Menschen und Alltag ins Zentrum."],
					["Schlussthese: Familien gaben immer Halt, doch erst Grundrechte brachten Gleichheit.", "Sehr treffend und historisch begründet!", true],
					["Behaupte, seit 450 v. Chr. habe sich im Familienleben nichts geändert.", "Gerade der tiefgreifende Wandel macht den Längsschnitt aus."],
				],
				"Dein Vortrag wäre sofort druckreif!",
			),
		],
		tip: "Stell dir vor, du ziehst einen langen Faden zu *einem* Thema durch viele Jahrhunderte.",
		slips: [
			"Ein einzelner Tag wäre eine Momentaufnahme, kein Längsschnitt.",
			"Im Längsschnitt geht es gerade um Alltag und Wandel über Epochen hinweg.",
		],
		practice: [
			choice(
				"p1",
				"Warum gilt das Familienleben im Längsschnitt als *„Spiegel der Gesellschaft im Kleinen“*?",
				"Rechte und Rollen im Haus spiegeln stets die herrschende Gesellschaftsordnung wider.",
				[
					["Weil jede Familie im antiken Staat selbst eigene Gesetze erlassen durfte.", "Gesetze kamen von Staat und Gesellschaft – und wirkten ins Haus hinein."],
					["Weil Familien völlig unabhängig von Gesetzen und Herrschaftsformen lebten.", "Im Gegenteil: Herrschaftsformen und Grundrechte wirken direkt ins Haus hinein."],
				],
				"Ob männliche Polis in Athen, Ständehierarchie in Rom oder Rechtsstaat heute – immer prägen die großen Werte auch das Zusammenleben daheim.",
				"Schau auf die obere und untere Hälfte im Epochenbild!",
			),
			choice(
				"p2",
				"Welche gesellschaftliche Ordnung spiegelte die römische *familia* unter dem *Pater familias* wider?",
				"die streng abgestufte Stände- und Befehlsherrschaft des Imperiums",
				[
					["eine moderne Gesellschaft ohne soziale Unterschiede und ohne Unfreie", "Das römische Reich war eine ausgeprägte Stände- und Sklavenhaltergesellschaft."],
					["die demokratische Abstimmung durch Losverfahren wie in Athen", "Rom kannte weder Losverfahren noch gleiche Hausrechte."],
				],
				"Die unangefochtene Spitze des Pater familias über Angehörige, Freigelassene und Sklaven entsprach der Rangordnung im ganzen Reich.",
				"Vergleiche das Hausoberhaupt mit der Rangordnung des Römischen Reichs.",
			),
			tap(
				"p3",
				"Welche zwei Werte unseres heutigen *Rechtsstaats* prägen Familien in Deutschland unmittelbar?",
				[
					"Menschenwürde und rechtliche Gleichberechtigung",
					"Schutz der Schwächeren und gleiches Recht auf Bildung",
					"die uneingeschränkte Befehlsgewalt eines einzelnen Hausvaters",
					"die Trennung von Männer- und Frauenräumen per Gesetz",
				],
				[0, 1],
				"Grundrechte und Demokratie wirken direkt bis in Erziehung, Schulbildung und Partnerschaft.",
				"Wähle echte Grundwerte unserer heutigen Verfassung.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Welches andere Thema aus Geschichte 6 ließe sich ebenfalls sinnvoll als *historischer Längsschnitt* untersuchen?",
				"Wohnen und Alltag von der Steinzeit über Ägypten und Rom bis heute",
				[
					["Ausschließlich der Ablauf der Schlacht von Salamis am 29. September 480 v. Chr.", "Das ist ein einzelnes Ereignis, kein Längsschnitt durch mehrere Epochen."],
					["Nur die Namen der sieben Hügel Roms ohne zeitliche Veränderung", "Ein Längsschnitt verfolgt gerade Entwicklung und Wandel durch die Zeit."],
				],
				"Überall dort, wo man ein einzelnes Lebensfeld (Wohnen, Arbeit, Kindheit, Mobilität) über Epochen hinweg verfolgt, entsteht ein echter Längsschnitt.",
				"Denk an die Regel: *ein* Thema durch *mehrere* Epochen!",
			),
			order(
				"b2",
				"Ordne eine überzeugende Gliederung für eine Klassen-Präsentation „Familie gestern und heute“!",
				[
					"Leitfrage stellen: Wer gehört in verschiedenen Epochen zur Familie?",
					"Athen (Oikos) und Rom (familia) an Beispielen vergleichen",
					"Heutige Vielfalt, Gleichberechtigung und Kinderrechte gegenüberstellen",
					"Schlussthese ziehen: Familie als Spiegel der Gesellschaft im Kleinen",
				],
				"Von der Leitfrage über den historischen Vergleich bis zur Gegenwart und klaren Schlussthese – so überzeugt jeder Geschichtsvortrag!",
				"Beginne mit der Leitfrage und schließe mit der zentralen These.",
			),
		],
		jobs: [
			"Belege „Familie als Spiegel der Gesellschaft“ an Athen und Rom.",
			"Entwirf eine dreiteilige Gliederung samt Schlussthese für eine digitale Klassen-Präsentation „Familie gestern und heute“.",
		],
		starts: [
			"In Athen spiegelte der Oikos …",
			"In Rom um Christi Geburt spiegelte die familia …",
		],
		topic: "Historischer Längsschnitt: Familie als Spiegel der Gesellschaft",
		note: "Polis, Imperium, Rechtsstaat – wie eine Gesellschaft denkt, sieht man im Haus zuerst.",
	},
];
