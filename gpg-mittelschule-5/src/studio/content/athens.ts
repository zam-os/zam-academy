// Lernbereich 3: society in ancient Egypt, the assembly of Athens, our
// democracy and the legacy of the Greeks.
import { assembly, deciders, legacy, shards, society, twoKinds, work } from "../scenes/athens";
import type { StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mixer, place, spot, talk, tap, tune, type } from "./make";

const daily: StudioLesson = {
	id: "gpg5-aegypten-alltag",
	picture: work,
	explore: {
		kind: "finds",
		spots: [
			{ id: "bauer", x: 150, y: 290, r: 70, label: "Mensch mit Pflug und Rind", ask: "Mit Pflug und Rind:", answer: "ein *Bauer*. Die meisten Menschen waren Bauern." },
			{ id: "hand", x: 330, y: 300, r: 58, label: "Mensch an der Töpferscheibe", ask: "An der Töpferscheibe:", answer: "ein *Handwerker*. Er formt Krüge." },
			{ id: "schreiber", x: 480, y: 300, r: 60, label: "Mensch mit Papyrus am Speicher", ask: "Mit Papyrus am Speicher:", answer: "ein *Schreiber*. Er zählt die Säcke." },
			{ id: "priester", x: 690, y: 300, r: 62, label: "Mensch im Tempel", ask: "Im Tempel:", answer: "ein *Priester*. Er bringt den Göttern Opfer." },
		],
	},
	finalLook: "bauer hand schreiber priester",
	hook: "Wer arbeitet hier? Tippe die vier Menschen an!",
	found: "Viele Berufe, eine Schrift, ein Herrscher: Ägypten war eine *Hochkultur*.",
	pieces: [
		{
			title: "Was ist eine Hochkultur?",
			text: "Sechs Merkmale gehören dazu. Ägypten hatte sie alle.",
			chips: [
				[c("sun", "Staat mit Herrscher"), c("people", "Verwaltung mit Schrift"), c("plain", "Städte")],
				[c("earth", "große Bauwerke"), c("law", "gemeinsame Religion"), c("land", "viele Berufe")],
			],
			look: "0",
		},
		{
			title: "Bauern und Handwerker",
			text: "Bauern gaben einen Teil der Ernte an den *Pharao* ab. In der Flutzeit arbeiteten viele auf Baustellen. Als *Lohn* gab es Brot, Bier und Kleidung.",
			look: "bauer hand",
		},
		{
			title: "Angesehene Schreiber",
			text: "Nur *wenige* konnten lesen und schreiben. Deshalb waren *Schreiber* angesehen und mussten nicht aufs Feld. Frauen konnten Besitz haben und vor Gericht gehen.",
			look: "schreiber",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer arbeitet hier?",
			"Ordne die Tätigkeiten zu.",
			[
				["b", "Bauern", "land"],
				["h", "Handwerker", "earth"],
				["s", "Schreiber", "people"],
				["p", "Priester", "law"],
			],
			[
				["pflügt mit zwei Rindern", "b", "Das geschieht auf dem Feld."],
				["arbeitet in der Flutzeit auf der Baustelle", "b", "Wer hatte während der Flut auf dem Feld nichts zu tun?"],
				["meißelt Bilder in eine Tempelwand", "h", "Dafür braucht man Werkzeug und Übung."],
				["formt Krüge für Bier", "h", "Schau zur Töpferscheibe."],
				["zählt Getreidesäcke im Speicher", "s", "Das Ergebnis wird aufgeschrieben."],
				["bringt den Göttern Opfergaben", "p", "Das geschieht im Tempel."],
			],
			"Viele Berufe teilen sich die Arbeit.",
		),
		place(
			"rows",
			"Merkmale einer Hochkultur",
			"Welches Beispiel aus Ägypten passt?",
			[
				["h", "Staat mit Herrscher", "sun"],
				["s", "Verwaltung mit Schrift", "people"],
				["b", "große Bauwerke", "earth"],
				["r", "gemeinsame Religion", "law"],
				["v", "viele Berufe", "land"],
			],
			[
				["Der Pharao regiert.", "h", "Hier geht es um die Spitze des Staates."],
				["Abgaben stehen auf Papyrus.", "s", "Hier wird etwas notiert."],
				["Pyramiden und Tempel", "b", "Sie stehen zum Teil noch heute."],
				["Opfer für die Götter", "r", "Hier geht es um den Glauben."],
				["Töpfer, Maler, Goldschmied", "v", "Hier geht es um Arbeit."],
			],
			"Mit diesen Merkmalen erkennst du auch andere Hochkulturen.",
		),
		talk(
			"Bauer trifft Schreiber",
			"Antworte für den Schreiber.",
			"peasant",
			"scribe",
			[
				[
					"Du hast es gut. Warum musst du nicht pflügen?",
					[
						["Weil ich stärker bin als du.", "Kraft braucht man eher auf dem Feld."],
						["Weil ich lesen und schreiben kann.", "", true],
						["Weil ich ein Sohn des Pharaos bin.", "Schreiber kamen aus verschiedenen Familien."],
					],
				],
				[
					"War das schwer zu lernen?",
					[
						["Ich habe viele Jahre Hieroglyphen geübt.", "", true],
						["Nein, das kann jeder.", "Nur wenige konnten schreiben."],
						["Ich habe es an einem Tag gelernt.", "Es gab sehr viele Zeichen."],
					],
				],
				[
					"Und was schreibst du da über mein Getreide?",
					[
						["Ein Gedicht über den Nil.", "Schau auf die Säcke neben dem Schreiber."],
						["Nichts, ich male nur.", "Seine Listen waren wichtig für den Staat."],
						["Wie viel du dem Pharao abgeben musst.", "", true],
					],
				],
			],
			"Dann zähl bitte richtig! Das ist die Arbeit eines ganzen Jahres.",
			"Du hast erklärt, warum Schreiber angesehen waren.",
		),
	],
	tip: "Was konnte ein Schreiber, was fast niemand konnte?",
	slips: ["Schwere Feldarbeit mussten sie gerade nicht machen.", "Schreiber wurde man durch Lernen."],
	practice: [
		tap("merkmale", "Tippe drei Merkmale einer Hochkultur an.", ["Schrift", "nur ein Beruf", "große Bauwerke", "Leben im Zelt", "Staat mit Herrscher"], [0, 2, 4], "Dazu kommen Städte, Religion und viele Berufe.", "Denk an Pharao, Papyrus und Pyramide."),
		choice("lohn", "Womit wurden die Arbeiter auf der Baustelle bezahlt?", "mit Brot, Bier und Kleidung", [["mit Euro", "Den Euro gibt es erst seit wenigen Jahren."], ["gar nicht", "Die Arbeiter bekamen Lohn."]], "Lohn gab es in Dingen, die man brauchte.", "Was braucht man jeden Tag?"),
	],
	bonus: [
		choice(
			"feldpause",
			"Auf einer Baustelle arbeiten plötzlich viele Bauern. Gleichzeitig steht das Wasser hoch auf ihren Feldern. Was erklärt den Wechsel am besten?",
			"Während der Flut konnten sie die Felder kaum bearbeiten.",
			[["Die Bauern hatten gerade mit der Aussaat im Wasser begonnen.", "Überlege, ob man gleichzeitig auf dem Feld und auf der Baustelle arbeiten kann."], ["Die Arbeit am Bau ersetzte von jetzt an dauerhaft den Ackerbau.", "Was geschah, wenn das Wasser wieder zurückging?"]],
			"Während der Flut standen die Felder unter Wasser. Die Bauern konnten sie dann kaum bearbeiten und halfen in dieser Zeit auf Baustellen.",
		),
		bonusTap(
			"erntebuch",
			"Im Büro liegen Listen mit Erntemengen und Abgaben. Welche zwei Arbeiten erklären, warum man dort Schreiber brauchte?",
			["Den Tempel mit Bildern schmücken", "Den Acker am Nil bestellen", "Die Ernte zählen", "Den Anteil für den Pharao berechnen"],
			[2, 3],
			"Schreiber zählten die Ernte und berechneten daraus den Anteil für den Pharao. Sie hielten die Ergebnisse in Listen fest.",
			"Welche Tätigkeiten führen direkt zu den Zahlen in den Listen?",
		),
	],
	jobs: ["Vergleiche Bauer und Schreiber.", "Warum war Ägypten eine Hochkultur?"],
	starts: ["Der Bauer arbeitete …", "Der Schreiber dagegen …", "Angesehener war …"],
	topic: "Berufe und Hochkultur",
	note: "Staat, Schrift, Städte, Bauten, Religion, Berufe.",
};

