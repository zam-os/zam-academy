import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import {
	EAR_STATIONS,
	MEDIA,
	NOISE_MEASURES,
	NOISE_SOURCES,
	SOUND_SOURCES,
	STRING_TENSIONS,
	hearingRisk,
	levelAtEar,
	loudnessWord,
	pitchWord,
	stringFrequency,
} from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const sourceLab: LabDefinition = {
	kind: "sound-source",
	title: "Wie Schall entsteht und sich ausbreitet",
	intro: "Wähle eine Schallquelle und den Stoff um sie herum. Bringe die Quelle zum Schwingen und beobachte die Teilchen.",
	params: [select("source", "Schallquelle", SOUND_SOURCES), select("medium", "Umgebung", MEDIA.map((m) => m.name)), select("vib", "Quelle", ["ruht", "schwingt"])],
	readouts: [
		{
			key: "sound",
			label: "Schall",
			emphasis: true,
			compute: (v) => (!v.vib ? "Keine Schwingung: kein Schall" : v.medium === 2 ? "Die Quelle schwingt, aber ohne Teilchen breitet sich kein Schall aus." : "Schall breitet sich in " + MEDIA[v.medium].name + " aus."),
		},
		{
			key: "speed",
			label: "Schallgeschwindigkeit (gerundet)",
			compute: (v) => (v.medium === 2 ? "kein Schall im Vakuum" : "etwa " + fmt(MEDIA[v.medium].speed, 0) + " m/s"),
		},
	],
	goals: [
		goal("water", "Lass Schall im Wasser entstehen und sich ausbreiten.", (v) => v.vib === 1 && v.medium === 1),
		goal("vacuum", "Zeige: Im Vakuum hört man nichts, obwohl die Quelle schwingt.", (v) => v.vib === 1 && v.medium === 2),
		goal("speaker", "Bring die Membran eines Lautsprechers in der Luft zum Schwingen.", (v) => v.vib === 1 && v.source === 2 && v.medium === 0),
	],
};

const earLab: LabDefinition = {
	kind: "ear",
	title: "Der Weg des Schalls durch das Ohr",
	intro: "Gehe den Weg des Schalls Station für Station. Oder schau dir das Gleichgewichtsorgan im Innenohr an.",
	params: [select("view", "Ansicht", ["Hörweg verfolgen", "Gleichgewichtsorgan zeigen"]), { ...slider("station", "Station", 0, 8, 0, ""), showIf: (v) => v.view === 0 }],
	readouts: [
		{ key: "name", label: "Teil", emphasis: true, compute: (v) => (v.view === 1 ? "Gleichgewichtsorgan" : EAR_STATIONS[v.station].name) },
		{ key: "part", label: "Bereich", compute: (v) => (v.view === 1 ? "Innenohr" : EAR_STATIONS[v.station].part) },
		{ key: "job", label: "Aufgabe", compute: (v) => (v.view === 1 ? "Es meldet dem Gehirn Lage und Drehung des Kopfes; zum Hören trägt es nichts bei." : EAR_STATIONS[v.station].job) },
	],
	goals: [
		goal("hammer", "Finde das erste Gehörknöchelchen, das die Schwingung des Trommelfells aufnimmt.", (v) => v.view === 0 && v.station === 4),
		goal("cochlea", "Finde die Stelle, an der Schwingungen zu Nervensignalen werden.", (v) => v.view === 0 && v.station === 7),
		goal("balance", "Zeige das Organ im Innenohr, das nicht zum Hören dient.", (v) => v.view === 1),
	],
};

const pitchLab: LabDefinition = {
	kind: "pitch",
	title: "Eine Saite stimmen",
	intro: "Ändere Länge und Spannung der Saite. Das Oszilloskop zeigt 5 ms ihrer Schwingung, die Frequenz bestimmt die Tonhöhe.",
	params: [slider("length", "Schwingende Länge", 30, 90, 75, "cm", 5), { ...select("tension", "Spannung", STRING_TENSIONS.map((t) => t.label)), value: 1 }],
	readouts: [
		{ key: "f", label: "Frequenz", unit: "Hz", digits: 0, emphasis: true, compute: (v) => stringFrequency(v.length, STRING_TENSIONS[v.tension].t) },
		{ key: "pitch", label: "Tonhöhe", compute: (v) => pitchWord(stringFrequency(v.length, STRING_TENSIONS[v.tension].t)) },
	],
	goals: [
		goal("a", "Stimme die Saite auf den Kammerton a mit 440 Hz.", (v) => Math.abs(stringFrequency(v.length, STRING_TENSIONS[v.tension].t) - 440) < 1),
		goal("octave", "Stelle den Ton eine Oktave höher ein: 880 Hz.", (v) => Math.abs(stringFrequency(v.length, STRING_TENSIONS[v.tension].t) - 880) < 1),
		goal("low", "Stelle den tiefsten Ton ein, den diese Saite erzeugen kann.", (v) => v.length === 90 && v.tension === 0),
	],
};

const loudnessLab: LabDefinition = {
	kind: "loudness",
	title: "Lautstärke und Tonhöhe am Oszilloskop",
	intro: "Ändere die Amplitude und die Frequenz. Das Bild zeigt 10 ms der Schwingung.",
	params: [slider("amp", "Amplitude", 1, 10, 4, ""), { type: "choice", key: "f", label: "Frequenz", value: 440, options: [110, 220, 440, 880].map((f) => ({ value: f, label: f + " Hz" })) }],
	readouts: [
		{ key: "loud", label: "Lautstärke", emphasis: true, compute: (v) => loudnessWord(v.amp) },
		{ key: "pitch", label: "Tonhöhe", compute: (v) => pitchWord(v.f) },
	],
	goals: [
		goal("loudLow", "Erzeuge einen lauten, tiefen Ton.", (v) => v.amp >= 8 && v.f === 110),
		goal("softHigh", "Erzeuge einen leisen, hohen Ton.", (v) => v.amp <= 2 && v.f === 880),
		goal("double", "Spiele den Kammerton mit doppelt so großer Amplitude wie am Anfang.", (v) => v.f === 440 && v.amp === 8),
	],
};

