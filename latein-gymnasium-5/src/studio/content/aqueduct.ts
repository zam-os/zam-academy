// Fourth site, the aqueduct: how a Latin sentence is built and taken apart.
import {
	ablative,
	atTheDoor,
	dogAndTime,
	fourArches,
	gardenGate,
	walk,
} from "../scenes/aqueduct";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, talk, tap, type } from "./make";

const parts: StudioLesson = {
	id: "l5-satzglieder-abfrage",
	topic: "Einen Satz knacken",
	picture: fourArches,
	explore: {
		kind: "beats",
		calls: ["Was geschieht?", "Wer tut es?", "Wen oder was?", "Wem?"],
		captions: [
			"*Equō aquam Quīntus dat.* Vier Wörter, vier leere Bögen. Wo fängst du an?",
			"*Dat*: gibt. Das Prädikat steht oft am Ende. Damit beginnst du.",
			"*Quīntus* steht im Nominativ. Er gibt etwas.",
			"*Aquam* steht im Akkusativ: Er gibt Wasser.",
			"*Equō* steht im Dativ: Er gibt dem Pferd Wasser. Geknackt!",
		],
	},
	finalLook: "4",
	hook: "*Equō aquam Quīntus dat.* Wer gibt wem was? Frag dich von Bogen zu Bogen durch.",
	found: "Übersetze nicht von links nach rechts. Such zuerst das Prädikat und frag dann von dort aus weiter.",
	pieces: [
		{
			kind: "text",
			title: "Immer dieselben Fragen",
			look: "4",
			text: "Prädikat, Subjekt, Objekte, dann der Rest: Wo? Wann? Womit?",
			chips: [[c("verb", "dat", "Was geschieht?"), c("nom", "Quīntus", "Wer?")], [c("acc", "aquam", "Wen? Was?"), c("dat", "equō", "Wem?")]],
		},
		{
			kind: "text",
			title: "Bei „sein“ gibt es kein Objekt",
			look: "2",
			text: "Nach *esse* steht ein Prädikatsnomen im Nominativ. Es sagt, was jemand ist.",
			chips: [[c("nom", "Quīntus"), c("nom", "discipulus", "Prädikatsnomen"), c("verb", "est.")]],
		},
		{
			kind: "text",
			title: "Attribute hängen am Nomen",
			look: "3",
			text: "Ein Genitiv oder ein Adjektiv beschreibt ein Nomen näher. Übersetze beide zusammen.",
			chips: [[c("nom", "vōx"), c("gen", "amīcī", "des Freundes")], [c("acc", "epistulam"), c("acc", "longam", "langen")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Schilder verteilen",
			"*Iūlia hodiē amīcae flōrēs dat.* Welches Wort ist was?",
			[
				["p", "Prädikat", "verb"],
				["s", "Subjekt", "nom"],
				["a", "Akkusativobjekt", "acc"],
				["d", "Dativobjekt", "dat"],
				["t", "Adverbiale: Wann?", "abl"],
			],
			[
				["dat", "p", "Was geschieht? Das ist das gebeugte Verb."],
				["Iūlia", "s", "Wer gibt? Nominativ."],
				["flōrēs", "a", "Wen oder was gibt sie? Blumen."],
				["amīcae", "d", "Wem gibt sie Blumen? Der Freundin."],
				["hodiē", "t", "Wann? „Heute“."],
			],
			"Julia gibt der Freundin heute Blumen.",
		),
		mark(
			"text",
			"Finde das Prädikat",
			"Tipp in jedem der drei Sätze das Prädikat an.",
			[
				["Dominum", "Das ist ein Akkusativ."],
				["servī", "Das ist das Subjekt: „die Sklaven“."],
				["timent.", "„Sie fürchten“: das Prädikat.", true],
				["In viā", "Das ist der Ort."],
				["clāmat", "„Er ruft“: das Prädikat.", true],
				["mercātor.", "Das ist das Subjekt: „der Händler“."],
				["Fīliae", "Das ist der Dativ: „der Tochter“."],
				["fābulam", "Das ist das Objekt."],
				["nārrat", "„Sie erzählt“: das Prädikat.", true],
				["māter.", "Das ist das Subjekt: „die Mutter“."],
			],
			"Das Prädikat steht oft am Ende, aber nicht immer.",
		),
		mixer(
			"Wer tut was mit wem?",
			"Wähle die richtige Übersetzung. Die Endung entscheidet.",
			null,
			[
				["*Mīlitem puer videt.* Das heißt:", [
					["~Der Junge sieht den Soldaten.", "*Mīlitem* ist Akkusativ, *puer* Nominativ.", true],
					["~Der Soldat sieht den Jungen.", "*Mīlitem* endet auf m: Er wird gesehen."],
				]],
				["*Mātrī fīlia epistulam scrībit.* Das heißt:", [
					["~Die Tochter schreibt der Mutter einen Brief.", "*Mātrī* ist Dativ.", true],
					["~Die Mutter schreibt der Tochter einen Brief.", "*Mātrī* heißt „der Mutter“ (wem?)."],
				]],
				["*Frāter meus mīles est.* Das heißt:", [
					["~Mein Bruder ist Soldat.", "*Mīles* ist Prädikatsnomen.", true],
					["~Mein Bruder sieht den Soldaten.", "Bei *est* gibt es kein Objekt."],
				]],
			],
			"Die Reihenfolge täuscht dich nicht mehr.",
		),
	],
	tips: [
		"Welches Wort steht im Aquädukt im ersten Bogen?",
		"Bei *est* gibt es kein Objekt. *Amīcus* sagt, was Marcus ist.",
		"Wer gibt? Nur ein Wort steht im Nominativ.",
	],
	slips: [
		"Das Subjekt kann überall stehen. Links steht oft etwas anderes.",
		"Präpositionen und Adjektive klärst du erst am Schluss.",
	],
	transfer: [
		tap("t1", "Tipp das Subjekt an.", ["Canem", "in", "hortō", "servus", "quaerit."], [3], "*Servus* ist Nominativ: Der Sklave sucht den Hund."),
		choice(
			"t2",
			"*Rēgīnae nūntius dōna portat.* Wem bringt der Bote Geschenke?",
			"~der Königin",
			[
				["~dem Boten", "*Nūntius* ist das Subjekt: Er bringt."],
				["~den Geschenken", "*Dōna* ist das, was er bringt."],
			],
			"*Rēgīnae* ist hier Dativ.",
		),
		type("t3", "Welches Satzglied ist *magister* in *Pater meus magister est*? (ein Wort)", ["Prädikatsnomen"], "Bei *esse* steht ein Prädikatsnomen im Nominativ."),
		choice(
			"t4",
			"Wonach fragst du zuletzt?",
			"~nach Ort, Zeit und Attributen",
			[
				["~nach dem Subjekt", "Danach fragst du gleich nach dem Prädikat."],
				["~nach dem Prädikat", "Damit fängst du an."],
			],
			"Erst das Gerüst, dann die Einzelheiten.",
		),
	],
	again: "Fragen noch einmal lesen",
	jobs: [
		"Zerlege den Satz über den Dichter mit den Fragen und übersetze ihn.",
		"Warum passt „Den Freund lobt der Herr“, aber nicht „Der Freund lobt den Herrn“?",
	],
	starts: ["Das Prädikat heißt …", "Wer tut etwas? …", "*Amīcum* endet auf …"],
	card: ["Equō aquam Quīntus dat.", "Quintus gibt dem Pferd Wasser."],
};

const government: StudioLesson = {
	id: "l5-rektion-wortstellung",
	topic: "Welcher Fall folgt?",
	picture: gardenGate,
	explore: {
		kind: "choose",
		options: [
			{ text: "in hortō", say: "*In hortō lūdit.* Wo spielt er? Im Garten. *In* mit Ablativ." },
			{ text: "in hortum", say: "*In hortum currit.* Wohin läuft er? In den Garten. *In* mit Akkusativ." },
			{ text: "ex hortō", say: "*Ex hortō venit.* Er kommt aus dem Garten. *Ex* steht immer mit Ablativ." },
			{ text: "ad hortum", say: "*Ad hortum ambulat.* Er geht zum Garten. *Ad* steht immer mit Akkusativ." },
		],
	},
	finalLook: "1",
	hook: "*Hortō* oder *hortum*: Ein Buchstabe entscheidet, wo Marcus ist. Probier es aus!",
	found: "Auf die Frage „Wo?“ steht *in* mit Ablativ, auf die Frage „Wohin?“ mit Akkusativ.",
	pieces: [
		{
			kind: "text",
			title: "Jede Präposition hat ihren Fall",
			look: "3",
			text: "Lerne sie in zwei Gruppen. Nur *in* und *sub* können beides.",
			chips: [
				[c("abl", "ā, ab, cum, dē"), c("abl", "ē, ex, prō, sine")],
				[c("acc", "ad, ante, post"), c("acc", "per, propter, trāns, inter")],
			],
		},
		{
			kind: "text",
			title: "Verben mit Überraschung",
			look: "4",
			text: "*Iuvāre* (helfen) steht mit dem Akkusativ. *Pārēre*, *nocēre*, *studēre* und *crēdere* stehen mit dem Dativ.",
			chips: [[c("acc", "Amīcum"), c("verb", "iuvō.", "Ich helfe dem Freund.")], [c("dat", "Magistrō"), c("verb", "pāreō.", "Ich gehorche dem Lehrer.")]],
		},
		{
			kind: "text",
			title: "Die Wörter halten Abstand",
			look: "2",
			text: "Was zusammengehört, steht manchmal getrennt. Die Endungen helfen dir, die Partner zu finden.",
			chips: [[c("abl", "Magnā"), c("nom", "puer"), c("abl", "vōce"), c("verb", "clāmat.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Zwei Mannschaften",
			"Welcher Fall folgt auf die Präposition?",
			[
				["abl", "mit Ablativ", "abl"],
				["acc", "mit Akkusativ", "acc"],
			],
			[
				["cum", "abl", "*Cum amīcō*: mit dem Freund."],
				["sine", "abl", "*Sine aquā*: ohne Wasser."],
				["dē", "abl", "*Dē monte*: vom Berg herab."],
				["ad", "acc", "*Ad portam*: zum Tor."],
				["per", "acc", "*Per silvam*: durch den Wald."],
				["trāns", "acc", "*Trāns flūmen*: über den Fluss."],
			],
			"Beide Mannschaften sind komplett.",
		),
		mixer(
			"Wo oder wohin?",
			"Setz den richtigen Fall ein.",
			null,
			[
				["*Senātōrēs in*", [
					["cūriā", "Wo sitzen sie? Ablativ.", true],
					["cūriam", "Sie sitzen schon dort. Also „Wo?“."],
				], "*sedent.*"],
				["*Nūntius in*", [
					["cūriam", "Wohin läuft er? Akkusativ.", true],
					["cūriā", "Er läuft hinein. Also „Wohin?“."],
				], "*currit.*"],
				["*Puella cum*", [
					["mātre", "*Cum* steht immer mit Ablativ.", true],
					["mātrem", "*Cum* fragt nie „Wohin?“. Es steht immer mit Ablativ."],
				], "*venit.*"],
				["*Servus trāns*", [
					["viam", "*Trāns* steht immer mit Akkusativ.", true],
					["viā", "*Trāns* gehört zur Akkusativ-Mannschaft."],
				], "*ambulat.*"],
			],
			"Alle sind dort, wo sie hingehören.",
		),
		mixer(
			"Helfen, gehorchen, schaden",
			"Welchen Fall verlangt das Verb?",
			null,
			[
				["*Fīlius*", [
					["patrī", "*Pārēre* steht mit dem Dativ, wie im Deutschen.", true],
					["patrem", "Wem gehorcht er? Hier braucht es den Dativ."],
				], "*pāret.*"],
				["*Medicus*", [
					["servum", "*Iuvāre* steht mit dem Akkusativ, anders als im Deutschen.", true],
					["servō", "Auf Deutsch heißt es „dem Sklaven“. *Iuvāre* verlangt aber den Akkusativ."],
				], "*iuvat.*"],
				["*Tempestās*", [
					["nautīs", "*Nocēre* (schaden) steht mit dem Dativ.", true],
					["nautās", "Wem schadet der Sturm? Dativ."],
				], "*nocet.*"],
			],
			"Du kennst die Überraschungen.",
		),
	],
	tips: [
		"Denk an *Amīcum iuvō.*",
		"Wohin? Und der Stamm von *urbs* heißt *urb-*.",
		"*Iuvāre* hat denselben Fall wie *vidēre*. Der Stamm heißt *mātr-*.",
	],
	slips: [
		"*Amīcī* kann Genitiv sein. Mit *iuvāre* steht er aber nicht.",
		"*Amīcō* passt zu *cum*. Bei *iuvāre* denkst du besser an „unterstützen“.",
	],
	transfer: [
		type("t1", "Ergänze *silva*: *Puerī in ___ currunt.* (Wohin?)", ["silvam"], "Wohin? Akkusativ."),
		choice(
			"t2",
			"Was heißt „ohne den Vater“?",
			"sine patre",
			[
				["sine patrem", "*Sine* steht mit dem Ablativ."],
				["sine patris", "*Patris* ist Genitiv."],
			],
			"*Sine* gehört zur Ablativ-Mannschaft.",
		),
		tap("t3", "Welche zwei Wörter gehören zusammen?", ["Multōs", "in", "forō", "amīcōs", "vidēmus."], [0, 3], "*Multōs amīcōs*: beide Akkusativ Plural."),
		choice(
			"t4",
			"*Līberī mātrem iuvant.* Was heißt das?",
			"~Die Kinder helfen der Mutter.",
			[
				["~Die Mutter hilft den Kindern.", "*Mātrem* ist das Objekt."],
				["~Die Kinder gehorchen der Mutter.", "Das wäre *mātrī pārent*."],
			],
			"*Iuvāre* mit Akkusativ, auf Deutsch mit Dativ.",
		),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Vergleiche den Satz über den Senator mit deiner Übersetzung. Wo steht das Verb? Was ist getrennt?",
		"Begründe bei jedem Nomen den Fall und übersetze den langen Satz.",
	],
	starts: ["Auf Deutsch steht das Verb …", "*Ad* verlangt …", "*Pārēre* steht mit …"],
	card: ["Amīcum iuvō.", "Ich helfe dem Freund."],
};

const three: StudioLesson = {
	id: "l5-kasus-gen-dat-akk",
	topic: "Besitz und Dauer",
	picture: dogAndTime,
	explore: {
		kind: "choose",
		options: [
			{ text: "Canis Mārcī", say: "*Canis Mārcī*: der Hund des Marcus. Der Genitiv nennt den Besitzer." },
			{ text: "Mārcō canis est.", say: "Wörtlich: „Dem Marcus ist ein Hund.“ Gutes Deutsch: Marcus hat einen Hund." },
			{ text: "Trēs hōrās lūdunt.", say: "*Trēs hōrās*: drei Stunden lang. Der Akkusativ sagt, wie lange." },
		],
	},
	finalLook: "2",
	hook: "Wem gehört der Hund? Latein kann es auf zwei Arten sagen. Finde beide.",
	found: "Genitiv heißt „von wem“, Dativ mit *esse* heißt „haben“. Und der Akkusativ kann sagen, wie lange etwas dauert.",
	pieces: [
		{
			kind: "text",
			title: "Genitiv: Wessen?",
			look: "1",
			text: "Er zeigt, wem etwas gehört oder wovon es ein Teil ist. Er kann auch bei *esse* stehen.",
			chips: [[c("nom", "pars"), c("gen", "urbis", "ein Teil der Stadt")], [c("gen", "Deōrum"), c("verb", "est.", "Es gehört den Göttern.")]],
		},
		{
			kind: "text",
			title: "Dativ mit esse: haben",
			look: "2",
			text: "Aus dem Dativ wird das deutsche Subjekt. *Mihi* heißt dann „ich habe“.",
			chips: [[c("dat", "Mihi"), c("nom", "liber"), c("verb", "est.", "Ich habe ein Buch.")]],
		},
		{
			kind: "text",
			title: "Akkusativ: Wie lange?",
			look: "3",
			text: "Bei einer Zeitdauer steht der Akkusativ ohne Präposition. Im Deutschen hilft das Wort „lang“.",
			chips: [[c("acc", "decem annōs", "zehn Jahre lang")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Sag es auf gutem Deutsch",
			"Leg die lateinischen Sätze daneben.",
			[
				["a", "Ich habe viele Freunde.", "dat"],
				["b", "Du hast ein Pferd.", "dat"],
				["c", "Der Dichter hat zwei Söhne.", "dat"],
				["d", "Wir haben keinen Sklaven.", "dat"],
			],
			[
				["Mihi multī amīcī sunt.", "a", "*Mihi* heißt „mir“: „Mir sind …“."],
				["Tibi equus est.", "b", "*Tibi* heißt „dir“."],
				["Poētae duo fīliī sunt.", "c", "*Poētae* ist hier Dativ: „dem Dichter“."],
				["Nōbīs servus nōn est.", "d", "*Nōbīs* heißt „uns“."],
			],
			"„Mir ist“ wird „ich habe“.",
		),
		place(
			"boxes",
			"Drei Fragen",
			"Worauf antwortet der Ausdruck?",
			[
				["w", "Wessen?", "gen"],
				["l", "Wie lange?", "acc"],
				["h", "Wer hat etwas?", "dat"],
			],
			[
				["vīlla dominī", "w", "Das Landhaus des Herrn."],
				["vōx rēgis", "w", "Die Stimme des Königs."],
				["multōs annōs", "l", "Viele Jahre lang."],
				["duōs diēs", "l", "Zwei Tage lang."],
				["Rēgī urbs est.", "h", "Dem König ist eine Stadt: Er hat sie."],
				["Iūliae soror est.", "h", "Der Julia ist eine Schwester: Sie hat eine."],
			],
			"Drei Fälle, drei Fragen.",
		),
		talk(
			"Neue Nachbarn",
			"Iulia fragt, Marcus antwortet mit dem Dativ des Besitzers.",
			"iulia",
			"marcus",
			[
				["Estne tibi soror, Mārce?", [
					["Mihi soror est.", "„Mir ist“, also „ich habe“.", true],
					["Mē soror est.", "*Mē* ist Akkusativ. „Mir“ heißt *mihi*."],
				]],
				["Quot canēs tibi sunt?", [
					["Mihi ūnus canis est.", "Einer: *est* im Singular.", true],
					["Tibi ūnus canis est.", "Damit sagst du, dass Iulia einen Hund hat."],
				]],
				["Quamdiū hodiē lūdis?", [
					["Duās hōrās.", "Wie lange? Akkusativ.", true],
					["Secundā hōrā.", "Das heißt „in der zweiten Stunde“. Gefragt ist die Dauer."],
				]],
			],
			"Venī! Nunc lūdimus!",
			"Du kannst über Familie, Tiere und Zeit reden.",
		),
	],
	tips: [
		"Mach aus dem Dativ das deutsche Subjekt.",
		"*Nōbīs* heißt „uns“. „Uns sind viele Bücher.“ Und jetzt schöner?",
		"Wie bei *trēs hōrās*. Welcher Fall sagt, wie lange?",
	],
	slips: [
		"Das ist zu wörtlich. So sagt das niemand auf Deutsch.",
		"Dann stünde *Mārcus* im Nominativ. Hier steht aber *Mārcō*.",
	],
	transfer: [
		choice(
			"t1",
			"*Vōbīs pulchra vīlla est.* Was heißt das?",
			"~Ihr habt ein schönes Landhaus.",
			[
				["~Euer Landhaus ist schön.", "Das wäre *vīlla vestra pulchra est*."],
				["~Ihr seid ein schönes Landhaus.", "*Vōbīs* ist Dativ, nicht Nominativ."],
			],
			"„Euch ist“ wird „ihr habt“.",
		),
		type("t2", "Ergänze „ich habe“ mit einem Wort: *___ duo frātrēs sunt.*", ["Mihi"], "„Mir sind zwei Brüder.“"),
		tap("t3", "Welche zwei Wörter sagen, wie lange?", ["Rōmānī", "sex", "diēs", "nāvigant."], [1, 2], "*Sex diēs*: sechs Tage lang."),
		choice(
			"t4",
			"*Hortus rēgīnae est.* Was heißt das?",
			"~Der Garten gehört der Königin.",
			[
				["~Der Garten ist eine Königin.", "*Rēgīnae* ist kein Nominativ."],
				["~Die Königin ist im Garten.", "Das wäre *rēgīna in hortō est*."],
			],
			"Ob Genitiv oder Dativ: Der Garten gehört ihr.",
		),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Übersetze den Satz über die Kinder und benenne die drei besonderen Fälle.",
		"Forme den Satz mit *habet* um. Was wird aus Subjekt und Verb?",
	],
	starts: ["*Līberīs* ist …", "*Trēs hōrās* sagt, …", "Aus *domina* wird …"],
	card: ["Mihi canis est.", "Ich habe einen Hund."],
};

const instrument: StudioLesson = {
	id: "l5-ablativ-funktionen",
	topic: "Vier Fragen an den Ablativ",
	picture: ablative,
	explore: {
		kind: "choose",
		options: [
			{ text: "stilō", say: "Womit schreibt sie? Mit dem Griffel. Das ist der Ablativ des Mittels." },
			{ text: "gaudiō", say: "Warum ruft er? Vor Freude. Das ist der Ablativ des Grundes." },
			{ text: "cibō", say: "Wovon hält er den Hund ab? Vom Futter. Das ist der Ablativ der Trennung." },
			{ text: "prīmā hōrā", say: "Wann kommen sie? In der ersten Stunde. Das ist der Ablativ der Zeit." },
		],
	},
	finalLook: "1",
	hook: "Ein Fall, vier Bedeutungen. Tipp ein Wort an: Welche Frage passt dazu?",
	found: "Frag den Ablativ: Womit? Warum? Wovon? Wann? Die passende Frage liefert die Übersetzung.",
	pieces: [
		{
			kind: "text",
			title: "Sache oder Person?",
			look: "1",
			text: "Mit einer Sache: nur der Ablativ. Mit einer Person: immer *cum* dazu.",
			chips: [[c("abl", "gladiō"), c("verb", "pugnat", "mit dem Schwert")], [c("abl", "cum amīcō"), c("verb", "pugnat", "mit dem Freund")]],
		},
		{
			kind: "text",
			title: "Gefühle als Grund",
			look: "2",
			text: "Bei Gefühlen fragst du „Warum?“. Auf Deutsch heißt es „vor Freude“ oder „aus Furcht“.",
			chips: [[c("abl", "Timōre"), c("verb", "fugiunt.", "Sie fliehen aus Furcht.")]],
		},
		{
			kind: "text",
			title: "Wann oder wie lange?",
			look: "4",
			text: "Der Zeitpunkt steht im Ablativ, die Dauer im Akkusativ. Vergleiche genau.",
			chips: [[c("abl", "quīntā hōrā", "in der fünften Stunde")], [c("acc", "quīnque hōrās", "fünf Stunden lang")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Womit, warum, wovon, wann?",
			"Welche Frage passt zum Ablativ?",
			[
				["m", "Womit?", "nom"],
				["g", "Warum?", "gen"],
				["t", "Wovon?", "verb"],
				["z", "Wann?", "abl"],
			],
			[
				["Gladiō pugnat.", "m", "Das Schwert ist das Werkzeug."],
				["Oculīs vidēmus.", "m", "Mit den Augen sehen wir."],
				["Īrā clāmat.", "g", "*Īra* ist der Zorn, ein Gefühl."],
				["Servum labōre līberat.", "t", "Er befreit ihn von der Arbeit."],
				["Nocte dormīmus.", "z", "*Nocte* heißt „nachts“."],
				["Secundō annō vēnit.", "z", "Im zweiten Jahr."],
			],
			"Der Ablativ hat keine Geheimnisse mehr.",
		),
		mixer(
			"Mit oder ohne cum?",
			"Sache oder Person? Entscheide.",
			null,
			[
				["*Mārcus*", [
					["cum sorōre", "Die Schwester ist eine Person: mit *cum*.", true],
					["sorōre", "Bei einer Person brauchst du *cum*."],
				], "*ambulat.*"],
				["*Nauta nāvem*", [
					["rēmīs", "Ruder sind Sachen: ohne *cum*.", true],
					["cum rēmīs", "Ruder sind ein Werkzeug. *Cum* fällt weg."],
				], "*movet.*"],
				["*Avus*", [
					["cum canibus", "Tiere begleiten wie Personen: mit *cum*.", true],
					["canibus", "Die Hunde begleiten ihn. Da steht *cum*."],
				], "*venit.*"],
			],
			"Werkzeug ohne, Begleitung mit *cum*.",
		),
		place(
			"rows",
			"Gutes Deutsch",
			"Leg den Ablativ zur Übersetzung.",
			[
				["1", "aus Furcht", "gen"],
				["2", "mit dem Schild", "nom"],
				["3", "in der dritten Stunde", "abl"],
				["4", "von der Gefahr (befreien)", "verb"],
				["5", "mit dem Vater", "nom"],
			],
			[
				["timōre", "1", "*Timor* ist die Furcht, ein Gefühl."],
				["scūtō", "2", "Eine Sache, darum ohne *cum*."],
				["tertiā hōrā", "3", "*Tertius* heißt „der dritte“."],
				["perīculō", "4", "*Perīculum* ist die Gefahr."],
				["cum patre", "5", "Eine Person, darum mit *cum*."],
			],
			"So klingt es richtig deutsch.",
		),
	],
	tips: [
		"Freude ist ein Gefühl. Welche der vier Fragen passt?",
		"Wann? Und *tertius* heißt „der dritte“.",
		"Wovon hält Quintus den Hund ab? Wie heißt dieser Ablativ?",
	],
	slips: [
		"Freude ist kein Werkzeug. Frag anders.",
		"*Gaudiō* nennt keinen Zeitpunkt.",
	],
	transfer: [
		choice(
			"t1",
			"*Aquā flammam exstinguunt.* Welche Frage passt zu *aquā*?",
			"~Womit?",
			[
				["~Wann?", "Wasser ist kein Zeitpunkt."],
				["~Warum?", "Wasser ist kein Gefühl, sondern hier ein Mittel."],
			],
			"Sie löschen die Flamme mit Wasser.",
		),
		choice(
			"t2",
			"Was heißt „mit der Freundin“?",
			"cum amīcā",
			[
				["amīcā", "Bei Personen steht *cum* dabei."],
				["cum amīcam", "*Cum* steht mit dem Ablativ."],
			],
			"Eine Person begleitet: *cum* und Ablativ.",
		),
		tap("t3", "Welche zwei Wörter nennen einen Zeitpunkt?", ["Decimō", "annō", "mīlitēs", "gladiīs", "pugnant."], [0, 1], "*Decimō annō*: im zehnten Jahr."),
		type("t4", "Übersetze *dolōre* (von *dolor*, Schmerz): *Puer dolōre clāmat.* Der Junge schreit vor ___.", ["Schmerz", "Schmerzen"], "Ablativ des Grundes: vor Schmerz."),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Welche Frage passt zu jedem der vier Sätze? Benenne den Ablativ und übersetze.",
		"Vergleiche Zeitpunkt, Begleitung und Dauer. Schreib zu jedem Ausdruck einen deutschen Satz.",
	],
	starts: ["*Rēmīs* antwortet auf …", "*Nocte* heißt …", "Bei Personen steht …"],
	card: ["Stilō scrībō.", "Ich schreibe mit dem Griffel."],
};

const clauses: StudioLesson = {
	id: "l5-satzarten-nebensaetze",
	topic: "Fragen und Nebensätze",
	picture: walk,
	explore: {
		kind: "choose",
		options: [
			{ text: "quod sōl lūcet", say: "*Quod* heißt „weil“: Wir gehen spazieren, weil die Sonne scheint." },
			{ text: "quamquam pluit", say: "*Quamquam* heißt „obwohl“: Wir gehen spazieren, obwohl es regnet." },
			{ text: "postquam cēnāvimus", say: "*Postquam* heißt „nachdem“: Wir gehen spazieren, nachdem wir gegessen haben." },
			{ text: "sī Iūlia venit", say: "*Sī* heißt „wenn“: Wir gehen spazieren, wenn Julia kommt." },
		],
	},
	finalLook: "1",
	hook: "*Ambulāmus*, wir gehen spazieren. Aber warum, wann, trotz wem? Tausch den Nebensatz!",
	found: "Der Hauptsatz bleibt gleich. Das kleine Wort am Anfang des Nebensatzes ändert den Sinn.",
	pieces: [
		{
			kind: "text",
			title: "Vier Sinnrichtungen",
			look: "4",
			text: "Zeit, Grund, Bedingung, Gegengrund: So heißen die vier Arten von Nebensätzen.",
			chips: [
				[c("abl", "postquam, dum", "Zeit"), c("verb", "quod, quia", "Grund")],
				[c("acc", "sī, nisi", "Bedingung"), c("dat", "quamquam", "Gegengrund")],
			],
		},
		{
			kind: "text",
			title: "Drei Fragesignale",
			look: "2",
			text: "Angehängtes *-ne* fragt offen. *Nōnne* erwartet ein Ja, *num* erwartet ein Nein.",
			chips: [[c("verb", "Venīsne?", "Kommst du?")], [c("verb", "Num dormīs?", "Du schläfst doch nicht?")]],
		},
		{
			kind: "text",
			title: "Quī am Satzanfang",
			look: "3",
			text: "Steht *quī* oder *quam* nach einem Punkt, knüpft es an den Satz davor an. Übersetze mit „dieser“ oder „diese“.",
			chips: [[c("nom", "Servus venit."), c("nom", "Quī"), c("verb", "rīdet.", "Dieser lacht.")]],
		},
	],
	rounds: [
		mixer(
			"Welches kleine Wort passt?",
			"Verbinde die beiden Sätze sinnvoll.",
			null,
			[
				["*Puerī rīdent,*", [
					["quod", "„Weil“: Der Lehrer macht einen Scherz.", true],
					["quamquam", "„Obwohl“ passt nicht. Der Scherz ist der Grund."],
				], "*magister iocum facit.*"],
				["*Mīlitēs pugnant,*", [
					["quamquam", "„Obwohl“: Sie sind müde und kämpfen trotzdem.", true],
					["quod", "Müde zu sein ist kein Grund zu kämpfen."],
				], "*fessī sunt.*"],
				["*Frāter gaudet,*", [
					["postquam", "„Nachdem“: Zuerst kam der Brief.", true],
					["nisi", "*Nisi* heißt „wenn nicht“."],
				], "*epistulam lēgit.*"],
				["*Nōn lūdimus,*", [
					["nisi", "„Wenn nicht“: Ohne euch spielen wir nicht.", true],
					["quia", "*Quia* heißt „weil“. Dass ihr kommt, ist kein Grund gegen das Spiel."],
				], "*vōs venītis.*"],
			],
			"Vier Gelenke für vier Sätze.",
		),
		place(
			"boxes",
			"Welche Antwort wird erwartet?",
			"Hör auf das Signal am Anfang.",
			[
				["o", "offen: Ja oder Nein", "nom"],
				["j", "erwartet: Ja", "gen"],
				["n", "erwartet: Nein", "verb"],
			],
			[
				["Audīsne mē?", "o", "Angehängtes *-ne* fragt offen."],
				["Estne pater in vīllā?", "o", "*-ne* am ersten Wort: offen."],
				["Nōnne Rōma magna est?", "j", "*Nōnne*: Rom ist doch groß, oder?"],
				["Nōnne venīs?", "j", "*Nōnne* heißt „etwa nicht?“."],
				["Num canis legit?", "n", "Ein Hund liest doch nicht!"],
				["Num hostēs amās?", "n", "*Num* erwartet ein Nein."],
			],
			"Du hörst schon die Antwort.",
		),
		mark(
			"text",
			"Dieser, diese, dieses",
			"Tipp die zwei Pronomen an, die an den Satz davor anknüpfen.",
			[
				["Lūcia epistulam scrībit.", "Hier beginnt die Geschichte."],
				["Quam", "„Diesen“ (Brief): weiblich, weil *epistula* weiblich ist.", true],
				["servus portat.", "Der Sklave trägt ihn."],
				["Deinde amīcus venit.", "*Deinde* heißt „dann“."],
				["Quī", "„Dieser“ (der Freund).", true],
				["statim respondet.", "*Statim* heißt „sofort“."],
			],
			"Zwei Sätze, elegant verknüpft.",
		),
	],
	tips: [
		"Denk an den Spaziergang im Regen.",
		"Es wird ein Ja erwartet. Wie fragst du dann auf Deutsch?",
		"*Quī* steht nach einem Punkt. Auf Deutsch steht dann „d…“.",
	],
	slips: [
		"„Nachdem“ heißt *postquam*.",
		"„Falls“ heißt *sī*.",
	],
	transfer: [
		choice(
			"t1",
			"*Dum pater dormit, puerī tacent.* Wann schweigen die Jungen?",
			"~während der Vater schläft",
			[
				["~nachdem der Vater geschlafen hat", "Das wäre *postquam*."],
				["~obwohl der Vater schläft", "Das wäre *quamquam*."],
			],
			"*Dum* heißt „während“.",
		),
		type("t2", "Ergänze „wenn“: *___ tacētis, magister gaudet.*", ["Sī"], "*Sī* leitet eine Bedingung ein."),
		tap("t3", "Tipp das Wort an, das den Nebensatz einleitet.", ["Cīvēs", "gaudent,", "quia", "pāx", "est."], [2], "*Quia* heißt „weil“."),
		choice(
			"t4",
			"Welche Frage erwartet ein Nein?",
			"Num equus cantat?",
			[
				["Nōnne equus currit?", "*Nōnne* erwartet ein Ja."],
				["Curritne equus?", "*-ne* fragt offen."],
			],
			"*Num* heißt „etwa?“.",
		),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Finde Hauptsatz und Nebensätze im Satz über die Soldaten. Welche Sinnrichtung haben sie?",
		"Schreib eine Frage mit *-ne* und eine mit *num*. Warum steht nach *postquam* oft das Perfekt?",
	],
	starts: ["Der Hauptsatz ist …", "*Quamquam* zeigt …", "Auf Deutsch steht nach „nachdem“ …"],
	card: ["Ambulāmus, quamquam pluit.", "Wir gehen spazieren, obwohl es regnet."],
};

const reported: StudioLesson = {
	id: "l5-aci",
	topic: "Der AcI",
	picture: atTheDoor,
	explore: {
		kind: "beats",
		calls: ["Horchen", "Wen hört sie?", "Was tut er?", "Tür auf!"],
		captions: [
			"Lucia wartet vor dem Haus. War da etwas?",
			"*Audiō …* Ich höre … Schritte!",
			"*Audiō Mārcum …* Ich höre Marcus …",
			"*Audiō Mārcum venīre.* Ich höre, dass Marcus kommt.",
			"*Audiō Mārcum vēnisse.* Ich höre, dass Marcus gekommen ist.",
		],
	},
	finalLook: "4",
	hook: "Lucia hört etwas an der Tür. Horch mit! Wie viele Wörter braucht ein lateinischer dass-Satz?",
	found: "Zwei Wörter genügen: ein Akkusativ und ein Infinitiv. Darum heißt die Form AcI: *Accūsātīvus cum Īnfīnītīvō*.",
	pieces: [
		{
			kind: "text",
			title: "In drei Schritten ins Deutsche",
			look: "3",
			text: "Kopfverb und „dass“. Der Akkusativ wird Subjekt. Der Infinitiv wird Prädikat.",
			chips: [[c("verb", "Videō"), c("acc", "patrem"), c("nom", "legere.")], [c("verb", "~Ich sehe, dass"), c("acc", "~der Vater"), c("nom", "~liest.")]],
		},
		{
			kind: "text",
			title: "Kopfverben",
			look: "1",
			text: "Der AcI steht nach Verben des Sagens, Denkens, Wahrnehmens und Fühlens.",
			chips: [[c("verb", "dīcere, scīre"), c("verb", "audīre, gaudēre"), c("verb", "cōnstat", "es steht fest")]],
		},
		{
			kind: "text",
			title: "Gleichzeitig oder vorher?",
			look: "4",
			text: "Infinitiv Präsens: Es geschieht zur selben Zeit. Infinitiv Perfekt mit *-isse*: Es geschah vorher.",
			chips: [[c("nom", "venīre", "gleichzeitig"), c("nom", "vēnisse", "vorher")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Drei Teile",
			"*Mīlitēs sciunt ducem dormīre.* Leg jedes Stück zu seiner Aufgabe.",
			[
				["k", "Kopfverb", "verb"],
				["a", "wird „dass der …“", "acc"],
				["i", "wird Prädikat", "nom"],
				["s", "Subjekt im Hauptsatz", "stem"],
			],
			[
				["sciunt", "k", "„Sie wissen“ löst den AcI aus."],
				["ducem", "a", "Der Akkusativ wird im dass-Satz zum Subjekt."],
				["dormīre", "i", "Aus dem Infinitiv wird „schläft“."],
				["Mīlitēs", "s", "Nominativ: Die Soldaten wissen etwas."],
			],
			"Die Soldaten wissen, dass der Anführer schläft.",
		),
		mixer(
			"Heute oder vorher?",
			"Übersetze mit dem richtigen Zeitverhältnis.",
			null,
			[
				["*Videō puellam currere.* Ich sehe, dass das Mädchen", [
					["~läuft.", "Infinitiv Präsens: gleichzeitig.", true],
					["~gelaufen ist.", "Das wäre *cucurrisse*."],
				]],
				["*Sciō patrem scrīpsisse.* Ich weiß, dass der Vater", [
					["~geschrieben hat.", "Infinitiv Perfekt: vorher.", true],
					["~schreibt.", "Das wäre *scrībere*."],
				]],
				["*Audiēbam mātrem cantāre.* Ich hörte, dass die Mutter", [
					["~sang.", "Gleichzeitig mit „ich hörte“.", true],
					["~gesungen hatte.", "Das wäre *cantāvisse*."],
				]],
				["*Sciēbam hostēs fūgisse.* Ich wusste, dass die Feinde", [
					["~geflohen waren.", "Vorher, noch vor „ich wusste“.", true],
					["~flohen.", "Das wäre *fugere*, also gleichzeitig."],
				]],
			],
			"Du triffst jede Zeitstufe.",
		),
		mixer(
			"Bau den AcI",
			"Setz den richtigen Fall und die richtige Form ein.",
			null,
			[
				["*Magister dīcit*", [
					["discipulōs", "Im AcI steht das Subjekt im Akkusativ.", true],
					["discipulī", "Der Nominativ passt hier nicht. AcI beginnt mit A wie Akkusativ."],
				], "*tacēre.*"],
				["*Cōnstat Rōmam magnam*", [
					["esse.", "Im AcI steht der Infinitiv.", true],
					["est.", "*Est* ist gebeugt. Der AcI braucht den Infinitiv."],
				]],
				["*Mārcus dīcit*", [
					["sē", "*Sē* zeigt zurück auf Marcus: dass er selbst müde ist.", true],
					["eum", "*Eum* wäre ein anderer."],
				], "*fessum esse.*"],
			],
			"Dreimal A, dreimal I.",
		),
	],
	tips: [
		"*Clāmāvisse* hat *-isse*. Und *audīvī* ist schon Vergangenheit.",
		"*Venīre* ist Infinitiv Präsens: jetzt gerade.",
		"*Lēgisse* liegt vor „ich glaubte“. Auf Deutsch: Plusquamperfekt.",
	],
	slips: [
		"„Ich höre“ wäre *audiō*. Hier steht *audīvī*.",
		"Für „gerade“ bräuchte es *clāmāre*.",
	],
	transfer: [
		tap("t1", "Tipp die beiden Teile des AcI an.", ["Pater", "gaudet", "fīlium", "valēre."], [2, 3], "*Fīlium valēre*: dass der Sohn gesund ist."),
		choice(
			"t2",
			"*Putō Iūliam librum lēgisse.* Wer hat gelesen?",
			"~Julia",
			[
				["~ich", "Ich glaube es nur."],
				["~das Buch", "Das Buch wurde gelesen. Es ist das Objekt im AcI."],
			],
			"*Iūliam* ist der Akkusativ, der zum Subjekt wird.",
		),
		type("t3", "Übersetze: *Videō amīcōs venīre.* Ich sehe, dass die Freunde ___.", ["kommen"], "Gleichzeitig: kommen."),
		choice(
			"t4",
			"Nach welchem Verb steht oft ein AcI?",
			"nārrāre",
			[
				["currere", "Laufen gehört nicht zu den Kopfverben."],
				["portāre", "Tragen gehört nicht zu den Kopfverben."],
			],
			"*Nārrāre* (erzählen) ist ein Verb des Sagens.",
		),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Finde im Satz über den Boten Kopfverb, Akkusativ und beide Infinitive. Übersetze ihn.",
		"Vergleiche die beiden AcI-Sätze mit dem Deutschen. Auf wen zeigt *sē* im letzten Satz?",
	],
	starts: ["Das Kopfverb heißt …", "*Hostēs* wird im Deutschen …", "*Relīquisse* zeigt …"],
	card: ["Audiō Mārcum venīre.", "Ich höre, dass Marcus kommt."],
};

export const AQUEDUCT: StudioLesson[] = [parts, government, three, instrument, clauses, reported];
