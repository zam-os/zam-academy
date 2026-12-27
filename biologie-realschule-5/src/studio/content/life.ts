// The greenhouse: signs of life in animals and plants, cells, and the levels
// from a cell to an organism.
import { alive, beanDays, cells, levels } from "../scenes/life";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, tap, tune } from "./make";

const signs: StudioLesson = {
	id: "b5-kennzeichen-tier",
	picture: alive,
	explore: {
		kind: "beats",
		calls: ["Licht einschalten", "Futter geben", "Länger warten", "Nachwuchs suchen", "Fernsteuerung weglegen", "Mit dem Mikroskop schauen"],
		captions: [
			"Der Wurm zieht sich zusammen: *Reizbarkeit*. Das Auto merkt nichts vom Licht.",
			"Der Wurm frisst Blätter und scheidet Reste aus: *Stoffwechsel*. Das Auto braucht nur eine Batterie.",
			"Der junge Wurm wird größer: *Wachstum und Entwicklung*. Das Auto bleibt gleich.",
			"Aus Eiern im Kokon schlüpfen kleine Würmer: *Fortpflanzung*. Kleine Autos gibt es so nicht.",
			"Der Wurm kriecht aus eigener Kraft: *eigenständige Bewegung*. Das Auto fährt nur auf Knopfdruck.",
			"Der Wurm besteht aus *Zellen*, das Auto aus Kunststoff.",
		],
	},
	finalLook: "4",
	hook: "Beide bewegen sich. Aber wer von beiden lebt? Mach den Test!",
	found: "Der Regenwurm zeigt alle *sechs Kennzeichen*, das Auto kein einziges.",
	pieces: [
		{
			title: "Sechs Kennzeichen",
			text: "Ein Lebewesen zeigt *alle* sechs Kennzeichen, nicht nur eines.",
			chips: [
				[c("body", "Aufbau aus Zellen"), c("plant", "Stoffwechsel")],
				[c("plant", "Wachstum und Entwicklung"), c("light", "Reizbarkeit")],
				[c("animal", "eigenständige Bewegung"), c("animal", "Fortpflanzung")],
			],
		},
		{
			title: "Stoffwechsel",
			text: "Ein Hund nimmt Nahrung und Sauerstoff auf, wandelt Stoffe um und scheidet Reste aus. Das nennt man *Stoffwechsel*.",
			look: "2",
		},
		{
			title: "Reizbarkeit",
			text: "Lebewesen nehmen Licht, Berührung oder Gerüche wahr und antworten darauf. Das heißt *Reizbarkeit*.",
			look: "1",
		},
		{
			title: "Biologie",
			text: "Die *Biologie* ist die Naturwissenschaft von den Lebewesen. Sie untersucht Tiere, Pflanzen, Menschen und alles, was sonst noch lebt.",
			chips: [
				[c("animal", "Tiere"), c("plant", "Pflanzen"), c("body", "Menschen")],
				[c("tool", "Stein, Auto, Kristall", "gehören nicht dazu")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Der Regenwurm im Test",
			"Welches Kennzeichen zeigt der Wurm hier?",
			[
				["stoff", "Er frisst Blätter.", "plant"],
				["reiz", "Er zieht sich bei Licht zurück.", "light"],
				["wachs", "Der Jungwurm wird größer.", "plant"],
				["fort", "Er legt Eier in Kokons.", "animal"],
				["bew", "Er kriecht durch die Erde.", "animal"],
				["zell", "Im Mikroskop zeigen sich kleine Bausteine.", "body"],
			],
			[
				["Stoffwechsel", "stoff", "Es geht um Stoffe, die aufgenommen und umgewandelt werden."],
				["Reizbarkeit", "reiz", "Der Wurm antwortet auf einen Reiz."],
				["Wachstum und Entwicklung", "wachs", "Hier verändert sich die Größe."],
				["Fortpflanzung", "fort", "Hier entstehen Nachkommen."],
				["eigenständige Bewegung", "bew", "Der Wurm kommt aus eigener Kraft voran."],
				["Aufbau aus Zellen", "zell", "Was wird erst im Mikroskop sichtbar?"],
			],
			"Sechs von sechs: Der Regenwurm lebt.",
		),
		place(
			"boxes",
			"Lebt es?",
			"Denk an alle sechs Kennzeichen.",
			[
				["ja", "Lebewesen", "plant"],
				["nein", "kein Lebewesen", "tool"],
			],
			[
				["Hamster", "ja", "Er frisst, wächst, bewegt sich und vermehrt sich."],
				["Saugroboter", "nein", "Er fährt zwar, besteht aber nicht aus Zellen."],
				["Salzkristall", "nein", "Er wird größer, hat aber keine Zellen und keinen Stoffwechsel."],
				["Assel", "ja", "Auch kleine Tiere zeigen alle Kennzeichen."],
				["Kerzenflamme", "nein", "Sie bewegt sich, hat aber keine Zellen."],
				["Hund", "ja", "Er zeigt alle sechs Kennzeichen."],
			],
			"Ein einzelnes Kennzeichen reicht nie.",
		),
		mark(
			"text",
			"Lebt der Saugroboter?",
			"Ein Kind sagt: „Er lebt!“ Such die drei Sätze, die das widerlegen.",
			[
				["Er fährt allein zur Ladestation.", "Bewegung allein reicht nicht. Such, was ihm fehlt."],
				["Er besteht aus Kunststoff und Metall, nicht aus Zellen.", "Der Aufbau aus Zellen fehlt.", true],
				["Er nimmt Staub auf.", "Das sieht nur aus wie Fressen. Such, was ihm fehlt."],
				["Er wächst nicht.", "Wachstum und Entwicklung fehlen.", true],
				["Er bekommt keinen Nachwuchs.", "Die Fortpflanzung fehlt.", true],
			],
			"Damit ist die Behauptung widerlegt.",
		),
	],
	tips: [
		"Bewegen kann sich auch ein Roboter. Was hat er alles nicht?",
		"Das Licht ist ein Reiz. Der Wurm antwortet darauf.",
		"Größer werden allein reicht nicht. Hat der Kristall Zellen?",
	],
	own: choice(
		"t4",
		"Ein Küken schlüpft und wird zum Huhn. Welches Kennzeichen ist das?",
		"Wachstum und Entwicklung",
		[
			["Reizbarkeit", "Dann müsste es auf einen Reiz antworten."],
			["Stoffwechsel", "Dabei geht es um aufgenommene und abgegebene Stoffe."],
		],
		"Vom Küken zum Huhn verändern sich Größe und Körperbau.",
		"Was verändert sich an dem Tier im Lauf der Wochen?",
	),
	bonus: [
		choice(
			"box",
			"Eine Schachtel ist halb hell und halb dunkel. Zehnmal setzt Romy einen Regenwurm in die Mitte. Neunmal kriecht er ins Dunkle.\nWas zeigt der Versuch?",
			"Der Wurm nimmt Licht wahr und meidet es.",
			[
				["Der Wurm braucht Licht zum Fressen.", "Dann würde er öfter ins Helle kriechen."],
				["Der Wurm sieht so gut wie ein Mensch.", "Er spürt hell und dunkel. Mehr zeigt der Versuch nicht."],
				["Der Wurm kriecht zufällig irgendwohin.", "Bei Zufall wäre er etwa fünfmal im Hellen."],
			],
			"Licht ist der Reiz, das Wegkriechen die Reaktion. Neunmal von zehn: Das ist wohl kein Zufall.",
			"Wohin kriecht er fast immer? Und worauf antwortet er damit?",
		),
		tap(
			"cow",
			"Fünf Sätze über eine Kuh.\nWelche zwei gehören zum Stoffwechsel?",
			["Sie atmet Luft ein und aus.", "Sie dreht die Ohren zum Geräusch.", "Sie bekommt ein Kalb.", "Sie frisst Gras und gibt Kot ab.", "Sie läuft über die Weide."],
			[0, 3],
			"Auch Atmen gehört dazu: Die Kuh nimmt Sauerstoff auf. Beim Stoffwechsel geht es immer um Stoffe, die hinein- und hinausgehen.",
			"Bei welchen Sätzen gehen Stoffe in den Körper hinein und andere wieder hinaus?",
		),
	],
	again: "Den Vergleich von Wurm und Auto noch einmal lesen",
	jobs: [
		"Belege am Regenwurm alle sechs Kennzeichen. Was erforscht also die Biologie?",
		"„Mein Saugroboter lebt!“ Widerlege diese Aussage.",
	],
	starts: ["Stoffwechsel: Er frisst …", "Reizbarkeit: Er …", "Die Biologie ist …"],
	note: "Der Regenwurm hat Nachwuchs! Sechs von sechs Kennzeichen.",
};

const plants: StudioLesson = {
	id: "b5-pflanzen-leben",
	picture: beanDays,
	explore: {
		kind: "slide",
		from: "Tag 1",
		to: "Sommer",
		label: "Zeit",
		stops: [
			"Tag 1: Der *Samen* liegt in feuchter Erde.",
			"Tag 6: Die *Keimwurzel* wächst nach unten, der *Spross* nach oben.",
			"Tag 12: Die Pflanze biegt sich zum Fenster. Sie reagiert auf das *Licht*.",
			"Im Sommer bildet sie Blüten und Hülsen mit neuen *Samen*.",
		],
		goal: 3,
	},
	finalLook: "2",
	hook: "In diesem Glas passiert etwas, aber ganz langsam. Schieb die Zeit weiter!",
	found: "Die Feuerbohne wächst, bewegt sich zum Licht und vermehrt sich. Sie *lebt*.",
	pieces: [
		{
			title: "Pflanzen reagieren und bewegen sich",
			text: "Der Spross biegt sich zum hellen Fenster. Das zeigt *Reizbarkeit* und eine langsame, eigenständige *Bewegung*.",
			look: "2",
		},
		{
			title: "Pflanzen wachsen und vermehren sich",
			text: "Aus dem Samen wird eine blühende Pflanze: *Wachstum und Entwicklung*. Neue Samen bedeuten *Fortpflanzung*.",
			look: "3",
		},
		{
			title: "Pflanzen haben Stoffwechsel",
			text: "Die Wurzeln nehmen Wasser und Nährsalze auf. Im Licht stellen die grünen Blätter eigene *Baustoffe* her. Auch Pflanzen bestehen aus *Zellen*.",
			chips: [
				[c("water", "Wasser, Nährsalze", "aus der Erde")],
				[c("light", "Licht", "von der Sonne"), c("plain", "→"), c("plant", "Baustoffe", "im grünen Blatt")],
			],
		},
		{
			title: "Pflanzen pflegen und achten",
			text: "Eine Bohne braucht Licht, Platz und feuchte Erde ohne *Staunässe*. Weil Pflanzen leben, reißen wir draußen keine achtlos ab.",
			chips: [[c("light", "hell"), c("water", "feucht, nicht nass"), c("plant", "genug Platz")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Die Bohne im Test",
			"Welches Kennzeichen steckt dahinter?",
			[
				["wachs", "Aus dem Samen wird eine Pflanze.", "plant"],
				["reiz", "Sie biegt sich zum Licht.", "light"],
				["stoff", "Sie nimmt Wasser und Nährsalze auf.", "water"],
				["fort", "In der Hülse reifen neue Samen.", "plant"],
			],
			[
				["Wachstum und Entwicklung", "wachs", "Hier verändert sich die Pflanze von klein nach groß."],
				["Reizbarkeit und Bewegung", "reiz", "Das Licht ist ein Reiz."],
				["Stoffwechsel", "stoff", "Hier werden Stoffe aufgenommen."],
				["Fortpflanzung", "fort", "Aus neuen Samen entstehen Nachkommen."],
			],
			"Auch die Bohne besteht den Test.",
		),
		place(
			"steps",
			"Das Bohnentagebuch",
			"Bring die Einträge in die richtige Reihenfolge.",
			[
				["s1", "Tag 1", "plant"],
				["s2", "Tag 6", "plant"],
				["s3", "Tag 12", "plant"],
				["s4", "Sommer", "plant"],
			],
			[
				["Samen in feuchte Erde gesteckt", "s1", "Damit fängt alles an."],
				["Wurzel und Spross sind da", "s2", "Zuerst muss der Samen keimen."],
				["Blätter zeigen zum Fenster", "s3", "Dafür braucht die Pflanze erst Blätter."],
				["Blüten und Hülsen mit Samen", "s4", "Blüten bildet nur eine große Pflanze."],
			],
			"Vom Samen bis zu neuen Samen.",
		),
		mixer(
			"Ein guter Platz für die Bohne",
			"Stell die Pflege so ein, dass es der Bohne gut geht.",
			null,
			[
				[
					"Standort:",
					[
						["im dunklen Schrank", "Ohne Licht kann sie keine Baustoffe herstellen."],
						["am hellen Fenster", "Licht braucht sie für ihren Stoffwechsel.", true],
					],
				],
				[
					"Erde:",
					[
						["gleichmäßig feucht", "So bekommen die Wurzeln Wasser und Luft.", true],
						["dauerhaft unter Wasser", "Bei Staunässe fehlt den Wurzeln die Luft."],
						["knochentrocken", "Ohne Wasser vertrocknet sie."],
					],
				],
				[
					"Wenn sie höher wird:",
					[
						["Kletterhilfe geben", "Feuerbohnen klettern gern nach oben.", true],
						["jeden Trieb abreißen", "Damit schadest du ihr."],
					],
				],
			],
			"So wird aus dem Samen eine kräftige Pflanze.",
		),
	],
	tips: [
		"Denk an die Bohne am Fenster.",
		"Aus Samen werden neue Pflanzen. Wie heißt dieses Kennzeichen?",
		"Auch Wurzeln brauchen Luft.",
	],
	own: tap(
		"t2",
		"Welche zwei Sätze gehören zum Stoffwechsel der Bohne?",
		["Sie nimmt Wasser auf.", "Sie steht im Klassenzimmer.", "Ihre Blätter bilden Baustoffe.", "Sie heißt Feuerbohne."],
		[0, 2],
		"Stoffe aufnehmen und umwandeln: Das ist Stoffwechsel.",
		"Stoffwechsel heißt: Stoffe aufnehmen, umwandeln und abgeben.",
	),
	bonus: [
		choice(
			"lamp",
			"Unter dem Fenster steht eine Heizung. Malik fragt: Biegt sich die Bohne zum Licht oder zur Wärme?\nWelcher Versuch gibt ihm die Antwort?",
			"Lampe links, Wärmflasche rechts",
			[
				["Lampe und Wärmflasche links", "Dann weißt du nicht, wohin sich die Bohne wegen des Lichts biegt und wohin wegen der Wärme."],
				["nur eine Wärmflasche, keine Lampe", "Ohne Lampe prüfst du nur die Wärme."],
				["keine Lampe, dafür doppelt gießen", "Nach dem Wasser hat Malik nicht gefragt."],
			],
			"Licht und Wärme kommen von verschiedenen Seiten. So siehst du, wohin sich die Bohne biegt: zum Licht.",
			"Licht und Wärme müssen sich trennen lassen. Bei welchem Versuch kommen sie von verschiedenen Seiten?",
		),
		choice(
			"cupboard",
			"Zwei Bohnen bekommen gleich viel Wasser.\nAm Fenster: nach zwei Wochen 15 cm hoch, kräftig und grün\nIm dunklen Schrank: 25 cm hoch, dünn und blass\nNach vier Wochen ist die Bohne im Schrank tot. Warum?",
			"Ohne Licht bildet sie keine Baustoffe.",
			[
				["Im Dunkeln kann keine Bohne wachsen.", "Sie ist sogar höher geworden als die am Fenster."],
				["Sie hat zu wenig Wasser bekommen.", "Beide Bohnen bekamen gleich viel Wasser."],
				["Sie hat im Schrank zu viel Licht verbraucht.", "Im Schrank ist es dunkel. Was fehlt ihr dort?"],
			],
			"Zuerst lebte sie von den Vorräten im Samen. Sind sie leer, braucht sie Licht, um eigene Baustoffe herzustellen.",
			"Am Anfang hilft der Vorrat im Samen. Was braucht eine Bohne danach, um Baustoffe herzustellen?",
		),
	],
	again: "Das Protokoll der Feuerbohne noch einmal lesen",
	jobs: [
		"Begründe mit vier Kennzeichen aus dem Protokoll: Die Feuerbohne lebt.",
		"Nenne drei Pflegehinweise. Warum reißen wir draußen keine Pflanzen achtlos ab?",
	],
	starts: ["Die Feuerbohne ist ein Lebewesen, weil …", "Am Tag 12 …", "Außerdem besteht sie …"],
	note: "Tag 12: Unsere Feuerbohne schaut zum Fenster!",
};

const cell: StudioLesson = {
	id: "b5-zelle-grundbaustein",
	picture: cells,
	explore: {
		kind: "finds",
		spots: [
			{ id: "kern", x: 606, y: 214, r: 44, label: "dunkle Kugel in der Tierzelle", ask: "Dunkle Kugel:", answer: "der *Zellkern*. Er steuert die Zelle, in beiden Zellen." },
			{ id: "membran", x: 748, y: 232, r: 34, label: "dünner Rand der Tierzelle", ask: "Dünner Rand:", answer: "die *Zellmembran*. Sie umschließt beide Zellen." },
			{ id: "plasma", x: 522, y: 290, r: 34, label: "Inneres der Tierzelle", ask: "Füllung:", answer: "das *Zellplasma*. Es füllt beide Zellen aus." },
			{ id: "wand", x: 50, y: 212, r: 32, label: "dicke grüne Hülle der Pflanzenzelle", ask: "Dicke Hülle:", answer: "die *Zellwand*. Sie gibt nur der Pflanzenzelle Halt." },
			{ id: "vakuole", x: 260, y: 212, r: 46, label: "große blaue Blase in der Pflanzenzelle", ask: "Große Blase:", answer: "die *Vakuole*. Sie speichert Wasser und Nährstoffe." },
			{ id: "chloro", x: 150, y: 316, r: 32, label: "grünes Korn in der Pflanzenzelle", ask: "Grünes Korn:", answer: "ein *Chloroplast*. Er nutzt das Licht." },
		],
	},
	finalLook: "0 kern",
	hook: "Was haben Pflanze und Tier gemeinsam? Tipp die Teile der Zellen an!",
	found: "Drei Teile haben beide Zellen. Drei weitere hat nur die *Pflanzenzelle*.",
	pieces: [
		{
			title: "Baustein aller Lebewesen",
			text: "Mensch, Hund, Baum oder Wasserpest: Jedes Lebewesen besteht aus mindestens einer *Zelle*.",
			chips: [
				[c("animal", "Hund"), c("plant", "Baum"), c("body", "Mensch")],
				[c("plain", "bestehen aus"), c("mind", "Zellen")],
			],
		},
		{
			title: "Das haben beide",
			text: "Diese drei Teile findest du in jeder Tierzelle und in jeder Pflanzenzelle.",
			chips: [
				[c("body", "Zellmembran", "grenzt ab, lässt Stoffe durch")],
				[c("water", "Zellplasma", "füllt die Zelle")],
				[c("mind", "Zellkern", "steuert")],
			],
			look: "0 membran plasma kern",
		},
		{
			title: "Das hat nur die Pflanzenzelle",
			text: "Drei Teile kommen dazu. *Chloroplasten* gibt es nur in grünen Pflanzenteilen.",
			chips: [
				[c("plant", "Zellwand", "Halt und Form")],
				[c("water", "Vakuole", "Speicher, hält die Zelle straff")],
				[c("light", "Chloroplasten", "bilden Nährstoffe mit Licht")],
			],
			look: "0 wand vakuole chloro",
		},
		{
			title: "Zwiebel ohne Grün",
			text: "Die Zwiebel wächst unter der Erde. Dort ist kein Licht. Deshalb hat ihre Haut keine *Chloroplasten*, aber Zellwand und Vakuole.",
			look: "a1 b1 c0",
		},
	],
	rounds: [
		tune(
			"Zellen bauen",
			"Zellmembran, Zellplasma und Zellkern sind schon da. Was fehlt?",
			[
				{ id: "a", label: "Zellwand", stops: ["ohne", "mit"] },
				{ id: "b", label: "Vakuole", stops: ["ohne", "mit"] },
				{ id: "c", label: "Chloroplasten", stops: ["ohne", "mit"] },
			],
			[1, 0, 0],
			(s) => {
				const parts = ["Zellwand", "große Vakuole", "Chloroplasten"].filter((_, i) => s[i]);
				return `Zusätzlich eingebaut: ${parts.length ? parts.join(", ") : "nichts"}.`;
			},
			[
				["Bau eine Zelle aus der Mundschleimhaut.", (s) => !s[0] && !s[1] && !s[2], "Das ist eine Tierzelle. Braucht sie Zellwand, Vakuole oder Chloroplasten?"],
				["Bau eine Zelle aus dem grünen Wasserpestblatt.", (s) => s.every(Boolean), "Ein grünes Blatt im Licht hat alle drei Pflanzenteile."],
				["Bau eine Zelle aus der Zwiebelhaut.", (s) => s[0] === 1 && s[1] === 1 && s[2] === 0, "Die Zwiebel ist eine Pflanze, wächst aber im Dunkeln."],
			],
			"Drei Zellen, drei Baupläne.",
		),
		place(
			"boxes",
			"Gemeinsam oder nur Pflanze?",
			"Wohin gehört jeder Bestandteil?",
			[
				["beide", "Tier- und Pflanzenzelle", "body"],
				["pflanze", "nur Pflanzenzelle", "plant"],
			],
			[
				["Zellkern", "beide", "Jede dieser Zellen braucht eine Steuerung."],
				["Zellwand", "pflanze", "Tierzellen sind nur von der Membran umgeben."],
				["Zellmembran", "beide", "Jede Zelle ist nach außen abgegrenzt."],
				["Chloroplasten", "pflanze", "Tiere sind nicht grün und nutzen kein Licht zum Aufbau."],
				["Zellplasma", "beide", "Jede Zelle ist damit gefüllt."],
				["große Vakuole", "pflanze", "In der Tierzelle fehlt der große Speicher."],
			],
			"Drei gemeinsam, drei nur bei der Pflanze.",
		),
		place(
			"rows",
			"Wer macht was?",
			"Lege zu jeder Aufgabe den passenden Bestandteil.",
			[
				["steuern", "steuert die Zelle", "mind"],
				["halt", "gibt feste Form und Halt", "plant"],
				["licht", "bildet mit Licht Nährstoffe", "light"],
				["speicher", "speichert Wasser", "water"],
				["grenze", "grenzt ab und lässt Stoffe durch", "body"],
				["fuellen", "füllt den Innenraum", "water"],
			],
			[
				["Zellkern", "steuern", "Er ist die Steuerzentrale."],
				["Zellwand", "halt", "Sie ist die feste äußere Hülle."],
				["Chloroplasten", "licht", "Sie sind grün und nutzen das Licht."],
				["Vakuole", "speicher", "Sie ist die große Blase in der Mitte."],
				["Zellmembran", "grenze", "Sie ist das dünne Häutchen."],
				["Zellplasma", "fuellen", "Es ist die Flüssigkeit, in der alles liegt."],
			],
			"Jeder Bestandteil hat seine Aufgabe.",
		),
	],
	tips: [
		"Eine Tierzelle hat keine feste Wand und ist nicht grün.",
		"Grün und rechteckig: Von wem stammt diese Zelle?",
		"Was ist an jeder Pflanzenzelle außen besonders fest?",
	],
	own: choice(
		"light",
		"Welcher Teil der Zelle nutzt das Licht?",
		"der Chloroplast",
		[
			["der Zellkern", "Er steuert die Zelle."],
			["die Zellwand", "Sie gibt der Zelle Halt."],
		],
		"In den Chloroplasten bildet die Pflanze mit Licht Nährstoffe.",
		"Der Teil ist grün. Du findest ihn nur in grünen Pflanzenteilen.",
	),
	bonus: [
		choice(
			"t3",
			"Ein Salatblatt liegt lange ohne Wasser und wird schlapp. Welcher Bestandteil ist nicht mehr prall gefüllt?",
			"die Vakuole",
			[
				["der Zellkern", "Er steuert, speichert aber kein Wasser."],
				["der Chloroplast", "Er nutzt Licht. Der Wasserspeicher ist er nicht."],
			],
			"Ohne Wasser fehlt der Druck von innen und das Blatt hängt.",
			"Der gesuchte Teil speichert Wasser und drückt von innen gegen die Zellwand.",
		),
		choice(
			"claim",
			"Malik behauptet: „Alle Pflanzenzellen sind grün.“\nMit welchem Präparat kannst du ihn widerlegen?",
			"mit einer Zwiebelhaut",
			[
				["mit einem Wasserpestblatt", "Es ist grün. Das passt sogar zu seiner Behauptung."],
				["mit einer Mundschleimhaut", "Sie ist nicht grün, aber es sind keine Pflanzenzellen."],
			],
			"Die Zwiebelhaut stammt von einer Pflanze und hat trotzdem keine Chloroplasten. Ein Gegenbeispiel genügt.",
			"Du brauchst Zellen, die von einer Pflanze stammen und nicht grün sind.",
		),
	],
	again: "Die Auswertung der zwei Präparate noch einmal lesen",
	jobs: [
		"Vergleiche Pflanzen- und Tierzelle. Nenne zu jedem der sechs Teile die Aufgabe.",
		"Warum zeigen Zellen, dass Tier und Pflanze ähnlich gebaut sind? Und warum fehlt der Zwiebel das Grün?",
	],
	starts: ["Beide Zellen haben …", "Nur die Pflanzenzelle hat …", "Die Aufgabe der Vakuole ist …"],
	note: "Links Pflanze, rechts Tier. Beide haben einen Zellkern.",
};

const organism: StudioLesson = {
	id: "b5-organismus-ebenen",
	picture: levels,
	explore: {
		kind: "slide",
		from: "winzig",
		to: "ganzes Tier",
		label: "Ebene",
		stops: [
			"Eine *Zelle*: Diese Muskelzelle siehst du nur im Mikroskop.",
			"Viele Zellen bilden ein *Organ*: das Herz.",
			"Herz und Blutgefäße arbeiten zusammen: ein *Organsystem*.",
			"Alle Organsysteme zusammen: der Feldhase, ein *Organismus*.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Hier ist eine einzelne Zelle. Wozu gehört sie? Zoom Stück für Stück heraus!",
	found: "Zelle, Organ, Organsystem, Organismus: Das sind die vier *Organisationsebenen*.",
	pieces: [
		{
			title: "Organismus",
			text: "Ein *Organismus* ist ein eigenständiges Lebewesen. Er kann allein leben und sich fortpflanzen.",
			chips: [[c("animal", "Hauskatze"), c("plant", "Apfelbaum"), c("water", "Einzeller im Teich")]],
		},
		{
			title: "Von klein nach groß",
			text: "Viele Lebewesen sind in *Organisationsebenen* aufgebaut.",
			chips: [
				[c("body", "Zelle"), c("plain", "→"), c("body", "Organ")],
				[c("plain", "→"), c("body", "Organsystem"), c("plain", "→"), c("animal", "Organismus")],
			],
		},
		{
			title: "Nur ein Teil",
			text: "Eine Muskelzelle oder ein einzelnes Laubblatt ist kein Organismus. Beide gehören zu einem größeren Ganzen und können allein nicht dauerhaft leben.",
			chips: [
				[c("body", "Muskelzelle"), c("plain", "gehört zum"), c("animal", "Feldhasen")],
				[c("plant", "Laubblatt"), c("plain", "gehört zum"), c("plant", "Apfelbaum")],
			],
		},
		{
			title: "Auch Pflanzen haben Organe",
			text: "Ein *Laubblatt* ist ein Organ der Pflanze, so wie der *Magen* ein Organ des Tieres ist. Jedes Organ hat eine bestimmte Aufgabe.",
			chips: [
				[c("body", "Magen", "Organ des Tieres"), c("plain", "verdaut")],
				[c("plant", "Laubblatt", "Organ der Pflanze"), c("plain", "bildet Nährstoffe")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Von klein nach groß",
			"Lege die vier Kärtchen auf ihre Ebene.",
			[
				["s1", "Zelle", "body"],
				["s2", "Organ", "body"],
				["s3", "Organsystem", "body"],
				["s4", "Organismus", "animal"],
			],
			[
				["Muskelzelle des Herzens", "s1", "Das ist der kleinste Baustein."],
				["Herz", "s2", "Es besteht aus vielen Zellen und hat eine Aufgabe."],
				["Blutkreislaufsystem", "s3", "Hier arbeiten Herz und Blutgefäße zusammen."],
				["Feldhase", "s4", "Er lebt eigenständig und kann Junge bekommen."],
			],
			"Von der Zelle bis zum ganzen Hasen.",
		),
		place(
			"boxes",
			"Eigenständig oder nur ein Teil?",
			"Wer kann allein leben und sich fortpflanzen?",
			[
				["org", "Organismus", "plant"],
				["teil", "Teil davon", "body"],
			],
			[
				["Hauskatze", "org", "Sie lebt eigenständig."],
				["Laubblatt", "teil", "Allein kann es nicht dauerhaft leben."],
				["Einzeller im Teich", "org", "Eine Zelle, und doch ein ganzes Lebewesen."],
				["Magen", "teil", "Er ist ein Organ."],
				["Apfelbaum", "org", "Auch Pflanzen sind Organismen."],
				["Muskelzelle", "teil", "Sie braucht den Körper."],
			],
			"Der Einzeller zeigt: Auf die Größe kommt es nicht an.",
		),
		mixer(
			"Ist das Herz ein Organismus?",
			"Beantworte die Frage aus dem Heft.",
			null,
			[
				[
					"Das Herz ist",
					[
						["ein Organismus.", "Kann ein Herz allein leben?"],
						["ein Organ.", "Es hat eine bestimmte Aufgabe im Körper.", true],
						["eine Zelle.", "Das Herz besteht aus sehr vielen Zellen."],
					],
				],
				[
					"Allein kann es",
					[
						["nicht überleben und keine Nachkommen haben.", "Genau das fehlt ihm zum Organismus.", true],
						["wunderbar weiterleben.", "Ohne Körper bekommt es weder Sauerstoff noch Nährstoffe."],
					],
				],
				[
					"Im Körper arbeitet es zusammen mit",
					[
						["niemandem.", "Kein Organ arbeitet für sich allein."],
						["Lunge, Verdauung und Nerven.", "So lebt der ganze Organismus.", true],
					],
				],
			],
			"Damit ist die Heftfrage beantwortet.",
		),
	],
	tips: [
		"Wer kann allein leben und Nachkommen haben?",
		"Womit fängt alles an? Was siehst du nur im Mikroskop?",
		"Ohne Wurzel und Stängel: Kann das Blatt weiterleben?",
	],
	own: choice(
		"t1",
		"Auf welcher Ebene steht die Lunge?",
		"Organ",
		[
			["Zelle", "Die Lunge besteht aus sehr vielen Zellen."],
			["Organismus", "Allein kann sie nicht leben."],
		],
		"Die Lunge hat eine bestimmte Aufgabe im Atmungssystem. Sie ist ein Organ.",
		"Die Lunge besteht aus vielen Zellen und hat eine bestimmte Aufgabe.",
	),
	bonus: [
		order(
			"levels",
			"Hier ist sogar etwas dabei, das kleiner ist als eine Zelle.\nTipp alles vom Kleinsten bis zum Größten an.",
			["Zellkern", "Zelle der Magenwand", "Magen", "Verdauungssystem", "Hund"],
			"Der Zellkern ist nur ein Teil der Zelle. Danach folgen Zelle, Organ, Organsystem und Organismus.",
			"Der Zellkern liegt in einer Zelle. Was besteht aus vielen Zellen, was aus mehreren Organen?",
		),
		choice(
			"single",
			"Ein Einzeller im Teich und eine Blutzelle bestehen beide nur aus einer Zelle.\nWarum ist nur der Einzeller ein Organismus?",
			"Er lebt allein und vermehrt sich.",
			[
				["Er ist viel größer als eine Blutzelle.", "Auf die Größe kommt es nicht an."],
				["Er hat ein eigenes Herz.", "Ein Herz besteht aus vielen Zellen. Der Einzeller hat nur eine."],
				["Er lebt im Wasser.", "Auch das Blut ist flüssig. Der Ort entscheidet nicht."],
			],
			"Die Blutzelle ist auf den Körper angewiesen. Der Einzeller schafft alles mit einer einzigen Zelle.",
			"Was kann ein Organismus, das eine Blutzelle allein nicht kann?",
		),
	],
	again: "Die Ordnungskärtchen noch einmal lesen",
	jobs: [
		"Ordne die vier Kärtchen von klein nach groß und nenne jeweils die Ebene.",
		"Ist das Herz allein ein Organismus? Erkläre auch, wie die Ebenen zusammenarbeiten.",
	],
	starts: ["Die kleinste Ebene ist …", "Das Herz ist ein …", "Der Feldhase ist ein Organismus, weil …"],
	note: "Zellen, Herz, Kreislauf: Am Ende steht ein ganzer Hase!",
};
export const LIFE: StudioLesson[] = [signs, plants, cell, organism];