const noiseLab: LabDefinition = {
	kind: "noise",
	title: "Lärm und Lärmschutz",
	intro: "Wähle eine Schallquelle und eine Schutzmaßnahme. Das Modell zieht die Dämpfung der Maßnahme vom Schallpegel ab (gerundete Richtwerte).",
	params: [{ ...select("source", "Schallquelle", NOISE_SOURCES.map((s) => s.name + " (" + s.db + " dB)")), value: 1 }, select("measure", "Maßnahme", NOISE_MEASURES.map((m) => (m.where ? m.name + " (" + m.where + ")" : m.name)))],
	readouts: [
		{ key: "db", label: "Schallpegel am Ohr", unit: "dB", digits: 0, emphasis: true, compute: (v) => levelAtEar(v.source, v.measure) },
		{ key: "risk", label: "Bewertung", compute: (v) => hearingRisk(levelAtEar(v.source, v.measure)) },
		{ key: "where", label: "Maßnahme wirkt", compute: (v) => NOISE_MEASURES[v.measure].where || "–" },
	],
	goals: [
		goal("disco", "Schütze dich in der Diskothek so, dass am Ohr weniger als 85 dB ankommen.", (v) => v.source === 5 && levelAtEar(v.source, v.measure) < 85),
		goal("way", "Senke den Lärm eines Rasenmähers mit einer Maßnahme auf dem Ausbreitungsweg.", (v) => v.source === 3 && NOISE_MEASURES[v.measure].where === "auf dem Ausbreitungsweg"),
		goal("source", "Mach laute Kopfhörer mit einer Maßnahme an der Quelle unbedenklich.", (v) => v.source === 4 && NOISE_MEASURES[v.measure].where === "an der Quelle" && levelAtEar(v.source, v.measure) < 85),
	],
};