const ladder: StudioLesson = {
	id: "gpg5-pyramide",
	picture: society,
	explore: {
		kind: "tune",
		controls: [{ id: "p", label: "Stufe", stops: ["Pharao", "Beamte und Priester", "Schreiber", "Handwerker", "Bauern"], slider: true }],
		start: [0],
		read: ([p]) =>
			[
				"Ein Mensch mit der ganzen Macht.",
				"Wenige Menschen, viel Macht und Reichtum.",
				"Fachleute für Schrift und Listen.",
				"Sie stellen Waren her oder tauschen sie.",
				"Sehr viele Menschen, sehr wenig Macht.",
			][p],
		goal: ([p]) => p === 4,
	},
	finalLook: "alle",
	hook: "Steig die Pyramide hinunter! Was passiert mit der Macht, was mit der Zahl der Menschen?",
	found: "Oben wenige mit *viel Macht*, unten viele mit *wenig Macht*.",
	pieces: [
		{
			title: "Der Pharao an der Spitze",
			text: "Der *Pharao* galt als Sohn des Sonnengottes. Er war Herrscher, Richter, Heerführer und oberster Priester zugleich.",
			look: "p0",
		},
		{
			title: "Die breite Grundfläche",
			text: "Die *Bauern* waren die *größte Gruppe*. Mit ihren Abgaben ernährten sie alle über ihnen. Deshalb ist diese Stufe die breiteste.",
			look: "p4",
		},
		{
			title: "Ein Modell",
			text: "Sklaven und Unfreie, oft Kriegsgefangene, waren eine kleine Gruppe mit kaum Rechten. Die Pyramide vereinfacht: Ein Bauernsohn konnte als Schreiber aufsteigen.",
			look: "alle unfrei",
		},
	],
	rounds: [
		place(
			"rows",
			"Wer steht wo?",
			"Ordne die Beschreibung der Gruppe zu.",
			[
				["p", "Pharao", "sun"],
				["w", "Wesir", "fire"],
				["s", "Schreiber", "people"],
				["h", "Handwerker und Händler", "water"],
				["b", "Bauern", "land"],
			],
			[
				["galt als Sohn des Sonnengottes", "p", "Er stand über allen anderen."],
				["verwaltete das Reich für den Pharao", "w", "Er war der oberste Beamte."],
				["berechnete Abgaben in Hieroglyphen", "s", "Diese Gruppe konnte schreiben."],
				["stellte Schmuck her oder tauschte Waren", "h", "Diese Gruppe stand in der Mitte."],
				["gab einen Teil der Ernte ab", "b", "Diese Gruppe arbeitete auf dem Feld."],
			],
			"Fünf Stufen von oben nach unten.",
		),
		spot(
			"Tippe auf die Stufe",
			"Welche Stufe der Pyramide ist gemeint?",
			"alle",
			[
				["p", 250, 66, "oberste Stufe", 26],
				["w", 250, 125, "zweite Stufe", 26, 60],
				["s", 250, 187, "dritte Stufe", 26, 90],
				["h", 250, 249, "vierte Stufe", 26, 130],
				["b", 250, 311, "unterste Stufe", 26, 170],
			],
			[
				["Hier sind die meisten Menschen.", "b", "Such die breiteste Stufe."],
				["Hier entscheidet ein einziger Mensch.", "p", "Such die schmalste Stufe."],
				["Priester dienen im Tempel und besitzen viel Land.", "w", "Sie stehen direkt unter dem Pharao."],
				["Hier zählt man, was du gelernt hast: lesen und schreiben.", "s", "Sie stehen zwischen Priestern und Handwerkern."],
			],
			"Die Breite zeigt die Zahl der Menschen.",
		),
		mixer(
			"Wie gerecht war das?",
			"Baue ein Urteil mit Begründung.",
			["p4", "p4", "alle", "alle unfrei"],
			[
				["Die Bauern erzeugten", [["das Getreide für alle", "", true], ["die Hieroglyphen", "Das war Sache der Schreiber."], ["nur Essen für sich", "Sie gaben Abgaben an den Pharao."]], "."],
				["Trotzdem hatten sie", [["die meiste Macht", "Schau auf die Balken im Bild."], ["wenig Macht", "", true], ["einen eigenen Pharao", "Es gab nur einen für alle."]], "."],
				["Ich finde das ungerecht, weil", [["Pyramiden schwer sind", "Das ist kein Grund für ein Urteil über Menschen."], ["Bauern gern arbeiteten", "Das wissen wir nicht und es begründet nichts."], ["die größte Gruppe nicht mitbestimmen durfte", "", true]], "."],
			],
			"Ein Urteil braucht einen Grund. Deins hat einen.",
		),
	],
	tip: "Welche Stufe ist die breiteste?",
	slips: ["Priester gab es nur wenige.", "Nur wenige Menschen konnten schreiben."],
	practice: [
		choice("spitze", "Wer stand an der Spitze?", "der Pharao", [["der Wesir", "Er verwaltete das Land für jemanden über ihm."], ["der Schreiber", "Schreiber standen in der Mitte."]], "Der Pharao war oberster Herrscher.", "Er galt als Sohn des Sonnengottes."),
		tap("breite", "Was zeigt die Breite einer Stufe?", ["wie viele Menschen dazugehören", "wie reich sie sind", "wie alt sie sind"], [0], "Unten ist die Pyramide breit: Dort sind die meisten Menschen.", "Vergleiche die Punkte bei Pharao und Bauern."),
	],
	bonus: [
		choice(
			"aufstieg",
			"Der Sohn eines Bauern lernt Hieroglyphen. Was passiert mit seiner Stellung?",
			"Er kann aufsteigen.",
			[["Seine Stellung bleibt durch den Beruf des Vaters festgelegt.", "Die Pyramide zeigt Gruppen. Sie legt den Weg eines einzelnen Menschen nicht fest."], ["Er bekommt damit das Amt des Wesirs.", "Die Schule bildet zunächst für eine bestimmte Arbeit in der Verwaltung aus."]],
			"Er kann als Schreiber aufsteigen. Schreiber arbeiteten in der Verwaltung und standen in der Pyramide höher als Bauern.",
		),
		bonusTap(
			"verwalten",
			"Der Pharao braucht Hilfe beim Verwalten des Landes. Wem gibt er die Leitung und wer erledigt Schreibarbeiten? Wähle zwei Gruppen oder Ämter.",
			["Wesir", "Soldaten", "Schreiber", "Händler"],
			[0, 2],
			"Der Wesir leitet für den Pharao die Verwaltung des Landes. Schreiber erledigen dort die Schreibarbeiten.",
			"Suche den Stellvertreter des Pharaos und die Menschen, die in seiner Verwaltung schreiben.",
		),
	],
	jobs: ["Wer hatte viel Macht und wer wenig?", "„Ohne Bauern stürzt die Pyramide ein.“ Erkläre."],
	starts: ["Ganz oben stand …", "Darunter kamen …", "Die größte Gruppe waren …"],
	topic: "oben Macht, unten Menschen",
	note: "Oben wenige mit Macht, unten viele Bauern.",
};

