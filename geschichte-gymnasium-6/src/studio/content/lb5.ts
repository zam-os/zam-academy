import {
	border,
	diaspora,
	facade,
	faith,
	legend,
	limesMap,
	onRome,
	realm,
	republic,
	synagogue,
	titusArch,
	traces,
	trial,
	turning,
	words,
} from "../scenes/rome";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

const [ROM_X, ROM_Y] = onRome(12.5, 41.9);

export const LB5: StudioLesson[] = [
	/* ---------- 5.1 Gründungsmythos Roms ---------- */
	{
		id: "gg6-rom-gruendung-mythos",
		span: [-753, -500],
		picture: legend,
		explore: {
			kind: "choose",
			options: [
				{
					look: "sage",
					text: "Sage: 753 v. Chr.",
					say: "Die Wölfin säugt *Romulus und Remus* – eine spätere Erzählung, die Roms Herkunft auf den Kriegsgott *Mars* zurückführt.",
				},
				{
					look: "fund",
					text: "Archäologie: Hütten",
					say: "Ausgrabungen zeigen echte *Pfostenhütten* und Gräber ab dem 10.–8. Jh. v. Chr. auf den Hügeln an einer *Tiberfurt*.",
				},
			],
		},
		finalLook: "sage fund",
		hook: "Sage oder Ausgrabung? Schalte im Bild beide Zugänge zu Roms Anfängen ein!",
		found: "Der Mythos erklärt stolze Herkunft (*753 v. Chr.*); Ausgrabungen zeigen ein langsames Zusammenwachsen von *Hügeldörfern*.",
		pieces: [
			{
				title: "Der Gründungsmythos: Romulus, Remus und 753 v. Chr.",
				look: "sage",
				text: "Nach der Sage setzte ein König die Zwillinge *Romulus und Remus* – Söhne des Kriegsgottes *Mars* – auf dem Tiber aus. Eine Wölfin säugte sie; im Streit erschlug Romulus seinen Bruder und soll am *21. April 753 v. Chr.* die erste Mauer um den *Palatin* gezogen haben.",
				chips: [
					[
						c("fire", "21. April 753 v. Chr.", "mythische Gründung"),
						c("sun", "Kriegsgott Mars", "stolze Herkunft"),
					],
				],
			},
			{
				title: "Archäologische Befunde: Hügeldörfer an der Tiberfurt",
				look: "fund",
				text: "Bodenfunde erzählen eine nüchterne Geschichte: Schon im 10. bis 8. Jh. v. Chr. lebten Hirten und Bauern in einfachen *Hügeldörfern* an einer flachen *Tiberfurt* und der wichtigen *Salzstraße*. Erst langsam wuchsen sie unter *etruskischem Einfluss* zu einer ummauerten Stadt zusammen.",
				chips: [
					[
						c("earth", "Pfostenhütten & Gräber", "echte Bodenfunde"),
						c("water", "Tiberfurt & Salzstraße", "günstige Lage"),
					],
				],
			},
			{
				title: "Mythos und Geschichtsschreibung sauber trennen",
				look: "sage fund",
				text: "Die Sage wurde erst Jahrhunderte später aufgeschrieben, als Rom schon mächtig war. Ein *Mythos* stiftet Stolz und Gemeinschaft; *Geschichtsschreibung* prüft dagegen kritisch, was sich durch *Überreste* wirklich belegen lässt.",
				chips: [
					[
						c("fire", "Mythos", "zeigt Selbstbild & Stolz"),
						c("law", "Forschung", "prüft Funde & Quellen"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Spurensuche am Tiber",
				"Tippe im Bild an, was zur Sage gehört – und was echte Funde belegen!",
				"sage fund",
				[
					["woelfin", 300, 290, "Wölfin & Zwillinge", 66],
					["korb", 70, 330, "Korb am Fluss", 48],
					["huetten", 630, 200, "Hügeldörfer", 78],
				],
				[
					["Wo beginnt die Sage mit den ausgesetzten Kindern am Flussufer?", "korb", "Schau ganz links ans Ufer des Tiber."],
					["Welches berühmte Motiv steht für Mut und Schutz des Kriegsgottes Mars?", "woelfin", "Tippe auf das Tier mit den zwei Kindern in der Mitte."],
					["Welche Spur im Bild konnten Archäologen auf dem Palatin wirklich ausgraben?", "huetten", "Schau rechts oben auf den grünen Hügel!"],
				],
				"Genau so trennst du Sage und archäologischen Befund direkt am Bild!",
			),
			place(
				"boxes",
				"Gründungsmythos oder Archäologie?",
				"Ordne jede Aussage über die Anfänge Roms richtig zu.",
				[
					["mythos", "Gründungsmythos (Sage)", "fire"],
					["fund", "Archäologie & Forschung", "land"],
				],
				[
					["Rom entsteht an einem einzigen Tag (21. April 753 v. Chr.) durch Romulus.", "mythos", "Mythen verdichten lange Vorgänge auf einen Helden und ein Datum."],
					["Der Kriegsgott Mars gilt als Vater der Stadtgründer.", "mythos", "Erklärt stolze Herkunft, ist aber kein historischer Beleg."],
					["Runde Pfostenhütten und Gräber aus dem 9. und 8. Jh. v. Chr. auf dem Palatin.", "fund", "Datierbare Überreste einer frühen Siedlung."],
					["Handelskreuzung aus flacher Tiberfurt und wichtiger Salzstraße.", "fund", "Erklärt nüchtern, warum der Ort viele Menschen anzog."],
					["Mehrere Hügeldörfer wachsen erst unter etruskischem Einfluss zusammen.", "fund", "Belegt eine langsame Stadtentwicklung über Generationen."],
				],
				"Klasse! Du unterscheidest sicher zwischen Erzählung und Bodenfund.",
			),
			talk(
				"Gespräch mit einem römischen Senator",
				"Der Senator schwärmt von der Mars-Sage – bleibe sachlich und prüfe kritisch!",
				"senator",
				"pupil",
				[
					[
						"Unser großes Rom stammt direkt vom Kriegsgott Mars ab – gegründet an einem einzigen Tag 753 v. Chr.!",
						[
							["Das zeigt, wie stolz Rom später auf sich war – doch Bodenfunde belegen ältere Hügeldörfer.", "Treffer: Du erkennst den Sinn des Mythos und nennst die Funde!", true],
							["Ja, eine Wölfin hat sicher eigenhändig die Stadtmauer gebaut.", "Nein, wir trennen Sage und überprüfbare Befunde."],
							["Dann gab es Rom vor dem Jahr 500 v. Chr. also überhaupt nicht.", "Doch – Hirtendörfer gab es schon ab dem 10.–8. Jh. v. Chr."],
						],
					],
					[
						"Aber warum sollte deine Geschichtsforschung dann überhaupt noch unsere alte Sage lesen?",
						[
							["Weil sie uns verrät, wie spätere Römer sich selbst sehen wollten.", "Genau! Als Quelle für Selbstbild und Werte bleibt sie wertvoll.", true],
							["Nur, weil Archäologen gar keine Hüttenreste gefunden haben.", "Auf dem Palatin wurden sehr wohl alte Pfostenlöcher entdeckt."],
							["Eigentlich gar nicht – Mythen gehören alle in den Müll.", "Auch Sagen sind historische Quellen für das Denken ihrer Entstehungszeit."],
						],
					],
				],
				"Ein kluges Urteil: Unsere Sage zeigt unseren Stolz – eure Spaten zeigen unsere ersten Hütten!",
				"Perfekt argumentiert!",
			),
		],
		tip: "Vergleiche Entstehungszeit und Belege von Sage und Geschichtswissenschaft.",
		slips: [
			"Ein Mythos knüpft durchaus an echte Orte wie den Tiber oder Palatin an.",
			"Geschichtswissenschaft prüft gerade gegenständliche Überreste wie Hütten und Gräber.",
		],
		practice: [
			choice(
				"p1",
				"Warum siedelten sich am späteren Ort Roms besonders gern Bauern, Hirten und Händler an?",
				"wegen einer flachen Tiberfurt und der wichtigen Salzstraße",
				[
					["weil dort ein riesiger Hafen direkt an der Nordsee lag", "Rom liegt in Mittelitalien am Tiber, weit weg von der Nordsee."],
					["weil der Kriegsgott Mars dort fertige Steinhäuser hinstellte", "Die ersten Siedlungen waren einfache Pfostenhütten."],
				],
				"Die Kreuzung aus Flussübergang (Furt) und Handelsweg (Salzstraße) bot Schutz auf den Hügeln und gute Handelschancen.",
				"Denk an Fluss und Handel am Fuß der Hügel.",
			),
			type(
				"p2",
				"Welches Jahr gilt traditionell als Datum der mythischen Gründung Roms? (Zahl mit „v. Chr.“ oder nur die Zahl)",
				["753", "753 v. Chr."],
				"Der 21. April 753 v. Chr. ist das traditionelle Datum der mythischen Gründung Roms.",
				"Drei Ziffern – beginnt mit einer 7.",
			),
			tap(
				"p3",
				"Welche zwei Aussagen beschreiben *archäologische Befunde* zur Entstehung Roms?",
				[
					"Spuren von Pfostenhütten und Gräbern aus dem 9. und 8. Jh. v. Chr.",
					"Ein langsames Zusammenwachsen von Hügeldörfern unter etruskischem Einfluss.",
					"Die Gründung an einem einzigen Frühlingstag durch einen Göttersohn.",
					"Die Aufzucht der Stadtgründer durch eine sprechende Wölfin.",
				],
				[0, 1],
				"Ausgrabungen belegen Hirtendörfer, Gräber und den späteren Ausbau zur Stadt unter etruskischem Einfluss.",
				"Wähle nur das aus, was man im Boden tatsächlich finden kann.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Welchen historischen Wert hat der Mythos von Romulus und Remus für heutige Historiker, obwohl er keine Tatsachenbeschreibung von 753 v. Chr. ist?",
				"Er verrät das Selbstbild und die Werte der späteren Römer.",
				[
					["Er beweist exakt, wie viele Einwohner Rom am 21. April 753 v. Chr. hatte.", "Solche Daten überliefert kein Mythos verlässlich."],
					["Er ersetzt sämtliche Ausgrabungen auf dem Palatin und am Forum Romanum.", "Überprüfbare Daten liefern nur archäologische Befunde."],
				],
				"Auch eine Sage ist eine Quelle – nicht für das erzählte Ereignis, sondern für das Denken der Menschen, die sie erzählten.",
				"Frage nicht „Stimmt das wörtlich?“, sondern „Was sagt es über die Erzähler?“",
			),
			choice(
				"b2",
				"Zwischen der mythischen Gründung Roms (*753 v. Chr.*) und dem Ende der Königszeit (*um 500 v. Chr.*) liegt die frühe Königszeit.\nWie viele Jahre sind das rechnerisch?",
				"253 Jahre",
				[
					["1253 Jahre", "Beide Jahre liegen vor Christi Geburt – hier wird die Differenz gebildet, nicht addiert."],
					["203 Jahre", "Rechne genau: 753 − 500."],
				],
				"Da beide Jahreszahlen vor Christi Geburt liegen, rechnet man 753 − 500 = 253 Jahre.",
				"Beide Daten liegen vor Christi Geburt.",
			),
		],
		jobs: [
			"Vergleiche den Mythos von Romulus und Remus (753 v. Chr.) mit den archäologischen Befunden am Tiber.",
			"Erkläre, warum spätere Römer die Sage begeistert weitererzählten – und was Historiker daraus lernen.",
		],
		starts: [
			"Nach dem Mythos von 753 v. Chr. entstand Rom …",
			"Archäologische Ausgrabungen zeigen dagegen, dass …",
		],
		topic: "Gründungsmythos 753 v. Chr. vs. archäologische Anfänge Roms",
		note: "Wölfin als Stolz-Mythos, Hügeldörfer an der Tiberfurt als echter Befund.",
	},

	/* ---------- 5.2 Die Römische Republik ---------- */
	{
		id: "gg6-roemische-republik",
		span: [-500, -49],
		picture: republic,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Zwei Konsuln",
					say: "Spitze der Ämterlaufbahn: immer *zwei Konsuln* (*Kollegialität*) für nur *ein Jahr* (*Annuität*).",
				},
				{
					text: "Senat",
					say: "Rund 300 erfahrene ehemalige Spitzenbeamte auf *Lebenszeit* – das politische Zentrum für Finanzen und Außenpolitik.",
				},
				{
					text: "Volksversammlung",
					say: "Wählte die Beamten und stimmte über Gesetze ab – allerdings mit größerem Stimmgewicht der Wohlhabenden.",
				},
				{
					text: "Volkstribun",
					say: "Schutzbeamter der *Plebejer*: unantastbar und bewaffnet mit dem mächtigen *Veto* („Ich verbiete!“).",
				},
				{
					text: "Diktator",
					say: "Nur im äußersten Notfall ernannt – streng befristet auf höchstens *sechs Monate*!",
				},
			],
		},
		finalLook: "4",
		hook: "Nie wieder ein König! Tippe alle fünf Gruppen der *Römischen Republik* an und prüfe ihre Rechte.",
		found: "*Annuität*, *Kollegialität*, *Senat* und *Volkstribune* mit *Veto* sollten jede Alleinherrschaft verhindern.",
		pieces: [
			{
				title: "Schutz vor Alleinherrschaft: Annuität, Kollegialität, Diktator",
				look: "1",
				text: "Um *500 v. Chr.* schufen die Römer die *Republik* (*res publica* = „öffentliche Sache“). Jedes Amt galt nur *ein Jahr* (*Annuität*) und war doppelt besetzt (*Kollegialität*). Nur im höchsten Notfall gab es einen *Diktator* – für maximal *6 Monate*.",
				chips: [
					[
						c("law", "Annuität", "höchstens 1 Jahr"),
						c("people", "Kollegialität", "mind. 2 Kollegen"),
						c("fire", "Diktator", "Notamt max. 6 Monate"),
					],
				],
			},
			{
				title: "Ständekämpfe: Patrizier, Plebejer und das Veto",
				look: "4",
				text: "Lange stritten reiche Adlige (*Patrizier*) und das einfache Volk (*Plebejer*) um Mitbestimmung. Die Plebejer erkämpften eigene *Volkstribune* mit *Veto-Recht* („Ich verbiete!“) gegen Beschlüsse des Senats sowie die öffentlich aufgeschriebenen *Zwölftafelgesetze* (ca. 450 v. Chr.).",
				chips: [
					[
						c("fire", "Veto!", "stoppt Senatsbeschluss"),
						c("law", "Zwölftafelgesetze", "Recht für alle sichtbar"),
					],
				],
			},
			{
				title: "Ämterlaufbahn (Cursus honorum) und Macht des Senats",
				look: "2",
				text: "Die Ämterlaufbahn führte vom *Quästor* (Kasse) über *Ädil* (Stadt) und *Prätor* (Richter) bis zum *Konsul*. Da Ämter *unbezahlt* waren und Ex-Beamte auf Lebenszeit im *Senat* saßen, lenkten vor allem reiche Adelsfamilien die Republik.",
				chips: [
					[
						c("earth", "Cursus honorum", "Quästor → Ädil → Prätor → Konsul"),
						c("sun", "Senat", "auf Lebenszeit"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Wer hat welche Rolle auf dem Forum?",
				"Tippe im Bild jeweils genau das Organ an, das beschrieben wird!",
				"0",
				[
					["konsuln", 174, 178, "Zwei Konsuln", 68],
					["senat", 585, 178, "Senat", 78],
					["tribun", 545, 330, "Volkstribun", 54],
					["diktator", 710, 330, "Diktator", 54],
				],
				[
					["Welche beiden Beamten an der Spitze kontrollieren sich gegenseitig im Amt?", "konsuln", "Schau links oben auf die beiden Amtsstühle."],
					["Wer ruft zum Schutz der Plebejer „Veto!“ und stoppt Beschlüsse?", "tribun", "Such unten rechts den Mann mit der erhobenen Hand."],
					["Wer erhält nur im äußersten Notfall Vollmacht für sechs Monate?", "diktator", "Achte auf die Sanduhr ganz rechts unten!"],
					["Welche erfahrene Versammlung berät auf Lebenszeit über Krieg und Finanzen?", "senat", "Schau rechts oben auf die langen Sitzreihen."],
				],
				"Sicher getroffen! Du kennst alle wichtigen Organe der Römischen Republik.",
			),
			place(
				"boxes",
				"Ämter und Grundsätze zuordnen",
				"Sortiere die sechs Merkmale in das passende Feld.",
				[
					["senat", "Senat & hohe Ämter", "sun"],
					["pleb", "Schutz der Plebejer", "fire"],
					["schutz", "Schutz vor Alleinherrschaft", "law"],
				],
				[
					["Zwei Konsuln führen im Wechsel Staat und Armee.", "senat", "Spitze der Ämterlaufbahn, jährlich gewählt."],
					["Der Senat aus ca. 300 Ex-Beamten berät Finanzen und Außenpolitik.", "senat", "Seine Mitglieder saßen auf Lebenszeit im Rat."],
					["Volkstribune sind unantastbar und stoppen Beschlüsse mit Veto.", "pleb", "Errungenschaft der Plebejer in den Ständekämpfen."],
					["Zwölftafelgesetze machen das Recht auf dem Forum für alle lesbar.", "pleb", "Schützte Bürger vor willkürlichen Richterurteilen."],
					["Jedes reguläre Amt endet spätestens nach einem Jahr (Annuität).", "schutz", "Verhinderte lebenslange Machtpositionen."],
					["Im Notfall amtiert ein Diktator für höchstens sechs Monate.", "schutz", "Die strenge Frist sollte Missbrauch verhindern."],
				],
				"Stark! Jetzt sitzt das Zusammenspiel der Republik.",
			),
			talk(
				"Ständekämpfe am Heiligen Berg",
				"Ein Patrizier will den Plebejern nicht nachgeben – verhandle klug!",
				"senator",
				"plebeian",
				[
					[
						"Wir Patrizier leiten Rom seit Generationen allein! Warum zieht ihr Plebejer aus der Stadt fort?",
						[
							["Wir kämpfen im Heer und arbeiten für Rom – wir fordern eigene Schutzbeamte und geschriebene Gesetze.", "Überzeugend! Genau das war das Druckmittel der Plebejer.", true],
							["Wir wollen sofort wieder einen erblichen König krönen.", "Nein – gegen Alleinherrscher waren Patrizier wie Plebejer."],
							["Wir möchten, dass Rom gar keine Gesetze mehr hat.", "Im Gegenteil: Schriftliche Gesetze schützen Schwächere vor Willkür."],
						],
					],
					[
						"Und wie sollen eure Schutzbeamte verhindern, dass der Senat einfach über euch hinweg entscheidet?",
						[
							["Sie müssen unantastbar sein und mit einem „Veto“ Beschlüsse stoppen dürfen.", "Treffer – so bekamen die Volkstribune echte Wirkung!", true],
							["Sie dürfen nur im Geheimen Briefe nach Athen schicken.", "Sie wirkten direkt im römischen Alltag auf dem Forum."],
							["Sie werden auf Lebenszeit zum alleinigen Diktator ernannt.", "Das wäre gegen alle Regeln der Republik gewesen."],
						],
					],
				],
				"Gut – ihr erhaltet eure Volkstribune und die Zwölftafelgesetze, damit Rom vereint bleibt!",
				"Verhandlung gewonnen!",
			),
		],
		tip: "Welches lateinische Wort für „Ich verbiete!“ nutzen wir manchmal heute noch?",
		slips: [
			"Ein Diktator war ein Notamt für höchstens sechs Monate, kein Schutzrecht der Plebejer.",
			"Das Scherbengericht gehörte zur Demokratie in Athen, nicht nach Rom.",
		],
		practice: [
			choice(
				"p1",
				"Wie wirkten *Annuität* und *Kollegialität* in der Römischen Republik zusammen?",
				"Ämter galten ein Jahr und waren doppelt besetzt.",
				[
					["Ein einziger Konsul regierte zwanzig Jahre ohne jede Kontrolle durch andere.", "Genau das sollten beide Prinzipien dauerhaft ausschließen."],
					["Nur der älteste Sohn des Königs durfte alle fünf Jahre das Amt erben.", "In der Republik gab es keine Erbmonarchie."],
				],
				"Durch die begrenzte Amtszeit von einem Jahr und mindestens zwei gleichberechtigte Kollegen sollte kein Einzelner dauerhaft alle Macht sammeln.",
				"Denk an die beiden Regeln rund um die Konsuln.",
			),
			choice(
				"p2",
				"Wann und für wie lange durfte in der Römischen Republik ein *Diktator* ernannt werden?",
				"im äußersten Notfall für höchstens sechs Monate",
				[
					["alle vier Jahre für eine lebenslange Alleinherrschaft", "Ein Diktator auf Lebenszeit verstieß gegen die Verfassung."],
					["immer dann, wenn der Senat ein neues Theaterstück planen wollte", "Das Amt galt nur bei schwerster Gefahr für den Staat."],
				],
				"Ursprünglich war der römische Diktator ein streng befristetes Notamt für Krisen – höchstens sechs Monate lang.",
				"Schau auf die Sanduhr neben dem Diktator.",
			),
			tap(
				"p3",
				"Welche zwei Erfolge erkämpften die *Plebejer* in den Ständekämpfen?",
				[
					"unantastbare Volkstribune mit Einspruchsrecht",
					"öffentlich lesbare Zwölftafelgesetze auf dem Forum",
					"Tagegelder für jede arme Bürgerin wie in Athen",
					"die sofortige Abschaffung des römischen Senats",
				],
				[0, 1],
				"Volkstribune mit Veto und schriftliche Zwölftafelgesetze stärkten die Rechte der Plebejer dauerhaft.",
				"Tagegelder gehörten zu Athen, und der Senat blieb bestehen.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum bezeichnen Historiker die Römische Republik trotz Volksversammlungen meist *nicht* als volle Demokratie?",
				"Ämter waren unbezahlt, Reiche hatten mehr Stimmgewicht und der Senat tagte auf Lebenszeit.",
				[
					["Weil es in Rom überhaupt keine Wahlen und keine geschriebenen Gesetze gab.", "Es gab sowohl Wahlen als auch die Zwölftafelgesetze."],
					["Weil die Plebejer in Rom überhaupt nicht im Heer dienen durften.", "Gerade als Bauernsoldaten im Heer erkämpften sich Plebejer Rechte."],
				],
				"Da Ämter keine Tagegelder brachten und Reiche bei Abstimmungen stärker zählten, blieb die Republik stark von wohlhabenden Familien geprägt.",
				"Vergleiche mit den Tagegeldern im Athen des Perikles!",
			),
			order(
				"b2",
				"Ordne die römische Ämterlaufbahn (*Cursus honorum*) vom Einstiegsamt bis zur Spitze!",
				[
					"Quästor (Staatskasse)",
					"Ädil (Stadt & Spiele)",
					"Prätor (Richter)",
					"Konsul (Staat & Heer)",
				],
				"Vom Quästor über Ädil und Prätor stieg man bis zu den zwei Konsuln an der Spitze auf.",
				"Starte bei der Staatskasse und ende bei den zwei höchsten Beamten.",
			),
		],
		jobs: [
			"Erkläre, wie Annuität, Kollegialität und das Veto-Recht der Volkstribune die Republik schützen sollten.",
			"Beurteile, warum die Römische Republik trotz Wahlen noch keine Demokratie wie in Athen oder heute war.",
		],
		starts: [
			"Um eine neue Alleinherrschaft zu verhindern, galt in der Römischen Republik …",
			"Zusätzlich schützten die Volkstribune die Plebejer durch …",
		],
		topic: "Römische Republik: Senat, Konsuln, Volkstribune & Veto",
		note: "Annuität, Kollegialität und Veto – doch der Senat blieb das Machtzentrum.",
	},

	/* ---------- 5.3 Vom Stadtstaat zum Weltreich ---------- */
	{
		id: "gg6-expansion-weltreich",
		span: [-500, 117],
		picture: realm,
		explore: {
			kind: "beats",
			calls: [
				"270 v. Chr.: ganz Italien",
				"146 v. Chr.: Karthago besiegt",
				"14 n. Chr.: Mittelmeer-Reich",
				"117 n. Chr.: größte Ausdehnung",
			],
			captions: [
				"Am Anfang ist *Rom* nur ein kleiner Stadtstaat am Tiber in Mittelitalien.",
				"Bis *270 v. Chr.* beherrscht Rom durch Bündnisse und Straßen ganz Mittel- und Süditalien.",
				"Nach den *Punischen Kriegen* (*264–146 v. Chr.*) besiegt Rom *Karthago* und übernimmt erste *Provinzen* sowie Griechenland.",
				"*Caesar* erobert Gallien (*58–50 v. Chr.*); bis *14 n. Chr.* umschließt das Reich das gesamte Mittelmeer.",
				"*117 n. Chr.* erreicht das *Imperium Romanum* seine größte Ausdehnung – von Britannien und dem Limes bis Ägypten und Mesopotamien!",
			],
		},
		finalLook: "raender",
		hook: "Verfolge auf der Geschichtskarte, wie aus einer Stadt das Weltreich rund um das *Mare Nostrum* wurde!",
		found: "Rom eroberte *Provinzen* rund ums Mittelmeer – doch das rasche Wachstum löste im Inneren soziale und militärische Krisen aus.",
		pieces: [
			{
				title: "Kriterienkatalog: Eine Geschichtskarte auswerten",
				look: "raender",
				text: "Werte Karten zur Reichsausdehnung in vier Schritten aus: 1. *Zeitschnitt und Raum* erfassen, 2. *Farben und Grenzen* der Legende prüfen, 3. *Seewege, Straßen und Flüsse* (Mittelmeer, Rhein, Donau) deuten und 4. *Auswirkungen* für Herrschaft und Alltag erschließen.",
				chips: [
					[
						c("earth", "1. Raum & Zeit", "500 v. Chr.–117 n. Chr."),
						c("sun", "2. Legende", "Etappen der Ausdehnung"),
					],
					[
						c("water", "3. Wege", "Mare Nostrum & Flüsse"),
						c("fire", "4. Folgen", "Krise der Stadt-Republik"),
					],
				],
			},
			{
				title: "Punische Kriege und die ersten Provinzen",
				look: "2",
				text: "In drei blutigen *Punischen Kriegen* (*264–146 v. Chr.*, mit Hannibals Alpenzug) bezwang Rom die Handelsmacht *Karthago*. Eroberte Gebiete außerhalb Italiens – wie Sizilien, Spanien, Gallien oder Ägypten – wurden zu *Provinzen* unter einem römischen *Statthalter* mit Steuern und Abgaben.",
				chips: [
					[
						c("fire", "Punische Kriege", "264–146 v. Chr. vs. Karthago"),
						c("law", "Provinz", "Statthalter & Abgaben"),
					],
				],
			},
			{
				title: "Schattenseiten des Wachstums: Krise im Inneren",
				look: "4",
				text: "Die Eroberungen brachten Getreide und Reichtum – aber auch schwere Not: *Bauernsoldaten* kämpften jahrelang fern der Heimat, verloren ihre Höfe an reiche Großgüter mit billigen *Sklaven* und strömten verarmt nach Rom. *Berufssoldaten* folgten bald eher ihren *Feldherren* als dem Senat.",
				chips: [
					[
						c("people", "Bauernsoldaten", "verarmt nach Rom"),
						c("fire", "Berufsheer", "treu zum Feldherrn"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Die Grenzen des Weltreichs auf der Karte",
				"Nutze die Geschichtskarte von 117 n. Chr. und tippe den gesuchten Ort an!",
				"raender",
				[
					["rom", ROM_X, ROM_Y, "Rom", 44],
					["brit", 110, 60, "Britannien", 60],
					["dakien", 690, 60, "Dakien", 56],
					["meso", 660, 358, "Mesopotamien", 46, 72],
				],
				[
					["Wo lag die Ausgangsstadt, von der die Eroberung des Mittelmeerraums begann?", "rom", "Schau in der Mitte Italiens."],
					["Welches nördliche Inselgebiet gehörte 117 n. Chr. ganz im Nordwesten zum Reich?", "brit", "Schau links oben auf der Karte."],
					["Welches Gebiet bildete 117 n. Chr. die äußerste Grenze ganz im Südosten?", "meso", "Schau rechts unten am Rand der Karte."],
				],
				"Karten-Check bestanden! Von Britannien bis Mesopotamien – was für eine riesige Strecke.",
			),
			place(
				"steps",
				"Etappen des Imperium Romanum ordnen",
				"Bringe die vier Ausdehnungsschritte in die richtige zeitliche Folge!",
				[
					["t0", "um 500 v. Chr.", "earth"],
					["t1", "um 270 v. Chr.", "sun"],
					["t2", "146 v. Chr.", "fire"],
					["t3", "117 n. Chr.", "law"],
				],
				[
					["Rom ist ein kleiner Stadtstaat in Mittelitalien am Tiber.", "t0", "Das war der Ausgangspunkt zu Beginn der Republik."],
					["Rom beherrscht ganz Mittel- und Süditalien.", "t1", "Noch vor den Punischen Kriegen gegen Karthago."],
					["Sieg über Karthago und Griechenland – Rom wird Vormacht im Mittelmeer.", "t2", "Ende des 3. Punischen Kriegs."],
					["Größte Ausdehnung von Britannien und Limes bis Ägypten und Mesopotamien.", "t3", "Unter Kaiser Trajan reichte das Reich am weitesten."],
				],
				"Exakt! Du liest die Zeitstufen der Geschichtskarte sicher.",
			),
			mark(
				"text",
				"Folgen des Weltreichs für die Republik erkennen",
				"Tippe die zwei *sozialen und militärischen Folgen* an, die die Republik ins Wanken brachten.",
				[
					["Kleinbauern verarmten durch lange Kriege, während billige Sklaven auf Großgütern arbeiteten.", "Genau! Viele verarmte Familien zogen ohne Land nach Rom.", true],
					["Alle besiegten Provinzen erhielten sofort eigenes Stimmrecht im römischen Senat.", "Nein – Provinzen zahlten Abgaben und standen unter einem Statthalter."],
					["Berufssoldaten erwarteten Landversorgung von ihrem Feldherrn statt vom Senat.", "Richtig! Das machte mächtige Generäle gefährlicher als den Senat.", true],
					["Durch die Eroberungen gab es in Rom bald überhaupt keine Sklaven mehr.", "Im Gegenteil: Kriege brachten hunderttausende Kriegsgefangene als Sklaven."],
				],
				"Stark erkannt! Genau aus diesen Krisen wuchs der Bürgerkrieg.",
			),
		],
		tip: "Denk an eroberte Gebiete wie Sizilien, Gallien oder Ägypten außerhalb Italiens.",
		slips: [
			"Der Marktplatz in Rom hieß Forum Romanum, nicht Provinz.",
			"Eine Polis war ein griechischer Stadtstaat, kein römischer Verwaltungsbezirk.",
		],
		practice: [
			choice(
				"p1",
				"Gegen welche mächtige Handelsstadt führte Rom die drei *Punischen Kriege* (264–146 v. Chr.)?",
				"gegen Karthago",
				[
					["gegen Sparta in Griechenland", "Sparta lag auf der Peloponnes, nicht in Nordafrika."],
					["gegen das Frankenreich am Rhein", "Das Frankenreich entstand erst viele Jahrhunderte später um 500 n. Chr."],
				],
				"Erst nach dem Sieg über Karthago (bekannt durch Hannibals Zug über die Alpen) beherrschte Rom das westliche Mittelmeer.",
				"Ihr berühmter Feldherr Hannibal zog über die Alpen.",
			),
			tap(
				"p2",
				"Welche zwei inneren Krisen entstanden durch Roms schnelles Wachstum zum Weltreich?",
				[
					"Viele Bauernsoldaten verarmten und wurden von Sklavenarbeit verdrängt.",
					"Berufssoldaten folgten immer öfter ihrem Feldherrn statt dem Senat.",
					"Rom verlor den Zugang zum Mittelmeer und zu allen Seewegen.",
					"Die Stadt Rom wurde im Jahr 146 v. Chr. verlassen und aufgegeben.",
				],
				[0, 1],
				"Verarmte Bauern und Feldherren mit ergebenen Berufsheeren sprengten schließlich die alte Republik.",
				"Trenne echte innenpolitische Folgen von erfundenen Niederlagen.",
			),
			choice(
				"p3",
				"Warum nannten die Römer das Mittelmeer stolz *„Mare Nostrum“*?",
				"weil fast alle Küsten rund um das Mittelmeer zu ihrem Reich gehörten",
				[
					["weil kein anderes Volk auf der Welt jemals ein Schiff gebaut hatte", "Griechen, Phönizier und Karthager waren schon vorher berühmte Seefahrer."],
					["weil das Mittelmeer nur in Italien an Land grenzte", "Es grenzte an drei Kontinente: Europa, Asien und Afrika."],
				],
				"„Mare Nostrum“ bedeutet „Unser Meer“ – der Seehandel verband alle Provinzen mit Rom.",
				"Schau auf die rote Fläche der Karte im Jahr 117 n. Chr.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum überforderte das riesige Weltreich schließlich die alte Verfassung einer kleinen Stadt-Republik?",
				"Ein-Jahres-Ämter reichten für ferne Provinzen kaum aus, sodass Generäle lange Sonderkommandos bekamen.",
				[
					["Weil die Römer überhaupt keine Straßen oder Schiffe für Nachrichten bauten.", "Gerade römische Straßen und Seewege waren hochentwickelt."],
					["Weil in Provinzen außerhalb Italiens die lateinische Sprache verboten war.", "Im Gegenteil: Latein breitete sich als Verwaltungs- und Handelssprache aus."],
				],
				"Die Regeln der kleinen Stadt-Republik (Annuität) passten nicht zu fernen Großkriegen – jahrelange Sonderkommandos machten Generäle übermächtig.",
				"Denk an die Regel der Annuität und an Feldzüge wie Caesars Jahre in Gallien!",
			),
			order(
				"b2",
				"Ordne die vier Schritte des Kriterienkatalogs zum Auswerten einer Geschichtskarte!",
				[
					"Zeitschnitt, Jahreszahlen und dargestellten Raum erfassen",
					"Farben und Grenzen der Legende von Etappe zu Etappe prüfen",
					"Strategische Räume wie Seewege, Straßen und Flüsse deuten",
					"Politische und soziale Auswirkungen des Wachstums erschließen",
				],
				"Zuerst Raum und Zeit klären, dann Legende lesen, Verkehrswege deuten und schließlich Folgen erschließen.",
				"Starte mit den Grunddaten der Karte und ende bei den Auswirkungen.",
			),
		],
		jobs: [
			"Werte die Karte zum Imperium Romanum nach dem Kriterienkatalog aus und nenne zwei Folgen des Wachstums.",
			"Begründe an zwei Beispielen, warum das Weltreich die alte Verfassung der Stadt-Republik überforderte.",
		],
		starts: [
			"Auf der Geschichtskarte wächst das Imperium Romanum von …",
			"Für die Menschen und die Republik im Inneren hatte das zur Folge, dass …",
		],
		topic: "Ausdehnung des Imperium Romanum, Provinzen und Krise der Republik",
		note: "Mare Nostrum und Provinzen – doch daheim verarmten Bauern und Generäle wurden übermächtig.",
	},

	/* ---------- 5.4 Caesar und Augustus ---------- */
	{
		id: "gg6-caesar-augustus-prinzipat",
		span: [-49, 14],
		picture: turning,
		explore: {
			kind: "beats",
			calls: [
				"49 v. Chr.: über den Rubikon",
				"44 v. Chr.: Diktator auf Lebenszeit",
				"15. März 44 v. Chr.: Ermordung",
				"27 v. Chr.: Augustus & Prinzipat",
			],
			captions: [
				"*58–50 v. Chr.*: *Gaius Julius Caesar* erobert Gallien – seine Legionen sind ihm treu ergeben.",
				"*49 v. Chr.*: Gegen das Gesetz überschreitet Caesar den Grenzfluss *Rubikon* – der Bürgerkrieg beginnt!",
				"*44 v. Chr.*: Caesar lässt sich zum *Diktator auf Lebenszeit* ernennen – offener Bruch mit der Republik!",
				"*15. März 44 v. Chr.*: Senatoren um Brutus ermorden Caesar – doch statt der Republik folgt ein neuer Bürgerkrieg.",
				"*27 v. Chr.*: Caesars Adoptivsohn Octavian erhält den Titel *Augustus* und begründet klug das *Prinzipat*.",
			],
		},
		finalLook: "4",
		hook: "Wie wurde aus der Republik ein Kaiserreich? Geh die fünf Schritte von *Caesar* bis *Augustus* durch!",
		found: "Caesar brach offen mit der Republik und wurde ermordet; *Augustus* hielt den Schein aufrecht und begründete um Christi Geburt das *Kaisertum*.",
		pieces: [
			{
				title: "Caesar: Rubikon und Diktator auf Lebenszeit",
				look: "2",
				text: "Nach seinem Sieg in Gallien überschritt *Caesar* *49 v. Chr.* mit seinen Legionen den *Rubikon* und gewann den Bürgerkrieg. Als er sich *44 v. Chr.* zum *Diktator auf Lebenszeit* ernennen ließ, ermordeten ihn Senatoren am *15. März 44 v. Chr.* – sie wollten die Republik retten.",
				chips: [
					[
						c("fire", "49 v. Chr. Rubikon", "Bürgerkrieg beginnt"),
						c("fire", "15. März 44 v. Chr.", "Ermordung Caesars"),
					],
				],
			},
			{
				title: "Augustus’ Prinzipat (27 v. Chr.): Schein und Wirklichkeit",
				picture: facade,
				look: "w1 v1",
				text: "Caesars Adoptivsohn *Octavian* lernte aus Caesars Fehler: Ab *27 v. Chr.* nannte er sich *Augustus* („der Erhabene“) und bescheiden *Princeps* („Erster Bürger“). Senat und Konsuln blieben dem Namen nach bestehen – doch dahinter bündelte er *Heeresbefehl*, *Veto-Gewalt* und *Finanzen* auf Lebenszeit.",
				chips: [
					[
						c("law", "Princeps", "Erster Bürger (Fassade)"),
						c("sun", "Echte Macht", "Heer, Veto & Kasse"),
					],
				],
			},
			{
				title: "Um Christi Geburt: Zeitalter des Augustus & Pax Romana",
				look: "4",
				text: "Nach fast hundert Jahren Bürgerkrieg sehnten sich viele nach Ruhe. Das *Zeitalter des Augustus* (um Christi Geburt) brachte langen inneren Frieden (*Pax Romana*), Straßenbau und Wohlstand – doch echte politische Freiheit und Kontrolle gingen verloren.",
				chips: [
					[
						c("land", "Pax Romana", "langer innerer Frieden"),
						c("fire", "Preis", "Verlust der Republik"),
					],
				],
			},
		],
		rounds: [
			tune(
				"Blick hinter den Vorhang der Macht",
				"Vergleiche Caesar und Augustus – und zieh den Vorhang auf!",
				[
					{ id: "w", label: "Herrscher", stops: ["Caesar", "Augustus"] },
					{ id: "v", label: "Vorhang", stops: ["Fassade (sichtbar)", "Macht dahinter"] },
				],
				[0, 0],
				([w, v]) =>
					w === 0 && v === 0
						? "Caesar sitzt offen als Diktator auf Lebenszeit – das reizt die Senatoren zum Widerstand."
						: w === 0 && v === 1
							? "Auch Caesars Macht ruhte auf treuen Legionen und Geld – nur zeigte er es ganz offen."
							: w === 1 && v === 0
								? "Vor dem Vorhang steht Augustus bescheiden zwischen Senatoren und Konsuln."
								: "Hinter der republikanischen Fassade stehen bei Augustus die Legionen und die Staatskasse!",
				[
					[
						"Zeige zuerst Augustus’ bescheidene Fassade mit Senatoren vor dem Vorhang.",
						([w, v]) => w === 1 && v === 0,
						"Wähle Augustus und lass den Vorhang noch geschlossen.",
					],
					[
						"Ziehe dann bei Augustus den Vorhang auf, um seine wahre Machtgrundlage sichtbar zu machen.",
						([w, v]) => w === 1 && v === 1,
						"Bleibe bei Augustus und öffne den Vorhang!",
					],
				],
				"Genau das ist das Geheimnis des Prinzipats: alte Namen vorn, volle Macht dahinter!",
				{ picture: facade },
			),
			place(
				"steps",
				"Vom Ende der Republik ins Kaiserreich",
				"Ordne die vier Ereignisse des 1. Jahrhunderts v. Chr. zeitlich richtig!",
				[
					["t0", "49 v. Chr.", "fire"],
					["t1", "15. März 44 v. Chr.", "fire"],
					["t2", "31 v. Chr.", "sun"],
					["t3", "27 v. Chr.", "law"],
				],
				[
					["Caesar überschreitet mit seinen Legionen den Rubikon.", "t0", "Damit begann der offene Bürgerkrieg gegen den Senat."],
					["Senatoren ermorden Caesar als Diktator auf Lebenszeit.", "t1", "Danach brach ein neuer Bürgerkrieg aus."],
					["Octavian besiegt Antonius und Kleopatra bei Actium.", "t2", "Octavian bleibt als einziger mächtiger Heerführer übrig."],
					["Der Senat verleiht Octavian den Ehrentitel Augustus.", "t3", "Beginn des Prinzipats – das römische Kaisertum entsteht."],
				],
				"Reihenfolge sitzt!",
			),
			talk(
				"Im Senat im Jahr 27 v. Chr.",
				"Ein Senator misstraut Octavian – antworte so klug wie Augustus!",
				"senator",
				"augustus",
				[
					[
						"Willst du dich jetzt wie Caesar zum Diktator auf Lebenszeit oder gar zum König ausrufen lassen?",
						[
							["Niemals! Senat und Konsuln bleiben im Amt – ich will nur als Erster Bürger dem Frieden dienen.", "Genau so beruhigte Augustus die Senatoren – und behielt trotzdem die Fäden in der Hand.", true],
							["Ja, ich löse den Senat heute noch auf und nehme eine goldene Königskrone.", "Das hätte sofort wieder einen Mordanschlag ausgelöst."],
							["Ich ziehe mich komplett zurück und überlasse dem Senat sofort alle Legionen.", "Nein – den Oberbefehl über fast alle Legionen gab Augustus nie ab."],
						],
					],
					[
						"Und was bringt deine neue Ordnung den Bürgern nach all den schrecklichen Bürgerkriegen?",
						[
							["Endlich inneren Frieden, Rechtssicherheit und sichere Getreideversorgung – die Pax Romana!", "Treffer: Genau deshalb nahmen viele das Prinzipat dankbar an.", true],
							["Noch zehn Jahre Bürgerkrieg gegen die eigenen Provinzen.", "Gerade das Ende der Bürgerkriege war Augustus’ stärkstes Argument."],
							["Sofortige Rückgabe aller Provinzen an Karthago.", "Das Imperium blieb unter römischer Herrschaft."],
						],
					],
				],
				"Wenn die alten Ämter bestehen bleiben und der Bürgerkrieg endet, geben wir dir den Ehrentitel Augustus!",
				"Du hast die Politik des Prinzipats durchschaut!",
			),
		],
		tip: "Welcher berühmte Name erinnert noch heute im Sommermonat an den ersten römischen Kaiser?",
		slips: [
			"Den verhassten Königstitel „Rex“ mied Octavian ganz bewusst.",
			"Das Konsulat dauerte ein Jahr – hier ging es um seinen neuen Ehrentitel ab 27 v. Chr.",
		],
		practice: [
			choice(
				"p1",
				"Warum ermordete eine Gruppe von Senatoren Caesar am *15. März 44 v. Chr.*?",
				"Er brach als Diktator auf Lebenszeit mit der Republik.",
				[
					["Er wollte die Stadt Rom aufgeben und nach Ägypten verlegen.", "Der Konflikt entzündete sich an seiner unbefristeten Alleinherrschaft."],
					["Er hatte den Krieg in Gallien verloren und floh vor den Kelten.", "Caesar hatte Gallien erfolgreich erobert."],
				],
				"Ein Diktator durfte in der Republik nur sechs Monate amtieren – die lebenslange Diktatur erschien den Senatoren als Ende ihrer Freiheit.",
				"Vergleiche Caesars Titel mit der alten Notamt-Regel der Republik.",
			),
			choice(
				"p2",
				"Wie gelang *Augustus* ab 27 v. Chr. der dauerhafte Übergang von der Republik zum Kaisertum (*Prinzipat*)?",
				"Er ließ Senat und Konsuln dem Namen nach bestehen, bündelte aber Heer, Veto und Finanzen.",
				[
					["Er schaffte Senat, Konsuln und alle Gesetze an einem einzigen Tag ab.", "Genau diesen offenen Bruch vermied Augustus."],
					["Er verloste jedes Jahr per Los unter allen Bürgern einen neuen Kaiser.", "Augustus behielt seine Schlüsselvollmachten auf Lebenszeit."],
				],
				"Durch diese geschickte Verbindung aus republikanischer Fassade und gebündelter Macht vermied Augustus offene Empörung.",
				"Denk an das Bild mit dem Vorhang!",
			),
			tap(
				"p3",
				"Welche zwei entscheidenden Vollmachten bündelte Augustus dauerhaft in seiner Hand?",
				[
					"den Oberbefehl über fast alle Legionen",
					"die Rechte der Volkstribune samt Veto-Gewalt",
					"das Amt des athenischen Strategen auf der Pnyx",
					"den Titel eines erblichen Pharaos von Karthago",
				],
				[0, 1],
				"Mit Heer, Tribunen-Veto und Staatsfinanzen lenkte der „Erste Bürger“ das ganze Imperium.",
				"Wähle echte römische Machtmittel aus.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum akzeptierten viele Römerinnen und Römer die Alleinherrschaft des Augustus ohne neuen Aufstand?",
				"Sie sehnten sich nach Frieden (Pax Romana) statt neuer Bürgerkriege.",
				[
					["Weil Augustus jedem Bürger erstmals volles Wahlrecht in Athen schenkte.", "Die Menschen suchten vor allem Ruhe und sichere Versorgung im eigenen Reich."],
					["Weil alle Römer vergessen hatten, was eine Republik überhaupt gewesen war.", "Gerade deshalb pflegte Augustus bewusst die republikanischen Namen weiter."],
				],
				"Nach fast hundert Jahren Bürgerkrieg wog für viele Menschen die Sicherheit der Pax Romana schwerer als die verlorene politische Mitbestimmung.",
				"Überlege, was die Menschen vor 31 v. Chr. Jahrzehnte lang erleiden mussten.",
			),
			choice(
				"b2",
				"Wie viele Jahre lagen zwischen Caesars Ermordung (*44 v. Chr.*) und der Begründung des Prinzipats durch Augustus (*27 v. Chr.*)?",
				"17 Jahre",
				[
					["71 Jahre", "Beide Jahreszahlen liegen vor Christi Geburt – rechne die Differenz, nicht die Summe."],
					["27 Jahre", "Rechne 44 − 27 genau nach."],
				],
				"Von 44 v. Chr. bis 27 v. Chr. vergingen 44 − 27 = 17 Jahre voller Bürgerkriege und Machtkämpfe.",
				"Zähle die Jahre zwischen 44 v. Chr. und 27 v. Chr.",
			),
		],
		jobs: [
			"Vergleiche Caesars Auftreten (44 v. Chr.) mit Augustus’ Prinzipat ab 27 v. Chr.",
			"Beurteile, warum viele Römer das Prinzipat hinnahmen – und welche Freiheit dabei verloren ging.",
		],
		starts: [
			"Caesar trat 44 v. Chr. offen als … auf, Augustus dagegen …",
			"Hinter dieser Fassade bündelte Augustus …",
		],
		topic: "Caesar, Augustus und der Übergang von der Republik zum Prinzipat",
		note: "Vorne „Erster Bürger“, dahinter Legionen und Kasse – so begann das Kaiserreich.",
	},

	/* ---------- 5.5 Römer in Bayern: Raetien, Noricum & Limes ---------- */
	{
		id: "gg6-provinzen-bayern-limes",
		span: [-15, 260],
		picture: limesMap,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Augsburg (Raetia)",
					say: "*Augusta Vindelicum* – Hauptstadt der Provinz *Raetia* an der Fernstraße *Via Claudia Augusta*.",
				},
				{
					text: "Regensburg",
					say: "*Castra Regina* („Lager am Regen“), *179 n. Chr.* als großes Legionslager für rund 6000 Soldaten gegründet.",
				},
				{
					text: "Kempten",
					say: "*Cambodunum* – eine der ältesten Römerstädte in Bayern mit Forum, Tempeln und öffentlichen *Thermen*.",
				},
				{
					text: "Passau (Noricum)",
					say: "*Batavis* lag an der Grenze zwischen *Raetia* und der östlichen Provinz *Noricum* jenseits des Inn.",
				},
				{
					text: "Weißenburg",
					say: "*Biriciana* – Reiterkastell samt Badeanlage direkt hinter der raetischen Steinmauer des *Limes*.",
				},
			],
		},
		finalLook: "2",
		hook: "Vierhundert Jahre Rom in Bayern! Tippe alle fünf Römerorte entlang von *Limes* und Donau an.",
		found: "In *Raetia* und *Noricum* prägten *Limes*, Straßen, Städte, Thermen und lateinische Wörter Bayern dauerhaft (*Romanisierung*).",
		pieces: [
			{
				title: "Zwei Provinzen in Bayern: Raetia und Noricum",
				look: "1",
				text: "Ab *15 v. Chr.* gehörte Süd- und Ostbayern über vierhundert Jahre zu Rom: westlich des Inn lag *Raetia* (Hauptstadt *Augusta Vindelicum* / Augsburg), östlich davon *Noricum* (z. B. bei Passau). Ab *179 n. Chr.* sicherte das Legionslager *Castra Regina* (Regensburg) die Donau.",
				chips: [
					[
						c("earth", "Raetia", "Hauptstadt Augsburg"),
						c("earth", "Noricum", "östlich des Inn"),
						c("fire", "Castra Regina", "Regensburg 179 n. Chr."),
					],
				],
			},
			{
				title: "Der Limes: Überwachte Zoll- und Handelsgrenze",
				picture: border,
				look: "b2 t1",
				text: "Der rund *550 km* lange Obergermanisch-Raetische *Limes* schützte die Nordgrenze zwischen Rhein und Donau – zuerst als Palisade, in Raetien später als *Steinmauer* mit Wachtürmen und Kastellen wie *Weißenburg*. Er war keine tote Mauer, sondern eine *Zoll-, Handels- und Kontrolllinie*.",
				chips: [
					[
						c("law", "550 km Limes", "Rhein bis Donau"),
						c("sun", "Zoll & Handel", "bewachte Tore"),
					],
				],
			},
			{
				title: "Romanisierung in Städten, Alltag und Sprache",
				picture: words,
				look: "0",
				text: "Im Schutz der Truppen übernahmen einheimische Kelten römische Lebensweise (*Romanisierung*): feste Straßen (*Via Claudia Augusta*), Steinhäuser, *Thermen* mit Fußbodenheizung (*Hypokausten*), Obstsorten und viele *lateinische Lehnwörter* wie Mauer, Fenster, Keller, Straße, Ziegel und Wein.",
				chips: [
					[
						c("water", "Thermen & Straßen", "Hypokausten & Via Claudia"),
						c("people", "Lehnwörter", "Mauer, Fenster, Keller, Wein"),
					],
				],
			},
		],
		rounds: [
			tune(
				"Am Limes in Raetien",
				"Stelle zuerst den frühen Holz-Limes ein – und baue ihn dann zur raetischen Steinmauer mit geöffnetem Handelstor aus!",
				[
					{ id: "b", label: "Bauweise", stops: ["Palisade", "Graben & Wall", "Steinmauer"] },
					{ id: "t", label: "Grenztor", stops: ["Tor zu", "Tor offen"] },
				],
				[0, 0],
				([b, t]) =>
					b === 2 && t === 1
						? "So sah der raetische Limes später aus: Steinmauer mit Wachturm – und kontrollierter Handel am Tor!"
						: t === 0
							? "Das Tor ist geschlossen: Der Händler wartet auf die römische Zollkontrolle."
							: "Das Tor ist offen, der Händler passiert die Kontrolle – in Raetien ersetzte später eine Steinmauer das Holz.",
				[
					[
						"Baue den raetischen Limes zur Steinmauer aus und öffne das Tor für den kontrollierten Handel.",
						([b, t]) => b === 2 && t === 1,
						"Wähle „Steinmauer“ und „Tor offen“.",
					],
				],
				"Genau! Der Limes war eine überwachte Grenze – kein luftdichter Wall ohne jeden Kontakt.",
				{ picture: border },
			),
			spot(
				"Spuren Roms in Bayern entdecken",
				"Finde im Bild fünf Überreste, die du noch heute in Bayern oder Museen besichtigen kannst!",
				"tor turm stein bad geld",
				[
					["tor", 124, 196, "Steintor", 64],
					["turm", 300, 174, "Wachturm", 52],
					["stein", 470, 286, "Meilenstein", 46],
					["bad", 650, 206, "Thermen", 70],
					["geld", 660, 344, "Münzen", 56],
				],
				[
					["Wo sieht man ein großes römisches Steintor – wie die Porta Praetoria in Regensburg?", "tor", "Schau ganz links im Bild."],
					["Wo badeten Bewohner und Soldaten in beheizten Becken?", "bad", "Schau rechts oben auf das Wasserbecken mit Säulen."],
					["Was zeigte Reisenden an der gepflasterten Römerstraße die Entfernung an?", "stein", "Tippe auf den runden Stein neben der Straße in der Mitte."],
				],
				"Spurensuche erfolgreich! Alle diese Funde erzählen vom Alltag in Raetien und Noricum.",
				traces,
			),
			place(
				"boxes",
				"Militärgrenze oder Romanisierung des Alltags?",
				"Ordne jeden Befund aus dem römischen Bayern richtig zu.",
				[
					["mil", "Grenzsicherung (Limes & Militär)", "fire"],
					["rom", "Romanisierung (Alltag & Sprache)", "land"],
				],
				[
					["Legionslager Castra Regina (Regensburg) für 6000 Soldaten.", "mil", "Sicherte ab 179 n. Chr. die Donau-Linie."],
					["Wachtürme und Steinmauer des 550 km langen Limes mit Zollkontrolle.", "mil", "Frühwarnsystem und regulierte Grenzlinie."],
					["Reiterkastell Biriciana in Weißenburg direkt hinter der Grenze.", "mil", "Schnelle Reitertruppen überwachten die Strecke."],
					["Öffentliche Thermen mit Fußbodenheizung (Hypokausten) in Kempten.", "rom", "Zeigt römische Bade- und Bautechnik im Alltag."],
					["Deutsche Wörter wie Fenster, Mauer, Straße, Ziegel und Keller.", "rom", "Stammen direkt aus dem Lateinischen."],
					["Gutshöfe (Villae rusticae) liefern Korn, Obst und Wein an die Städte.", "rom", "Veränderte Landwirtschaft und Ernährung nachhaltig."],
				],
				"Klasse eingeordnet!",
			),
		],
		tip: "Im Namen steckt der Fluss „Regen“ – schau auf die bayerische Stadt an Regen und Donau.",
		slips: [
			"Augusta Vindelicum ist das heutige Augsburg, Hauptstadt von Raetia.",
			"Cambodunum ist das heutige Kempten im Allgäu.",
		],
		practice: [
			choice(
				"p1",
				"Welche beiden römischen *Provinzen* lagen auf dem Gebiet des heutigen Bayern?",
				"Raetia und Noricum",
				[
					["Judäa und Ägypten am Mittelmeer", "Diese Provinzen lagen im östlichen Mittelmeerraum."],
					["Britannien und Dakien im Norden und Osten", "Britannien liegt in Großbritannien, Dakien im heutigen Rumänien."],
				],
				"Westlich des Inn lag Raetia mit Augsburg als Hauptstadt, östlich des Inn begann die Provinz Noricum.",
				"Nenne die zwei Provinzen diesseits und jenseits des Inn.",
			),
			choice(
				"p2",
				"Was versteht man in der Geschichte unter *Romanisierung*?",
				"Einheimische übernahmen römische Sprache, Bauweisen und Lebensart.",
				[
					["Alle Kelten in Bayern mussten ihre Heimat sofort nach Italien verlassen.", "Die einheimische Bevölkerung blieb im Land und mischte sich kulturell mit den Römern."],
					["Römische Soldaten durften am Limes niemals mit Händlern sprechen.", "Am Limes fanden im Gegenteil reger Handel und Austausch statt."],
				],
				"Romanisierung beschreibt den schrittweisen kulturellen Wandel in den Provinzen durch Städte, Straßen, Technik und Latein.",
				"Denk an Thermen, Steinhäuser und Lehnwörter.",
			),
			tap(
				"p3",
				"Welche zwei Alltagswörter kamen durch römische Bautechnik aus dem *Lateinischen* ins Deutsche?",
				[
					"Fenster (von fenestra)",
					"Mauer (von murus)",
					"Hütte (germanisches Erbwort)",
					"Wald (germanisches Erbwort)",
				],
				[0, 1],
				"Weil die Römer den Steinbau mit Ziegeln, Kellern und Glasfenstern nach Bayern brachten, übernahmen die Menschen auch die Wörter.",
				"Schau auf das Haus-Bild mit den lateinischen Schildern!",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum stimmt die Vorstellung *nicht*, der Limes sei eine luftdicht abgeriegelte Festungsmauer ohne jeden Kontakt nach Norden gewesen?",
				"Er hatte bewachte Tore für Zoll, Handel und Nachrichten.",
				[
					["Weil die Römer überhaupt keine Soldaten und Wachtürme am Limes hatten.", "Wachtürme und Kastelle überwachten die Grenze sehr genau."],
					["Weil der Limes nur drei Kilometer lang rund um Augsburg stand.", "Er erstreckte sich rund 550 km weit zwischen Rhein und Donau."],
				],
				"Der Limes lenkte Personen- und Warenverkehr an kontrollierten Durchgängen – bei einem großen Angriff rückten Truppen aus den Kastellen aus.",
				"Erinnere dich an den Händler am geöffneten Tor in der Werkstatt!",
			),
			type(
				"b2",
				"Wie hieß die römische Hauptstadt der Provinz Raetia, aus der das heutige Augsburg hervorging?",
				["Augusta Vindelicum", "Augusta Vindelicum (Augsburg)"],
				"Augusta Vindelicum (benannt nach Kaiser Augustus und den einheimischen Vindelikern) war die Hauptstadt von Raetia.",
				"Zwei lateinische Wörter – das erste erinnert an Kaiser Augustus.",
			),
		],
		jobs: [
			"Erkläre den Begriff „Romanisierung“ an drei konkreten Beispielen aus Bayern (Raetien & Noricum).",
			"Formuliere drei gezielte Beobachtungsfragen für eine Exkursion an ein Limes-Kastell oder Römermuseum.",
		],
		starts: [
			"Unter Romanisierung versteht man, dass in den Provinzen Raetia und Noricum …",
			"Das zeigt sich im heutigen Bayern besonders deutlich an …",
		],
		topic: "Römer in Bayern: Raetia, Noricum, Limes und Romanisierung",
		note: "Limes, Straßen, Thermen und Wörter wie Mauer und Fenster prägen Bayern bis heute.",
	},

	/* ---------- 5.6 Juden im Römischen Reich ---------- */
	{
		id: "gg6-juden-im-reich-diaspora",
		span: [66, 321],
		picture: diaspora,
		explore: {
			kind: "beats",
			calls: [
				"70 n. Chr.: Tempel zerstört",
				"135 n. Chr.: Diaspora ums Mittelmeer",
				"321 n. Chr.: Gemeinde in Köln",
			],
			captions: [
				"In *Judäa* gestand Rom den Juden zunächst wegen ihres alten *Eingottglaubens* Befreiung vom Kaiserkult zu.",
				"Nach dem Aufstand ab 66 n. Chr. erobern römische Truppen *70 n. Chr.* Jerusalem und *zerstören den Tempel*.",
				"Nach einem weiteren Aufstand (*132–135 n. Chr.*) leben noch mehr Juden verstreut in der *Diaspora* rund um das Mittelmeer.",
				"Jüdische Gemeinden reichen weit nach Norden: *321 n. Chr.* ist in *Köln* am Rhein die älteste Gemeinde nördlich der Alpen belegt!",
			],
		},
		finalLook: "3",
		hook: "Verfolge auf der Karte, wie aus der Tempelzerstörung von *70 n. Chr.* das Leben in der *Diaspora* entstand!",
		found: "Nach der Zerstörung des Tempels (*70 n. Chr.*) hielten *Synagogen* und die *Tora* jüdische Gemeinden in der *Diaspora* zusammen.",
		pieces: [
			{
				title: "Vom Sonderstatus zum Konflikt in Judäa",
				look: "0",
				text: "Juden glaubten an einen einzigen Gott (*Monotheismus*) und lehnten den römischen Kaiserkult ab. Anfangs achtete Rom ihre alte Tradition: Sabbatruhe und Synagogen blieben erlaubt. Doch hohe Steuern und Eingriffe von Statthaltern lösten *66 n. Chr.* einen großen Aufstand aus.",
				chips: [
					[
						c("law", "Sonderstatus", "frei vom Kaiserkult"),
						c("fire", "Aufstand 66 n. Chr.", "Steuern & Spannungen"),
					],
				],
			},
			{
				title: "70 n. Chr.: Zerstörung des Jerusalemer Tempels",
				picture: titusArch,
				look: "0",
				text: "Im Jahr *70 n. Chr.* eroberten römische Legionen Jerusalem und zerstörten den *Tempel* – das Relief am *Titusbogen* in Rom feiert den Raub des siebenarmigen Leuchters aus römischer Siegersicht. Nach einem weiteren Aufstand (*132–135 n. Chr.*) verloren noch mehr Juden ihre Heimat.",
				chips: [
					[
						c("fire", "70 n. Chr.", "Tempelzerstörung"),
						c("earth", "Titusbogen", "römische Siegessicht"),
					],
				],
			},
			{
				title: "Diaspora: Synagoge und Tora als verbindendes Band",
				picture: synagogue,
				look: "schrein leuchter lehrer sabbat",
				text: "*Diaspora* („Zerstreuung“) heißt das verstreute Leben jüdischer Gemeinden außerhalb Judäas – von Alexandria bis Rom und Köln. Ohne zentralen Tempel wurden nun *Synagoge*, gemeinsames Gebet, der *Sabbat* und das Studium der *Tora* zum tragenden Mittelpunkt.",
				chips: [
					[
						c("sun", "Diaspora", "Gemeinden ums Mittelmeer"),
						c("law", "Synagoge & Tora", "Mittelpunkt ohne Tempel"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Was hält eine Gemeinde in der Diaspora zusammen?",
				"Tippe alle vier wichtigen Zeichen im Inneren der Synagoge an!",
				"schrein leuchter lehrer sabbat",
				[
					["schrein", 374, 210, "Tora-Schrein", 66],
					["leuchter", 170, 218, "Menora", 54],
					["lehrer", 540, 300, "Rabbiner", 60],
					["sabbat", 704, 316, "Sabbat-Tisch", 58],
				],
				[
					["Wo werden die heiligen Schriftrollen der Tora aufbewahrt?", "schrein", "Schau in den Bogen genau in der Mitte."],
					["Wer liest und erklärt die Tora für Kinder und Erwachsene?", "lehrer", "Tippe auf den Mann mit der offenen Schriftrolle."],
					["Welches uralte jüdische Zeichen mit sieben Armen leuchtet links?", "leuchter", "Schau links neben dem Schrein."],
					["Woran erkennst du den wöchentlichen Ruhe- und Festtag?", "sabbat", "Schau rechts auf den gedeckten Tisch mit Brot und Kerze."],
				],
				"Wunderbar entdeckt! Genau diese Traditionen trugen das Judentum durch die Diaspora.",
				synagogue,
			),
			place(
				"boxes",
				"Drei Phasen im Verhältnis zu Rom",
				"Ordne jede Aussage der passenden Phase zu.",
				[
					["vor", "Vor 66 (Sonderstatus)", "land"],
					["krieg", "Konflikt & 70 n. Chr.", "fire"],
					["dia", "Leben in der Diaspora", "sun"],
				],
				[
					["Befreiung vom römischen Kaiserkult aus Achtung vor dem Eingottglauben.", "vor", "Rom duldete anfangs die alte Tradition in Judäa."],
					["Sabbatruhe und eigene Gebote werden zunächst respektiert.", "vor", "Solange Frieden herrschte, ließ Rom lokale Sitten bestehen."],
					["Aufstand ab 66 n. Chr. gegen drückende Steuern und Eingriffe.", "krieg", "Führte zum blutigen Jüdischen Krieg."],
					["Römische Truppen zerstören 70 n. Chr. den Tempel in Jerusalem.", "krieg", "Der zentrale Opferkult im Tempel endete."],
					["Gemeinden leben in Alexandria, Antiochia, Athen, Rom und Köln.", "dia", "Das Leben verstreut außerhalb Judäas nennt man Diaspora."],
					["Synagoge und Lesung der Tora werden zum neuen Mittelpunkt.", "dia", "Verband die Gemeinden über tausende Kilometer hinweg."],
				],
				"Klar und sauber eingeordnet!",
			),
			mark(
				"text",
				"Das Relief auf dem Titusbogen kritisch prüfen",
				"Tippe die zwei *quellkritischen* Aussagen zum Titusbogen in Rom an.",
				[
					["Der Triumphbogen zeigt die Eroberung Jerusalems 70 n. Chr. aus römischer Siegerperspektive.", "Richtig: Der Sieger inszeniert sich selbst – nicht die Not der Besiegten!", true],
					["Das Relief beweist, dass es nach 70 n. Chr. nirgends mehr jüdische Gemeinden gab.", "Nein – in vielen Städten der Diaspora lebten jüdische Gemeinden weiter."],
					["Der gezeigte siebenarmige Leuchter (Menora) belegt die Plünderung des Jerusalemer Tempels.", "Genau: Das Relief liefert einen wichtigen historischen Hinweis auf das Ereignis.", true],
					["Der Titusbogen entstand schon fünfhundert Jahre vor Christi Geburt.", "Er entstand erst nach 70 n. Chr. unter den flavischen Kaisern."],
				],
				"Scharf beobachtet!",
			),
		],
		tip: "Das griechische Wort bedeutet wörtlich „Zerstreuung“.",
		slips: [
			"Es geht nicht um einen gallischen Steuerbezirk, sondern um jüdische Gemeinden.",
			"Diaspora beschreibt das Leben außerhalb des Ursprungslands, keinen Festzug.",
		],
		practice: [
			type(
				"p1",
				"In welchem Jahr zerstörten römische Truppen den Heiligen Tempel in Jerusalem? (Zahl mit „n. Chr.“ oder nur die Zahl)",
				["70", "70 n. Chr."],
				"Im Jahr 70 n. Chr. eroberten römische Legionen Jerusalem und zerstörten den Tempel.",
				"Eine glatte zweistellige Jahreszahl im 1. Jahrhundert n. Chr.",
			),
			choice(
				"p2",
				"Warum gewährte Rom den Juden vor 66 n. Chr. zunächst eine *Sonderstellung* beim Kaiserkult?",
				"aus Achtung vor ihrem alten Eingottglauben",
				[
					["weil die Provinz Judäa gar keine Steuern an Rom zahlen musste", "Gerade hohe Steuern schürten später die Unruhe."],
					["weil der römische Kaiser selbst in Jerusalem wohnte", "Der Kaiser residierte in Rom."],
				],
				"Solange Ruhe herrschte, achtete Rom die lange Tradition des jüdischen Monotheismus und verzichtete auf Kaiseropfer.",
				"Denk an den Monotheismus in Judäa.",
			),
			tap(
				"p3",
				"Welche zwei Dinge hielten jüdische Gemeinden in der *Diaspora* ohne eigenen Tempel zusammen?",
				[
					"die örtliche Synagoge als Gebets- und Lernhaus",
					"das gemeinsame Studium der heiligen Tora",
					"das jährliche Opfer für den römischen Kaiser",
					"eine gemeinsame Hauptstadt auf dem Palatin in Rom",
				],
				[0, 1],
				"Synagoge, Tora, Sabbat und Feste bildeten einen „tragbaren Mittelpunkt“, der an jedem Wohnort lebte.",
				"Denk an das Bild aus der Synagoge!",
			),
		],
		bonus: [
			choice(
				"b1",
				"Wie veränderte sich das jüdische Glaubensleben langfristig durch den Verlust des einen Tempels in Jerusalem?",
				"Vom zentralen Opferort wechselte es zu Schrift, Gebet und Synagoge überall.",
				[
					["Alle jüdischen Gemeinden bauten in jeder Stadt einen identischen Tempel für Tieropfer.", "Statt eines neuen Opfertempels trat die Synagoge als Gebets- und Lehrhaus in den Mittelpunkt."],
					["Die Tora wurde nach 70 n. Chr. nicht mehr gelesen oder weitergegeben.", "Gerade das geschriebene Wort der Tora hielt die Gemeinden zusammen."],
				],
				"Weil Glaube und Gemeinschaft nun an Wort, Festen und Synagoge hingen, konnte das Judentum über fast zweitausend Jahre weltweit fortbestehen.",
				"Überlege, warum ein Buch überallhin mitgenommen werden kann – ein Tempel nicht.",
			),
			choice(
				"b2",
				"Wie viele Jahre vergingen zwischen der Zerstörung des Jerusalemer Tempels (*70 n. Chr.*) und dem ersten urkundlichen Nachweis einer jüdischen Gemeinde in Köln (*321 n. Chr.*)?",
				"251 Jahre",
				[
					["391 Jahre", "Beide Jahreszahlen liegen nach Christi Geburt – bilde die Differenz."],
					["261 Jahre", "Rechne genau: 321 − 70."],
				],
				"321 − 70 = 251 Jahre – so weit reichte die jüdische Diaspora bereits in der Spätantike bis an den Rhein.",
				"Rechne 321 minus 70.",
			),
		],
		jobs: [
			"Erkläre den Wandel von der Duldung bis zur Tempelzerstörung 70 n. Chr. und definiere „Diaspora“.",
			"Begründe, warum Synagoge und Tora für jüdische Gemeinden in der Diaspora so lebenswichtig wurden.",
		],
		starts: [
			"Zuerst gestand Rom den Juden in Judäa eine Sonderstellung zu, doch …",
			"Nach der Zerstörung des Tempels 70 n. Chr. bedeutete Diaspora, dass …",
		],
		topic: "Juden im Römischen Reich, Tempelzerstörung 70 n. Chr. und Diaspora",
		note: "Nach 70 n. Chr. hielten Synagoge und Tora die Gemeinden weltweit zusammen.",
	},

	/* ---------- 5.7 Christen im Römischen Reich ---------- */
	{
		id: "gg6-christen-staatsreligion",
		span: [30, 391],
		picture: faith,
		explore: {
			kind: "beats",
			calls: [
				"Mission entlang der Straßen",
				"1.–3. Jh.: Verfolgungen",
				"313: Mailänder Vereinbarung",
				"380/391: Staatsreligion",
			],
			captions: [
				"Um *30 n. Chr.* entsteht das *Christentum* nach dem Wirken Jesu in Judäa.",
				"Entlang guter römischer *Straßen und Seewege* gründen Missionare wie Paulus Gemeinden im ganzen Reich.",
				"Weil Christen das *Kaiseropfer* verweigern, kommt es im *1.–3. Jh.* immer wieder zu Verfolgungen.",
				"*313 n. Chr.*: Kaiser *Konstantin* gewährt in der *Mailänder Vereinbarung* Religionsfreiheit – das Christentum wird geduldet!",
				"*380/391 n. Chr.*: Kaiser *Theodosius I.* macht das Christentum zur *alleinigen Staatsreligion* und verbietet alte Götterkulte.",
			],
		},
		finalLook: "4",
		hook: "Von der verfolgten Minderheit zur Staatsreligion in 350 Jahren! Klicke dich durch die fünf Stationen auf der Karte.",
		found: "Nach Verfolgungen brachte *313* (*Konstantin*) die Duldung und *380/391* (*Theodosius*) die Erhebung zur *alleinigen Staatsreligion*.",
		pieces: [
			{
				title: "Botschaft und Konflikt: Verweigerung des Kaiserkults",
				picture: trial,
				look: "0",
				text: "Christen glaubten an einen Gott, an *Nächstenliebe* und die Gleichheit aller Menschen vor Gott – auch von Armen, Frauen und Sklaven. Weil sie sich weigerten, dem *Kaiser als Gott zu opfern*, galten sie Behörden als staatsfeindlich und wurden zeitweise blutig verfolgt (z. B. unter Nero und Diokletian).",
				chips: [
					[
						c("people", "Botschaft", "Nächstenliebe & Gleichheit"),
						c("fire", "Konflikt", "kein Opfer für den Kaiser"),
					],
				],
			},
			{
				title: "313 n. Chr.: Mailänder Vereinbarung (Konstantin)",
				look: "3",
				text: "Trotz Verfolgungen wuchsen die Gemeinden entlang römischer Straßen und Seewege. *313 n. Chr.* vollzog Kaiser *Konstantin der Große* die Wende: Die *Mailänder Vereinbarung* beendete die Verfolgungen, erlaubte das Christentum frei und gab Gemeinden ihren Besitz zurück.",
				chips: [
					[
						c("land", "313 n. Chr.", "Mailänder Vereinbarung"),
						c("law", "Konstantin", "Duldung & Religionsfreiheit"),
					],
				],
			},
			{
				title: "380/391 n. Chr.: Alleinige Staatsreligion (Theodosius)",
				look: "4",
				text: "Wenige Jahrzehnte später ging Kaiser *Theodosius I.* viel weiter: *380 und 391 n. Chr.* erhob er das Christentum zur *alleinigen verbindlichen Staatsreligion*. Alle alten römischen und griechischen Götterkulte – auch die Olympischen Spiele – wurden nun verboten.",
				chips: [
					[
						c("law", "380/391 n. Chr.", "alleinige Staatsreligion"),
						c("fire", "Theodosius I.", "alte Kulte verboten"),
					],
				],
			},
		],
		rounds: [
			talk(
				"Vor dem römischen Statthalter",
				"Warum verweigert die Christin das Opfer – und ist sie wirklich gegen den Staat?",
				"governor",
				"christian",
				[
					[
						"Ein paar Körner Weihrauch vor der Statue des Kaisers, und du bist frei! Warum weigerst du dich?",
						[
							["Wir zahlen Steuern und leben friedlich, aber als Christin darf ich nur den einen Gott anbeten.", "Genau das war der Kernkonflikt zwischen Gewissen und Kaiserkult!", true],
							["Weil wir den Kaiser stürzen und selbst ein eigenes Heer gegen Rom aufstellen wollen.", "Die frühen Christen riefen gerade nicht zum bewaffneten Aufstand auf."],
							["Weil Weihrauch im Römischen Reich gesetzlich verboten ist.", "Weihrauch war bei römischen Staatsopfern völlig üblich."],
						],
					],
					[
						"Und warum schließen sich euch trotz der Gefahren immer mehr Arme, Frauen und Sklaven an?",
						[
							["Weil unsere Gemeinden für Arme und Kranke sorgen und alle vor Gott gleich sind.", "Richtig – gelebte Nächstenliebe machte die Gemeinden stark!", true],
							["Weil jede Gemeinde heimlich Goldmünzen aus dem Palast des Kaisers verteilt.", "Die Gemeinden unterstützten Bedürftige aus eigenen Spenden."],
							["Weil Kaiser Nero das Christentum schon im Jahr 64 zur Pflicht gemacht hat.", "Unter Nero kam es im Gegenteil zu grausamen Verfolgungen."],
						],
					],
				],
				"Dein Glaube lässt sich offenbar nicht mit Gewalt brechen …",
				"Klar und historisch genau geantwortet!",
			),
			place(
				"steps",
				"Der Aufstieg des Christentums im Imperium",
				"Ordne die vier Stationen zeitlich richtig!",
				[
					["t0", "um 30 n. Chr.", "earth"],
					["t1", "1.–3. Jh. n. Chr.", "fire"],
					["t2", "313 n. Chr.", "land"],
					["t3", "380/391 n. Chr.", "law"],
				],
				[
					["Wirken Jesu in Judäa; erste christliche Gemeinden entstehen.", "t0", "Hier nahm das Christentum seinen Anfang."],
					["Verweigerung des Kaiserkults führt zu zeitweiligen Verfolgungen.", "t1", "Etwa unter den Kaisern Nero und Diokletian."],
					["Mailänder Vereinbarung unter Konstantin gewährt Religionsfreiheit.", "t2", "Die „Konstantinische Wende“ brachte Duldung."],
					["Kaiser Theodosius macht das Christentum zur alleinigen Staatsreligion.", "t3", "Alte Götterkulte wurden nun verboten."],
				],
				"Perfekte Zeitleiste!",
			),
			mark(
				"text",
				"Warum breitete sich das Christentum rasch aus?",
				"Tippe die zwei *historisch zutreffenden Gründe* für das Wachstum der Gemeinden an.",
				[
					["Das gut ausgebaute Netz römischer Straßen und Seewege erleichterte Reisen und Briefe.", "Genau – die Einheit des Reichs half der Ausbreitung!", true],
					["Die Botschaft von Nächstenliebe und Hilfe für Arme und Kranke zog viele Menschen an.", "Richtig: Praktische Gemeinschaft machte das Christentum attraktiv.", true],
					["Die römischen Kaiser zwangen schon ab dem Jahr 50 n. Chr. alle Bürger zur Taufe.", "Im 1.–3. Jh. wurde das Christentum zeitweise verfolgt, nicht befohlen."],
					["Christliche Gemeinden waren nur in einer einzigen Stadt in Italien erlaubt.", "Gemeinden entstanden rund um das ganze Mittelmeer."],
				],
				"Genau erkannt!",
			),
		],
		tip: "Unterscheide genau zwischen 313 (Konstantin: erlaubt) und 380/391 (Theodosius: alleinige Pflicht).",
		slips: [
			"Das Verbot anderer Kulte kam erst Jahrzehnte später unter Theodosius (380/391).",
			"Christen blieben im ganzen Reich verteilt – sie erhielten keine abgesonderte Provinz.",
		],
		practice: [
			choice(
				"p1",
				"Warum hielten viele römische Behörden die frühen Christen für staatsfeindlich?",
				"Sie verweigerten das Opfer im römischen Kaiserkult.",
				[
					["Sie zerstörten absichtlich die gepflasterten Römerstraßen und Häfen.", "Im Gegenteil: Christen nutzten Straßen und Seewege friedlich."],
					["Sie verlangten die Wiedereinführung der ägyptischen Pharaonen.", "Christen glaubten an einen Gott, nicht an Pharaonen."],
				],
				"Für Römer war das Kaiseropfer ein Treuebeweis zum Staat – für Christen verbot ihr Eingottglaube jedes Opfer an Menschen.",
				"Denk an das Verhör vor dem Statthalter!",
			),
			choice(
				"p2",
				"Was änderte Kaiser *Theodosius I.* in den Jahren *380 und 391 n. Chr.* im Vergleich zu 313?",
				"Er machte das Christentum zur alleinigen Staatsreligion und verbot alte Kulte.",
				[
					["Er erlaubte erstmals wieder die alten Göttertempel und verbot das Christentum.", "Genau umgekehrt: Das Christentum wurde nun einzige erlaubte Staatsreligion."],
					["Er teilte die Stadt Rom in eine jüdische und eine griechische Hälfte.", "Es ging um die verbindliche Staatsreligion im gesamten Reich."],
				],
				"313 brachte Duldung neben anderen Kulten; 380/391 machte Theodosius das Christentum zur einzigen offiziellen Religion.",
				"Vergleiche Konstantin (313) und Theodosius (380/391).",
			),
			tap(
				"p3",
				"Welche zwei Faktoren begünstigten die rasche Ausbreitung des Christentums im Imperium?",
				[
					"das dichte Netz römischer Straßen und Seewege",
					"die Botschaft von Nächstenliebe und Gleichheit vor Gott",
					"ein strenges Reiseverbot zwischen den römischen Provinzen",
					"die Abschaffung der griechischen und lateinischen Schrift",
				],
				[0, 1],
				"Gute Verkehrswege im geeinten Reich und eine Gemeinschaft, die auch Armen und Sklaven Halt gab, ließen die Gemeinden wachsen.",
				"Wähle Verkehrs- und Glaubensgründe aus.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Welcher auffällige Wandel zeigte sich im Umgang mit *anderen* Religionen zwischen 313 und 391 n. Chr.?",
				"Erst forderten Christen Duldung; als Staatsreligion wurden dann andere Kulte verboten.",
				[
					["Sowohl 313 als auch 391 waren alle Götterkulte völlig gleichberechtigt und gefördert.", "380/391 wurden alle alten Götterkulte und die Olympischen Spiele verboten."],
					["Nach 391 wurden die Christen selbst wieder am stärksten vom Kaiser verfolgt.", "Ab 380/391 stand der Staat fest hinter dem Christentum."],
				],
				"Eine aus der Verfolgung gerettete Religion trat nun selbst mit staatlichem Zwang gegen alte Kulte auf – ein wichtiger Stoff zum Nachdenken über Toleranz.",
				"Vergleiche die Lage der Minderheiten vor 313 und nach 391!",
			),
			choice(
				"b2",
				"Wie viele Jahre lagen zwischen der *Mailänder Vereinbarung* (*313 n. Chr.*) und dem Erlass von Kaiser Theodosius (*380 n. Chr.*)?",
				"67 Jahre",
				[
					["167 Jahre", "Rechne 380 − 313 genau nach."],
					["47 Jahre", "Von 313 bis 380 sind es mehr als ein halbes Jahrhundert."],
				],
				"In nur 380 − 313 = 67 Jahren – kaum ein Menschenleben – wandelte sich das Christentum von einer gerade geduldeten Religion zur Staatsreligion.",
				"Rechne 380 minus 313.",
			),
		],
		jobs: [
			"Beschreibe den Umbruch zwischen 313 (Konstantin) und 380/391 (Theodosius).",
			"Beurteile den Wandel von der Forderung nach Duldung hin zum Verbot anderer Kulte ab 380/391.",
		],
		starts: [
			"313 n. Chr. brachte die Mailänder Vereinbarung …",
			"380/391 n. Chr. ging Theodosius weiter und …",
		],
		topic: "Christen im Römischen Reich: Verfolgung, 313 und Staatsreligion 380/391",
		note: "In 67 Jahren von der Duldung (313) zur alleinigen Staatsreligion (380/391).",
	},
];
