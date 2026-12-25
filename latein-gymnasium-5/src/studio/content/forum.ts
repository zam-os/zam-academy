// Sixth site, the Forum: values, families, unfree people, school and time.
import {
	calendar,
	daylight,
	FIXED,
	household,
	unfree,
	values,
	wardrobe,
	waxTablet,
} from "../scenes/forum";
import type { StudioLesson } from "../types";
import { c, choice, mixer, place, talk, tap, tune, type } from "./make";

const senate: StudioLesson = {
	id: "l5-senat-werte",
	topic: "Was den Römern wichtig war",
	picture: values,
	explore: {
		kind: "choose",
		options: [
			{ text: "senātus", say: "Der Senat berät in der *Cūria*. Dort sitzen erfahrene Männer." },
			{ text: "pietās", say: "*Pietās*: Aeneas trägt seinen alten Vater aus dem brennenden Troja." },
			{ text: "fidēs", say: "*Fidēs*: Zwei Männer geben sich die Hand. Ihr Wort gilt." },
			{ text: "virtūs", say: "*Virtūs*: Der Soldat bleibt stehen, obwohl er in Gefahr ist." },
		],
	},
	finalLook: "2",
	hook: "Was war den Römern wichtig? Tipp ein Wort an und sieh dir an, was die Menschen tun.",
	found: "Diese Werte lernten schon Kinder: Pflicht und Fürsorge, Verlässlichkeit, Mut.",
	pieces: [
		{
			kind: "text",
			title: "Der Rat der Alten",
			look: "1",
			text: "*Senātus* kommt von *senex*, „alter Mann“. Ein breiter Purpurstreifen auf der Tunika zeigte: Hier kommt ein Senator.",
			chips: [[c("nom", "senex", "alter Mann"), c("nom", "senātus", "Rat der Alten")]],
		},
		{
			kind: "text",
			title: "Pietās geht in drei Richtungen",
			look: "2",
			text: "Man schuldete Achtung den Göttern, den Eltern und dem Staat. Unser Wort „Pietät“ bedeutet viel weniger.",
			chips: [[c("acc", "ergā deōs"), c("acc", "ergā parentēs"), c("acc", "ergā patriam")]],
		},
		{
			kind: "text",
			title: "Auf Figuren achten",
			look: "4",
			text: "Frag bei jeder Geschichte: Lebt die Figur diese Werte, oder verletzt sie einen davon?",
			chips: [[c("nom", "virtūs", "Mut, Tatkraft"), c("nom", "fidēs", "Treue, Wort halten")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Wert zeigt sich?",
			"Ordne jede Szene einem Wert zu.",
			[
				["p", "*pietās*", "gen"],
				["f", "*fidēs*", "nom"],
				["v", "*virtūs*", "verb"],
			],
			[
				["~Lucia pflegt ihre kranke Großmutter", "p", "Es geht um Fürsorge für die Familie."],
				["~Ein Bauer dankt den Göttern mit einem Opfer", "p", "Achtung vor den Göttern gehört dazu."],
				["~Ein Freund verrät ein Geheimnis nicht", "f", "Er hält sein Wort."],
				["~Ein Händler hält den Vertrag ein", "f", "Man kann sich auf ihn verlassen."],
				["~Ein Soldat geht als Erster über die Brücke", "v", "Dazu gehört Mut."],
				["~Eine Frau rettet ein Kind aus dem Fluss", "v", "Mut haben nicht nur Soldaten."],
			],
			"Du erkennst Werte an dem, was Menschen tun.",
		),
		place(
			"boxes",
			"Damals und heute",
			"Senat in Rom oder Bundestag heute?",
			[
				["s", "Senat in Rom", "verb"],
				["b", "Bundestag heute", "nom"],
			],
			[
				["~Nur Männer dürfen hinein", "s", "Frauen durften in Rom kein politisches Amt haben."],
				["~Man bleibt meist bis ans Lebensende", "s", "Heute wird regelmäßig neu gewählt."],
				["~Purpurstreifen als Zeichen", "s", "Schau dir die Kleidung im Bild an."],
				["~Alle erwachsenen Bürger wählen", "b", "Im alten Rom durfte das Volk den Senat nicht so wählen."],
				["~Frauen und Männer reden mit", "b", "In Rom war das nicht möglich."],
				["~Beschließt die Gesetze", "b", "Der Senat gab Rat. Gesetze beschloss die Volksversammlung."],
			],
			"Zwei Räte, viele Unterschiede.",
		),
		mixer(
			"Übersetze mit Gefühl",
			"Welche Übersetzung passt in den Satz?",
			null,
			[
				["*Aenēās pietāte patrem servat.* Er rettet den Vater", [
					["~aus Pflichtgefühl.", "*Pietās* ist Pflicht und Fürsorge zugleich.", true],
					["~aus Mitleid.", "Mitleid ist etwas anderes. *Pietās* ist auch eine Pflicht."],
				]],
				["*Amīcus fidem servat.* Der Freund", [
					["~hält sein Wort.", "*Fidem servāre* ist eine feste Wendung.", true],
					["~rettet einen Hund.", "*Fidem* kommt von *fidēs*."],
				]],
				["*Mīles virtūte vincit.* Der Soldat siegt", [
					["~durch Tapferkeit.", "Ablativ des Mittels.", true],
					["~durch einen Trick.", "*Virtūs* kommt von *vir*, „Mann“, und meint Tapferkeit."],
				]],
			],
			"Ein Wort kann viele Übersetzungen haben.",
		),
	],
	tips: [
		"Denk an die drei Richtungen: Götter, Eltern und …",
		"Such das vierte Bild: Wie heißt der Wert des Soldaten?",
		"Kürze *senātus*. Das Wort steht auch in „Senior“.",
	],
	slips: [
		"Spiele kosten Geld, zeigen aber noch keine Fürsorge.",
		"Ein starker Körper allein ist kein Wert. Es geht um das Handeln.",
	],
	transfer: [
		choice(
			"t1",
			"Marcus hat versprochen zu helfen und kommt trotz Regen. Welchen Wert zeigt er?",
			"fidēs",
			[
				["pietās", "Es geht hier nicht um Götter, Eltern oder Staat."],
				["senātus", "Das ist kein Wert, sondern der Rat."],
			],
			"Er hält, was er versprochen hat.",
		),
		tap("t2", "Wem gilt die Achtung? Tipp die zwei Wörter an, die nach *ergā* stehen.", ["Pietātem", "ergā", "deōs", "et", "parentēs", "servāmus."], [2, 4], "*Ergā* (gegenüber) steht mit dem Akkusativ."),
		choice(
			"t3",
			"Warum hatte der Senat so großes Gewicht?",
			"~Dort saßen Männer mit viel Erfahrung.",
			[
				["~Er trainierte die Gladiatoren.", "Das geschah in eigenen Schulen."],
				["~Er war der Tempel des Jupiter.", "Der Tempel stand auf dem Kapitol."],
			],
			"Ihr Rat zählte, auch wenn das Volk die Gesetze beschloss.",
		),
		type("t4", "Von welchem Wort kommt *virtūs*? (lateinisch, „Mann“)", ["vir"], "*Vir* heißt „Mann“."),
	],
	again: "Szenen noch einmal ansehen",
	jobs: [
		"Übersetze die beiden Sätze und erkläre die drei Richtungen von *pietās*.",
		"Vergleiche Senat und Bundestag: Wer darf hinein? Wer entscheidet? Welche Werte erwartest du?",
	],
	starts: ["*Pietās* gilt den …", "In den Senat durften …", "Von Politikern erwarte ich …"],
	card: ["Pietās, fidēs, virtūs", "Fürsorge, Treue, Mut"],
};

const names: StudioLesson = {
	id: "l5-familie-namen",
	topic: "Drei Namen für einen Mann",
	picture: household,
	explore: {
		kind: "choose",
		options: [
			{ text: "Lūcius", say: "*Lūcius* ist der Vorname. So nannten ihn Familie und enge Freunde." },
			{ text: "Cornēlius", say: "*Cornēlius* ist der Familienname. Er gehört auch den Kindern." },
			{ text: "Rūfus", say: "*Rūfus* heißt „der Rothaarige“. Das ist der Beiname." },
			{ text: "Cornēlia", say: "Die Tochter heißt einfach *Cornēlia*: der Familienname mit *-a*." },
		],
	},
	finalLook: "4",
	hook: "Lūcius Cornēlius Rūfus: Warum braucht ein Mann drei Namen? Tipp sie an!",
	found: "Vorname, Familienname, Beiname: So wusste jeder, wer gemeint war.",
	pieces: [
		{
			kind: "text",
			title: "Tria nōmina",
			look: "3",
			text: "So heißen die drei Teile auf Latein. Vornamen gab es wenige, darum kürzte man sie ab: M., L., C. für *Gāius*.",
			chips: [[c("abl", "praenōmen"), c("verb", "nōmen gentīle"), c("acc", "cognōmen")]],
		},
		{
			kind: "text",
			title: "Namen für Frauen",
			look: "4",
			text: "Frauen trugen meist nur den Familiennamen. Gab es zwei Töchter, hießen sie zum Beispiel *Māior* und *Minor*: die Ältere und die Jüngere.",
			chips: [[c("nom", "Tullius"), c("nom", "Tullia")]],
		},
		{
			kind: "text",
			title: "Wer zur familia gehörte",
			look: "0",
			text: "Eltern, Kinder, Großeltern und auch Sklaven. Der *pater familiās* bestimmte über alle. Das war Recht.",
			chips: [[c("nom", "pater"), c("nom", "māter"), c("nom", "fīliī"), c("nom", "servī")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Namen sortieren",
			"Vorname, Familienname oder Beiname?",
			[
				["p", "*praenōmen*: Vorname", "abl"],
				["n", "*nōmen gentīle*: Familie", "verb"],
				["c", "*cognōmen*: Beiname", "acc"],
			],
			[
				["Mārcus", "p", "Den kennst du als Vornamen."],
				["Lūcius", "p", "So hieß der Vater mit Vornamen."],
				["Tullius", "n", "Die Tochter hieße *Tullia*."],
				["Cornēlius", "n", "So hieß die ganze Familie im Bild."],
				["Cicerō", "c", "Das heißt „Kichererbse“. Wer heißt schon so? Ein Beiname."],
				["Rūfus", "c", "„Der Rothaarige“: ein Merkmal."],
			],
			"Sechs Namen, sauber sortiert.",
		),
		mixer(
			"Wie heißt die Tochter?",
			"Bilde den Namen der Tochter.",
			null,
			[
				["*M. Tullius Cicerō*: Seine Tochter heißt", [
					["Tullia.", "Der Familienname mit *-a*.", true],
					["Mārcia.", "*Mārcus* ist nur der Vorname."],
				]],
				["*L. Aemilius Paullus*: Seine Tochter heißt", [
					["Aemilia.", "Der Familienname mit *-a*.", true],
					["Paulla.", "*Paullus* ist der Beiname."],
				]],
				["*C. Claudius Nerō*: Seine Tochter heißt", [
					["Claudia.", "Der Familienname mit *-a*.", true],
					["Gāia.", "C. steht für den Vornamen *Gāius*."],
				]],
			],
			"Drei Töchter, richtig benannt.",
		),
		place(
			"boxes",
			"Familie damals und heute",
			"Was galt in Rom, was gilt heute?",
			[
				["r", "römische *familia*", "verb"],
				["h", "Familie heute", "nom"],
			],
			[
				["~Der Vater bestimmt über alle", "r", "Das hieß *patria potestās*."],
				["~Sklaven leben mit im Haus", "r", "Sklaverei ist heute verboten."],
				["~Der Vater wählt oft den Ehemann der Tochter", "r", "Heute entscheidet jeder selbst."],
				["~Eltern entscheiden gemeinsam", "h", "In Rom hatte der Vater das Recht."],
				["~Kinder haben eigene Rechte", "h", "Heute schützt sie das Gesetz."],
				["~Mädchen bekommen eigene Vornamen", "h", "Römerinnen trugen meist nur den Familiennamen."],
			],
			"Familie kann sehr verschieden sein.",
		),
	],
	tips: [
		"Cornelius steht in der Mitte. Wer trägt diesen Namen noch?",
		"Der Familienname steht in der Mitte. Häng *-a* an.",
		"C. ist die Abkürzung eines Vornamens. Er beginnt mit G.",
	],
	slips: [
		"Ein Spitzname wäre eher der dritte Name, das *cognōmen*.",
		"Titel für Siege gab es auch, aber sie standen weiter hinten.",
	],
	transfer: [
		type("t1", "Wie hieß die Tochter von *P. Licinius Crassus*? (ein Name)", ["Licinia"], "Der Familienname mit *-a*."),
		choice(
			"t2",
			"*Quīntus Fabius Māximus*: Welcher Teil ist das *cognōmen*?",
			"Māximus",
			[
				["Quīntus", "Das ist der Vorname."],
				["Fabius", "Das ist der Familienname."],
			],
			"*Māximus* heißt „der Größte“: ein Beiname.",
		),
		choice(
			"t3",
			"Warum brauchte man Beinamen?",
			"~Es gab nur wenige Vornamen, viele hießen gleich.",
			[
				["~Beinamen waren Geheimnamen.", "Jeder durfte sie kennen."],
				["~Der Kaiser verlangte es.", "Beinamen gab es schon viel früher."],
			],
			"Merkmale wie rote Haare halfen beim Unterscheiden.",
		),
		tap("t4", "Tipp den Familiennamen an.", ["Gāius", "Iūlius", "Caesar"], [1], "*Iūlius* ist der Name der Familie."),
	],
	again: "Familie noch einmal ansehen",
	jobs: [
		"Zerlege den Namen und benenne die drei Teile auf Latein. Wie hieß die Tochter?",
		"Vergleiche die römische *familia* mit einer Familie heute. Wer gehört dazu? Wer darf was?",
	],
	starts: ["*Pūblius* ist das …", "Zur *familia* gehörten …", "Heute haben Kinder …"],
	card: ["Tria nōmina", "drei Namen"],
};

const slaves: StudioLesson = {
	id: "l5-sklaven-gladiatoren",
	topic: "Unfrei in Rom",
	picture: unfree,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Bergwerk", say: "Harte, gefährliche Arbeit im Dunkeln. Viele überlebten sie nicht lange." },
			{ text: "~Haus", say: "Gebildete Sklaven unterrichteten Kinder oder führten die Bücher. Frei waren sie nicht." },
			{ text: "~Freilassung", say: "Manche Herren ließen Sklaven frei. Die Filzkappe war ein Zeichen der Freiheit." },
			{ text: "~Gladiatorenschule", say: "Viele Gladiatoren waren Sklaven oder Kriegsgefangene. Sie mussten kämpfen." },
		],
	},
	finalLook: "3",
	hook: "Ein Mensch gehört einem anderen. Sieh dir vier Orte an: Was bedeutet das für diesen Mann?",
	found: "Vor dem Gesetz waren Sklaven Besitz. Wie es ihnen ging, hing ganz von Herrn und Arbeit ab.",
	pieces: [
		{
			kind: "text",
			title: "Wie wurde man Sklave?",
			look: "1",
			text: "Durch Gefangenschaft im Krieg, durch Schulden oder schon durch die Geburt: Kinder von Sklavinnen waren ebenfalls unfrei.",
		},
		{
			kind: "text",
			title: "Freilassung",
			look: "3",
			text: "Sie hieß *manūmissiō*, „aus der Hand lassen“. Der Freigelassene bekam meist das Bürgerrecht.",
			chips: [[c("nom", "servus", "Sklave"), c("nom", "lībertus", "Freigelassener")]],
		},
		{
			kind: "text",
			title: "Gladiatoren",
			look: "4",
			text: "Ihr Name kommt vom Schwert. Die Ausbildung war teuer, darum endete nicht jeder Kampf mit dem Tod.",
			chips: [[c("nom", "gladius", "Schwert"), c("nom", "gladiātor")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Verschiedene Leben",
			"Wohin gehört die Beschreibung?",
			[
				["b", "Sklave im Bergwerk", "stem"],
				["h", "gebildeter Haussklave", "nom"],
				["f", "Freigelassener", "gen"],
			],
			[
				["~arbeitet im Dunkeln mit der Hacke", "b", "Schau auf das erste Bild."],
				["~wird selten alt", "b", "Die Arbeit war sehr gefährlich."],
				["~unterrichtet die Kinder", "h", "Viele Lehrer waren griechische Sklaven."],
				["~führt die Rechnungsbücher", "h", "Dafür brauchte man Bildung."],
				["~darf ein eigenes Geschäft führen", "f", "Er arbeitet für sich selbst."],
				["~ist meist römischer Bürger", "f", "Mit der Freilassung kam oft das Bürgerrecht."],
			],
			"Unfrei zu sein sah sehr verschieden aus.",
		),
		mixer(
			"Stimmt das wirklich?",
			"Manche Sätze über Gladiatoren stimmen nur halb. Verbessere sie.",
			null,
			[
				["Nach einem Kampf ist der Verlierer", [
					["~manchmal", "Viele wurden begnadigt.", true],
					["~immer", "Ausgebildete Kämpfer waren teuer. Viele überlebten."],
				], "tot."],
				["Gladiatoren trainieren", [
					["~in besonderen Schulen", "Eine solche Schule hieß *lūdus*.", true],
					["~auf dem Forum", "Dort fanden Politik und Handel statt."],
				], "."],
				["Die meisten kämpfen", [
					["~nicht freiwillig.", "Viele waren Sklaven oder Gefangene.", true],
					["~nur aus Spaß.", "Es ging um ihr Leben."],
				]],
			],
			"Genau hinsehen lohnt sich.",
		),
		place(
			"rows",
			"Wörter und ihre Bedeutung",
			"Leg das lateinische Wort daneben.",
			[
				["a", "Sklave", "nom"],
				["b", "Herr, dem jemand gehört", "verb"],
				["c", "Freilassung", "gen"],
				["d", "Schule der Gladiatoren", "abl"],
				["e", "Gnade für den Verlierer", "acc"],
			],
			[
				["servus", "a", "Das Wort kennst du schon."],
				["dominus", "b", "*Domina* ist die Herrin."],
				["manūmissiō", "c", "Darin stecken *manus* und *mittere*."],
				["lūdus gladiātōrius", "d", "*Lūdus* heißt auch „Schule“."],
				["missiō", "e", "Der Verlierer wird entlassen."],
			],
			"Mit diesen Wörtern kannst du genau erzählen.",
		),
	],
	tips: [
		"Was heißt „aus der Hand lassen“?",
		"Welche Waffe steckt im Wort *gladiātor*?",
		"Aus *servus* wird ein … Das Wort klingt nach *līber*, „frei“.",
	],
	slips: [
		"Freilassung ist das Gegenteil von Zwang.",
		"Von einer Verbannung ist hier keine Rede.",
	],
	transfer: [
		choice(
			"t1",
			"Syrus wird im Krieg gefangen und in Rom verkauft. Was ist er vor dem Gesetz?",
			"~Besitz seines Herrn",
			[
				["~ein freier Bürger", "Bürger wird er höchstens nach einer Freilassung."],
				["~ein Senator", "Senatoren waren freie, reiche Bürger."],
			],
			"So hart war das römische Recht.",
		),
		tap("t2", "Tipp die zwei Verben an, die sagen, was gebildete Sklaven tun.", ["Multī servī", "in agrīs", "labōrant;", "aliī", "docent", "et", "scrībunt."], [4, 6], "*Docent et scrībunt*: Sie unterrichten und schreiben."),
		type("t3", "*Manūmissiō*: Welcher Körperteil steckt darin? (deutsches Wort)", ["Hand", "die Hand"], "*Manus* heißt „Hand“."),
		choice(
			"t4",
			"Warum lehnen wir Gladiatorenkämpfe ab, auch wenn nicht jeder starb?",
			"~Menschen wurden zur Unterhaltung in Lebensgefahr gebracht.",
			[
				["~Die Kämpfe waren zu kurz.", "Die Dauer ist nicht das Problem."],
				["~Die Schulen waren zu teuer.", "Es geht um die Würde der Menschen, nicht um Geld."],
			],
			"Jeder Mensch hat Würde. Das gilt heute als Recht.",
		),
	],
	again: "Vier Orte noch einmal ansehen",
	jobs: [
		"Nenne zwei Wege in die Sklaverei. Vergleiche das Leben im Bergwerk und im Haus.",
		"Warum stimmt der Satz über den Tod des Verlierers nicht ganz? Und warum lehnen wir die Kämpfe trotzdem ab?",
	],
	starts: ["Viele wurden Sklaven, weil …", "Im Bergwerk …", "Kein Mensch darf …"],
	card: ["Nunc līber sum.", "Jetzt bin ich frei."],
};

const DRESS = ["die *tunica*", "die weiße *toga*", "die *toga* mit Purpursaum", "*stola* und *palla*"];
const dress = ([p, w]: number[]): string =>
	`${["Der Vater", "Die Mutter", "Marcus"][p]} trägt ${DRESS[w]}.`;
const school: StudioLesson = {
	id: "l5-schule-schreiben-kleidung",
	topic: "Schule und Kleidung",
	picture: waxTablet,
	explore: {
		kind: "beats",
		calls: ["Schreiben", "Genau ansehen", "Griffel umdrehen", "Neu ritzen"],
		captions: [
			"Holz mit einer Schicht Wachs: deine Tafel für heute.",
			"Mit der Spitze ritzt du *amīcus* ins Wachs. Oh!",
			"Da steht ein A statt eines V. Und kein Tintenkiller weit und breit.",
			"Das flache Ende glättet das Wachs. Der Fehler ist weg.",
			"Jetzt stimmt es: *AMICVS*. Das V steht für u und v.",
		],
	},
	finalLook: "4",
	hook: "Schreib wie ein Kind in Rom! Und was machst du, wenn du dich verschreibst?",
	found: "Spitz zum Schreiben, flach zum Löschen: Der Griffel kann beides. Und die Tafel ist immer wieder neu.",
	pieces: [
		{
			kind: "text",
			title: "Unterricht",
			look: "1",
			text: "Eine Schule für alle gab es nicht. Eltern bezahlten den Lehrer. Ein Sklave, der *paedagōgus*, brachte die Kinder hin.",
			chips: [[c("nom", "tabula", "Wachstafel"), c("abl", "stilus", "Griffel")]],
		},
		{
			kind: "text",
			title: "Rolle und Buch",
			look: "4",
			text: "Texte, die bleiben sollten, schrieb man mit Tinte auf Papyrus. Das gebundene Buch kam erst später.",
			chips: [[c("nom", "volūmen", "Rolle"), c("nom", "cōdex", "Buch")]],
		},
		{
			kind: "text",
			title: "Kleider zeigen, wer du bist",
			look: "0",
			text: "Die *tunica* trugen alle. Die *toga* durften nur Bürger tragen. Verheiratete Frauen trugen *stola* und *palla*.",
			chips: [[c("nom", "tunica"), c("nom", "toga"), c("nom", "stola")]],
		},
	],
	rounds: [
		tune(
			"Zieh sie richtig an",
			"Wer braucht welche Kleidung?",
			[
				{ id: "p", label: "Person", stops: ["~Vater", "~Mutter", "~Marcus"] },
				{ id: "w", label: "Kleidung", stops: ["tunica", "toga", "~toga mit Saum", "stola"] },
			],
			[2, 0],
			dress,
			[
				["Der Vater geht als Bürger aufs Forum.", ([p, w]) => p === 0 && w === 1, "Der Vater ist Bürger. Auf dem Forum trägt er die weiße *toga*."],
				["Die Mutter geht aus dem Haus.", ([p, w]) => p === 1 && w === 3, "Verheiratete Frauen tragen *stola* und Umhang."],
				["Marcus wird für ein Fest fein gemacht.", ([p, w]) => p === 2 && w === 2, "Freie Jungen tragen die *toga* mit Purpursaum."],
				["Der Vater arbeitet im Garten.", ([p, w]) => p === 0 && w === 0, "Mit einer *toga* kann man nicht arbeiten."],
			],
			"Alle sind passend angezogen.",
			{ picture: wardrobe },
		),
		place(
			"boxes",
			"Womit und worauf?",
			"Ordne zu, was zusammen benutzt wird.",
			[
				["u", "zum Üben", "acc"],
				["b", "für bleibende Bücher", "gen"],
			],
			[
				["tabula", "u", "Das Wachs lässt sich immer wieder glätten."],
				["stilus", "u", "Damit ritzt man in Wachs."],
				["~Wachs", "u", "Darin kann man Fehler glätten."],
				["ātrāmentum", "b", "Das ist Tinte. Sie bleibt."],
				["papȳrus", "b", "Darauf schreibt man mit Tinte."],
				["volūmen", "b", "Eine Rolle aus zusammengeklebten Blättern."],
			],
			"Dein Schulranzen ist gepackt.",
		),
		talk(
			"Beim Lehrer",
			"Der Lehrer prüft, ob du alles dabeihast.",
			"magister",
			"lucia",
			[
				["Salvē! Habēsne tabulam?", [
					["Tabulam habeō.", "Du hast die Tafel dabei.", true],
					["Togam habeō.", "Eine Toga brauchst du zum Schreiben nicht."],
				]],
				["Quōmodo in tabulā scrībis?", [
					["Stilō scrībō.", "Mit dem Griffel: Ablativ des Mittels.", true],
					["Gladiō scrībō.", "Mit dem Schwert? Der Lehrer erschrickt."],
				]],
				["Quid nunc scrībis?", [
					["Nōmen meum scrībō.", "Akkusativ: „meinen Namen“.", true],
					["Magister scrībit.", "Gefragt ist, was du schreibst."],
				]],
			],
			"Bene! Incipimus.",
			"Dein erster Schultag in Rom.",
		),
	],
	tips: [
		"Was hattest du gerade im Bild in der Hand?",
		"Das Kleid der Bürger ist weiß, schwer und beginnt mit t.",
		"Das Wort für die Tafel klingt wie „Tabelle“.",
	],
	slips: [
		"Kugelschreiber und Holzpapier gab es noch nicht.",
		"In Marmor meißelte man nur Inschriften, keine Übungen.",
	],
	transfer: [
		choice(
			"t1",
			"Welches deutsche Wort kommt von *stilus*?",
			"~Stil",
			[
				["~Stiel", "Der Besenstiel sieht nur ähnlich aus. Das Wort hat eine andere Herkunft."],
				["~still", "„Still“ ist ein deutsches Wort."],
			],
			"Wer gut mit dem Griffel schrieb, hatte einen guten Stil.",
		),
		tap("t2", "Tipp das Wort für „mit dem Griffel“ an.", ["Discipula", "stilō", "in tabulā", "scrībit."], [1], "*Stilō*: Ablativ des Mittels."),
		choice(
			"t3",
			"Ein Mann ohne Bürgerrecht will eine *toga* anziehen. Was gilt?",
			"~Das ist verboten.",
			[
				["~Das ist erlaubt, wenn er reich ist.", "Geld reicht nicht. Es kommt auf das Bürgerrecht an."],
				["~Das ist Pflicht.", "Nur Bürger durften die Toga tragen."],
			],
			"Die Toga war das Zeichen der Bürger.",
		),
		type("t4", "Wie heißt das Hemd, das alle Römer trugen? (lateinisch)", ["tunica"], "Männer, Frauen, Kinder und Sklaven trugen die *tunica*."),
	],
	again: "Wachstafel noch einmal ansehen",
	jobs: [
		"Wozu dienten Tafel, Griffel und Papyrusrolle? Welches Fremdwort kommt von *stilus*?",
		"Vergleiche Schule und Kleidung in Rom mit deiner 5. Klasse. Was war anders?",
	],
	starts: ["Auf der *tabula* …", "Mit dem flachen Ende …", "Heute haben wir …"],
	card: ["Stilō in tabulā scrībō.", "Ich schreibe mit dem Griffel auf die Tafel."],
};

const MONTHS = ["Januar", "April", "Juli"];
const time: StudioLesson = {
	id: "l5-kalender-zeit",
	topic: "Stunden und Kalender",
	picture: daylight,
	explore: {
		kind: "slide",
		from: "Winter",
		to: "Sommer",
		label: "Jahreszeit von Winter bis Sommer",
		stops: [
			"Dezember: Der Tag ist kurz. Zwölf Teile, jeder nur 45 Minuten lang.",
			"März: Tag und Nacht sind gleich lang. Eine Stunde dauert 60 Minuten.",
			"Juni: Der Tag ist lang. Eine Stunde dauert 75 Minuten!",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Schieb die Sonne vom Winter in den Sommer. Wie lang ist eine römische Stunde?",
	found: "Der Tag hatte immer zwölf Stunden. Darum mussten die Stunden selbst kürzer oder länger werden.",
	pieces: [
		{
			kind: "text",
			title: "Drei feste Tage im Monat",
			look: "1",
			text: "Kalenden sind immer am 1., Nonen am 5., Iden am 13. Alle anderen Tage zählte man rückwärts bis zum nächsten festen Tag.",
			chips: [[c("nom", "Kalendae"), c("nom", "Nōnae"), c("nom", "Īdūs")]],
		},
		{
			kind: "text",
			title: "Vier Ausnahmen",
			look: "0",
			text: "Im März, Mai, Juli und Oktober liegen Nonen und Iden zwei Tage später: am 7. und am 15. Merkwort: MILMO.",
			chips: [[c("acc", "Mārtius, Māius"), c("acc", "Iūlius, Octōber")]],
		},
		{
			kind: "text",
			title: "Jahre zählen",
			look: "2",
			text: "Man nannte die beiden Konsuln des Jahres. Oder man zählte ab der Gründung der Stadt, 753 v. Chr.",
			chips: [[c("plain", "a. u. c."), c("abl", "ab urbe conditā")]],
		},
	],
	rounds: [
		tune(
			"Der Kalender des Marcus",
			"Stell Monat und festen Tag ein.",
			[
				{ id: "m", label: "Monat", stops: MONTHS.map((m) => `~${m}`) },
				{ id: "k", label: "Fester Tag", stops: ["~Kalenden", "~Nonen", "~Iden"] },
			],
			[0, 0],
			([m, k]) => `${["Kalenden", "Nonen", "Iden"][k]} im ${MONTHS[m]}: am ${FIXED[m][k]}.`,
			[
				["Stell die Nonen im Januar ein.", ([m, k]) => m === 0 && k === 1, "Die Nonen sind der zweite feste Tag."],
				["Marcus feiert am 13. April. Stell diesen Tag ein.", ([m, k]) => m === 1 && k === 2, "Der 13. ist in den meisten Monaten der Tag der Iden."],
				["Das Schiff kommt am 7. Juli an. Stell diesen Tag ein.", ([m, k]) => m === 2 && k === 1, "Der Juli ist eine Ausnahme. Die Nonen liegen zwei Tage später."],
			],
			"Kein Termin geht verloren.",
			{ picture: calendar },
		),
		place(
			"boxes",
			"Früh oder zwei Tage später?",
			"In welchen Monaten liegen die Iden am 15.?",
			[
				["n", "Iden am 13.", "nom"],
				["s", "Iden am 15.", "verb"],
			],
			[
				["Iānuārius", "n", "Der Januar ist kein MILMO-Monat."],
				["Aprīlis", "n", "Der April ist kein MILMO-Monat."],
				["December", "n", "Der Dezember ist kein MILMO-Monat."],
				["Māius", "s", "Mai steckt in MILMO."],
				["Iūlius", "s", "Juli steckt in MILMO."],
				["Octōber", "s", "Oktober steckt in MILMO."],
			],
			"MILMO sitzt.",
		),
		mixer(
			"Wie viel Uhr ist es?",
			"Die erste Stunde beginnt bei Sonnenaufgang.",
			null,
			[
				["*Prīmā hōrā* ist es", [
					["~früh am Morgen.", "Die Sonne geht gerade auf.", true],
					["~ein Uhr nachts.", "Die Römer zählten die Stunden des Tages ab Sonnenaufgang."],
				]],
				["Am Ende der sechsten Stunde ist es", [
					["~Mittag.", "Die Hälfte von zwölf Stunden ist vorbei.", true],
					["~Abend.", "Der Tag hat zwölf Stunden. Sechs sind die Hälfte."],
				]],
				["*Duodecimā hōrā* ist es", [
					["~kurz vor Sonnenuntergang.", "Die letzte Stunde des Tages.", true],
					["~Mittag.", "Zwölf Uhr ist bei uns Mittag. In Rom endet mit der zwölften Stunde der Tag."],
				]],
			],
			"Du liest die Sonne wie eine Uhr.",
		),
	],
	tips: [
		"Der März steckt in MILMO. Dann liegen die Iden später.",
		"Er heißt wie *Iūlius* und kommt nach dem Juni.",
		"Die Kalenden sind der Anfang jedes Monats.",
	],
	slips: [
		"Das ist der Tag der Kalenden.",
		"Der letzte Tag im Monat hatte keinen eigenen Namen.",
	],
	transfer: [
		type("t1", "Auf welchen Tag fallen die Nonen im Oktober? (Zahl)", ["7", "7."], "Der Oktober ist eine Ausnahme: am 7. statt am 5."),
		choice(
			"t2",
			"Ein Fest dauert zwei römische Stunden. Wann feiert man länger?",
			"~im Juni",
			[
				["~im Dezember", "Dann ist eine Stunde nur 45 Minuten lang."],
				["~immer gleich lang", "Die Stunden änderten sich mit dem Tag."],
			],
			"Zweimal 75 Minuten sind mehr als zweimal 45.",
		),
		choice(
			"t3",
			"Das Jahr 753 v. Chr. ist das Jahr 1 *ab urbe conditā*. Welches Jahr ist 752 v. Chr.?",
			"~2 a. u. c.",
			[
				["~0 a. u. c.", "Ein Jahr null gab es nicht. Und die Zeit läuft weiter."],
				["~752 a. u. c.", "Die Römer zählten ab der Gründung vorwärts."],
			],
			"Ein Jahr nach dem ersten kommt das zweite.",
		),
		tap("t4", "Tipp die zwei Wörter an, die sagen, wann.", ["Discipulī", "secundā", "hōrā", "in lūdum", "veniunt."], [1, 2], "*Secundā hōrā*: Ablativ der Zeit."),
	],
	again: "Sonnenstunden noch einmal ansehen",
	jobs: [
		"Erkläre die drei festen Tage. Welche Eselsbrücke hilft dir bei den vier Ausnahmen?",
		"Warum war eine Stunde im Sommer länger? Und wie zählten die Römer ihre Jahre?",
	],
	starts: ["Die Kalenden sind …", "MILMO heißt …", "Im Sommer ist der Tag …"],
	card: ["Kalendae, Nōnae, Īdūs", "die drei festen Tage im Monat"],
};

export const FORUM: StudioLesson[] = [senate, names, slaves, school, time];
