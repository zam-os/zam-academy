// LB 2.1 (Teil B) — Anomalie, Moleküle, Elektrolyse, Gasnachweise, Wasserkraft.
import {
	anomalyScene,
	electrolysisScene,
	gasesScene,
	hydroScene,
	moleculesScene,
} from "../scenes/s2-water-b";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	choice,
	mark,
	mixer,
	place,
	talk,
	tap,
	type,
} from "./make";

export const WATER_B_LESSONS: StudioLesson[] = [
	{
		id: "c6-wasseranomalie",
		picture: anomalyScene,
		finalLook: "3",
		hook: "Vergleiche Eis (0 °C), 4 °C-Wasser, warmes Wasser, den Wintersee und Frost im Fels!",
		found:
			"Bei ungefähr *4 °C* hat Wasser seine größte Dichte – *Eis* braucht mehr Volumen und schwimmt deshalb oben!",
		explore: {
			kind: "slide",
			from: "0 °C Eis",
			to: "Frost im Fels",
			label: "Ansicht",
			stops: [
				"0 °C Eis: offenes Gitter braucht bei gleicher Masse mehr Volumen → geringere Dichte!",
				"4 °C Wasser: größte Dichte, kleinstes Volumen – es sinkt nach unten!",
				"20 °C Wasser: dehnt sich wieder leicht aus.",
				"Tiefer Wintersee: 0 °C Eis schwimmt oben, 4 °C Wasser liegt am Grund.",
				"Frostsprengung: Eis dehnt sich aus und kann Felsspalten erweitern!",
			],
			goal: 3,
		},
		pieces: [
			{
				title: "Größte Dichte bei ungefähr 4 °C",
				text: "Fast alle Stoffe ziehen sich beim Abkühlen immer weiter zusammen. Wasser ist anders: Es hat bei ungefähr *4 °C* seine *größte Dichte* und das kleinste Volumen bei gleicher Masse.",
				look: "1",
				chips: [
					[
						c("cold", "≈ 4 °C", "größte Dichte"),
						c("safe", "sinkt nach unten", "am Seegrund"),
					],
				],
			},
			{
				title: "Warum Eis schwimmt und Felsspalten sprengt",
				text: "Beim Gefrieren bildet Wasser ein *offenes Gitter*. Darum braucht Eis bei gleicher Masse *mehr Volumen* und hat eine *geringere Dichte* als flüssiges Wasser: Eis schwimmt oben und kann als *Frostsprengung* Felsspalten erweitern.",
				look: "4",
				chips: [
					[
						c("cold", "offenes Gitter", "mehr Volumen"),
						c("heat", "Frostsprengung", "weitet Felsspalten"),
					],
				],
			},
			{
				title: "Tiefer Wintersee – und eine klare Grenze",
				text: "In einem tiefen See liegt im Winter *4 °C* warmes Wasser unten, während *Eis* oben schwimmt. Grenze: Sehr flache Pfützen können ganz durchfrieren – und Eis auf einem See beweist nie, dass es dich trägt!",
				look: "3",
				chips: [
					[
						c("cold", "oben: 0 °C Eis", "unten: 4 °C Wasser"),
						c("heat", "Grenze", "flache Teiche · Eisdicke prüfen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Passende oder unpassende Folgerung?",
				"Sortiere die vier Sätze zur Wasseranomalie.",
				[
					["gut", "Passende Folgerung", "safe"],
					["fehl", "Unpassende Folgerung", "heat"],
				],
				[
					["Bei gleicher Masse nimmt Eis mehr Raum ein als flüssiges Wasser.", "gut", "Genau – das offene Kristallgitter braucht mehr Volumen."],
					["In einem tiefen See überleben Fische am rund 4 °C kalten Grund.", "gut", "Das dichteste Wasser (≈ 4 °C) sinkt nach unten."],
					["Eine geschlossene Eisdecke trägt immer sicher eine Schulklasse.", "fehl", "Die Anomalie verrät nichts über die Tragfähigkeit von Eis!"],
					["Wasser hat bei 0 °C als festes Eis seine allergrößte Dichte.", "fehl", "Die größte Dichte hat flüssiges Wasser bei ungefähr 4 °C."],
				],
				"Stark! Anomalie und Grenzen sauber getrennt.",
			),
			mixer(
				"Wintersee & Flasche",
				"Wähle je Zeile die passende Aussage.",
				["0", "1", "3", "4"],
				[
					[
						"Größte Dichte hat Wasser bei rund ",
						[
							["4 °C.", "", true],
							["0 °C als Eis.", "Eis hat wegen seines offenen Gitters eine geringere Dichte."],
							["100 °C.", "Warmes Wasser hat eine kleinere Dichte als 4 °C-Wasser."],
						],
					],
					[
						"Eine volle Flasche im Frost platzt, weil ",
						[
							["Eis mehr Volumen braucht.", "", true],
							["neue Teilchen entstehen.", "Die Teilchenzahl bleibt gleich – nur ihr Raumbedarf steigt."],
							["Eis viel dichter ist.", "Die Dichte des Eises ist geringer, das Volumen größer."],
						],
					],
					[
						"Ein sehr flacher Teich kann im Frost ",
						[
							["ganz bis zum Grund durchfrieren.", "", true],
							["erst bei 4 °C gefrieren.", "Wasser gefriert bei normalem Druck bei rund 0 °C."],
							["Eis am Grund bilden.", "Eis schwimmt auch dort oben, doch das Wasser ist zu flach."],
						],
					],
				],
				"Alle drei Zusammenhänge sicher erklärt!",
			),
			mark(
				"notes",
				"Fehlbehauptungen über Eis finden",
				"Tippe die zwei FALSCHEN Sätze an.",
				[
					["Eis schwimmt, weil sein offenes Gitter mehr Platz braucht als dieselbe Masse flüssiges Wasser.", "Das stimmt! Suche die falschen Sätze."],
					["Im tiefen Wintersee ist das Wasser ganz unten am kältesten (−5 °C).", "Treffer! Unten sammelt sich das dichteste Wasser mit etwa 4 °C.", true],
					["Gefrierendes Wasser in Felsspalten kann Gestein allmählich sprengen.", "Das stimmt – das nennt man Frostsprengung."],
					["Beim Gefrieren schrumpft Wasser immer auf ein kleineres Volumen zusammen.", "Treffer! Wasser dehnt sich beim Gefrieren gerade aus.", true],
				],
				"Beide Fehler sicher gefunden!",
			),
		],
		tip: "Vergleiche die Dichte von Eis und flüssigem Wasser: Was schwimmt immer oben?",
		slips: [
			"Körper mit höherer Dichte sinken ab – Eis schwimmt gerade, weil seine Dichte geringer ist.",
			"Beim Gefrieren dehnt sich Wasser aus und braucht bei gleicher Masse mehr Raum, nicht weniger!",
		],
		practice: [
			type(
				"p1",
				"Bei welcher Temperatur in °C hat flüssiges Wasser ungefähr seine größte Dichte?",
				["4", "4 °C", "4 Grad", "4 Grad Celsius"],
				"Flüssiges Wasser erreicht bei ungefähr *4 °C* seine größte Dichte.",
				"Diese Temperatur herrscht im Winter am Grund eines tiefen Sees.",
			),
			choice(
				"p2",
				"Warum verformt oder sprengt gefrierendes Wasser in einer Felsspalte allmählich das Gestein?",
				"Eis braucht mehr Volumen und drückt gegen die Spaltwände.",
				[
					["Kaltes Wasser löst festen Fels chemisch auf.", "Bei der Frostsprengung wirkt der Raumbedarf des gefrierenden Wassers."],
					["Eis schrumpft beim Gefrieren und zieht die Felsen zusammen.", "Gefrierendes Wasser dehnt sich aus statt zu schrumpfen."],
				],
				"Durch das offene Gitter nimmt *Eis* bei gleicher Masse *mehr Volumen* ein und kann Felsspalten erweitern.",
				"Was ändert sich am Raumbedarf, wenn flüssiges Wasser in der Spalte zu Eis gefriert?",
			),
			choice(
				"p3",
				"Welche Wassertemperatur herrscht im Winter am Grund eines tiefen Sees unter der Eisschicht typischerweise?",
				"Ungefähr 4 °C.",
				[
					["Ungefähr −10 °C, weil die Kälte immer nach unten fällt.", "Flüssiges Wasser mit etwa 4 °C ist dichter als kälteres Wasser und Eis."],
					["Ungefähr 20 °C, weil Fische den Seegrund kräftig aufheizen.", "Am Grund sammelt sich das dichteste Wasser mit rund 4 °C."],
				],
				"Wasser von ungefähr *4 °C* hat die größte Dichte und sinkt deshalb an den Grund des tiefen Sees.",
				"Welche Temperatur gehört zur größten Dichte von Wasser?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Du wiegst 500 g flüssiges Wasser und frierst es in einer offenen Schale komplett zu Eis. Wie ändern sich Masse und Volumen?",
				"Die Masse bleibt 500 g, aber das Volumen wird größer.",
				[
					["Die Masse wird kleiner, weil Eis leichter auf dem Wasser schwimmt.", "Die Masse bleibt unverändert; nur die Dichte sinkt wegen des größeren Volumens."],
					["Masse und Volumen bleiben beide genau gleich.", "Das offene Eisgitter benötigt bei gleicher Masse mehr Platz."],
				],
				"Beim Gefrieren bleiben alle Wasserteilchen erhalten (Masse *500 g*), aber ihr offenes Gitter braucht *mehr Volumen*.",
			),
			bonusChoice(
				"b2",
				"Warum ist der Vergleich einer vollgefüllten Plastikflasche im Gefrierfach mit einem tiefen Wintersee nur begrenzt passend?",
				"Im See kann sich Eis nach oben ausdehnen, während eine verschlossene Flasche fest begrenzt ist.",
				[
					["Weil Wasser in Plastikflaschen keine Anomalie zeigt.", "Die Dichteanomalie gilt für Wasser überall."],
					["Weil im See gar kein Eis entsteht.", "Im Winter bildet sich an der Seeoberfläche sehr wohl eine Eisschicht."],
				],
				"Im tiefen See ist nach oben Platz für die Eisschicht und unten bleibt 4 °C-Wasser – eine kleine geschlossene Flasche friert komplett durch.",
			),
		],
		jobs: [
			"Erkläre, warum Eis schwimmt, und beschreibe die mögliche Temperaturschichtung eines tiefen Sees im Winter.",
			"Extra: Eine vollständig gefüllte, geschlossene Wasserflasche wird eingefroren und verformt sich. Erkläre den Zusammenhang und nenne eine Grenze des Vergleichs mit einem See.",
		],
		starts: [
			"Eis schwimmt auf flüssigem Wasser, weil …",
			"In einem tiefen Wintersee liegt oben … und unten …",
		],
		topic: "Dichteanomalie, schwimmendes Eis und Wintersee",
		note: "Größte Dichte bei ≈ 4 °C · Eis braucht mehr Volumen.",
	},
	{
		id: "c6-molekuele",
		picture: moleculesScene,
		finalLook: "0",
		hook: "Schau dir H₂O, 2 H₂O, H₂ und O₂ als Kugelmodelle an – zähle jedes Atom!",
		found:
			"Ein *Element* hat nur eine Atomsorte (wie H₂ oder O₂); eine *Verbindung* wie H₂O enthält verschiedene Atomsorten!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "H₂O",
					say: "Ein Wassermolekül: 2 H-Atome + 1 O-Atom → verschiedene Atomsorten = Verbindung!",
				},
				{
					text: "2 H₂O",
					say: "Zwei Wassermoleküle enthalten zusammen 4 H-Atome und 2 O-Atome.",
				},
				{
					text: "H₂",
					say: "Wasserstoffmolekül: 2 H-Atome – nur eine Atomsorte = Element!",
				},
				{
					text: "O₂",
					say: "Sauerstoffmolekül: 2 O-Atome – ebenfalls nur eine Atomsorte = Element!",
				},
			],
		},
		pieces: [
			{
				title: "Die Formel H₂O lesen",
				text: "Ein *Wassermolekül* hat die Formel *H₂O*: Die tiefgestellte 2 gehört zum H davor – also *zwei Wasserstoffatome* und *ein Sauerstoffatom*. Vorangestellte Zahlen zählen Moleküle: *2 H₂O* sind *vier H-Atome* und *zwei O-Atome*.",
				look: "1",
				chips: [
					[
						c("cold", "H₂O", "2 H + 1 O"),
						c("safe", "2 H₂O", "4 H + 2 O"),
					],
				],
			},
			{
				title: "Element und Verbindung sauber trennen",
				text: "Ein *Element* besteht aus *nur einer Atomsorte* – auch wenn ein Molekül zwei gleiche Atome hat (wie *H₂* oder *O₂*). Eine *Verbindung* besteht aus *mehreren verschiedenen Atomsorten* (wie *H₂O*).",
				look: "3",
				chips: [
					[
						c("safe", "H₂ und O₂", "Element (1 Sorte)"),
						c("cold", "H₂O", "Verbindung (2 Sorten)"),
					],
				],
			},
			{
				title: "Verbindung ist kein bloßes Gasgemisch",
				text: "Wasser (H₂O) ist eine *Verbindung* mit ganz eigenen Eigenschaften – kein einfaches Gemisch aus Wasserstoff- und Sauerstoffgas! Durch bloßes Erwärmen trennen sich die Atome nicht.",
				look: "0",
				chips: [
					[
						c("tool", "Erwärmen", "H₂O bleibt H₂O"),
						c("heat", "Modellfarbe", "nur Vereinbarung"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Element, Verbindung oder Modellkennzeichnung?",
				"Ordne jedes Kärtchen dem richtigen Feld zu.",
				[
					["el", "Element", "safe"],
					["verb", "Verbindung", "cold"],
					["mod", "Modellkennzeichnung", "tool"],
				],
				[
					["H₂ besteht nur aus Wasserstoffatomen.", "el", "Nur eine Atomsorte → Element."],
					["O₂ besteht aus zwei Sauerstoffatomen.", "el", "Zwei gleiche Atome bleiben eine einzige Atomsorte → Element!"],
					["H₂O vereint Wasserstoff- und Sauerstoffatome.", "verb", "Zwei verschiedene Atomsorten → Verbindung."],
					["O-Atome werden im Modell oft rot gezeichnet.", "mod", "Die Kugel-Farbe ist eine vereinbarte Modellkennzeichnung."],
				],
				"Element, Verbindung und Modell sauber unterschieden!",
			),
			mixer(
				"Atome sicher zählen",
				"Lies die Formeln genau ab und ergänze die Sätze.",
				["0", "1", "2", "3"],
				[
					[
						"Ein Molekül H₂O besteht aus ",
						[
							["zwei H-Atomen und einem O-Atom.", "", true],
							["einem H-Atom und zwei O-Atomen.", "Die tiefgestellte 2 steht hinter dem H, nicht hinter dem O."],
							["zwei Wasser-Atomen.", "Wasser ist eine Verbindung aus H- und O-Atomen, kein eigenes Atom."],
						],
					],
					[
						"In 2 H₂O zählst du zusammen ",
						[
							["vier H-Atome und zwei O-Atome.", "", true],
							["zwei H-Atome und zwei O-Atome.", "Verdopple jedes Atom im Molekül: 2 · 2 = 4 H und 2 · 1 = 2 O."],
							["drei H-Atome und zwei O-Atome.", "Zwei Moleküle H₂O haben 2 + 2 = 4 H-Atome."],
						],
					],
					[
						"O₂ gehört zum Element Sauerstoff, weil ",
						[
							["nur eine einzige Atomsorte vorkommt.", "", true],
							["es genau zwei Atome enthält.", "Die Zahl der Atome entscheidet nicht – sondern wie viele Atomsorten es sind."],
							["Sauerstoffatome im Modell rot sind.", "Farben im Modell bestimmen nicht, ob etwas ein Element ist."],
						],
					],
				],
				"Alle Formeln sitzen perfekt!",
			),
			talk(
				"Wasser einfach aufkochen?",
				"Ben behauptet, Wasser sei nur eine Mischung aus zwei Gasen, die beim Kochen getrennt werden.",
				"ben",
				"nele",
				[
					[
						"Wasser ist doch bloß ein Gemisch aus H₂- und O₂-Gas – beim Kochen trennen sich die beiden Gase!",
						[
							["Nein! Wasser ist eine Verbindung (H₂O). Beim Kochen entsteht Wasserdampf – es bleibt H₂O.", "", true],
							["Stimmt, beim Kochen steigen oben reiner Wasserstoff und Sauerstoff auf.", "Beim Kochen verdampft H₂O nur – es findet keine Wasserzerlegung statt."],
							["Ja, denn H₂O hat mehr als ein Atom und ist darum ein Gemisch.", "Chemisch verbundene verschiedene Atome bilden eine Verbindung, kein Gemisch."],
						],
					],
					[
						"Und warum ist O₂ dann ein Element, obwohl es zwei Atome hat?",
						[
							["Weil beide Atome zur selben Atomsorte Sauerstoff gehören.", "", true],
							["Weil Sauerstoff bei Raumtemperatur unsichtbar ist.", "Entscheidend ist allein, dass nur eine Atomsorte vorkommt."],
							["Weil alle Gase automatisch Elemente sind.", "Es gibt auch gasförmige Verbindungen wie Wasserdampf (H₂O) oder CO₂."],
						],
					],
				],
				"Aha – Zahl der Atomsorten zählt, nicht einfach die Zahl der Kugeln!",
				"Fachlich top erklärt!",
			),
		],
		tip: "Zähle nicht nur die Zahl der Kugeln – prüfe, wie viele verschiedene *Atomsorten* vorkommen!",
		slips: [
			"Zwei Atome reichen nicht für eine Verbindung: Wenn beide dieselbe Sorte sind, liegt ein Element vor.",
			"Zwei Sauerstoffatome sind zwei Stück derselben Atomsorte – nicht zwei verschiedene Sorten.",
		],
		practice: [
			choice(
				"p1",
				"Woraus besteht ein einzelnes Wassermolekül (H₂O)?",
				"Zwei Wasserstoffatomen und einem Sauerstoffatom.",
				[
					["Einem Wasserstoffatom und zwei Sauerstoffatomen.", "Die tiefgestellte 2 steht hinter H, nicht hinter O."],
					["Zwei gleichen Wasseratomen.", "Wasser ist eine Verbindung aus H- und O-Atomen."],
				],
				"*H₂O* steht für *zwei H-Atome* und *ein O-Atom*.",
				"Lies Buchstabe und tiefgestellte Zahl in H₂O von links nach rechts.",
			),
			type(
				"p2",
				"Wie viele Wasserstoffatome (H) stecken zusammen in zwei Wassermolekülen (2 H₂O)?",
				["4", "4 H", "4 H-Atome", "vier"],
				"Ein H₂O hat 2 H-Atome, also haben *2 H₂O* genau 2 · 2 = *4 Wasserstoffatome* (und 2 Sauerstoffatome).",
				"Verdopple die Zahl der H-Atome aus einem einzelnen H₂O-Molekül.",
			),
			choice(
				"p3",
				"Was unterscheidet ein Element von einer Verbindung?",
				"Ein Element hat eine Atomsorte, eine Verbindung mehrere.",
				[
					["Ein Element enthält immer nur ein einzelnes Atom.", "Auch H₂ und O₂ sind Elemente – mit je zwei Atomen derselben Sorte."],
					["Verbindungen sind immer flüssig, Elemente immer fest.", "Den Unterschied bestimmen die Atomsorten, nicht der Aggregatzustand."],
				],
				"Ein *Element* enthält *eine Atomsorte*, eine *Verbindung* mehrere verschiedene Atomsorten.",
				"Vergleiche H₂ und O₂ mit H₂O: Was ist jeweils gleich oder verschieden?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Wie viele Atome enthält die Formel 3 H₂O insgesamt (alle H- und O-Atome zusammengezählt)?",
				["9", "9 Atome", "neun"],
				"Ein H₂O hat 3 Atome (2 H + 1 O). Drei Wassermoleküle (3 H₂O) enthalten 3 · 3 = *9 Atome* (6 H + 3 O).",
				"Zähle zuerst alle Atome in einem H₂O (2 + 1) und multipliziere dann mit 3.",
			),
			bonusChoice(
				"b2",
				"Die Formel CO₂ beschreibt Kohlenstoffdioxid (1 C-Atom und 2 O-Atome). Ist CO₂ ein Element oder eine Verbindung?",
				"Eine Verbindung (zwei Atomsorten: C und O).",
				[
					["Ein Element, weil CO₂ bei Zimmertemperatur ein Gas ist.", "Auch Verbindungen können gasförmig sein – entscheidend sind die Atomsorten."],
					["Ein bloßes Gemisch aus drei ungebundenen Luft-Gasen.", "Die Atome sind fest zu Molekülen verbunden: Das ist eine chemische Verbindung."],
				],
				"Weil Kohlenstoff (C) und Sauerstoff (O) zwei verschiedene Atomsorten sind, ist *CO₂* eine *Verbindung*.",
			),
		],
		jobs: [
			"Lies die Formeln H₂O, H₂ und O₂: Nenne jeweils die Atome pro Molekül und ordne Element oder Verbindung zu.",
			"Extra: Jemand sagt: „Wasser ist ein Gemisch aus Wasserstoff- und Sauerstoffgas. Beim Erwärmen trennen sich diese Gase einfach.“ Prüfe beide Teile der Behauptung.",
		],
		starts: [
			"H₂O besteht aus … und ist eine …",
			"H₂ und O₂ bestehen jeweils aus … und sind …",
		],
		topic: "Atome zählen: H₂O, H₂, O₂, Element und Verbindung",
		note: "Element = eine Atomsorte · Verbindung = verschiedene Sorten.",
	},
	{
		id: "c6-wasserzerlegung",
		picture: electrolysisScene,
		finalLook: "3",
		hook: "Schalte den Strom ein und verfolge die Wasserzerlegung bis zu den einzelnen Atomen!",
		found:
			"Bei der *Elektrolyse* entstehen mit *elektrischer Energie* zwei neue Stoffe im Verhältnis *2 : 1* – alle Atome bleiben erhalten!",
		explore: {
			kind: "beats",
			calls: [
				"Strom einschalten",
				"Gasvolumen ablesen",
				"Atome zählen",
			],
			captions: [
				"Ohne Strom bleibt Wasser einfach flüssiges Wasser.",
				"Mit elektrischer Energie steigen an beiden Elektroden Gasblasen auf!",
				"Es entsteht doppelt so viel Wasserstoff wie Sauerstoff: 20 ml H₂ : 10 ml O₂ = 2 : 1!",
				"Atomerhaltung: Aus 2 H₂O entstehen 2 H₂ + O₂ – vorher und nachher 4 H- und 2 O-Atome!",
			],
		},
		pieces: [
			{
				title: "Stoffumwandlung braucht elektrische Energie",
				text: "Die *Elektrolyse* (Wasserzerlegung) ist eine *chemische Stoffumwandlung*. Mit *elektrischer Energie* entstehen aus Wasser zwei ganz neue Stoffe: *Wasserstoff* (H₂) und *Sauerstoff* (O₂).",
				look: "1",
				chips: [
					[
						c("heat", "elektrische Energie", "nötig"),
						c("safe", "Wasser → H₂ + O₂", "neue Stoffe"),
					],
				],
			},
			{
				title: "Das Gasvolumenverhältnis 2 : 1",
				text: "Bei gleichen Bedingungen entsteht immer *doppelt so viel Wasserstoff wie Sauerstoff*: *Wasserstoff : Sauerstoff = 2 : 1* (zum Beispiel 20 ml H₂ und 10 ml O₂). Allein das Volumen ersetzt aber keinen Gasnachweis!",
				look: "2",
				chips: [
					[
						c("heat", "Wasserstoff : Sauerstoff", "2 : 1"),
						c("cold", "Beispiel", "20 ml H₂ : 10 ml O₂"),
					],
				],
			},
			{
				title: "Verdampfen ≠ Elektrolyse · Atome bleiben erhalten",
				text: "Beim *Verdampfen* bleibt Wasser einfach gasförmiges Wasser (H₂O). Bei der *Elektrolyse* ordnen sich die Atome neu zu *2 H₂ + O₂*. Es entstehen *keine neuen Atome*: 4 H und 2 O bleiben erhalten!",
				look: "3",
				chips: [
					[
						c("cold", "Verdampfen", "H₂O bleibt H₂O"),
						c("safe", "Elektrolyse", "4 H & 2 O bleiben erhalten"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Zustandswechsel oder chemische Stoffumwandlung?",
				"Ordne jedes Beispiel genau ein.",
				[
					["zust", "Zustandswechsel", "cold"],
					["chem", "Chemische Stoffumwandlung", "heat"],
				],
				[
					["Wasser kocht im Topf und wird zu unsichtbarem Wasserdampf.", "zust", "Hier bleibt H₂O einfach H₂O – ein Zustandswechsel."],
					["Im Gefrierfach wird Wasser zu einem festen Eiswürfel.", "zust", "Eis besteht weiter aus H₂O-Molekülen."],
					["Mit elektrischem Strom entstehen aus Wasser Wasserstoff und Sauerstoff.", "chem", "Hier bilden sich neue Stoffe – eine chemische Stoffumwandlung."],
					["Zwei Wassermoleküle werden neu zu 2 H₂ und O₂ gruppiert.", "chem", "Die Atome bilden neue Molekülarten – chemische Stoffumwandlung."],
				],
				"Verdampfen und Elektrolyse klar auseinandergehalten!",
			),
			mixer(
				"Elektrolyse-Protokoll",
				"Wähle je Zeile die richtige Angabe.",
				["0", "1", "2", "3"],
				[
					[
						"Die Wasserzerlegung braucht ",
						[
							["elektrische Energie.", "", true],
							["einen Kaffeefilter.", "Ein Filter trennt keine chemisch gebundenen Atome."],
							["bloßes Abkühlen.", "Beim Abkühlen entsteht Eis, aber kein Wasserstoff."],
						],
					],
					[
						"Zu 14 ml Sauerstoff passen ",
						[
							["28 ml Wasserstoff.", "", true],
							["7 ml Wasserstoff.", "Wasserstoff hat das doppelte Volumen von Sauerstoff, nicht das halbe."],
							["14 ml Wasserstoff.", "Das Verhältnis beträgt 2 : 1, nicht 1 : 1."],
						],
					],
					[
						"Bei 2 H₂O → 2 H₂ + O₂ gilt: ",
						[
							["4 H und 2 O bleiben erhalten.", "", true],
							["neue O-Atome entstehen.", "Atome werden bei chemischen Reaktionen nicht neu erzeugt."],
							["O-Atome verschwinden.", "Alle Atome bleiben erhalten und bilden nur neue Moleküle."],
						],
					],
				],
				"Alles stimmt bis aufs letzte Atom!",
			),
			talk(
				"30 ml Gas = sicher H₂?",
				"Mila liest 30 ml und 15 ml ab und folgert zu schnell.",
				"mila",
				"tarek",
				[
					[
						"30 ml zu 15 ml beweist doch sicher Wasserstoff – und es wurden neue Atome erzeugt!",
						[
							["2 : 1 ist ein Hinweis, Beweis ist erst der Gasnachweis – und neue Atome entstehen nie!", "", true],
							["Ja, doppelt so viel Gas heißt neue Atome aus dem Strom.", "Elektrische Energie ordnet vorhandene Atome neu; sie erzeugt keine neuen Atome."],
							["Nein, das größere Volumen ist immer Sauerstoff.", "Im Verhältnis 2 : 1 gehört das größere Volumen zum Wasserstoff."],
						],
					],
					[
						"Woher kamen dann alle H- und O-Atome in den beiden Rohren?",
						[
							["Aus den zerlegten Wassermolekülen H₂O.", "", true],
							["Aus der Raumluft neben dem Rohr.", "Die Gase entstehen direkt aus dem zerlegten Wasser."],
							["Aus der Batterie als kleine Metallkugeln.", "Die Batterie liefert Energie, keine Wasserstoff- und Sauerstoffatome."],
						],
					],
				],
				"Verstanden: Hinweis prüfen, Atome bleiben erhalten!",
				"Super geklärt!",
			),
		],
		tip: "Wasserstoff entsteht im Verhältnis 2 : 1 zu Sauerstoff – welches Gas hat das größere Volumen?",
		slips: [
			"20 ml zu 20 ml wäre 1 : 1 – bei der Wasserzerlegung ist das Wasserstoffvolumen aber doppelt so groß wie das Sauerstoffvolumen.",
			"40 ml Sauerstoff wäre doppelt so viel wie Wasserstoff – es ist genau umgekehrt: Wasserstoff hat das größere Volumen!",
		],
		practice: [
			choice(
				"p1",
				"Welche Energieform treibt die Elektrolyse von Wasser an?",
				"Elektrische Energie.",
				[
					["Nur die Lageenergie eines hohen Tisches im Chemieraum.", "Für die Wasserzerlegung wird elektrischer Strom benötigt."],
					["Reine Kälte aus einem Eiswürfelbecher.", "Kälte gefriert Wasser nur zu Eis."],
				],
				"Die Wasserzerlegung erfolgt durch *elektrische Energie*.",
				"Überlege: Welche Energiequelle spaltet Wasser bei der Elektrolyse in zwei neue Gase?",
			),
			type(
				"p2",
				"Bei einer Wasserzerlegung entstehen unter gleichen Bedingungen 12 ml Sauerstoff. Wie viele Milliliter Wasserstoff passen dazu?",
				["24", "24 ml", "24 Milliliter"],
				"Das Volumenverhältnis Wasserstoff : Sauerstoff ist *2 : 1*. Zu 12 ml Sauerstoff passen 2 · 12 ml = *24 ml* Wasserstoff.",
				"Wasserstoff hat das doppelte Volumen des Sauerstoffs.",
			),
			choice(
				"p3",
				"Worin liegt der Kernunterschied zwischen Verdampfen und Elektrolyse von Wasser?",
				"Beim Verdampfen bleibt es Wasser; die Elektrolyse bildet Wasserstoff und Sauerstoff.",
				[
					["Beim Verdampfen entstehen Wasserstoff und Sauerstoff, während die Elektrolyse nur Eis macht.", "Es ist genau umgekehrt: Nur die Elektrolyse bildet neue Stoffe."],
					["Beide Vorgänge sind identisch, man benutzt nur verschiedene Namen dafür.", "Verdampfen ist ein Zustandswechsel, Elektrolyse eine chemische Stoffumwandlung."],
				],
				"*Verdampfen* ändert nur den Zustand von H₂O; *Elektrolyse* erzeugt die neuen Stoffe H₂ und O₂.",
				"Bleibt H₂O beim Kochen im Topf noch H₂O?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Bei der Elektrolyse entstehen insgesamt 45 ml Gas (Wasserstoff und Sauerstoff zusammen, bei gleichen Bedingungen). Wie viele Milliliter davon sind Wasserstoff?",
				["30", "30 ml", "30 Milliliter"],
				"Im Verhältnis *2 : 1* gibt es 3 gleich große Teile: 45 ml : 3 = 15 ml Sauerstoff und 2 · 15 ml = *30 ml* Wasserstoff.",
				"Teile 45 ml in 3 gleiche Teile (2 Teile Wasserstoff + 1 Teil Sauerstoff).",
			),
			bonusChoice(
				"b2",
				"Ein Schüler schreibt: „2 H₂O → H₂ + O₂“. Warum stimmt diese Gleichung nicht?",
				"Rechts fehlen zwei H-Atome (richtig: 2 H₂ + O₂).",
				[
					["Weil rechts eigentlich gar kein Sauerstoff entstehen darf.", "O₂ entsteht sehr wohl – aber die Zahl der H-Atome muss stimmen."],
					["Weil links genau doppelt so viele O-Atome wie H-Atome stehen.", "In 2 H₂O stehen 4 H-Atome und 2 O-Atome."],
				],
				"Atome bleiben erhalten: Links stehen *4 H und 2 O*, darum braucht es rechts *2 H₂ + O₂* (ebenfalls 4 H und 2 O).",
			),
		],
		jobs: [
			"Erkläre die Wasserzerlegung mit zwei Wassermolekülen: Zähle die Atome vorher und nachher und deute das Gasvolumenverhältnis 2 : 1.",
			"Extra: Ein Versuch zeigt 30 ml eines Gases und 15 ml des anderen. Eine Schülerin behauptet, das größere Volumen allein beweise Wasserstoff und dabei seien neue Atome entstanden. Beurteile beide Aussagen.",
		],
		starts: [
			"Aus zwei Wassermolekülen (2 H₂O) entstehen …",
			"Vorher und nachher zählt man genau …",
			"Das Gasvolumenverhältnis 2 : 1 bedeutet …",
		],
		topic: "Elektrolyse: 2 : 1, neue Stoffe und Atomerhaltung",
		note: "Elektrische Energie · H₂ : O₂ = 2 : 1 · Atome bleiben erhalten.",
	},
	{
		id: "c6-gasnachweise",
		picture: gasesScene,
		finalLook: "2",
		hook: "Wasserstoff und Sauerstoff sind beide farblos. Wie weist man sie im Unterricht sicher nach? Tippe die Proben an!",
		found:
			"*Knallgasprobe* → Wasserstoff (brennbar); *Glimmspanprobe* → Sauerstoff (unterstützt Verbrennung, brennt nicht selbst)!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Knallgasprobe",
					say: "Mit Schutz und Lehrkraft: Ein deutliches „Plopp“ zeigt brennbaren Wasserstoff (H₂)!",
				},
				{
					text: "Glimmspanprobe",
					say: "Der glimmende Holzspan flammt wieder auf – das zeigt Sauerstoff (O₂)!",
				},
				{
					text: "Farblos & Span aus",
					say: "Vorsicht! Wenn der Span erlischt, beweist das noch lange keinen Wasserstoff!",
				},
			],
		},
		pieces: [
			{
				title: "Wasserstoff: Knallgasprobe",
				text: "*Wasserstoff* ist selbst *brennbar*. Im Unterricht mit Lehrkraft weist ihn eine fachgerecht durchgeführte *positive Knallgasprobe* (charakteristisches „Plopp“ / Verpuffung) nach.",
				look: "1",
				chips: [
					[
						c("heat", "Wasserstoff (H₂)", "brennt selbst"),
						c("tool", "Knallgasprobe", "Nachweis"),
					],
				],
			},
			{
				title: "Sauerstoff: Glimmspanprobe",
				text: "*Sauerstoff* brennt *nicht selbst*, sondern *unterstützt die Verbrennung*. Hält man im Unterricht einen glimmenden Holzspan hinein, *flammt er wieder auf* (positive *Glimmspanprobe*).",
				look: "2",
				chips: [
					[
						c("safe", "Sauerstoff (O₂)", "fördert Brand, brennt nicht selbst"),
						c("tool", "Glimmspanprobe", "flammt auf"),
					],
				],
			},
			{
				title: "Sicherheit und saubere Belege",
				text: "Gasproben gehören *nur unter Anleitung der Lehrkraft* in den Unterricht – nie als Heimversuch! Außerdem gilt: „Farblos“ oder „Span geht aus“ ist *kein eindeutiger Nachweis* für Wasserstoff.",
				look: "3",
				chips: [
					[
						c("heat", "nur mit Lehrkraft", "Schutzbrille"),
						c("matter", "Span geht aus", "kein H₂-Beweis!"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Wasserstoff, Sauerstoff oder kein Beweis?",
				"Ordne jeden Befund sauber zu.",
				[
					["h2", "Wasserstoff", "heat"],
					["o2", "Sauerstoff", "safe"],
					["no", "Kein eindeutiger Nachweis", "matter"],
				],
				[
					["Die fachgerechte Knallgasprobe fällt positiv aus.", "h2", "Die Knallgasprobe weist brennbaren Wasserstoff nach."],
					["Ein glimmender Holzspan flammt im Gas deutlich wieder auf.", "o2", "Das Wiederaufflammen zeigt brandfördernden Sauerstoff."],
					["Das Gas im Rohr ist farblos und geruchlos.", "no", "Viele Gase (Luft, H₂, O₂, CO₂) sind farblos – das reicht nicht."],
					["Ein brennender Holzspan geht im Rohr sofort aus.", "no", "Das zeigt höchstens, dass das Gas den Brand nicht fördert – es beweist kein H₂."],
				],
				"Alle Gasbefunde treffsicher eingeordnet!",
			),
			mixer(
				"Eigenschaften sauber trennen",
				"Ergänze den Merkzettel ohne Verwechslung.",
				["0", "1", "2", "3"],
				[
					[
						"Wasserstoff ist ",
						[
							["selbst brennbar.", "", true],
							["ein Gas, das gar nicht brennt.", "Im Gegenteil: Wasserstoff brennt selbst (Knallgasprobe)."],
							["an seiner leuchtend blauen Farbe erkennbar.", "Wasserstoff ist farblos."],
						],
					],
					[
						"Sauerstoff ",
						[
							["unterstützt Verbrennungen, brennt aber nicht selbst.", "", true],
							["brennt selbst mit lautem Knall wie Wasserstoff.", "Sauerstoff brennt nicht selbst – er fördert nur die Verbrennung anderer Stoffe."],
							["löscht jeden glimmenden Holzspan sofort.", "Ein Glimmspan flammt in Sauerstoff gerade wieder auf!"],
						],
					],
					[
						"Gasnachweise werden ",
						[
							["nur fachgerecht im Unterricht mit Lehrkraft durchgeführt.", "", true],
							["zu Hause mit einem Feuerzeug ausprobiert.", "Nie daheim! Knallgas kann gefährlich verpuffen."],
							["einfach durch das Ablesen der Gasfarbe ersetzt.", "Beide Gase sind farblos."],
						],
					],
				],
				"Perfekt unterschieden!",
			),
			talk(
				"Schwaches Protokoll prüfen",
				"Jonas hat notiert: „Das Gas war farblos, der Span ging aus, also war es Wasserstoff.“",
				"jonas",
				"nele",
				[
					[
						"In meinem Protokoll steht: farblos, Span ging aus – dann muss es doch Wasserstoff sein!",
						[
							["Nein, das beweist keinen Wasserstoff! Auch Kohlenstoffdioxid oder Stickstoff löschen einen Span.", "", true],
							["Ja, jedes farblose Gas, das keinen Span entzündet, ist Wasserstoff.", "Farblosigkeit und Erlöschen passen auf mehrere verschiedene Gase."],
							["Dann war es sicher Sauerstoff.", "In Sauerstoff flammt ein glimmender Span gerade wieder auf."],
						],
					],
					[
						"Welcher Beleg fehlt mir im Protokoll für Wasserstoff?",
						[
							["Eine fachgerecht durchgeführte positive Knallgasprobe im Unterricht.", "", true],
							["Ein Foto vom farblosen Reagenzglas.", "Auf einem Foto sehen farblose Gase alle gleich aus."],
							["Eine Geschmacksprobe am Reagenzglas.", "Im Labor wird niemals gekostet!"],
						],
					],
				],
				"Stimmt – erst der passende Nachweis macht den Schluss sicher!",
				"Fachlich sauber geprüft!",
			),
		],
		tip: "Welches Gas unterstützt das Brennen, ohne selbst zu brennen?",
		slips: [
			"Die Glimmspanprobe weist Sauerstoff nach – Wasserstoff weist man mit der Knallgasprobe nach.",
			"Kohlenstoffdioxid erstickt Flammen eher, statt einen glimmenden Span wieder aufflammen zu lassen!",
		],
		practice: [
			choice(
				"p1",
				"Mit welchem Nachweis erkennt man Wasserstoff im Unterricht sicher?",
				"Mit einer fachgerechten Knallgasprobe.",
				[
					["Durch Betrachten der Gasfarbe.", "Wasserstoff ist farblos."],
					["Mit einer positiven Glimmspanprobe.", "Die Glimmspanprobe weist Sauerstoff nach, nicht Wasserstoff."],
				],
				"Wasserstoff weist eine fachgerecht durchgeführte *Knallgasprobe* nach.",
				"Welches Gas brennt selbst mit einem kleinen „Plopp“?",
			),
			choice(
				"p2",
				"Wie unterscheiden sich Wasserstoff und Sauerstoff beim Verbrennen?",
				"Wasserstoff brennt selbst; Sauerstoff unterstützt die Verbrennung und brennt nicht selbst.",
				[
					["Sauerstoff brennt mit blauer Flamme, während Wasserstoff jedes Feuer löscht.", "Genau andersherum: Wasserstoff ist brennbar, Sauerstoff unterstützt Verbrennungen."],
					["Keines der beiden Gase hat etwas mit Verbrennung zu tun.", "Beide spielen zentrale, aber unterschiedliche Rollen bei Verbrennungen."],
				],
				"*Wasserstoff* ist brennbar; *Sauerstoff* unterhält die Verbrennung, brennt aber selbst nicht.",
				"Trenne sauber: „brennt selbst“ vs. „fördert das Brennen“.",
			),
			tap(
				"p3",
				"Tippe beide Regeln an, die beim Umgang mit Gasproben im Unterricht gelten.",
				[
					"Nur unter Anleitung der Lehrkraft durchführen",
					"Farblosigkeit allein reicht nie als Gasbeweis",
					"Knallgasproben allein daheim in der Küche testen",
					"Am Reagenzglas die Gasfarbe mit einer Lupe messen",
				],
				[0, 1],
				"Gasnachweise gehören *nur unter Anleitung der Lehrkraft* in den Unterricht, und *Farblosigkeit* beweist noch kein bestimmtes Gas.",
				"Wähle die echte Sicherheitsregel und die saubere Nachweisregel aus.",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"In einem geschlossenen Reagenzglas ist ein farbloses Gas. Der glimmende Holzspan erlischt sofort. Was darfst du sicher folgern?",
				"Es ist kein reiner Sauerstoff – welches andere Gas es genau ist, bleibt noch offen.",
				[
					["Es handelt sich eindeutig um reinen Wasserstoff aus der Elektrolyse.", "Erlöschen weist Wasserstoff nicht nach; dafür braucht es die Knallgasprobe."],
					["Das Glas ist garantiert komplett luftleer.", "Auch Gase wie CO₂ oder Stickstoff lassen den Glimmspan ausgehen."],
				],
				"Ein erlöschender Span schließt reinen Sauerstoff aus, beweist aber noch kein bestimmtes anderes Gas.",
			),
			bonusChoice(
				"b2",
				"Warum darf eine Sauerstoffflasche im Krankenhaus nie in der Nähe offener Flammen stehen, obwohl Sauerstoff selbst nicht brennt?",
				"Sauerstoff facht Brände anderer Stoffe stark an.",
				[
					["Weil Sauerstoffflaschen sich ab 30 °C von selbst in Wasserstoff verwandeln.", "Sauerstoff bleibt Sauerstoff und verwandelt sich nicht einfach in Wasserstoff."],
					["Weil Sauerstoff schwerer brennt als Holz, aber explodiert, sobald Licht darauf fällt.", "Sauerstoff brennt nicht selbst – die Gefahr entsteht durch stark beschleunigte Brände."],
				],
				"Auch wenn Sauerstoff *nicht selbst brennt*, unterstützt er jede Verbrennung anderer Stoffe enorm.",
			),
		],
		jobs: [
			"Ordne Wasserstoff und Sauerstoff jeweils einen Nachweis und eine Verbrennungseigenschaft zu und nenne die Bedingung für diese Proben.",
			"Extra: In einem Protokoll steht nur: „Das Gas war farblos; ein Holzspan ging aus; also war es Wasserstoff.“ Beurteile den Schluss und sage, welche Art von Beleg fehlt.",
		],
		starts: [
			"Wasserstoff erkennt man an …, denn es …",
			"Sauerstoff erkennt man an …, denn es …",
			"Beide Proben führt man nur … durch.",
		],
		topic: "Knallgasprobe, Glimmspanprobe und Brennbarkeit",
		note: "H₂: Knallgasprobe (brennt) · O₂: Glimmspan (fördert Brand).",
	},
	{
		id: "c6-wasserkraft",
		picture: hydroScene,
		finalLook: "3",
		hook: "Verfolge die Energie im Wasserkraftwerk von ganz oben am Stausee bis zur Stromleitung!",
		found:
			"*Lageenergie* → *Bewegungsenergie* → *Turbine* → *Generator* (elektrische Energie) – aber erneuerbar heißt nicht folgenlos!",
		explore: {
			kind: "beats",
			calls: [
				"Wasser strömen lassen",
				"Turbine drehen",
				"Generator antreiben",
			],
			captions: [
				"Oben im Stausee besitzt das Wasser Lageenergie.",
				"Im Fallrohr wird daraus Bewegungsenergie des strömenden Wassers.",
				"Das Wasser treibt die Turbine an (mechanische Energie).",
				"Der Generator wandelt mechanische in elektrische Energie – aber Wehre greifen in den Fluss ein!",
			],
		},
		pieces: [
			{
				title: "Vier Schritte der Energieumwandlung",
				text: "Im Wasserkraftwerk wird Energie nicht erzeugt, sondern *umgewandelt*: *Lageenergie* im Stausee → *Bewegungsenergie* des strömenden Wassers → *mechanische Energie* der *Turbine* → *elektrische Energie* im *Generator*.",
				look: "2",
				chips: [
					[
						c("cold", "Lage → Bewegung", "Wasser"),
						c("tool", "Turbine → Generator", "mechanisch → elektrisch"),
					],
				],
			},
			{
				title: "Turbine und Generator klar unterscheiden",
				text: "Die *Turbine* wird vom fließenden Wasser angetrieben und gibt *mechanische Energie* weiter. Erst der *Generator* wandelt diese mechanische Energie in *elektrische Energie* um.",
				look: "3",
				chips: [
					[
						c("matter", "Turbine", "dreht sich im Wasser"),
						c("safe", "Generator", "mechanisch → elektrisch"),
					],
				],
			},
			{
				title: "Erneuerbar heißt nicht folgenlos",
				text: "Wasserkraft nutzt eine *erneuerbare Energiequelle*. Trotzdem können *Wehre* und *veränderte Abflüsse* Lebensräume verändern und *Fischwanderungen* behindern – daher sind Abwägung und z. B. Fischtreppen wichtig.",
				look: "3",
				chips: [
					[
						c("safe", "erneuerbar", "nutzt Wasserkreislauf"),
						c("heat", "Umweltfolge", "Wehre & Fischwanderung"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Energiekette ordnen",
				"Bringe die vier Stationen im Wasserkraftwerk in die richtige Reihenfolge.",
				[
					["s1", "1. Stausee", "cold"],
					["s2", "2. Fallrohr", "safe"],
					["s3", "3. Turbine", "matter"],
					["s4", "4. Generator", "tool"],
				],
				[
					["Lageenergie des hoch gestauten Wassers", "s1", "Ganz oben im Stausee startet die Kette mit Lageenergie."],
					["Bewegungsenergie des hinabstürzenden Wassers", "s2", "Im Fallrohr wird aus Lageenergie Bewegungsenergie."],
					["Mechanische Drehbewegung des Schaufelrads", "s3", "Das strömende Wasser treibt die Turbine an."],
					["Elektrische Energie für das Stromnetz", "s4", "Ganz am Ende wandelt der Generator mechanische in elektrische Energie um."],
				],
				"Die Energiekette steht lückenlos!",
			),
			place(
				"boxes",
				"Energieumwandlung oder Umweltfolge?",
				"Ordne die vier Punkte sauber zu.",
				[
					["en", "Energieumwandlung", "cold"],
					["um", "Umweltfolge", "heat"],
				],
				[
					["Die Turbine überträgt ihre Drehbewegung auf den Generator.", "en", "Das beschreibt die technische Energieübertragung."],
					["Der Generator wandelt mechanische in elektrische Energie um.", "en", "Das ist die zentrale Energieumwandlung im Generator."],
					["Ein hohes Wehr versperrt Wanderfischen den Weg flussaufwärts.", "um", "Das ist eine mögliche Folge für den Lebensraum Fluss."],
					["Unterhalb des Kraftwerks schwankt der Wasserstand stark.", "um", "Veränderte Abflüsse greifen direkt in Ufer-Lebensräume ein."],
				],
				"Technik und Ökologie sauber getrennt!",
			),
			talk(
				"Erneuerbar = ohne Folgen?",
				"Timo meint, bei Wasserkraft müsse man den Fluss überhaupt nicht untersuchen.",
				"timo",
				"nele",
				[
					[
						"Wasserkraft ist erneuerbar – also braucht man seine Folgen für den Fluss gar nicht erst zu prüfen!",
						[
							["Erneuerbar heißt nicht folgenlos: Wehre und Abflussänderungen betreffen Fische und Ufer.", "", true],
							["Stimmt, erneuerbare Energie greift niemals in einen Lebensraum ein.", "Auch erneuerbare Anlagen verändern ihren Standort und müssen geprüft werden."],
							["Dann sollte man lieber gar keinen Strom mehr nutzen.", "Es geht um sachliches Abwägen von Nutzen, Folgen und Schutzmaßnahmen."],
						],
					],
					[
						"Welche zwei Punkte helfen bei einer sachlichen Entscheidung am Fluss?",
						[
							["Stromnutzen abwägen gegen Fischwanderwege, Restwasser und Schutz des Lebensraums.", "", true],
							["Nur die Farbe der Staumauer und die Höhe der Strommasten.", "Wichtig sind Energieertrag einerseits und konkrete Folgen fürs Gewässer andererseits."],
							["Ob der Generator Energie aus dem Nichts herstellt.", "Ein Generator wandelt Energie nur um, er erzeugt sie nicht aus dem Nichts."],
						],
					],
				],
				"Klar! Erst beides prüfen, dann entscheiden.",
				"Stark abgewogen!",
			),
		],
		tip: "Überlege: Welche Energieform kommt von der Turbine herein, und welche liefert das Kraftwerk ins Netz?",
		slips: [
			"Elektrische in mechanische Energie wandelt ein Motor um – der Generator arbeitet genau umgekehrt!",
			"Das Wasser treibt zuerst die Turbine an; erst deren mechanische Drehung treibt den Generator.",
		],
		practice: [
			choice(
				"p1",
				"Wodurch gerät die Turbine in einem Fluss- oder Speicherkraftwerk in Drehbewegung?",
				"Fließendes Wasser aus dem Fallrohr treibt ihre Schaufeln an.",
				[
					["Elektrischer Strom aus der Leitung dreht sie rückwärts.", "Die Turbine wird vom strömenden Wasser angetrieben, nicht vom Stromnetz."],
					["Starke Sonnenwärme bläst trockene Luft durch die Staumauer.", "Im Wasserkraftwerk treibt strömendes Wasser die Turbine an."],
				],
				"Fließendes Wasser treibt die *Turbine* an; sie überträgt ihre Drehbewegung als *mechanische Energie* weiter.",
				"Überlege: Was treibt die Turbine im Wasserkraftwerk direkt an?",
			),
			choice(
				"p2",
				"Welche Aussage über Wasserkraft als erneuerbare Energiequelle stimmt?",
				"Sie ist erneuerbar, kann aber Lebensräume und Fischwanderungen beeinträchtigen.",
				[
					["Weil sie erneuerbar ist, hat sie keinerlei Auswirkung auf Fische oder Ufer.", "Wehre und veränderte Abflüsse können Lebensräume deutlich verändern."],
					["Sie heißt erneuerbar, weil der Generator neue Energie aus dem Nichts erschafft.", "Energie wird nur umgewandelt; erneuerbar bezieht sich auf den natürlichen Wasserkreislauf."],
				],
				"Erneuerbar bedeutet *nicht folgenlos* für Gewässer: Wehre und Abflüsse müssen fachkundig bewertet werden.",
				"Denke an Wehre, Restwasser und Fischwanderung.",
			),
			tap(
				"p3",
				"Tippe beide Energieformen an, die im Wasserkraftwerk noch VOR der Turbine auftreten.",
				[
					"Lageenergie im Stausee",
					"Bewegungsenergie im Fallrohr",
					"elektrische Energie in der Leitung",
					"Lichtenergie aus einer Glühlampe",
				],
				[0, 1],
				"Erst *Lageenergie*, dann *Bewegungsenergie* – erst danach folgen Turbine und elektrische Energie.",
				"Überlege: Welche Energieform hat hoch gestautes Wasser – und wohin wandelt sie sich beim Herabfallen?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Kraftwerk liegt an einem flachen Fluss mit geringer Fallhöhe, ein anderes unter einem hohen Bergstausee. Welcher Unterschied passt?",
				"Bei größerer Fallhöhe hat dieselbe Wassermenge deutlich mehr Lageenergie.",
				[
					["Im flachen Fluss arbeitet gar kein Generator, sondern nur ein Filter.", "Beide nutzen Turbine und Generator – nur die verfügbare Fallhöhe unterscheidet sich."],
					["Bei größerer Fallhöhe verliert Wasser seine Masse und liefert weniger Energie.", "Die Masse bleibt gleich; größere Höhe bedeutet mehr Lageenergie."],
				],
				"Mehr Fallhöhe bedeutet mehr *Lageenergie* pro Wassermenge – dadurch steht mehr Energie für Turbine und Generator bereit.",
			),
			bonusTap(
				"b2",
				"Eine Gemeinde plant ein kleines Flusskraftwerk. Tippe die zwei sachlichen Umweltschutz-Fragen an.",
				[
					"Können Fische über eine Fischtreppe das Wehr passieren?",
					"Wird das Wasser durch den Generator elektrisch aufgeladen?",
					"Bleibt genug Restwasser im natürlichen Flussbett erhalten?",
					"Entsteht im Generator neue Energie aus dem Nichts?",
				],
				[0, 2],
				"*Fischwanderungen* und ausreichendes *Restwasser* sind zentrale ökologische Fragen beim Ausbau von Wasserkraft.",
				"Welche zwei Fragen betreffen direkt den Lebensraum Fluss und seine Tiere?",
			),
		],
		jobs: [
			"Beschreibe den Energieweg im Wasserkraftwerk in vier Schritten und nenne einen möglichen Eingriff in den Lebensraum.",
			"Extra: Jemand sagt: „Ein Wasserkraftwerk ist erneuerbar, also braucht man seine Folgen für den Fluss nicht zu untersuchen.“ Beurteile die Aussage und nenne zwei Punkte für eine sachliche Entscheidung.",
		],
		starts: [
			"Die Energieumwandlung verläuft in vier Schritten: …",
			"Obwohl Wasserkraft erneuerbar ist, kann sie …",
		],
		topic: "Wasserkraftwerk: Energiekette und Folgen für Flüsse",
		note: "Lage → Bewegung → Turbine → Generator · Flussfolgen prüfen.",
	},
];