const gathering: StudioLesson = {
	id: "gpg5-volksversammlung",
	picture: assembly,
	explore: {
		kind: "beats",
		calls: ["Kinder müssen gehen", "Frauen müssen gehen", "Sklaven und Zugezogene müssen gehen", "Abstimmen"],
		captions: [
			"Athen, um 450 v. Chr.: Ganz verschiedene Menschen leben in der Stadt.",
			"Kinder dürfen nicht mitbestimmen.",
			"Frauen dürfen auch nicht mitstimmen, selbst wenn ihre Familie Bürgerrecht hat.",
			"Sklaven und Menschen aus anderen Orten sind ausgeschlossen.",
			"Nur wenige heben die Hand: erwachsene Männer mit Bürgerrecht.",
		],
	},
	finalLook: "4",
	hook: "In Athen wird abgestimmt. Finde heraus, wer am Ende übrig bleibt!",
	found: "Abstimmen durften nur *erwachsene Männer mit athenischem Bürgerrecht*.",
	pieces: [
		{
			title: "Die Volksversammlung",
			text: "Athen war ein Stadtstaat, griechisch *Polis*. Etwa 40-mal im Jahr trafen sich die Bürger auf dem Hügel *Pnyx*. Jeder Bürger durfte reden.",
			look: "0",
		},
		{
			title: "Was sie entschieden",
			text: "Die Bürger beschlossen *Gesetze*, entschieden über *Krieg und Frieden* und wählten Heerführer. Es galt die *Mehrheit*. Ein Rat aus 500 ausgelosten Bürgern bereitete alles vor.",
			look: "4",
		},
		{
			title: "Das Scherbengericht",
			text: "War ein Politiker *zu mächtig*, ritzten die Bürger seinen Namen in Tonscherben. So konnte er für *zehn Jahre* verbannt werden. Mindestens 6000 mussten mitmachen.",
			picture: shards,
		},
	],
	rounds: [
		place(
			"boxes",
			"Darf diese Person mitstimmen?",
			"Du stehst am Eingang. Entscheide nach den Regeln von damals.",
			[
				["j", "darf mitstimmen", "land"],
				["n", "darf nicht mitstimmen", "fire"],
			],
			[
				["Bauer, 30 Jahre, Eltern aus Athen", "j", "Er ist erwachsen, ein Mann und Bürger."],
				["Schuster mit Bürgerrecht", "j", "Der Beruf spielt keine Rolle."],
				["Weberin aus Athen", "n", "Frauen waren ausgeschlossen."],
				["Händler aus Korinth", "n", "Zugezogene hatten kein Bürgerrecht. Man nannte sie Metöken."],
				["Sklave im Silberbergwerk", "n", "Sklaven hatten keine Rechte."],
				["Sohn eines Bürgers, zehn Jahre", "n", "Er ist noch nicht erwachsen."],
			],
			"Viele durften mitbestimmen, aber die meisten Menschen blieben ausgeschlossen.",
		),
		place(
			"steps",
			"Ablauf des Scherbengerichts",
			"Bring die Schritte in Ordnung.",
			[
				["a", "zuerst", "earth"],
				["b", "dann", "people"],
				["c", "danach", "plain"],
				["d", "zuletzt", "fire"],
			],
			[
				["Ein Politiker scheint zu mächtig", "a", "Davor hatten die Bürger Angst."],
				["Bürger ritzen Namen in Scherben", "b", "Scherben waren billiges Schreibmaterial."],
				["Die Scherben werden gezählt", "c", "Es müssen mindestens 6000 sein."],
				["Er muss zehn Jahre fort", "d", "Das trifft den, der am häufigsten genannt wird."],
			],
			"So wollte Athen verhindern, dass einer allein herrscht.",
		),
		mixer(
			"Bericht aus Athen",
			"Du bist Reporter. Was stimmt?",
			["0", "4", "4", "4"],
			[
				["Auf dem Hügel Pnyx tagt", [["der Pharao", "Der herrschte in Ägypten."], ["die Volksversammlung", "", true], ["der Klassenrat", "Den gibt es heute in Schulen."]], "."],
				["Heute geht es um", [["Krieg oder Frieden", "", true], ["Olympia im Fernsehen", "Fernsehen gab es noch lange nicht."], ["die Nilflut", "Der Nil fließt in Ägypten."]], "."],
				["Es entscheidet", [["der Lauteste", "Jeder darf reden, aber dann wird gezählt."], ["der Rat der 500 allein", "Er bereitet nur vor."], ["die Mehrheit der erhobenen Hände", "", true]], "."],
			],
			"Dein Bericht ist fertig für die Zeitung.",
		),
	],
	tip: "Wer blieb im Bild am Ende in Farbe übrig?",
	slips: ["Die meisten Menschen in Athen waren ausgeschlossen.", "Der Rat bereitete die Beschlüsse nur vor."],
	practice: [
		choice("scherben", "Was geschah beim Scherbengericht?", "Ein zu mächtiger Politiker wurde für zehn Jahre verbannt.", [["Alte Töpfe wurden verkauft.", "Auf den Scherben standen Namen."], ["Die Bürger kochten zusammen.", "Mit Essen hat es nichts zu tun."]], "So schützte sich Athen vor einem Alleinherrscher.", "Denk an den Mann mit dem Bündel."),
		tap("aufgaben", "Worüber entschied die Volksversammlung? Tippe zwei an.", ["Gesetze", "das Wetter", "Krieg und Frieden", "die Nilflut"], [0, 2], "Sie wählte auch die Heerführer.", "Worüber kann man abstimmen?"),
	],
	bonus: [
		choice(
			"mehrheit",
			"Bei einer Abstimmung heben 2100 Bürger die Hand für ein Gesetz und 1900 dagegen. Was gilt?",
			"Das Gesetz ist beschlossen.",
			[["Der Rat der 500 entscheidet nun endgültig.", "Der Rat bereitet die Beschlüsse vor. Wer stimmt darüber ab?"], ["Es fehlen Stimmen bis zur Grenze von 6000.", "Die Zahl 6000 gehört zum Scherbengericht. Hier geht es um ein Gesetz."]],
			"Das Gesetz ist beschlossen. Mit 2100 gegen 1900 Stimmen hat es die Mehrheit der abgegebenen Stimmen.",
		),
		bonusTap(
			"ratsarbeit",
			"Ein Bürger wird in den Rat der 500 aufgenommen. Welche zwei Einträge passen in seinen Bericht über dieses Amt?",
			["Das Los hat mich bestimmt.", "Wir bereiten Beschlüsse vor.", "Die Heerführer haben mich ernannt.", "Wir beschließen allein alle Gesetze."],
			[0, 1],
			"Das Los bestimmte die 500 Bürger im Rat. Sie bereiteten Beschlüsse vor. Über Gesetze stimmte die Volksversammlung ab.",
			"Trenne die Auswahl der Ratsmitglieder von der Abstimmung in der Volksversammlung.",
		),
	],
	jobs: ["Wer durfte mitbestimmen und worüber?", "Wovor schützte das Scherbengericht?"],
	starts: ["Teilnehmen durften …", "Ausgeschlossen waren …", "Die Versammlung entschied über …"],
	topic: "wer in Athen abstimmen durfte",
	note: "Nur erwachsene Männer mit Bürgerrecht stimmten ab.",
};