export const STAGE_SCHALL = makeStage(
	{
		id: "schall",
		stageNumber: 11,
		title: "Schall und Gehör",
		subtitle: "Schallwellen, das Ohr, Tonhöhe und Lärmschutz",
		icon: "👂",
		accent: "#a83a6b",
		badgeTitle: "Hörprofi",
		lehrplanLabel: "NT8 · 3.5 Schall und Gehör (physikalische und biologische Perspektive)",
	},
	[
		{
			id: "schall",
			title: "Wie Schall entsteht und sich ausbreitet",
			subtitle: "Beschreibe die Ausbreitung des Schalls von der Quelle bis zum Ohr.",
			section: "3.5",
			why: "Ob Musik, Stimme oder Martinshorn: Jedes Geräusch beginnt mit einer Schwingung und braucht einen Weg zu deinem Ohr.",
			text: [
				"<strong>Schall entsteht, wenn ein Körper schwingt</strong>: eine Stimmgabel, eine Gitarrensaite, die Membran eines Lautsprechers, das Fell einer Trommel oder deine Stimmbänder. Der schwingende Körper heißt <strong>Schallquelle</strong>.",
				"Die Schwingung stößt die benachbarten Luftteilchen an. Diese stoßen ihre Nachbarn an, und so weiter. Es entstehen abwechselnd <strong>Verdichtungen</strong> und <strong>Verdünnungen</strong>, die sich als <strong>Schallwelle</strong> ausbreiten. Die Teilchen selbst schwingen nur hin und her; weitergegeben wird die Energie.",
				"Schall braucht einen Stoff: Er breitet sich in Luft, in Wasser und in festen Stoffen aus. Im <strong>Vakuum</strong> (luftleerer Raum, Weltall) gibt es keinen Schall. In Luft ist Schall etwa 340 m/s schnell, in Wasser etwa 1480 m/s. Am Ende trifft die Schallwelle auf das Ohr, den <strong>Empfänger</strong>, und das Gehirn macht daraus ein Geräusch.",
			],
			example:
				"Bei einem Gewitter siehst du den Blitz fast sofort, den Donner hörst du später. Schall braucht in Luft für 1 km etwa 3 Sekunden. Zählst du 6 Sekunden, ist das Gewitter etwa 2 km entfernt.",
			rule: "Schall entsteht durch Schwingungen. Er breitet sich als Schallwelle in Luft, Wasser und festen Stoffen aus, aber nicht im Vakuum.",
			formulas: [
				{ name: "Weg des Schalls", html: "Schallquelle → Schallwelle im Stoff → Ohr → Gehirn", quantities: "im Vakuum kein Schall" },
				{ name: "Schallgeschwindigkeit", html: "Luft etwa 340 m/s · Wasser etwa 1480 m/s", quantities: "Faustregel: 1 km in etwa 3 s" },
			],
			quiz: { q: "Warum hört man im Weltall keine Explosion?", right: "Dort gibt es keine Teilchen, die den Schall weitergeben.", wrong: ["Weil es dort zu kalt ist.", "Weil die Explosion dort keine Schwingung erzeugt."], why: "Schall braucht einen Stoff zur Ausbreitung." },
			lab: sourceLab,
			exercises: [
				choicePool(
					"entstehen",
					"Schall = Schwingung, die sich in einem Stoff ausbreitet.",
					[
						{ q: "Was ist die Ursache jedes Schalls?", right: "Ein schwingender Körper", wrong: ["Ein leuchtender Körper", "Ein warmer Körper"], why: "Ohne Schwingung kein Schall." },
						{ q: "Was schwingt bei einer Gitarre?", right: "Die Saite", wrong: ["Das Licht", "Die Farbe des Holzes"], why: "Die Saite ist die Schallquelle." },
						{ q: "Was breitet sich bei Schall aus?", right: "Verdichtungen und Verdünnungen der Teilchen", wrong: ["Die Teilchen fliegen bis zum Ohr.", "Licht in einer anderen Farbe"], why: "Die Teilchen schwingen nur um ihre Ruhelage." },
					],
					[
						{ q: "Du legst die Hand auf eine klingende Trommel und der Ton hört auf. Warum?", right: "Die Hand stoppt die Schwingung des Trommelfells.", wrong: ["Die Hand saugt den Schall auf wie ein Schwamm.", "Die Trommel wird dadurch zu warm."], why: "Ohne Schwingung kein Schall." },
						{ q: "Welche Beobachtung zeigt, dass eine Stimmgabel schwingt?", right: "Hält man sie ins Wasser, spritzt es.", wrong: ["Sie wird sichtbar heller.", "Sie wird schwerer."], why: "Die schnellen Schwingungen schleudern Wassertropfen weg." },
						{ q: "Was wird bei der Schallausbreitung von der Quelle zum Ohr transportiert?", right: "Energie", wrong: ["Luft", "Wasser"], why: "Die Luftteilchen bleiben, die Energie wandert." },
					],
				),
				{
					id: "gewitter",
					make: (rng, level) => {
						if (level === 1) {
							const t = rng.pick([3, 6, 9, 12, 15]);
							return numberTask(level, {
								prompt: `Zwischen Blitz und Donner zählst du ${t} Sekunden. Wie viele Kilometer ist das Gewitter etwa entfernt? Nutze die Faustregel.`,
								given: [`${t} s`],
								hint: "Faustregel: 3 Sekunden ≈ 1 km",
								answer: t / 3,
								unit: "km",
								digits: 0,
								steps: ["Schall braucht für 1 km etwa 3 s.", `${t} s : 3 s`, `<strong>etwa ${t / 3} km</strong>`],
								slips: [{ value: t * 3, hint: "Teile die Sekunden durch 3, statt mit 3 zu multiplizieren." }],
							});
						}
						const s = rng.pick([680, 1020, 1360, 1700]);
						return numberTask(level, {
							prompt: `Ein Taucher ist ${fmt(s, 0)} m von einem Schiff entfernt. Im Wasser (1480 m/s) erreicht ihn der Motorenlärm nach weniger als einer Sekunde. Wie viele Sekunden bräuchte der Schall für dieselbe Strecke in Luft (340 m/s)?`,
							given: [`Abstand: ${fmt(s, 0)} m`, "Luft: 340 m/s", "Wasser: 1480 m/s"],
							hint: "",
							answer: s / 340,
							unit: "s",
							digits: 0,
							label: "Zeit in Luft",
							steps: [`Im Wasser: ${fmt(s, 0)} m : 1480 m/s ≈ ${fmt(s / 1480, 1)} s`, `In Luft: ${fmt(s, 0)} m : 340 m/s`, `<strong>${fmt(s / 340, 0)} s</strong>`],
							slips: [{ value: s / 1480, hint: "Das ist die Zeit im Wasser. Gefragt ist die Zeit in Luft." }],
						});
					},
				},
				choicePool(
					"ausbreiten",
					"Luft, Wasser, feste Stoffe: ja. Vakuum: nein.",
					[
						{ q: "Worin breitet sich Schall nicht aus?", right: "Im Vakuum", wrong: ["In Wasser", "In Holz"], why: "Ohne Teilchen keine Schallwelle." },
						{ q: "Wo ist Schall schneller?", right: "In Wasser", wrong: ["In Luft", "Im Vakuum"], why: "In Wasser etwa 1480 m/s, in Luft etwa 340 m/s." },
						{ q: "Wer ist bei einem Gespräch der Empfänger?", right: "Das Ohr der zuhörenden Person", wrong: ["Die Stimmbänder der sprechenden Person", "Die Luft"], why: "Das Ohr nimmt die Schallwelle auf." },
					],
					[
						{ q: "Warum hört man einen Zug früher, wenn man das Ohr auf die Schiene legt? (Bitte nur in der Vorstellung!)", right: "Schall breitet sich in festen Stoffen wie Stahl schneller aus als in Luft.", wrong: ["Weil die Schiene den Schall erzeugt.", "Weil Luft gar keinen Schall leitet."], why: "In Stahl ist Schall viel schneller als in Luft." },
						{ q: "In einer Glasglocke klingelt ein Wecker. Die Luft wird abgepumpt. Was hörst du?", right: "Der Wecker wird immer leiser, bis man fast nichts mehr hört.", wrong: ["Er wird lauter.", "Nichts ändert sich."], why: "Mit der Luft fehlen die Teilchen, die den Schall weitergeben." },
						{ q: "Wale verständigen sich über viele Kilometer. Was hilft ihnen?", right: "Schall breitet sich in Wasser gut und schnell aus.", wrong: ["Wasser ist ein Vakuum.", "Licht trägt ihre Rufe weiter."], why: "Wasser ist ein guter Schallleiter." },
					],
				),
			],
			done: "Du beschreibst, wie Schall entsteht und sich bis zum Ohr ausbreitet.",
		},
		{
			id: "ohr",
			title: "Das Ohr: vom Trommelfell zum Gehirn",
			subtitle: "Erläutere Aufbau und Funktion des Ohrs als Empfänger von Schallschwingungen.",
			section: "3.5",
			why: "Dein Ohr verwandelt winzige Luftschwingungen in Nervensignale. Wer den Weg kennt, versteht auch, wo Lärm Schaden anrichtet.",
			text: [
				"Das <strong>äußere Ohr</strong> besteht aus der Ohrmuschel und dem <strong>Gehörgang</strong>. Die Ohrmuschel fängt den Schall auf, der Gehörgang leitet ihn zum <strong>Trommelfell</strong>. Das dünne Häutchen wird von der Schallwelle in Schwingung versetzt.",
				"Im <strong>Mittelohr</strong> sitzen drei winzige Gehörknöchelchen: <strong>Hammer, Amboss und Steigbügel</strong>. Sie übertragen die Schwingung des Trommelfells und verstärken sie. Der Steigbügel gibt sie an das Innenohr weiter.",
				"Im <strong>Innenohr</strong> liegt die mit Flüssigkeit gefüllte <strong>Schnecke</strong>. Ihre Hörsinneszellen wandeln die Schwingungen in Nervensignale um, die über den Hörnerv zum Gehirn laufen. Erst im Gehirn entsteht der Höreindruck. Ebenfalls im Innenohr liegt das <strong>Gleichgewichtsorgan</strong>; es dient nicht dem Hören, sondern meldet Lage und Drehung des Kopfes.",
			],
			example:
				"Ein Freund ruft deinen Namen: Die Schallwelle läuft durch den Gehörgang, bringt das Trommelfell zum Schwingen, Hammer, Amboss und Steigbügel übertragen die Schwingung zur Schnecke, die Hörsinneszellen senden Signale über den Hörnerv, und dein Gehirn erkennt deinen Namen.",
			rule: "Ohrmuschel → Gehörgang → Trommelfell → Hammer → Amboss → Steigbügel → Schnecke → Hörnerv → Gehirn. Die Hörsinneszellen in der Schnecke wandeln Schwingungen in Nervensignale um.",
			formulas: [
				{ name: "Aufbau", html: "äußeres Ohr · Mittelohr · Innenohr", quantities: "Gehörgang, Trommelfell · Hammer, Amboss, Steigbügel · Schnecke, Gleichgewichtsorgan" },
				{ name: "Hörweg", html: "Schall → Trommelfell → Gehörknöchelchen → Schnecke → Hörnerv → Gehirn", quantities: "Schwingung wird zu Nervensignal" },
			],
			quiz: { q: "Wo werden Schallschwingungen in Nervensignale umgewandelt?", right: "In der Schnecke im Innenohr", wrong: ["Im Trommelfell", "Im Gehörgang"], why: "Dort sitzen die Hörsinneszellen." },
			lab: earLab,
			exercises: [
				choicePool(
					"reihenfolge",
					"Ohrmuschel, Gehörgang, Trommelfell, Hammer, Amboss, Steigbügel, Schnecke",
					[
						{ q: "Was kommt direkt nach dem Gehörgang?", right: "Das Trommelfell", wrong: ["Die Schnecke", "Der Steigbügel"], why: "Der Gehörgang endet am Trommelfell." },
						{ q: "Welches Gehörknöchelchen gibt die Schwingung an das Innenohr weiter?", right: "Der Steigbügel", wrong: ["Der Hammer", "Der Amboss"], why: "Er ist das letzte der drei." },
						{ q: "In welcher Reihenfolge liegen die Gehörknöchelchen?", right: "Hammer, Amboss, Steigbügel", wrong: ["Steigbügel, Hammer, Amboss", "Amboss, Steigbügel, Hammer"], why: "Der Hammer sitzt am Trommelfell." },
					],
					[
						{ q: "Zu welchem Teil des Ohrs gehört das Gleichgewichtsorgan?", right: "Zum Innenohr", wrong: ["Zum äußeren Ohr", "Zum Mittelohr"], why: "Es liegt neben der Schnecke." },
						{ q: "Welcher Bereich enthält Hammer, Amboss und Steigbügel?", right: "Das Mittelohr", wrong: ["Das Innenohr", "Das äußere Ohr"], why: "Die Gehörknöchelchen liegen hinter dem Trommelfell." },
						{ q: "Was liegt zwischen äußerem Ohr und Mittelohr?", right: "Das Trommelfell", wrong: ["Die Schnecke", "Der Hörnerv"], why: "Es trennt Gehörgang und Mittelohr." },
					],
				),
				choicePool(
					"funktion",
					"Auffangen, schwingen, übertragen, umwandeln, verarbeiten",
					[
						{ q: "Welche Aufgabe hat die Ohrmuschel?", right: "Sie fängt den Schall auf.", wrong: ["Sie wandelt Schall in Nervensignale um.", "Sie hält das Gleichgewicht."], why: "Ihre Form lenkt den Schall in den Gehörgang." },
						{ q: "Was macht das Trommelfell?", right: "Es wird von der Schallwelle in Schwingung versetzt.", wrong: ["Es erzeugt den Schall.", "Es leitet Nervensignale."], why: "Es ist der erste schwingende Teil im Ohr." },
						{ q: "Wo entsteht der Höreindruck?", right: "Im Gehirn", wrong: ["Im Trommelfell", "In der Ohrmuschel"], why: "Das Gehirn verarbeitet die Signale des Hörnervs." },
					],
					[
						{ q: "Bei einer Mittelohrentzündung hört man schlechter. Warum?", right: "Die Gehörknöchelchen können die Schwingung schlechter übertragen.", wrong: ["Weil die Ohrmuschel kleiner wird.", "Weil der Schall im Gehörgang schneller wird."], why: "Die Übertragung im Mittelohr ist gestört." },
						{ q: "Warum wird einem nach dem Karussellfahren schwindelig?", right: "Das Gleichgewichtsorgan im Innenohr meldet noch Drehung.", wrong: ["Weil das Trommelfell zu stark schwingt.", "Weil der Hörnerv blockiert ist."], why: "Die Flüssigkeit im Gleichgewichtsorgan bewegt sich nach." },
						{ q: "Ein Mensch hat ein gesundes Trommelfell, aber geschädigte Hörsinneszellen. Was folgt?", right: "Er hört schlechter, weil Schwingungen nicht mehr richtig in Signale umgewandelt werden.", wrong: ["Er hört besser, weil das Trommelfell gesund ist.", "Er verliert das Gleichgewicht, hört aber normal."], why: "Die Umwandlung in der Schnecke fehlt." },
					],
				),
				choicePool(
					"schaden",
					"Hörsinneszellen wachsen nicht nach.",
					[
						{ q: "Welche Zellen werden durch Lärm vor allem geschädigt?", right: "Die Hörsinneszellen in der Schnecke", wrong: ["Die Zellen der Ohrmuschel", "Die Zellen des Gehörgangs"], why: "Zu starke Schwingungen zerstören sie." },
						{ q: "Was folgt daraus, dass Hörsinneszellen nicht nachwachsen?", right: "Ein Lärmschaden bleibt dauerhaft.", wrong: ["Ein Lärmschaden heilt nach einem Tag.", "Man kann das Gehör trainieren, bis es wieder gut ist."], why: "Darum ist Vorbeugen so wichtig." },
						{ q: "Warum muss man das Gehör schützen?", right: "Geschädigte Hörsinneszellen erholen sich nicht.", wrong: ["Weil das Trommelfell sonst wächst.", "Weil das Ohr sonst zu laut wird."], why: "Gehörschutz verhindert bleibende Schäden." },
					],
					[
						{ q: "Nach einem Konzert pfeift es im Ohr. Was zeigt das?", right: "Die Hörsinneszellen wurden überlastet; das ist ein Warnsignal.", wrong: ["Das Ohr erzeugt jetzt selbst Musik.", "Das Gehör ist besser geworden."], why: "Ohrgeräusche nach Lärm zeigen eine Überlastung." },
						{ q: "Warum ist ein lauter Knall direkt am Ohr besonders gefährlich?", right: "Er kann Trommelfell und Hörsinneszellen sofort schädigen.", wrong: ["Weil er das Gleichgewichtsorgan stärkt.", "Weil er zu leise für das Ohr ist."], why: "Sehr hohe Schallpegel wirken sofort." },
						{ q: "Was verbindet die Biologie des Ohrs mit dem Gehörschutz?", right: "Wer weiß, welche Zellen Lärm zerstört, versteht, warum man sie schützen muss.", wrong: ["Nichts, das sind getrennte Themen.", "Gehörschutz verbessert die Hörsinneszellen."], why: "Aus der Funktion folgt die Notwendigkeit des Schutzes." },
					],
				),
			],
			done: "Du erklärst den Weg des Schalls durch das Ohr und wo Lärm schadet.",
		},
		{
			id: "tonhoehe",
			title: "Frequenz und Tonhöhe",
			subtitle: "Beschreibe die Tonhöhe mit der Frequenz und formuliere Je-desto-Beziehungen.",
			section: "3.5",
			why: "Warum klingt eine Geige höher als ein Kontrabass? Die Frequenz der Schwingung entscheidet über die Tonhöhe.",
			text: [
				"Die <strong>Frequenz</strong> gibt an, wie viele Schwingungen ein Körper in einer Sekunde macht. Ihre Einheit ist <strong>Hertz (Hz)</strong>: 1 Hz ist eine Schwingung pro Sekunde. <strong>Je höher die Frequenz, desto höher ist der Ton.</strong> Der Kammerton a, nach dem Orchester stimmen, hat 440 Hz.",
				"Bei einer Saite gilt: Je kürzer die schwingende Länge, desto höher der Ton. Je stärker die Saite gespannt ist, desto höher der Ton. Je dünner die Saite, desto höher der Ton. Darum greift man auf der Gitarre kürzer, um höhere Töne zu spielen.",
				"Der Mensch hört Frequenzen von etwa 16 Hz bis 20 000 Hz. Tiefere Frequenzen heißen Infraschall, höhere Ultraschall. Hunde und Fledermäuse hören Ultraschall. Mit dem Alter hört man hohe Töne schlechter.",
			],
			example:
				"Eine Saite schwingt in 2 Sekunden 880-mal. Ihre Frequenz ist 880 : 2 s = 440 Hz, der Kammerton a. Greifst du die Saite auf halber Länge, schwingt sie doppelt so schnell: 880 Hz, eine Oktave höher.",
			rule: "Je höher die Frequenz, desto höher der Ton. Bei Saiten: je kürzer, je straffer und je dünner, desto höher der Ton.",
			formulas: [
				{ name: "Frequenz", html: "f = Anzahl der Schwingungen : Zeit", quantities: "Einheit Hz; 1 Hz = 1 Schwingung pro Sekunde" },
				{ name: "Hörbereich", html: "etwa 16 Hz bis 20 000 Hz", quantities: "darunter Infraschall, darüber Ultraschall" },
			],
			quiz: { q: "Eine Saite wird kürzer gegriffen. Was passiert?", right: "Die Frequenz steigt, der Ton wird höher.", wrong: ["Die Frequenz sinkt, der Ton wird tiefer.", "Der Ton wird nur lauter."], why: "Kürzere Saiten schwingen schneller." },
			lab: pitchLab,
			exercises: [
				{
					id: "frequenz",
					make: (rng, level) => {
						if (level === 1) {
							const f = rng.pick([110, 220, 262, 330, 440]);
							const t = rng.pick([2, 3, 5]);
							return numberTask(level, {
								prompt: `Eine Saite schwingt in ${t} Sekunden ${fmt(f * t, 0)}-mal. Welche Frequenz hat sie?`,
								given: [`${fmt(f * t, 0)} Schwingungen`, `${t} s`],
								hint: "f = Anzahl der Schwingungen : Zeit",
								answer: f,
								unit: "Hz",
								digits: 0,
								steps: ["Teile die Schwingungen durch die Zeit.", `${fmt(f * t, 0)} : ${t} s`, `<strong>${f} Hz</strong>`],
								slips: [{ value: f * t * t, hint: "Teile durch die Zeit, statt mit ihr zu multiplizieren." }],
							});
						}
						const n = rng.pick([4, 8, 10, 20]);
						const ms = rng.pick([10, 20, 40]);
						const f = (n * 1000) / ms;
						return numberTask(level, {
							prompt: `Ein Mikrofon nimmt eine Stimmgabel auf. In ${ms} ms zählst du ${n} vollständige Schwingungen. Welche Frequenz hat der Ton?`,
							given: [`${n} Schwingungen`, `${ms} ms = ${fmt(ms / 1000, 2)} s`],
							hint: "",
							answer: f,
							unit: "Hz",
							digits: 0,
							steps: [`Rechne in Sekunden: ${ms} ms = ${fmt(ms / 1000, 2)} s`, `${n} : ${fmt(ms / 1000, 2)} s`, `<strong>${fmt(f, 0)} Hz</strong>`],
							slips: [{ value: n / ms, hint: "Rechne die Zeit zuerst in Sekunden um." }],
						});
					},
				},
				choicePool(
					"jedesto",
					"Je kürzer, straffer, dünner, desto höher.",
					[
						{ q: "Welcher Je-desto-Satz stimmt?", right: "Je höher die Frequenz, desto höher der Ton.", wrong: ["Je höher die Frequenz, desto tiefer der Ton.", "Je höher die Frequenz, desto leiser der Ton."], why: "Die Frequenz bestimmt die Tonhöhe." },
						{ q: "Du spannst eine Gitarrensaite stärker. Was passiert?", right: "Der Ton wird höher.", wrong: ["Der Ton wird tiefer.", "Der Ton bleibt gleich."], why: "Je straffer, desto höher." },
						{ q: "Welche Saite klingt tiefer?", right: "Eine lange, dicke Saite", wrong: ["Eine kurze, dünne Saite", "Eine kurze, straffe Saite"], why: "Lang und dick schwingt langsamer." },
					],
					[
						{ q: "Warum klingt ein Kontrabass tiefer als eine Geige?", right: "Seine Saiten sind länger und dicker und schwingen langsamer.", wrong: ["Weil er lauter ist.", "Weil er aus anderem Holz ist."], why: "Längere, dickere Saiten haben eine kleinere Frequenz." },
						{ q: "Eine Saite wird auf die halbe Länge gegriffen. Wie ändert sich die Frequenz?", right: "Sie verdoppelt sich.", wrong: ["Sie halbiert sich.", "Sie bleibt gleich."], why: "Halbe Länge, doppelte Frequenz: eine Oktave höher." },
						{ q: "Du füllst eine Flasche mit Wasser und bläst darüber. Wie ändert sich der Ton beim Nachfüllen?", right: "Er wird höher, weil die schwingende Luftsäule kürzer wird.", wrong: ["Er wird tiefer, weil mehr Wasser drin ist.", "Er bleibt gleich."], why: "Kürzere Luftsäule, höhere Frequenz." },
					],
				),
				choicePool(
					"hoerbereich",
					"Mensch: etwa 16 Hz bis 20 000 Hz",
					[
						{ q: "Welche Frequenz kann ein Mensch hören?", right: "1000 Hz", wrong: ["5 Hz", "50 000 Hz"], why: "Sie liegt im Hörbereich von etwa 16 Hz bis 20 000 Hz." },
						{ q: "Wie heißt Schall oberhalb von 20 000 Hz?", right: "Ultraschall", wrong: ["Infraschall", "Knall"], why: "Ultra bedeutet „jenseits“." },
						{ q: "Welche Frequenz hat der Kammerton a?", right: "440 Hz", wrong: ["50 Hz", "20 000 Hz"], why: "Nach ihm stimmen Orchester." },
					],
					[
						{ q: "Eine Hundepfeife ist für Menschen nicht zu hören, aber Hunde reagieren. Warum?", right: "Sie pfeift im Ultraschall, den Hunde hören.", wrong: ["Weil sie gar keinen Schall erzeugt.", "Weil sie zu tief für Hunde ist."], why: "Der Hörbereich von Hunden reicht weiter nach oben." },
						{ q: "Ein Großvater hört eine hohe Klingel nicht, du schon. Was ist der Grund?", right: "Mit dem Alter sinkt die obere Hörgrenze.", wrong: ["Die Klingel ist für ihn leiser gebaut.", "Alte Menschen hören tiefe Töne schlechter."], why: "Hohe Frequenzen werden im Alter schlechter wahrgenommen." },
						{ q: "Warum gilt die Grenze 16 Hz bis 20 000 Hz nur ungefähr?", right: "Jeder Mensch hört etwas anders, und das Gehör verändert sich mit dem Alter.", wrong: ["Weil Frequenzen sich nicht messen lassen.", "Weil Schall keine Frequenz hat."], why: "Es ist ein Richtwert." },
					],
				),
			],
			done: "Du beschreibst die Tonhöhe mit der Frequenz und formulierst Je-desto-Beziehungen.",
		},
		{
			id: "lautstaerke",
			title: "Amplitude und Lautstärke",
			subtitle: "Beschreibe die Lautstärke mit der Amplitude und unterscheide sie von der Tonhöhe.",
			section: "3.5",
			tracks: ["M"],
			why: "Am Oszilloskop siehst du Ton und Lautstärke auf einen Blick: Die Höhe der Welle zeigt, wie laut, ihr Abstand, wie hoch ein Ton ist.",
			text: [
				"Die <strong>Amplitude</strong> ist die größte Auslenkung eines schwingenden Körpers aus seiner Ruhelage. Schlägt man eine Saite fester an, schwingt sie weiter aus. <strong>Je größer die Amplitude, desto lauter ist der Ton.</strong>",
				"Lautstärke und Tonhöhe sind unabhängig voneinander: Die <strong>Amplitude</strong> bestimmt die Lautstärke, die <strong>Frequenz</strong> die Tonhöhe. Am Oszilloskop ist ein lauter Ton eine hohe Welle, ein hoher Ton eine eng gedrängte Welle.",
				"Die Lautstärke, die beim Ohr ankommt, misst man als Schallpegel in <strong>Dezibel (dB)</strong>. Je weiter man von der Quelle entfernt ist, desto kleiner sind Amplitude und Schallpegel.",
			],
			example:
				"Zwei Oszilloskopbilder: Bild A zeigt 4 Wellen pro Bildschirm, 3 Kästchen hoch. Bild B zeigt 8 Wellen, 1 Kästchen hoch. Ton B ist höher (doppelte Frequenz), Ton A ist lauter (größere Amplitude).",
			rule: "Je größer die Amplitude, desto lauter der Ton. Je größer die Frequenz, desto höher der Ton. Beide Größen sind unabhängig voneinander.",
			formulas: [
				{ name: "Lautstärke", html: "größere Amplitude → lauter", quantities: "Schallpegel in dB" },
				{ name: "Tonhöhe", html: "größere Frequenz → höher", quantities: "Frequenz in Hz" },
			],
			quiz: { q: "Eine Gitarrensaite wird fester angeschlagen. Was ändert sich?", right: "Die Amplitude wird größer, der Ton lauter.", wrong: ["Die Frequenz wird größer, der Ton höher.", "Nichts ändert sich."], why: "Die Tonhöhe bleibt, nur die Auslenkung wächst." },
			lab: loudnessLab,
			exercises: [
				choicePool(
					"oszilloskop",
					"Hohe Welle = laut. Enge Welle = hoch.",
					[
						{ q: "Ein Oszilloskopbild zeigt eine sehr hohe Welle. Was bedeutet das?", right: "Der Ton ist laut.", wrong: ["Der Ton ist hoch.", "Der Ton ist tief."], why: "Die Höhe zeigt die Amplitude." },
						{ q: "Die Wellen liegen sehr eng nebeneinander. Was bedeutet das?", right: "Der Ton ist hoch.", wrong: ["Der Ton ist laut.", "Der Ton ist leise."], why: "Enge Wellen bedeuten eine große Frequenz." },
						{ q: "Was ist die Amplitude?", right: "Die größte Auslenkung aus der Ruhelage", wrong: ["Die Zahl der Schwingungen pro Sekunde", "Die Dauer eines Tons"], why: "Sie bestimmt die Lautstärke." },
					],
					[
						{ q: "Ton A: hohe, weite Wellen. Ton B: flache, enge Wellen. Welche Aussage stimmt?", right: "A ist lauter und tiefer, B leiser und höher.", wrong: ["A ist leiser und höher.", "Beide sind gleich laut."], why: "Höhe zeigt Lautstärke, Abstand zeigt Tonhöhe." },
						{ q: "Ein Sänger singt denselben Ton erst leise, dann laut. Was zeigt das Oszilloskop?", right: "Gleich enge Wellen, die höher werden", wrong: ["Engere Wellen bei gleicher Höhe", "Weitere Wellen, die flacher werden"], why: "Gleiche Frequenz, größere Amplitude." },
						{ q: "Warum wird ein Ton leiser, wenn man sich entfernt?", right: "Die Amplitude der Schallwelle nimmt mit dem Abstand ab.", wrong: ["Die Frequenz sinkt mit dem Abstand.", "Der Ton wird tiefer."], why: "Die Energie verteilt sich auf eine größere Fläche." },
					],
				),
				choicePool(
					"jedesto",
					"Je größer die Amplitude, desto lauter.",
					[
						{ q: "Welcher Je-desto-Satz stimmt?", right: "Je größer die Amplitude, desto lauter der Ton.", wrong: ["Je größer die Amplitude, desto höher der Ton.", "Je größer die Amplitude, desto leiser der Ton."], why: "Die Amplitude bestimmt die Lautstärke." },
						{ q: "Du drehst den Lautsprecher lauter. Was ändert sich an der Membran?", right: "Sie schwingt weiter aus.", wrong: ["Sie schwingt schneller.", "Sie hört auf zu schwingen."], why: "Lauter heißt größere Amplitude." },
						{ q: "Was bleibt gleich, wenn derselbe Ton lauter wird?", right: "Die Frequenz", wrong: ["Die Amplitude", "Der Schallpegel"], why: "Die Tonhöhe ändert sich nicht." },
					],
					[
						{ q: "Ein Trommler schlägt fester. Wie verändern sich Amplitude und Frequenz?", right: "Die Amplitude wird größer, die Frequenz bleibt etwa gleich.", wrong: ["Beide werden größer.", "Die Frequenz wird größer, die Amplitude bleibt."], why: "Fester schlagen: weiter ausschwingen, nicht schneller." },
						{ q: "Was misst ein Schallpegelmesser in Dezibel?", right: "Wie laut der Schall am Messort ist", wrong: ["Wie hoch ein Ton ist", "Wie schnell Schall ist"], why: "Dezibel ist das Maß für den Schallpegel." },
						{ q: "Zwei Töne haben dieselbe Amplitude, aber verschiedene Frequenzen. Was hörst du?", right: "Etwa gleich laute Töne mit verschiedener Höhe", wrong: ["Gleich hohe Töne mit verschiedener Lautstärke", "Zweimal denselben Ton"], why: "Gleiche Amplitude, andere Frequenz." },
					],
				),
				{
					id: "ablesen",
					make: (rng, level) => {
						if (level === 1) {
							const boxes = rng.pick([1, 2, 3, 4]);
							const mm = rng.pick([2, 5, 10]);
							return numberTask(level, {
								prompt: `Ein Oszilloskop zeigt senkrecht ${mm} mm Auslenkung pro Kästchen. Die Welle reicht ${boxes} Kästchen über die Nulllinie. Wie groß ist die Amplitude auf dem Bildschirm?`,
								given: [`${mm} mm pro Kästchen`, `${boxes} Kästchen`],
								hint: "Amplitude = Kästchen · mm pro Kästchen",
								answer: boxes * mm,
								unit: "mm",
								digits: 0,
								steps: ["Miss von der Nulllinie zum höchsten Punkt.", `${boxes} · ${mm} mm`, `<strong>${boxes * mm} mm</strong>`],
								slips: [{ value: 2 * boxes * mm, hint: "Die Amplitude reicht nur von der Nulllinie bis zum höchsten Punkt." }],
							});
						}
						const a = rng.pick([2, 3, 4]);
						const k = rng.pick([2, 3]);
						return numberTask(level, {
							prompt: `Ton A hat auf dem Oszilloskop eine Amplitude von ${a} Kästchen. Ton B ist lauter: seine Amplitude ist ${k}-mal so groß, die Wellen sind aber gleich eng. Wie viele Kästchen hoch ist Ton B?`,
							given: [`Ton A: ${a} Kästchen`, `Faktor ${k}`],
							hint: "",
							answer: a * k,
							unit: "Kästchen",
							digits: 0,
							steps: ["Gleich enge Wellen: gleiche Frequenz, nur die Amplitude ändert sich.", `${a} · ${k}`, `<strong>${a * k} Kästchen</strong>`],
						});
					},
				},
			],
			done: "Du beschreibst Lautstärke mit der Amplitude und Tonhöhe mit der Frequenz.",
		},
		{
			id: "gehoerschutz",
			title: "Lärm vermeiden, Gehör schützen",
			subtitle: "Erläutere Maßnahmen zum Lärmschutz und leite eigene Hörgewohnheiten ab.",
			section: "3.5",
			why: "Hörschäden durch Lärm sind bleibend und schleichen sich oft unbemerkt ein. Mit wenigen Regeln schützt du dein Gehör ein Leben lang.",
			text: [
				"Den Schallpegel misst man in <strong>Dezibel (dB)</strong>. Richtwerte: Flüstern etwa 30 dB, Gespräch etwa 60 dB, Straßenverkehr etwa 80 dB, Rasenmäher etwa 90 dB, sehr laute Kopfhörer etwa 100 dB, Diskothek etwa 105 dB. Ab etwa <strong>85 dB</strong> schadet Lärm auf Dauer dem Gehör; ab etwa 120 dB liegt die Schmerzgrenze.",
				"Zu lauter Schall überlastet die Hörsinneszellen in der Schnecke. Sie sterben ab und wachsen nicht nach. Folgen sind Schwerhörigkeit und <strong>Tinnitus</strong> (Ohrgeräusche wie Pfeifen oder Rauschen).",
				"<strong>Lärmschutz</strong> wirkt an drei Stellen: <strong>an der Quelle</strong> (leiser stellen, leisere Geräte), <strong>auf dem Ausbreitungsweg</strong> (Schallschutzwand, Abstand, geschlossene Fenster, Dämmung) und <strong>am Ohr</strong> (Gehörschutzstöpsel, Kapselgehörschutz). Für dich gilt: Kopfhörer höchstens mittellaut und mit Pausen, beim Konzert Abstand zu den Boxen und Gehörschutz, nach lautem Lärm den Ohren Ruhe gönnen.",
			],
			example:
				"In der Diskothek herrschen etwa 105 dB. Gehörschutzstöpsel dämpfen im Modell um etwa 25 dB. Am Ohr kommen dann etwa 80 dB an, unter der Grenze von 85 dB.",
			rule: "Lärm ab etwa 85 dB schadet auf Dauer dem Gehör; der Schaden ist bleibend. Lärmschutz wirkt an der Quelle, auf dem Ausbreitungsweg und am Ohr.",
			formulas: [
				{ name: "Grenzwerte", html: "ab etwa 85 dB auf Dauer schädlich · ab etwa 120 dB Schmerzgrenze", quantities: "Schallpegel in Dezibel (dB)" },
				{ name: "Lärmschutz", html: "an der Quelle · auf dem Ausbreitungsweg · am Ohr", quantities: "Pegel am Ohr = Pegel der Quelle − Dämpfung" },
			],
			quiz: { q: "Ab welchem Schallpegel schadet Lärm auf Dauer dem Gehör?", right: "Ab etwa 85 dB", wrong: ["Ab etwa 30 dB", "Erst ab etwa 150 dB"], why: "Längerer Lärm über 85 dB schädigt die Hörsinneszellen." },
			lab: noiseLab,
			exercises: [
				{
					id: "pegel",
					make: (rng, level) => {
						const src = rng.pick([90, 95, 100, 105, 110]);
						if (level === 1) {
							const d = rng.pick([15, 20, 25, 30]);
							return numberTask(level, {
								prompt: `Eine Schallquelle erzeugt am Ohr ${src} dB. Ein Gehörschutz dämpft um ${d} dB. Welcher Schallpegel kommt am Ohr an?`,
								given: [`Quelle: ${src} dB`, `Dämpfung: ${d} dB`],
								hint: "Pegel am Ohr = Pegel der Quelle − Dämpfung",
								answer: src - d,
								unit: "dB",
								digits: 0,
								steps: ["Ziehe die Dämpfung ab.", `${src} dB − ${d} dB`, `<strong>${src - d} dB</strong>`],
								slips: [{ value: src + d, hint: "Gehörschutz dämpft: Ziehe ab, statt zu addieren." }],
							});
						}
						const target = rng.pick([75, 80]);
						return numberTask(level, {
							prompt: `An einer Baustelle herrschen ${src} dB. Am Ohr sollen höchstens ${target} dB ankommen. Um wie viele dB muss der Gehörschutz mindestens dämpfen?`,
							given: [`Quelle: ${src} dB`, `Ziel: höchstens ${target} dB`],
							hint: "",
							answer: src - target,
							unit: "dB",
							digits: 0,
							steps: ["Die Dämpfung ist die Differenz zwischen Quelle und Ziel.", `${src} dB − ${target} dB`, `<strong>${src - target} dB</strong>`],
						});
					},
				},
				choicePool(
					"massnahmen",
					"Quelle, Ausbreitungsweg, Ohr",
					[
						{ q: "Wo wirkt eine Schallschutzwand an der Autobahn?", right: "Auf dem Ausbreitungsweg", wrong: ["An der Quelle", "Am Ohr"], why: "Sie hält den Schall auf dem Weg zu den Häusern auf." },
						{ q: "Wo wirkt das Leiserstellen der Musik?", right: "An der Quelle", wrong: ["Auf dem Ausbreitungsweg", "Am Ohr"], why: "Der Schall entsteht gar nicht so laut." },
						{ q: "Wo wirkt ein Kapselgehörschutz?", right: "Am Ohr", wrong: ["An der Quelle", "Auf dem Ausbreitungsweg"], why: "Er dämpft den Schall direkt vor dem Gehörgang." },
					],
					[
						{ q: "Welche Maßnahme schützt alle Menschen in der Umgebung, nicht nur dich?", right: "Lärm an der Quelle verringern, etwa ein leiseres Gerät benutzen", wrong: ["Selbst Gehörschutzstöpsel tragen", "Die eigenen Fenster schließen"], why: "Was gar nicht erst laut ist, stört niemanden." },
						{ q: "Ein Arbeiter benutzt einen Presslufthammer. Welche Maßnahme ist für ihn am wichtigsten?", right: "Gehörschutz am Ohr, weil er direkt neben der Quelle steht", wrong: ["Eine Schallschutzwand zwischen ihm und dem Hammer", "Die Fenster der Nachbarn schließen"], why: "Abstand und Wände helfen ihm direkt an der Quelle nicht." },
						{ q: "Warum hilft Abstand von den Boxen beim Konzert?", right: "Mit der Entfernung sinkt der Schallpegel am Ohr.", wrong: ["Weil die Musik dann tiefer klingt.", "Weil der Schall dann schneller wird."], why: "Abstand ist Lärmschutz auf dem Ausbreitungsweg." },
					],
				),
				choicePool(
					"gewohnheiten",
					"Mittellaut, Pausen, Abstand, Gehörschutz",
					[
						{ q: "Welche Hörgewohnheit schützt dein Gehör?", right: "Kopfhörer höchstens mittellaut und mit Pausen", wrong: ["Kopfhörer immer auf voller Lautstärke", "Die Musik lauter drehen, wenn es draußen laut ist"], why: "Lautstärke und Dauer bestimmen die Belastung." },
						{ q: "Was solltest du nach einem lauten Konzert tun?", right: "Den Ohren Ruhe gönnen", wrong: ["Sofort laute Musik über Kopfhörer hören", "In die Diskothek gehen"], why: "Die Hörsinneszellen brauchen Erholung." },
						{ q: "Was bedeutet Tinnitus?", right: "Dauerhafte Ohrgeräusche wie Pfeifen oder Rauschen", wrong: ["Besonders gutes Gehör", "Eine Art Gehörschutz"], why: "Er kann eine Folge von Lärmschäden sein." },
					],
					[
						{ q: "Lea hört in der lauten S-Bahn Musik und dreht immer lauter. Was ist sinnvoll?", right: "Geräuschdämpfende Kopfhörer nutzen oder die Musik nicht lauter drehen", wrong: ["Lauter drehen, bis die S-Bahn nicht mehr zu hören ist", "Nur einen Ohrhörer laut benutzen"], why: "Gegen Lärm mit noch mehr Lärm anzugehen, belastet das Gehör doppelt." },
						{ q: "Warum merkt man Hörschäden oft erst spät?", right: "Sie entstehen langsam, und das Gehirn gleicht anfangs viel aus.", wrong: ["Weil Hörschäden immer sofort heilen.", "Weil man sie nur im Winter bemerkt."], why: "Darum ist Vorbeugung so wichtig." },
						{ q: "Welche Aussage ist eine begründete Entscheidung?", right: "Ich nehme Gehörschutz zum Konzert mit, weil dort über 100 dB herrschen und Hörschäden bleiben.", wrong: ["Gehörschutz sieht doof aus, also nehme ich keinen.", "Alle anderen haben auch keinen."], why: "Sie stützt sich auf sachliche Gründe." },
					],
				),
			],
			done: "Du erläuterst Lärmschutz an Quelle, Weg und Ohr und schützt dein eigenes Gehör.",
		},
	],
);