const democracy: StudioLesson = {
	id: "gpg5-demokratie",
	picture: deciders,
	explore: {
		kind: "tune",
		controls: [{ id: "d", label: "Wer entscheidet?", stops: ["Ägypten damals", "Athen damals", "Deutschland heute"], slider: true }],
		start: [0],
		read: ([d]) =>
			[
				"Einer entscheidet für alle.",
				"Einige entscheiden selbst. Die meisten sind ausgeschlossen.",
				"Alle Staatsbürgerinnen und Staatsbürger ab 18 dürfen den Bundestag wählen.",
			][d],
		goal: ([d]) => d === 2,
	},
	finalLook: "d2",
	hook: "Zwölf Menschen, drei Zeiten. Wann dürfen die meisten mitbestimmen?",
	found: "*Demokratie* heißt *Herrschaft des Volkes*. Aber wer gehört dazu?",
	pieces: [
		{
			title: "Ein griechisches Wort",
			text: "In „Demokratie“ stecken zwei griechische Wörter.",
			chips: [[c("people", "dēmos", "Volk"), c("law", "kratein", "herrschen"), c("land", "Herrschaft des Volkes")]],
			look: "d1",
		},
		{
			title: "Direkt oder gewählt",
			text: "In Athen stimmten Bürger selbst über Gesetze ab: *direkte Demokratie*. Heute wählen wir *Abgeordnete*, die Gesetze beschließen: *repräsentative Demokratie*.",
			picture: twoKinds,
		},
		{
			title: "Ein erster Ansatz",
			text: "Neu in Athen war: Viele Bürger entschieden selbst und bekamen Ämter durch das Los. Aber Frauen, Sklaven und Zugezogene fehlten. Es war keine Demokratie für alle.",
			look: "d1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Damals, heute oder beides?",
			"Wo gilt das?",
			[
				["a", "Athen damals", "earth"],
				["d", "Deutschland heute", "land"],
				["b", "beides", "plain"],
			],
			[
				["Bürger stimmen selbst über Krieg ab.", "a", "Das ist direkte Demokratie."],
				["Frauen dürfen nicht mitbestimmen.", "a", "Zum Glück ist das vorbei."],
				["Alle Staatsbürger ab 18 dürfen wählen.", "d", "Damals war die Herkunft und das Geschlecht wichtig."],
				["Abgeordnete beschließen Gesetze.", "d", "Das ist repräsentative Demokratie."],
				["Die Mehrheit entscheidet.", "b", "So zählte man damals und so zählt man noch immer."],
				["Wer mitbestimmt, darf frei reden.", "b", "Freie Rede ist eine alte und eine neue Idee."],
			],
			"Die Idee ist alt. Heute gilt sie für viel mehr Menschen.",
		),
		place(
			"boxes",
			"War Athen eine Demokratie?",
			"Sammle Gründe für dein Urteil.",
			[
				["p", "spricht dafür", "land"],
				["n", "spricht dagegen", "fire"],
			],
			[
				["Bürger beschlossen Gesetze selbst.", "p", "Das ist Herrschaft des Volkes."],
				["Auch einfache Bauern durften reden.", "p", "Der Beruf spielte keine Rolle."],
				["Ämter wurden ausgelost.", "p", "So konnte jeder Bürger an die Reihe kommen."],
				["Frauen waren ausgeschlossen.", "n", "Das betraf die Hälfte der Menschen."],
				["Es gab Sklaven ohne Rechte.", "n", "Sie durften über nichts entscheiden."],
				["Zugezogene hatten keine Stimme.", "n", "Viele lebten schon lange in der Stadt."],
			],
			"Jetzt kannst du abwägen: ein wichtiger Anfang, aber nicht für alle.",
		),
		talk(
			"Zeitreise: Der Bürger staunt",
			"Ein Bürger aus Athen besucht uns. Erkläre ihm unsere Demokratie.",
			"citizen",
			"samira",
			[
				[
					"Wo ist euer Hügel? Wo stimmen alle ab?",
					[
						["Wir wählen Abgeordnete. Sie beschließen Gesetze.", "", true],
						["Wir haben einen Pharao.", "Den gab es in Ägypten."],
						["Bei uns stimmt niemand ab.", "Wahlen gibt es bei uns regelmäßig."],
					],
				],
				[
					"Und wer darf wählen? Nur die Männer?",
					[
						["Ja, genau wie bei euch.", "Frauen wählen in Deutschland seit über 100 Jahren."],
						["Alle Staatsbürgerinnen und Staatsbürger ab 18.", "", true],
						["Nur die Reichen.", "Jede Stimme zählt gleich viel."],
					],
				],
				[
					"Haben wir denn etwas gemeinsam?",
					[
						["Nein, gar nichts.", "Wie wird gezählt, wenn abgestimmt ist?"],
						["Wir tragen alle weiße Tücher.", "Schau dir Samira noch einmal an."],
						["Ja: Die Mehrheit entscheidet.", "", true],
					],
				],
			],
			"Dann haben wir ja doch etwas Gutes angefangen!",
			"Du kannst beide Demokratien vergleichen.",
		),
	],
	tip: "„Dēmos“ ist das Volk. Was macht es?",
	slips: ["Die Herrschaft eines Königs heißt Monarchie.", "Geld kommt im Wort nicht vor."],
	practice: [
		choice("direkt", "Was bedeutet „direkte Demokratie“?", "Bürger stimmen selbst über Gesetze ab.", [["Ein König entscheidet schnell.", "Dann hätte das Volk nichts zu sagen."], ["Abgeordnete entscheiden für alle.", "Das heißt repräsentative Demokratie."]], "So war es in der Volksversammlung.", "Denk an die erhobenen Hände."),
		type("alter", "Ab wie viel Jahren darf man in Deutschland den Bundestag wählen?", ["18", "achtzehn", "ab 18"], "Ab 18 Jahren.", "Dann ist man volljährig."),
	],
	bonus: [
		choice(
			"abgeordnete",
			"Samira wählt mit ihrer Klasse zwei Kinder. Diese entscheiden für die Klasse im Schulforum. Welchem Teil der Demokratie in Deutschland ähnelt das?",
			"Die Gewählten entscheiden für andere.",
			[["Alle stimmen selbst über jeden Vorschlag ab.", "Wer trifft nach der Wahl die Entscheidung im Forum?"], ["Das Los verteilt die Ämter unter allen.", "Wie kamen die beiden Kinder ins Schulforum?"]],
			"Die Gewählten entscheiden für andere. Ähnlich wählen die Menschen in Deutschland Abgeordnete, die für sie Gesetze beschließen.",
		),
		bonusTap(
			"abwaegen",
			"Welche zwei Beobachtungen stützen das Urteil „Athen war ein Fortschritt, aber viele blieben ausgeschlossen“?",
			["Auch einfache Bürger konnten Ämter erhalten.", "Nur ein Herrscher bestimmte die Gesetze.", "Frauen durften nicht mitentscheiden.", "Zugezogene hatten dieselben Rechte wie Bürger."],
			[0, 2],
			"Durch das Los konnten auch einfache Bürger Ämter erhalten. Frauen blieben dagegen von den Entscheidungen ausgeschlossen. Das zeigt Fortschritt und Grenze zugleich.",
			"Suche je ein Beispiel für neue Möglichkeiten und für Menschen ohne Stimmrecht.",
		),
	],
	jobs: ["Vergleiche Athen und Deutschland heute.", "War Athen schon eine Demokratie? Urteile."],
	starts: ["In Athen durften …", "Heute dürfen …", "Gemeinsam ist …"],
	topic: "Herrschaft des Volkes damals und heute",
	note: "Demokratie heißt Herrschaft des Volkes.",
};

const heritage: StudioLesson = {
	id: "gpg5-griechen-erbe",
	picture: legacy,
	explore: {
		kind: "finds",
		spots: [
			{ id: "saeulen", x: 170, y: 216, r: 84, label: "Haus mit Säulen", ask: "Haus mit Säulen:", answer: "*Säulen* wie an griechischen Tempeln" },
			{ id: "theater", x: 420, y: 200, r: 70, label: "Haus mit zwei Masken", ask: "Zwei Masken:", answer: "*Theater*: Die Griechen erfanden Tragödie und Komödie." },
			{ id: "mathe", x: 662, y: 206, r: 76, label: "Tafel mit Dreieck", ask: "Tafel mit Dreieck:", answer: "*Mathematik* von Gelehrten wie Pythagoras" },
			{ id: "spiele", x: 306, y: 316, r: 50, label: "Kind mit Fackel", ask: "Kind mit Fackel:", answer: "die *Olympischen Spiele*" },
			{ id: "politik", x: 566, y: 338, r: 50, label: "Schild an der Straße", ask: "Schild an der Straße:", answer: "*Politik* und Wahlen: Bürger entscheiden mit." },
		],
	},
	finalLook: "saeulen theater mathe spiele politik",
	hook: "Eine Stadt von heute, voll mit alten Griechen! Findest du fünf Spuren?",
	found: "Politik, Sport, Theater, Bauten und Mathematik: Überall steckt *Griechenland*.",
	pieces: [
		{
			title: "Politik kommt von Polis",
			text: "*Politik* kommt von „*polis*“, dem griechischen Wort für Stadtstaat. Es ging um alles, was die Gemeinschaft der Bürger betraf.",
			look: "politik",
		},
		{
			title: "Olympische Spiele",
			text: "*Seit 776 v. Chr.* gab es in Olympia Spiele zu Ehren des Gottes *Zeus*. Seit 1896 gibt es sie wieder, heute für Sportlerinnen und Sportler aus aller Welt.",
			look: "spiele",
		},
		{
			title: "Kunst und Wissen",
			text: "Tragödie, Komödie, Säulen und viele Ideen der Mathematik sind griechisch. Auch „*Alphabet*“: aus *Alpha* und *Beta*, den ersten zwei Buchstaben.",
			look: "saeulen theater mathe",
		},
	],
	rounds: [
		place(
			"boxes",
			"Was haben wir geerbt?",
			"Ordne das Erbe einem Bereich zu.",
			[
				["p", "Politik", "law"],
				["s", "Sport und Feste", "fire"],
				["k", "Kunst und Wissen", "people"],
			],
			[
				["das Wort „Demokratie“", "p", "Es bedeutet Herrschaft des Volkes."],
				["nach der Mehrheit abstimmen", "p", "So entschied die Volksversammlung."],
				["die Olympischen Spiele", "s", "Sie waren ein Fest für Zeus."],
				["Tragödie und Komödie", "k", "Man sieht sie auf der Bühne."],
				["der Satz des Pythagoras", "k", "Du lernst ihn später in Mathematik."],
				["Säulen an einem Museum", "k", "So bauten die Griechen ihre Tempel."],
			],
			"Das Erbe der Griechen begegnet dir jeden Tag.",
		),
		place(
			"rows",
			"Wörter aus Griechenland",
			"Woraus ist das Wort entstanden?",
			[
				["p", "Politik", "law"],
				["d", "Demokratie", "people"],
				["a", "Alphabet", "water"],
				["g", "Geographie", "land"],
			],
			[
				["polis: Stadtstaat", "p", "Beide Wörter beginnen gleich."],
				["dēmos und kratein: Volk und herrschen", "d", "Sprich beide Teile hintereinander."],
				["Alpha und Beta: zwei Buchstaben", "a", "Es geht ums Schreiben."],
				["geo und graphein: Erde und schreiben", "g", "Es geht um Karten und Länder."],
			],
			"Du sprichst jeden Tag Griechisch, ohne es zu merken.",
		),
		tune(
			"Olympia damals und heute",
			"Stell ein, was gefragt ist.",
			[
				{ id: "t", label: "Zeit", stops: ["776 v. Chr.", "1896", "heute"] },
				{ id: "w", label: "Wofür?", stops: ["zu Ehren des Zeus", "Sport aus aller Welt"] },
			],
			[2, 0],
			([t, w]) =>
				(t === 0) === (w === 0)
					? [
							"776 v. Chr.: Spiele zu Ehren des Zeus",
							"1896: neue Spiele in Athen mit Sportlern aus mehreren Ländern",
							"heute: Spiele für Sportlerinnen und Sportler aus aller Welt",
						][t]
					: "Zeit und Grund passen noch nicht zusammen.",
			[
				["Zeig die ersten Spiele, von denen wir wissen, und ihren Grund.", ([t, w]) => t === 0 && w === 0, "Such das früheste Jahr. Die Spiele waren ein Fest für einen Gott."],
				["Zeig den Beginn der neuen Spiele und ihren Grund.", ([t, w]) => t === 1 && w === 1, "Das war vor gut 100 Jahren. Wer macht seitdem mit?"],
				["Zeig die Spiele, die du im Fernsehen siehst.", ([t, w]) => t === 2 && w === 1, "Wer nimmt heute teil?"],
			],
			"Von Olympia in die ganze Welt.",
			{ look: () => "spiele" },
		),
	],
	tip: "Wie hieß der Stadtstaat auf Griechisch?",
	slips: ["„Polizei“ hat zwar denselben Ursprung, ist aber nicht die Quelle.", "„Populus“ ist Latein, nicht Griechisch."],
	practice: [
		choice("zeus", "Zu wessen Ehren fanden die ersten Olympischen Spiele statt?", "für den Gott Zeus", [["für den Pharao", "Der herrschte in Ägypten."], ["für Kaiser Trajan", "Er lebte viel später in Rom."]], "Zeus war der höchste Gott der Griechen.", "Es war ein griechischer Gott."),
		type("jahr", "Seit welchem Jahr v. Chr. gab es die Olympischen Spiele?", ["776", "776 v. Chr.", "seit 776"], "Seit 776 v. Chr.", "Es war mehr als 700 Jahre vor Christus."),
	],
	bonus: [
		bonusTap(
			"programm",
			"Die Klasse plant eine Woche zum politischen Erbe Athens. Welche zwei Aktionen passen dazu und nicht zum Theater oder Sport?",
			["Eine Komödie aufführen", "Ein Amt auslosen", "Mit Mehrheit abstimmen", "Einen Wettkampf veranstalten"],
			[1, 2],
			"Ein Amt auslosen und mit Mehrheit abstimmen sind politische Verfahren. So verteilten Athener Ämter und entschieden gemeinsam über ihre Stadt.",
			"Welche Aktionen regeln, wer etwas übernimmt oder wie eine Gruppe entscheidet?",
		),
		bonusType(
			"buchstaben",
			"Auf dem Umschlag eines Sprachhefts stehen Alpha und Beta. Welches Wort kann die Klasse aus diesen beiden Namen herleiten?",
			["Alphabet", "das Alphabet"],
			"Alphabet kommt von Alpha und Beta, den ersten beiden Buchstaben des griechischen Alphabets.",
			"Sprich die beiden Namen ohne Pause hintereinander.",
		),
	],
	jobs: ["Nenne drei Dinge, die von den Griechen stammen.", "Suche griechische Spuren in deinem Alltag."],
	starts: ["Von den Griechen stammt …", "Das Wort … kommt von …", "Heute …"],
	topic: "griechische Spuren in unserer Stadt",
	note: "Politik, Olympia, Theater: griechische Ideen leben.",
};

export const ATHENS: StudioLesson[] = [daily, ladder, gathering, democracy, heritage];
