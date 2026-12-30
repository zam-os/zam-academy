// LB 4.1 & 4.2 — Kräfte, Kraftmesser, Arbeit/Energie, Hebel, Kraftwandler, Werkzeuge & Körper.
import { bonusSpringPic } from "../scenes/bonus";
import {
	ergonomicsScene,
	forceMeterScene,
	forcesScene,
	leverScene,
	machinesScene,
	workScene,
} from "../scenes/s6-mechanics";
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
	tune,
	type,
} from "./make";

export const MECHANICS_LESSONS: StudioLesson[] = [
	{
		id: "nt6-kraefte-wirkungen",
		picture: forcesScene,
		finalLook: "2",
		hook: "Kräfte selbst sind unsichtbar – du erkennst sie an ihren Wirkungen! Tippe die vier Fälle an.",
		found:
			"Kräfte ändern die *Bewegung* oder *verformen* Körper; ihre Einheit ist *Newton (N)* – und Bewegung allein beweist keine Einzelkraft!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Tempo ändern",
					say: "Eine Kraft macht den Ball schneller oder bremst ihn ab.",
				},
				{
					text: "Richtung ändern",
					say: "Ein seitlicher Stoß lenkt den rollenden Ball in eine neue Richtung!",
				},
				{
					text: "Verformen",
					say: "Drücken oder Ziehen verformt einen Schwamm, eine Feder oder Knete.",
				},
				{
					text: "Ausgeglichen",
					say: "Zwei gleich starke Gegenkräfte heben einander auf – Bewegung allein beweist keine unausgeglichene Kraft!",
				},
			],
		},
		pieces: [
			{
				title: "Drei Wirkungen physikalischer Kräfte",
				text: "Im Alltag bedeutet „Kraft“ oft Muskelstärke. In der Physik erkennst du eine *Kraft* an zwei Hauptwirkungen: Sie kann eine *Bewegung ändern* (anstoßen, bremsen, *Richtung ändern*) oder einen *Körper verformen*.",
				look: "3",
				chips: [
					[
						c("tool", "Bewegung ändern", "Tempo / Richtung"),
						c("matter", "verformen", "Feder, Ball, Knete"),
					],
				],
			},
			{
				title: "Die Einheit Newton (N) – nicht Kilogramm!",
				text: "Die physikalische Einheit der Kraft ist *Newton* mit dem Einheitenzeichen *N*. Verwechsle das nicht mit *Kilogramm (kg)*: Kilogramm misst die *Masse*, Newton misst die *Kraft*.",
				look: "0",
				chips: [
					[
						c("tool", "Newton (N)", "Einheit der Kraft"),
						c("matter", "Kilogramm (kg)", "Einheit der Masse"),
					],
				],
			},
			{
				title: "Bewegung allein beweist keine Einzelkraft",
				text: "Wenn ein Ball ganz gleichmäßig geradeaus rollt, beweist das *keine unausgeglichene Kraft*: Die wirkenden *Kräfte können sich ausgleichen*! Erst wenn sich Tempo oder Richtung ändern, wirkt sicher eine resultierende Kraft.",
				look: "4",
				chips: [
					[c("safe", "Kräfte ausgeglichen", "Tempo & Richtung bleiben gleich")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Bewegung, Verformung oder Begriff?",
				"Ordne die vier Karten genau ein.",
				[
					["bew", "Bewegung ändern", "cold"],
					["ver", "Verformen", "matter"],
					["beg", "Begriff oder Einheit", "tool"],
				],
				[
					["Ein rollender Fußball wird seitlich abgelenkt.", "bew", "Richtungsänderung gehört zu den Bewegungsänderungen."],
					["Ein Fahrrad wird vor einer roten Ampel abgebremst.", "bew", "Abbremsen verändert das Tempo – eine Bewegungsänderung."],
					["Ein weicher Schaumstoffblock wird zusammengedrückt.", "ver", "Die Form ändert sich – das ist Verformung."],
					["Die Kraft wird in Newton (N) angegeben, nicht in kg.", "beg", "Hier geht es um die physikalische Einheit Newton."],
				],
				"Alle Kraftwirkungen und Begriffe sitzen!",
			),
			mixer(
				"Physik statt Alltag",
				"Wähle je Zeile die passende Aussage.",
				["0", "1", "2", "4"],
				[
					[
						"Eine physikalische Kraft erkennst du daran: ",
						[
							["Bewegung ändert sich oder Form ändert sich.", "", true],
							["Sie leuchtet als Pfeil in der Luft.", "Kraftpfeile sind nur Modellzeichnungen; echte Kräfte sind unsichtbar."],
							["Man wiegt sie in Kilogramm.", "Kilogramm ist die Einheit der Masse; Kraft misst man in Newton (N)."],
						],
					],
					[
						"Die Einheit der Kraft heißt ",
						[
							["Newton (N).", "", true],
							["Kilogramm (kg).", "Kilogramm gehört zur Masse, nicht zur Kraft."],
							["Sekunde (s).", "Sekunde ist eine Zeiteinheit."],
						],
					],
					[
						"Rollt ein Ball gleichmäßig geradeaus, gilt: ",
						[
							["Kräfte können sich ausgleichen.", "", true],
							["Eine Einzelkraft drückt zwingend vor.", "Für gleichmäßige Bewegung braucht es keine unausgeglichene Kraft."],
							["Er verformt sich jede Sekunde.", "Eine konstante Bewegung bedeutet keine Verformung."],
						],
					],
				],
				"Sehr sauber getrennt!",
			),
			talk(
				"Bewegung = immer unausgeglichene Kraft?",
				"Ben behauptet: „Der Wagen bewegt sich geradeaus mit festem Tempo – also muss eine unausgeglichene Kraft wirken!“",
				"ben",
				"nele",
				[
					[
						"Schau, der Wagen bewegt sich doch – also muss eine unausgeglichene Kraft ihn anschieben!",
						[
							["Nicht unbedingt: Wenn Tempo und Richtung gleich bleiben, können sich die Kräfte genau ausgleichen.", "", true],
							["Ja, ohne unausgeglichene Kraft bleibt jedes Ding in der Natur sofort stehen.", "Erst eine Änderung von Tempo oder Richtung zeigt eine unausgeglichene Kraft."],
							["Nur wenn die Masse in Newton gemessen wird.", "Masse wird in Kilogramm gemessen, Kraft in Newton."],
						],
					],
					[
						"Woran würde ich beim Ball sicher eine Kraftwirkung erkennen?",
						[
							["Wenn er schneller wird, bremst, abbiegt oder eingedrückt wird.", "", true],
							["Wenn er geradlinig ohne Reibung immer gleich schnell rollt.", "Unverändertes geradliniges Rollen zeigt keine resultierende Kraftwirkung."],
							["Wenn wir ihm einfach eine höhere Zahl in Kilogramm aufkleben.", "Aufkleben ändert weder Masse noch Bewegung."],
						],
					],
				],
				"Stimmt – Bewegung ändern oder verformen, das sind die sicheren Zeichen!",
				"Fachlich stark geklärt!",
			),
		],
		tip: "Suche die Beobachtung, bei der sich Tempo, Richtung oder Form wirklich verändert!",
		slips: [
			"Geradliniges Rollen mit gleichem Tempo ist keine Änderung der Bewegung – dort können sich Kräfte ausgleichen.",
			"Newton (N) ist die Einheit der Kraft – Kilogramm (kg) ist die Einheit der Masse!",
		],
		practice: [
			type(
				"p1",
				"Wie heißt die physikalische Einheit der Kraft (Name oder Einheitenzeichen)?",
				["Newton", "N", "Newton (N)"],
				"Kräfte misst man in *Newton* mit dem Einheitenzeichen *N*.",
				"Das Einheitenzeichen ist der einzelne Großbuchstabe N.",
			),
			choice(
				"p2",
				"Welche beiden Hauptwirkungen kann eine Kraft auf einen Körper haben?",
				"Bewegung ändern oder Körper verformen.",
				[
					["Die Farbe einer Zeichnung ändern und die Uhrzeit verstellen.", "Physikalische Kräfte wirken mechanisch auf Bewegung oder Form."],
					["Aus Kilogramm automatisch Liter machen und die Temperatur verdoppeln.", "Kräfte ändern keine Einheitenarten, sondern Bewegung oder Form."],
				],
				"Eine Kraft kann eine *Bewegung ändern* (Tempo oder Richtung) oder einen *Körper verformen*.",
				"Überlege: Was unterscheidet den physikalischen Kraftbegriff in Newton von bloßer Muskelstärke oder Körpermasse?",
			),
			choice(
				"p3",
				"Ein Radfahrer fährt lange Zeit genau geradeaus mit unverändertem Tempo. Warum beweist das KEINE unausgeglichene Kraft?",
				"Die Kräfte gleichen sich aus.",
				[
					["Weil beim Fahrradfahren im Straßenverkehr niemals irgendwelche Kräfte wirken.", "Antriebs- und Reibungskraft wirken sehr wohl, heben sich aber gegenseitig auf."],
					["Weil nur ein schwerer Lkw physikalische Kräfte in Newton haben kann.", "Kräfte wirken bei jedem Körper unabhängig von seiner Größe."],
				],
				"Bei konstantem Tempo geradeaus *gleichen sich die wirkenden Kräfte aus*.",
				"Was passiert, wenn Antrieb und Gegenwind genau gleich stark sind?",
			),
		],
		bonus: [
			bonusTap(
				"b1",
				"Tippe die zwei Beobachtungen an, die eindeutig eine physikalische Kraftwirkung zeigen.",
				[
					"Eine Schraubenfeder wird beim Ziehen länger",
					"Ein Eishockey-Puck wird vom Schläger zur Seite abgelenkt",
					"Ein Stein liegt reglos mit unveränderter Form auf dem Tisch",
					"Ein Gleiter bewegt sich ohne Reibung geradeaus mit festem Tempo",
				],
				[0, 1],
				"Verformen (Feder dehnen) und Richtungsänderung (Puck ablenken) beweisen eine Kraftwirkung.",
				"Suche genau nach Verformung oder Änderung von Tempo bzw. Richtung!",
			),
			bonusChoice(
				"b2",
				"In einem Text steht: „Die Kiste hat eine Kraft von 12 kg.“ Welche beiden Begriffe wurden hier vermischt?",
				"Masse (kg) und Kraft (N).",
				[
					["Länge in Metern und Zeit in Sekunden auf einer langen Rennstrecke.", "Kilogramm gehört zur Masse, Newton zur Kraft."],
					["Temperatur in Grad Celsius und Flüssigkeitsvolumen in Millilitern.", "Hier geht es um Masse (kg) versus physikalische Kraft (N)."],
				],
				"12 kg gibt die *Masse* an; eine physikalische *Kraft* trägt die Einheit *Newton (N)*.",
			),
		],
		jobs: [
			"Erkläre drei Kraftwirkungen an einem Ball oder einer Feder und nenne die physikalische Einheit der Kraft.",
			"Extra: Ein Schüler sagt: „Ein Körper bewegt sich, also muss eine unausgeglichene Kraft wirken.“ Beurteile die Aussage.",
		],
		starts: [
			"Kräfte erkenne ich an drei Wirkungen: …",
			"Die physikalische Einheit der Kraft ist …",
		],
		topic: "Kräfte erkennen: Bewegung ändern, verformen, Newton",
		note: "Kraft ändert Bewegung oder verformt · Einheit Newton (N).",
	},
	{
		id: "nt6-kraftmesser",
		picture: forceMeterScene,
		finalLook: "f3",
		hook: "Hänge 0 N bis 4 N an die Modellfeder und lies genau ab, wie weit sie sich dehnt!",
		found:
			"Im Messbereich gilt: *Größere Kraft → größere Federdehnung* – vor dem Messen *Nullpunkt* prüfen und Feder *nie überlasten*!",
		explore: {
			kind: "tune",
			controls: [
				{ id: "f", label: "Gewichtskraft", stops: ["0 N", "1 N", "2 N", "3 N", "4 N"], slider: true },
			],
			start: [0],
			read: ([f]) =>
				f === 0
					? "0 N: Zeiger steht exakt auf 0 cm (Nullpunkt prüfen!)."
					: `${f} N dehnen unsere Modellfeder um ${f * 2} cm (2 cm pro 1 N).`,
			goal: ([f]) => f === 3,
		},
		pieces: [
			{
				title: "Kraft und Dehnung im Messbereich",
				text: "Ein *Federkraftmesser* nutzt die Dehnung einer Schraubenfeder. Im geeigneten *Messbereich* bewirkt eine *größere Kraft eine größere Dehnung* – bei unserer Modellfeder genau *2 cm pro 1 N* (also 3 N → 6 cm).",
				look: "f3",
				chips: [
					[
						c("tool", "1 N → 2 cm", "Modellfeder"),
						c("safe", "3 N → 6 cm", "dreifache Kraft"),
					],
				],
			},
			{
				title: "Nullpunkt prüfen und nie überlasten",
				text: "Vor jeder Messung prüfst du den *Nullpunkt* (0 N → 0 cm) und den *Messbereich*. *Überlastung* kann die Feder dauerhaft verbiegen und alle späteren Messwerte *unzuverlässig* machen!",
				look: "f4",
				chips: [
					[
						c("safe", "Nullpunkt & Bereich", "vorher prüfen"),
						c("heat", "Überlastung", "verändert Feder!"),
					],
				],
			},
			{
				title: "Jede Feder hat ihre eigene Skala",
				text: "Dehnen sich zwei verschiedene Kraftmesser bei 2 N verschieden stark (z. B. 4 cm und 2 cm), ist keiner automatisch kaputt: *Unterschiedliche Federn* (weich vs. hart) haben *unterschiedliche Kraft-Dehnungs-Zusammenhänge*!",
				look: "f2",
				chips: [
					[c("matter", "andere Feder = andere Dehnung", "nicht gleich kaputt")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Vorbereitung, Messung oder nicht zulässig?",
				"Sortiere die vier Handlungen am Federkraftmesser.",
				[
					["vor", "Vorbereitung", "cold"],
					["mes", "Messung", "safe"],
					["no", "Nicht zulässig", "heat"],
				],
				[
					["Vor dem Anhängen prüfen, ob der Zeiger exakt auf 0 N steht.", "vor", "Die Nullpunktkontrolle gehört zur Vorbereitung."],
					["Den maximalen Messbereich des Geräts auf dem Gehäuse ablesen.", "vor", "Messbereich prüfen verhindert Überlastung."],
					["Den Wert ruhig in Newton (N) auf Augenhöhe an der Skala ablesen.", "mes", "Sauberes Ablesen in Newton ist die eigentliche Messung."],
					["Einen schweren Rucksack an einen 2-N-Kraftmesser hängen.", "no", "Überlastung beschädigt die Feder und macht Werte unbrauchbar."],
				],
				"Sichere Messtechnik am Kraftmesser sitzt!",
			),
			tune(
				"Kräfte an der Modellfeder ablesen",
				"Stelle den Kraftmesser genau auf jeden Auftrag ein.",
				[
					{ id: "f", label: "Kraft F", stops: ["0 N", "1 N", "2 N", "3 N", "4 N"], slider: true },
				],
				[0],
				([f]) => `Kraft ${f} N → Dehnung ${f * 2} cm`,
				[
					[
						"Stelle die Kraft ein, die genau 4 cm Dehnung ergibt.",
						([f]) => f === 2,
						"Bei 2 cm je Newton gehören 4 cm zu 2 N.",
					],
					[
						"Stelle die obere Grenze von 8 cm Dehnung ein.",
						([f]) => f === 4,
						"8 cm entsprechen 4 N an dieser Modellfeder.",
					],
				],
				"Beide Werte exakt getroffen!",
			),
			talk(
				"Zwei verschiedene Federn?",
				"Bei 2 N dehnt sich die blaue Feder 4 cm, die rote 2 cm.",
				"jonas",
				"tarek",
				[
					[
						"Die rote Feder dehnt sich halb so weit – ist sie kaputt?",
						[
							["Nein! Andere Federn dehnen sich anders – Hauptsache die 2-N-Skala stimmt.", "", true],
							["Ja, jede Feder dehnt sich bei 1 N immer 2 cm.", "Verschiedene Kraftmesser nutzen verschieden harte Federn mit passender Skala."],
							["Ja, der rote misst sicher in Kilogramm.", "Beide können korrekt in Newton skaliert sein."],
						],
					],
					[
						"Woran merke ich dann echte Überlastung?",
						[
							["Der Zeiger kehrt ohne Last nicht auf 0 N zurück.", "", true],
							["Doppelte Kraft ergibt doppelte Dehnung.", "Das ist gerade das normale Verhalten einer intakten Feder!"],
							["Sie zeigt plötzlich Milliliter an.", "Überlastung zeigt sich an dauerhafter Verformung und falschem Nullpunkt."],
						],
					],
				],
				"Ach so – harte Feder für größere Kräfte, weiche für feine!",
				"Klasse durchschaut!",
			),
		],
		tip: "Multipliziere die Dehnung für 1 N (2 cm) mit der dreifachen Kraft!",
		slips: [
			"3 cm entspräche nur 1 cm pro Newton – unsere Modellfeder dehnt sich aber um 2 cm je 1 N!",
			"1,5 cm wäre sogar weniger als bei 1 N – bei größerer Kraft dehnt sich die Feder stärker!",
		],
		practice: [
			choice(
				"p1",
				"Was passiert im geeigneten Messbereich, wenn du eine größere Kraft an eine Feder hängst?",
				"Die Feder dehnt sich stärker.",
				[
					["Die Feder zieht sich zusammen und wird kürzer als am Nullpunkt.", "Eine Zugkraft dehnt die Feder immer weiter."],
					["Die Dehnung bleibt immer unverändert, egal welche Kraft innerhalb des Bereichs wirkt.", "Größere Kraft bewirkt im Messbereich größere Federdehnung."],
				],
				"Im geeigneten Messbereich gilt: *Größere Kraft → größere Federdehnung*.",
				"Beobachte den Zeiger beim Hochschieben von 1 N auf 4 N.",
			),
			choice(
				"p2",
				"Warum darf ein Federkraftmesser nicht über seinen Messbereich hinaus belastet werden?",
				"Überlastung kann die Feder verändern und Messwerte unzuverlässig machen.",
				[
					["Weil die Einheit Newton oberhalb des Messbereichs plötzlich nicht mehr gilt.", "Die Einheit gilt weiter – das Problem ist die beschädigte Feder."],
					["Weil eine überlastete Feder von selbst doppelt so genau misst.", "Eine überdehnte Feder liefert falsche, unzuverlässige Werte."],
				],
				"*Überlastung* verformt die Feder dauerhaft und macht weitere Messungen unzuverlässig.",
				"Was passiert mit einer Spiralfeder, wenn man viel zu stark daran zieht?",
			),
			choice(
				"p3",
				"Zwei intakte Kraftmesser dehnen sich bei 3 N verschieden weit (6 cm und 3 cm). Warum?",
				"Unterschiedliche Federn haben unterschiedliche Dehnungen.",
				[
					["Weil eine der beiden Federn im Unterricht gar nicht an der Erde angezogen wird.", "Beide reagieren auf dieselbe Kraft – ihre Federn sind nur verschieden hart."],
					["Weil 3 N auf der linken Tischseite immer kleiner sind als auf der rechten Tischseite.", "Die Kraft ist gleich; die Federsteifigkeit unterscheidet sich."],
				],
				"*Unterschiedliche Federn* besitzen unterschiedliche *Kraft-Dehnungs-Zusammenhänge* (und tragen passende Skalen).",
				"Vergleiche eine ganz weiche Kugelschreiberfeder mit einer dicken Feder!",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Schau in die Tabelle der Modellfeder (2 cm je 1 N): Welche Kraft in Newton gehört zu einer Dehnung von 7 cm?",
				["3,5", "3,5 N", "3.5", "3.5 N"],
				"Da 1 N zu 2 cm führt, teilst du 7 cm : 2 cm/N = *3,5 N*.",
				"Teile die Dehnung 7 cm durch 2 cm pro Newton.",
				bonusSpringPic,
			),
			bonusChoice(
				"b2",
				"An einem Federkraftmesser hängt noch gar kein Gewicht, aber der Zeiger steht schon auf 0,5 N. Was tust du vor der Messung?",
				"Nullpunkt nachstellen oder das Gerät erst prüfen lassen.",
				[
					["Sofort messen und den abgelesenen Wert unkritisch ohne Korrektur notieren.", "Ein verstellter Nullpunkt verfälscht jeden einzelnen Messwert."],
					["Ein doppelt so schweres Gewicht anhängen, damit die Feder wieder einrastet.", "Starkes Belasten kann die Feder endgültig überlasten."],
				],
				"Vor jeder Messung müssen *Nullpunkt* und *Messbereich* stimmen.",
				bonusSpringPic,
			),
		],
		jobs: [
			"Erkläre an der Modellskala die Messwerte für 1 N und 3 N und nenne zwei Voraussetzungen einer echten Messung.",
			"Extra: Zwei verschiedene Kraftmesser zeigen bei derselben Kraft verschieden große Federdehnungen. Ist einer deshalb sicher kaputt? Begründe.",
		],
		starts: [
			"Bei unserer Modellfeder (2 cm je 1 N) gehören zu 1 N … und zu 3 N …",
			"Für eine zuverlässige Messung muss ich vorher …",
		],
		topic: "Kräfte mit dem Federkraftmesser messen",
		note: "Größere Kraft → größere Dehnung · Nullpunkt & Grenze prüfen.",
	},
	{
		id: "nt6-arbeit-energie",
		picture: workScene,
		finalLook: "f1 s3",
		hook: "Stelle Kraft und Hubweg ein – und vergleiche genau das Heben mit dem bloßen Halten!",
		found:
			"*Mechanische Arbeit = Kraft · Weg* (Einheit *Joule*, 1 J = 1 Nm) – ruhiges Halten hat Weg 0 m, also *0 J Hubarbeit*!",
		explore: {
			kind: "tune",
			controls: [
				{ id: "f", label: "Kraft F", stops: ["10 N", "20 N", "30 N"] },
				{ id: "s", label: "Hubweg s", stops: ["0 m (Halten)", "1 m", "2 m", "3 m"] },
			],
			start: [1, 0],
			read: ([f, s]) => {
				const force = (f + 1) * 10;
				return s === 0
					? `${force} N ruhig gehalten (Weg 0 m): 0 J Hubarbeit am Gegenstand!`
					: `${force} N · ${s} m = ${force * s} J (1 J = 1 Nm).`;
			},
			goal: ([f, s]) => f === 1 && s === 3,
		},
		pieces: [
			{
				title: "Mechanische Arbeit = Kraft mal Weg",
				text: "Wirkt eine konstante *Kraft* entlang eines *Weges*, wird mechanische *Arbeit* verrichtet: *W = F · s*. Sie hängt von beiden Größen ab – doppelte Kraft oder doppelter Weg bedeuten doppelte Arbeit.",
				look: "f1 s3",
				chips: [
					[
						c("tool", "W = F · s", "Kraft · Weg"),
						c("safe", "20 N · 3 m = 60 J", "Beispiel"),
					],
				],
			},
			{
				title: "Die Einheit Joule (J = Nm)",
				text: "Die Einheit der mechanischen Arbeit (und der Energie) ist *Joule (J)*. Ein Joule entspricht genau einem *Newtonmeter* (*1 J = 1 Nm*). Achte darauf, nie Newton (Kraft) statt Joule (Arbeit) zu schreiben!",
				look: "f0 s1",
				chips: [
					[c("cold", "1 J = 1 Nm", "Einheit Joule")],
				],
			},
			{
				title: "Alltag vs. Physik: Halten ist keine Hubarbeit!",
				text: "Hältst du eine schwere Tasche ruhig auf derselben Höhe, spürst du Muskelanstrengung. Physikalisch gilt aber am Gegenstand: *Kein Weg (s = 0 m) → keine Hubarbeit (0 J)*! Anders beim *Heben* (Hubarbeit) oder *Anschieben* (Beschleunigungsarbeit).",
				look: "f1 s0",
				chips: [
					[
						c("heat", "ruhig halten (s = 0 m)", "0 J am Gegenstand"),
						c("safe", "heben / anschieben", "Kraft + Weg"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Hubarbeit, Beschleunigungsarbeit oder 0 J?",
				"Ordne jedes Alltagsbeispiel physikalisch ein.",
				[
					["hub", "Hubarbeit", "cold"],
					["bes", "Beschleunigungsarbeit", "safe"],
					["nul", "Keine Hubarbeit am Gegenstand", "heat"],
				],
				[
					["Eine 20-N-Kiste um 3 m auf ein hohes Regal heben.", "hub", "Gewichtskraft wird nach oben über einen Weg überwunden."],
					["Einen stehenden Einkaufswagen kräftig in Fahrt schieben.", "bes", "Die Kraft macht den Wagen schneller – Beschleunigungsarbeit."],
					["Eine 30-N-Schultasche eine Minute still auf derselben Höhe halten.", "nul", "Kein Weg am Gegenstand (s = 0 m) → 0 J Hubarbeit!"],
					["Gegen eine unbewegliche Betonwand drücken, die sich nicht rührt.", "nul", "Ohne Weg wird am Gegenstand keine mechanische Arbeit verrichtet."],
				],
				"Alltagsbegriff und Physikbegriff sauber getrennt!",
			),
			tune(
				"Zwei Wege mit derselben Arbeit finden",
				"Stelle am Hubmodell genau die geforderten Arbeiten ein.",
				[
					{ id: "f", label: "Kraft F", stops: ["10 N", "20 N", "30 N"] },
					{ id: "s", label: "Weg s", stops: ["0 m", "1 m", "2 m", "3 m"] },
				],
				[0, 0],
				([f, s]) => `${(f + 1) * 10} N · ${s} m = ${(f + 1) * 10 * s} J`,
				[
					[
						"Erzeuge genau 60 J mit 20 N Kraft.",
						([f, s]) => f === 1 && s === 3,
						"Für 60 J bei 20 N brauchst du 3 m Weg (20 · 3 = 60).",
					],
					[
						"Erzeuge noch einmal genau 60 J – diesmal mit 30 N Kraft!",
						([f, s]) => f === 2 && s === 2,
						"30 N · 2 m ergibt ebenfalls 60 J!",
					],
				],
				"Genau! Verschiedene Kombinationen können dieselbe Arbeit liefern.",
			),
			mark(
				"notes",
				"Stimmt das über mechanische Arbeit?",
				"Tippe die zwei RICHTIGEN Aussagen an.",
				[
					["Ein Joule entspricht einem Newtonmeter (1 J = 1 Nm).", "Richtig! Kraft (N) mal Weg (m) ergibt Joule (J).", true],
					["Beim stillen Halten einer schweren Tasche wird viel Hubarbeit an der Tasche verrichtet.", "Nein – die Tasche legt keinen Weg zurück (s = 0 m)!"],
					["Mechanische Arbeit hängt von der Kraft UND dem Weg entlang ihrer Wirkung ab.", "Stimmt genau: W = F · s!", true],
					["Hubarbeit misst man immer in Newton statt in Joule.", "Newton ist die Krafteinheit; Arbeit wird in Joule gemessen."],
				],
				"Beide physikalischen Aussagen sitzen!",
			),
		],
		tip: "Rechne Kraft MAL Weg – und achte genau auf die richtige Einheit für Arbeit!",
		slips: [
			"Du hast 20 + 3 addiert – für Arbeit werden Kraft und Weg multipliziert!",
			"60 stimmt als Zahl, aber N (Newton) ist die Krafteinheit – Arbeit trägt die Einheit Joule (J)!",
		],
		practice: [
			choice(
				"p1",
				"Wovon hängt die mechanische Arbeit an einem Gegenstand ab?",
				"Von der Kraft und dem Weg entlang ihrer Wirkung.",
				[
					["Nur davon, wie müde die Muskeln am Abend geworden sind.", "Anstrengung allein bestimmt die mechanische Arbeit am Gegenstand nicht."],
					["Ausschließlich von der Farbe und Form des gehobenen Kartons.", "Entscheidend sind allein Kraft und Weg in Kraftrichtung."],
				],
				"Mechanische Arbeit hängt von *Kraft* und *Weg* entlang ihrer Wirkung ab (*W = F · s*).",
				"Überlege: Welche zwei physikalischen Größen zusammen ergeben mechanische Arbeit (W = F · s)?",
			),
			choice(
				"p2",
				"Warum verrichtest du an einer schweren Tasche beim ruhigen Stehenbleiben keine Hubarbeit?",
				"Die Tasche legt keinen Weg zurück.",
				[
					["Weil die Tasche beim Stehen plötzlich gar keine Gewichtskraft mehr besitzt.", "Die Gewichtskraft bleibt gleich, aber der Weg ist 0 m."],
					["Weil Joule erst ab einer Hubhöhe von genau zehn Metern gemessen wird.", "Jeder Weg über 0 m ergibt Arbeit – beim Halten ist der Weg aber 0 m."],
				],
				"Ohne Weg (*s = 0 m*) gilt *W = F · 0 m = 0 J* am Gegenstand – trotz Muskelanstrengung!",
				"Was ist der zurückgelegte Weg s, wenn die Tasche still auf derselben Höhe bleibt?",
			),
			type(
				"p3",
				"Wie heißt die Einheit der mechanischen Arbeit, die genau einem Newtonmeter (1 Nm) entspricht?",
				["Joule", "J", "Joule (J)"],
				"Die Einheit der mechanischen Arbeit ist *Joule (J)* mit *1 J = 1 Nm*.",
				"Der Name beginnt mit J (Einheitenzeichen J).",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Du hebst einen 15-N-Rucksack um 4 m nach oben. Wie groß ist die Hubarbeit in Joule?",
				["60", "60 J", "60 Joule", "60 Nm"],
				"W = F · s = 15 N · 4 m = *60 J* – exakt so viel wie bei 30 N · 2 m oder 20 N · 3 m!",
				"Multipliziere 15 N mit 4 m.",
			),
			bonusChoice(
				"b2",
				"Zwei ideale Wege heben Kisten: Weg A nutzt 30 N über 2 m, Weg B nutzt 15 N über 4 m. Wie verhalten sich Kraft und Arbeit?",
				"Weg B braucht halbe Kraft, aber beide verrichten dieselbe Arbeit (60 J).",
				[
					["Weg B verrichtet nur halb so viel Arbeit wie Weg A.", "Prüfe das Produkt: 30 · 2 = 60 J und 15 · 4 = 60 J!"],
					["Weg A verrichtet 32 J und Weg B verrichtet 19 J.", "Kraft und Weg werden multipliziert, nicht addiert."],
				],
				"30 N · 2 m = *60 J* und 15 N · 4 m = *60 J* – halbe Kraft, doppelter Weg, *gleiche Arbeit*!",
			),
		],
		jobs: [
			"Berechne die Hubarbeit bei 20 N um 3 m und erkläre, was beim ruhigen Halten derselben Last anders ist.",
			"Extra: Zwei ideale Wege heben dieselbe Last: 30 N über 2 m oder 15 N über 4 m. Vergleiche Arbeit und benötigte Kraft.",
		],
		starts: [
			"Die Hubarbeit beträgt W = F · s = …",
			"Beim ruhigen Halten ist anders, dass …",
		],
		topic: "Mechanische Arbeit (W = F · s), Joule und Halten",
		note: "W = Kraft · Weg (in J) · ohne Weg keine Hubarbeit.",
	},
	{
		id: "nt6-hebel",
		picture: leverScene,
		finalLook: "a2",
		hook: "Verlängere den Kraftarm am Hebel – wie ändert sich die nötige Kraft?",
		found:
			"Je *länger der Kraftarm*, desto *kleiner die nötige Kraft* – dafür wirkt sie über einen *längeren Weg*!",
		explore: {
			kind: "tune",
			controls: [
				{ id: "a", label: "Kraftarm", stops: ["20 cm", "40 cm", "60 cm"] },
			],
			start: [0],
			read: ([a]) =>
				a === 0
					? "Kraftarm 20 cm = Lastarm 20 cm → ideal 6 N Kraft."
					: a === 1
						? "Kraftarm 40 cm (2× so lang) → ideal halbe Kraft: 3 N!"
						: "Kraftarm 60 cm (3× so lang) → ideal ein Drittel Kraft: 2 N!",
			goal: ([a]) => a === 2,
		},
		pieces: [
			{
				title: "Längerer Kraftarm, kleinere Kraft",
				text: "Bei festem Lastarm (z. B. 6 N Last am 20-cm-Lastarm) gilt im idealen Gleichgewicht: *Je länger der Kraftarm, desto kleiner die nötige Kraft* (20 cm → 6 N; 40 cm → 3 N; 60 cm → 2 N; immer *Kraft · Kraftarm = Last · Lastarm*).",
				look: "a2",
				chips: [
					[
						c("cold", "20 cm → 6 N", "40 cm → 3 N"),
						c("safe", "60 cm → 2 N", "3× Arm = 1/3 Kraft"),
					],
				],
			},
			{
				title: "Einseitiger und zweiseitiger Hebel",
				text: "Beim *zweiseitigen Hebel* (Wippe, Zange, Brechstange) liegen Kraft und Last auf *verschiedenen Seiten* des Drehpunkts. Beim *einseitigen Hebel* (Schubkarre, Nussknacker) liegen beide auf *derselben Seite* des Drehpunkts.",
				look: "one",
				chips: [
					[
						c("tool", "zweiseitig", "Wippe, Schere"),
						c("safe", "einseitig", "Schubkarre, Nussknacker"),
					],
				],
			},
			{
				title: "Warum ein Hebel keine Arbeit spart",
				text: "Mit dem 3× längeren Kraftarm brauchst du nur 1/3 der Kraft – aber dein Griff muss dafür den *3× längeren Weg* zurücklegen! Ideal bleibt die *Arbeit gleich*; bei echten Werkzeugen kommen noch *Reibung* und Eigengewicht dazu.",
				look: "a1",
				chips: [
					[c("heat", "kleinere Kraft = längerer Weg", "keine gesparte Arbeit!")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Einseitig, zweiseitig oder Zusammenhang?",
				"Ordne die vier Karten richtig zu.",
				[
					["ein", "Einseitiger Hebel", "safe"],
					["zwei", "Zweiseitiger Hebel", "tool"],
					["zus", "Zusammenhang", "cold"],
				],
				[
					["Schubkarre: Rad (Drehpunkt) vorn, Last und Griff auf derselben Seite.", "ein", "Kraft und Last auf derselben Seite = einseitiger Hebel."],
					["Wippe: Drehpunkt in der Mitte, Kinder auf beiden Seiten.", "zwei", "Kraft und Last auf verschiedenen Seiten = zweiseitiger Hebel."],
					["Bei doppeltem Kraftarm halbiert sich die ideale Zugkraft.", "zus", "Das beschreibt den umgekehrten Zusammenhang am Hebel."],
					["Die kleinere Kraft muss über einen entsprechend längeren Weg wirken.", "zus", "Das erklärt, warum der Hebel keine Arbeit spart."],
				],
				"Hebelarten und Hebelgesetz sitzen!",
			),
			tune(
				"Hebelwerte gezielt einstellen",
				"Stelle den passenden Kraftarm für die 6-N-Last (20-cm-Lastarm) ein.",
				[
					{ id: "a", label: "Kraftarm", stops: ["20 cm", "40 cm", "60 cm"] },
				],
				[0],
				([a]) => `Kraftarm ${[20, 40, 60][a]} cm → ideale Kraft ${[6, 3, 2][a]} N`,
				[
					[
						"Halbiere die nötige Kraft auf genau 3 N.",
						([a]) => a === 1,
						"Für die halbe Kraft (3 N statt 6 N) verdoppelst du den Kraftarm auf 40 cm.",
					],
					[
						"Senke die ideale Kraft auf genau 2 N.",
						([a]) => a === 2,
						"Ein Drittel Kraft (2 N) braucht den dreifachen Kraftarm (60 cm).",
					],
				],
				"Beide Hebel-Aufträge exakt gelöst!",
			),
			talk(
				"Spart ein längerer Griff beliebig viel Arbeit?",
				"Timo meint, ein doppelt so langer Griff spare Kraft UND gleichzeitig die Hälfte der Arbeit.",
				"timo",
				"nele",
				[
					[
						"Mit einem längeren Griff spare ich Kraft UND spare gleichzeitig beliebig viel Arbeit!",
						[
							["Nein! Ideal sparst du nur Kraft – dafür legst du einen längeren Weg zurück, sodass die Arbeit gleich bleibt.", "", true],
							["Ja, je länger der Griff, desto weniger Arbeit muss man insgesamt leisten.", "Kleinere Kraft wird durch längeren Kraftweg genau ausgeglichen."],
							["Ein längerer Griff macht die nötige Kraft sogar doppelt so groß.", "Ein längerer Kraftarm verkleinert die nötige Kraft."],
						],
					],
					[
						"Und was kommt bei echten Werkzeugen noch dazu, das im Idealmodell fehlt?",
						[
							["Reibung am Drehpunkt, Eigengewicht des Hebels und begrenzter Platz zum Bewegen.", "", true],
							["Nichts, reale Werkzeuge arbeiten völlig ohne Reibung.", "Bei realen Werkzeugen treten immer Reibung und Platzgrenzen auf."],
							["Echte Hebel können niemals einseitig sein.", "Schubkarre oder Nussknacker sind typische reale einseitige Hebel."],
						],
					],
				],
				"Genau! Kraft sparen ja, Arbeit aus dem Nichts nein.",
				"Sehr gut begründet!",
			),
		],
		tip: "Vergleiche 60 cm mit 20 cm: Der Kraftarm ist dreimal so lang – wie ändert sich die Kraft?",
		slips: [
			"Bei längerem Kraftarm wird die Kraft kleiner, nicht größer – du hast mal 3 statt geteilt durch 3 gerechnet!",
			"Gerade die Armlänge entscheidet am Hebel: Je länger der Kraftarm, desto kleiner die nötige Kraft!",
		],
		practice: [
			choice(
				"p1",
				"Was gilt bei festem Lastarm idealerweise, wenn du den Kraftarm verlängerst?",
				"Die nötige Kraft wird kleiner.",
				[
					["Die nötige Kraft wird genauso stark größer wie die Armlänge.", "Genau umgekehrt: Längerer Kraftarm bedeutet kleinere Kraft."],
					["Die nötige Kraft bleibt immer genau gleich groß wie die Lastkraft.", "Nur bei gleich langem Kraft- und Lastarm sind beide Kräfte gleich."],
				],
				"Bei festem Lastarm gilt ideal: *Je länger der Kraftarm, desto kleiner die nötige Kraft*.",
				"Überlege: Brauchst du am längeren Kraftarm mehr oder weniger Kraft als am kurzen?",
			),
			choice(
				"p2",
				"Wodurch unterscheiden sich einseitiger und zweiseitiger Hebel?",
				"Kraft und Last liegen auf derselben oder auf verschiedenen Seiten des Drehpunkts.",
				[
					["Ein einseitiger Hebel besteht immer aus Holz, ein zweiseitiger aus Metall.", "Das Material spielt keine Rolle – die Lage zum Drehpunkt entscheidet."],
					["Nur zweiseitige Hebel können eine Kraft überhaupt verkleinern.", "Auch einseitige Hebel (z. B. Schubkarre) sparen Kraft, wenn der Kraftarm länger ist."],
				],
				"Beim *einseitigen Hebel* liegen Kraft und Last auf derselben Seite des Drehpunkts; beim *zweiseitigen* auf verschiedenen Seiten.",
				"Vergleiche die Schubkarre mit der Wippe!",
			),
			choice(
				"p3",
				"Wodurch wird die Kraftersparnis an einem Hebel im idealen Fall ausgeglichen?",
				"Die kleinere Kraft wirkt über einen längeren Weg.",
				[
					["Der Hebel erschafft fehlende Energie selbst aus seinem Drehpunkt.", "Kein Hebel erschafft Energie."],
					["Die Last wird beim Anheben automatisch leichter an Masse.", "Die Masse der Last ändert sich durch den Hebel nicht."],
				],
				"Weniger Kraft bedeutet immer einen *längeren Kraftweg* – die ideale Arbeit bleibt gleich.",
				"Wie weit bewegt sich das Griffende im Vergleich zur Last?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"An einem idealen Hebel hängt eine Last von 12 N am 15-cm-Lastarm. Welche Kraft in Newton genügt am 45-cm-Kraftarm?",
				["4", "4 N", "4 Newton"],
				"45 cm ist dreimal so lang wie 15 cm. Also genügt ein Drittel der Lastkraft: 12 N : 3 = *4 N* (Probe: 4 · 45 = 180 = 12 · 15).",
				"Vergleiche 45 cm und 15 cm: Wie viel Mal länger ist der Kraftarm?",
			),
			bonusChoice(
				"b2",
				"Mit einem Nussknacker (einseitiger Hebel) legst du die Nuss ganz nah ans Gelenk statt weit nach vorn zu den Griffen. Warum knackt sie dort viel leichter?",
				"Der Lastarm wird kürzer, während der Kraftarm lang bleibt.",
				[
					["Weil die Nuss näher am Gelenk plötzlich weniger Masse hat.", "Die Nuss bleibt gleich – nur das Verhältnis von Kraftarm zu Lastarm wird günstiger!"],
					["Weil der Nussknacker dadurch ein zweiseitiger Hebel wird.", "Drehpunkt bleibt außen; er bleibt ein einseitiger Hebel."],
				],
				"Ein *kürzerer Lastarm* bei langem Kraftarm vergrößert die Wirkung deiner Handkraft deutlich.",
			),
		],
		jobs: [
			"Ergänze die Hebeltabelle für 6 N am 20-cm-Lastarm (Kraftarme 20, 40, 60 cm) und erkläre den Zusammenhang.",
			"Extra: Jemand erklärt, ein Hebel mit längerem Griff spare Kraft und gleichzeitig beliebig viel Arbeit. Beurteile das für den idealen Fall und nenne eine Grenze realer Werkzeuge.",
		],
		starts: [
			"Ideal gelten: 20 cm → …, 40 cm → …, 60 cm → …",
			"Je länger der Kraftarm, desto …",
		],
		topic: "Hebelgesetz, ein- und zweiseitige Hebel und Kraftweg",
		note: "Längerer Kraftarm → kleinere Kraft, längerer Weg.",
	},
	{
		id: "nt6-kraftwandler",
		picture: machinesScene,
		finalLook: "2",
		hook: "Hebe dieselbe 60-N-Kiste 1 m hoch: direkt, über eine Rampe oder mit einer festen Rolle!",
		found:
			"*Goldene Regel der Mechanik*: Was an *Kraft gespart* wird, muss an *Weg zugesetzt* werden – Kraftwandler schaffen keine Energie!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Direkt heben",
					say: "60 N · 1 m = 60 J: kürzester Weg, aber du brauchst die vollen 60 N Kraft!",
				},
				{
					text: "Rampe (2 m)",
					say: "30 N · 2 m = 60 J: halbe Kraft, aber doppelter Weg entlang der schiefen Ebene!",
				},
				{
					text: "Rampe (3 m)",
					say: "20 N · 3 m = 60 J: ein Drittel Kraft, dreifacher Weg – real kommt noch Reibung dazu!",
				},
				{
					text: "Feste Rolle",
					say: "Ändert nur die Richtung der Zugkraft (nach unten ziehen statt hochheben) – Kraft bleibt ideal 60 N!",
				},
			],
		},
		pieces: [
			{
				title: "Die Goldene Regel der Mechanik",
				text: "Hebel, schiefe Ebene (Rampe) und Rollen sind *Kraftwandler*. Für sie alle gilt ideal die *Goldene Regel der Mechanik*: *Was an Kraft gespart wird, muss an Weg zugesetzt werden.* Kraftwandler schaffen *keine Energie*!",
				look: "2",
				chips: [
					[
						c("safe", "Kraft sparen", "Weg verlängern"),
						c("tool", "60 N · 1 m = 20 N · 3 m", "jeweils 60 J"),
					],
				],
			},
			{
				title: "Was eine feste Rolle wirklich tut",
				text: "Eine einzelne *feste Rolle* spart im idealen Fall *keine Kraft* (60 N bleiben 60 N) und keinen Seilweg (1 m bleibt 1 m). Sie ändert aber die *Richtung der Zugkraft*, sodass du bequemer nach unten ziehen kannst.",
				look: "3",
				chips: [
					[c("matter", "feste Rolle", "ändert Zugrichtung, spart keine Kraft")],
				],
			},
			{
				title: "Idealmodell vs. echte Reibung",
				text: "Im echten Alltag brauchst du an einer Rampe oder Rolle meist etwas *mehr Arbeit* als im Idealmodell: Zusätzlich wirken unter anderem *Reibungsverluste* (z. B. zwischen Kiste und Rampe oder an der Rollenachse).",
				look: "1",
				chips: [
					[c("heat", "Reibung in echt", "erhöht nötigen Aufwand")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Richtung ändern, Kraft sparen oder Grenze?",
				"Ordne die vier Aussagen zu Kraftwandlern ein.",
				[
					["rich", "Richtung ändern", "cold"],
					["spar", "Kraft sparen", "safe"],
					["gren", "Grenze", "heat"],
				],
				[
					["Eine einzelne feste Rolle lässt dich nach unten statt nach oben ziehen.", "rich", "Die feste Rolle ändert die Richtung der Zugkraft."],
					["Eine 3 m lange Rampe senkt die ideale Zugkraft auf ein Drittel.", "spar", "Über den längeren Weg sparst du Kraft."],
					["In Wirklichkeit erhöhen Reibungsverluste den nötigen Kraftaufwand.", "gren", "Reibung ist eine reale Grenze gegenüber dem Idealmodell."],
					["Kein Kraftwandler kann jemals Energie aus dem Nichts erzeugen.", "gren", "Kraftwandler wandeln Kraft und Weg um, schaffen aber keine Energie."],
				],
				"Goldene Regel und feste Rolle sitzen!",
			),
			mixer(
				"Rampe & feste Rolle",
				"Wähle je Zeile die passende Aussage.",
				["0", "1", "2", "3"],
				[
					[
						"Goldene Regel: Was man an Kraft spart, ",
						[
							["muss man an Weg zusetzen.", "", true],
							["spart man auch an Weg.", "Genau umgekehrt: Weniger Kraft erfordert mehr Weg."],
							["erzeugt neue Energie.", "Kraftwandler erzeugen keine Energie."],
						],
					],
					[
						"Eine einzelne feste Rolle ändert ",
						[
							["die Richtung der Zugkraft.", "", true],
							["die Lastkraft auf die Hälfte.", "Eine feste Rolle halbiert die Kraft nicht."],
							["den Hubweg auf 0 m.", "Für 1 m Hubhöhe musst du auch 1 m Seil ziehen."],
						],
					],
					[
						"Auf echten Rampen braucht man mehr Kraft durch ",
						[
							["Reibungsverluste.", "", true],
							["fehlende Hebelgesetze.", "Die Regel gilt ideal immer – real kommt nur Reibung hinzu."],
							["schwerere Masse der Kiste.", "Die Masse der Kiste bleibt völlig unverändert."],
						],
					],
				],
				"Alles sauber begründet!",
			),
			talk(
				"Werbeplakat zur festen Rolle prüfen",
				"Ein Werbeplakat verspricht: „Unsere feste Rolle halbiert jede Kraft UND spart den halben Seilweg!“",
				"ben",
				"tarek",
				[
					[
						"Das klingt genial: halbe Kraft UND halber Seilweg mit nur einer festen Rolle!",
						[
							["Beides stimmt nicht! Eine feste Rolle ändert nur die Zugrichtung – und Kraft UND Weg gleichzeitig halbieren widerspricht der Goldenen Regel!", "", true],
							["Nur der halbe Seilweg stimmt nicht – aber eine feste Rolle halbiert immer die Kraft.", "Nein, eine einzelne feste Rolle halbiert die Kraft nicht (das wäre erst mit losen Rollen möglich – bei doppeltem Weg!)."],
							["Wenn man besonders schnell zieht, stimmt das Werbeplakat.", "Auch schnelles Ziehen umgeht die Goldene Regel nicht."],
						],
					],
					[
						"Womit könnte man eine 60-N-Kiste denn tatsächlich mit nur 20 N (ideal) 1 m hochbringen?",
						[
							["Über eine 3 m lange schiefe Ebene – ein Drittel Kraft, aber dreifacher Weg.", "", true],
							["Über eine 0,5 m kurze Rampe.", "Kürzerer Weg bräuchte größere Kraft, nicht kleinere."],
							["Indem man einfach zwei feste Rollen ohne Wegänderung anbringt.", "Nur ein längerer Kraftweg verringert die nötige Kraft."],
						],
					],
				],
				"Werbeversprechen entlarvt – Goldene Regel gerettet!",
				"Super geprüft!",
			),
		],
		tip: "Die Rampe ist dreimal so lang wie die Hubhöhe (3 m statt 1 m) – wie verändert sich die ideale Kraft?",
		slips: [
			"180 N wäre dreimal so groß – auf der längeren Rampe sparst du aber Kraft (60 N : 3)!",
			"60 N brauchst du schon beim direkten Heben – die 3 m lange Rampe senkt die ideale Kraft auf ein Drittel!",
		],
		practice: [
			choice(
				"p1",
				"Wie lautet die Goldene Regel der Mechanik für ideale Kraftwandler?",
				"Was an Kraft gespart wird, muss an Weg zugesetzt werden.",
				[
					["Gesparte Kraft verkleinert zugleich die Hubhöhe.", "Die Hubhöhe bleibt gleich – der Kraftweg wird länger."],
					["Kraftwandler halbieren Kraft und Weg immer zugleich.", "Weniger Kraft braucht zwingend mehr Weg."],
				],
				"*Goldene Regel der Mechanik*: Was an *Kraft gespart* wird, muss an *Weg zugesetzt* werden.",
				"Vergleiche Kraft und Weg bei 1 m direkt vs. 3 m Rampe.",
			),
			choice(
				"p2",
				"Was verändert eine einzelne feste Rolle an der Zugkraft?",
				"Die Richtung der Zugkraft.",
				[
					["Sie verringert die ideale Zugkraft automatisch auf ein Viertel.", "Eine feste Rolle spart ideal keine Kraft."],
					["Sie verkürzt die Seillänge auf die Hälfte der Hubhöhe.", "Ziehweg und Hubhöhe sind bei der festen Rolle gleich."],
				],
				"Eine einzelne *feste Rolle* ändert die *Richtung der Zugkraft*.",
				"Überlege: Spart eine einzelne feste Rolle Kraft, oder ändert sie nur die Zugrichtung?",
			),
			choice(
				"p3",
				"Warum ist der reale Kraftaufwand auf einer Rampe meist höher als der ideale Rechenwert?",
				"Zusätzlich wirken unter anderem Reibungsverluste.",
				[
					["Weil Rampen im Alltag gar keine Kraftwandler sind.", "Rampen sind sehr wohl Kraftwandler."],
					["Weil die ideale Formel nur im Weltraum ohne Luft gilt.", "Die Abweichung entsteht vor allem durch Reibung zwischen Kiste und Rampe."],
				],
				"Bei realen Kraftwandlern erhöhen *Reibungsverluste* den nötigen Aufwand gegenüber dem Idealwert.",
				"Was bremst eine schwere Kiste beim Schieben über Holz?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Eine 80-N-Kiste soll ideal über eine 4 m lange Rampe 1 m hochgeschoben werden. Welche ideale Kraft in Newton genügt?",
				["20", "20 N", "20 Newton"],
				"Hubarbeit = 80 N · 1 m = 80 J. Bei 4 m Weg genügt ideal 80 J : 4 m = *20 N* (4× längerer Weg → 1/4 Kraft).",
				"Der Weg ist viermal so lang wie die Höhe (4 m statt 1 m) – teile 80 N durch 4.",
			),
			bonusChoice(
				"b2",
				"Auf einer 3-m-Holzrampe (1 m Höhe, 60 N Last) misst du real 26 N statt ideal 20 N. Was zeigt das?",
				"Trotz 6 N Reibung spart die Rampe klar Kraft gegenüber 60 N.",
				[
					["Die Rampe wirkt gar nicht, weil 26 N über 20 N liegt.", "26 N ist immer noch viel kleiner als 60 N beim direkten Heben!"],
					["60 N : 3 ergibt eigentlich 26 N statt 20 N.", "Ideal gilt 60 N : 3 = 20 N; die zusätzlichen 6 N stammen aus Reibung."],
				],
				"26 N ist real größer als ideal 20 N (wegen *Reibung*), spart gegenüber direktem Heben (60 N) aber immer noch viel Kraft!",
			),
		],
		jobs: [
			"Vergleiche direktes Heben (1 m) mit der 3 m langen Modellrampe bei 60 N Last nach Kraft, Weg und idealer Arbeit.",
			"Extra: Ein Werbeplakat verspricht, eine feste Rolle halbiere jede Kraft und spare gleichzeitig den halben Seilweg. Prüfe die Aussage.",
		],
		starts: [
			"Beim direkten Heben braucht man …, über die 3-m-Rampe ideal …",
			"Die ideale Arbeit beträgt in beiden Fällen …; real kommt noch … hinzu.",
		],
		topic: "Goldene Regel der Mechanik, Rampe, feste Rolle und Reibung",
		note: "Kraft sparen = Weg verlängern · feste Rolle ändert Richtung.",
	},
	{
		id: "nt6-werkzeuge-koerper",
		picture: ergonomicsScene,
		finalLook: "2",
		hook: "Wann schont ein Werkzeug wirklich deinen Rücken – und wann wird es gefährlich? Tippe die drei Fälle an!",
		found:
			"Ein gutes Werkzeug muss zur *Aufgabe passen*, *unbeschädigt* sein und nach *Einweisung* körperschonend genutzt werden!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Weit weg heben",
					say: "Last weit weg vom Körper = langer Lastarm! Das belastet den Rücken stark.",
					at: [162, 200, 82, 102],
				},
				{
					text: "Sackkarre",
					say: "Passende, unbeschädigte Transporthilfe nach Einweisung: nutzt Hebel & Rollen und schont den Rücken!",
					at: [400, 200, 82, 102],
				},
				{
					text: "Defekt / zu lang",
					say: "Riss im Stiel oder viel zu langer Griff im engen Raum? Erst prüfen – sonst Bruch- oder Stoßgefahr!",
					at: [638, 200, 82, 102],
				},
			],
		},
		pieces: [
			{
				title: "Drei Kriterien bei der Werkzeugwahl",
				text: "Ein Werkzeug ist erst dann gut gewählt, wenn drei Dinge passen: *Passung zur Aufgabe*, *sicherer, unbeschädigter Zustand* und *sachgerechte Handhabung* (bei Bedarf nach Einweisung).",
				look: "0",
				chips: [
					[
						c("safe", "passend", "zur Aufgabe"),
						c("tool", "unbeschädigt", "vorher prüfen"),
						c("body", "sachgerecht", "nach Einweisung"),
					],
				],
			},
			{
				title: "Körper schonen: kurzer Lastarm oder Hilfe holen",
				text: "Hältst du eine schwere Kiste weit vom Körper weg, entsteht ein langer *Lastarm* für deinen Rücken. Besser: Last nah am Körper tragen oder bei unhandlichen Lasten eine *geeignete Transporthilfe* (z. B. Sackkarre) beziehungsweise *Unterstützung* organisieren!",
				look: "2",
				chips: [
					[
						c("safe", "Transporthilfe / Hilfe", "bei schwerer Last"),
						c("heat", "Last weit weg", "hohe Rückenlast!"),
					],
				],
			},
			{
				title: "Warum „immer längster Griff“ nicht stimmt",
				text: "Ein längerer Hebel spart zwar Kraft – aber ein extrem langer Griff braucht auch *größeren Bewegungsraum*, lässt sich schwerer kontrollieren und kann zu *Überlastungs- oder Stoßrisiken* führen.",
				look: "3",
				chips: [
					[c("matter", "längster Griff ≠ immer besser", "Platz & Kontrolle prüfen")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Geeignete oder unsichere Entscheidung?",
				"Sortiere die vier Situationen beim Arbeiten.",
				[
					["gut", "Geeignete Entscheidung", "safe"],
					["uns", "Unsichere Entscheidung", "heat"],
				],
				[
					["Für eine unhandliche Kiste eine geprüfte Sackkarre nach Einweisung nutzen.", "gut", "Passende, unbeschädigte Transporthilfe schont den Körper."],
					["Einen Hammer mit lockerem Kopf vor dem Gebrauch aussortieren und melden.", "gut", "Beschädigte Werkzeuge dürfen nie verwendet werden."],
					["Im engen Flur eine extrem lange Eisenstange als Hebel ansetzen.", "uns", "Fehlender Bewegungsraum erhöht Unfall- und Stoßgefahr."],
					["Eine schwere Kiste mit gestreckten Armen weit weg vom Bauch tragen.", "uns", "Der lange Lastarm belastet die Wirbelsäule unnötig stark."],
				],
				"Körperschonend und sicher entschieden!",
			),
			mixer(
				"Werkzeug-Check",
				"Wähle je Zeile die richtige Regel.",
				["0", "1", "2", "3"],
				[
					[
						"Vor der Nutzung prüfst du: ",
						[
							["Passung und sicheren Zustand.", "", true],
							["möglichst grelle Farbe.", "Wichtig sind Passung, Sicherheit und Zustand – nicht bloß Grifflänge."],
							["hohes Eigengewicht.", "Unnötiges Gewicht belastet den Körper zusätzlich."],
						],
					],
					[
						"Bei einer zu schweren Kiste ",
						[
							["holst du Hilfe oder eine Sackkarre.", "", true],
							["hältst du sie weit weg.", "Weit weg erhöht den Lastarm und schadet dem Rücken."],
							["hebst du ruckartig krumm an.", "Ruckartiges Heben mit krummem Rücken birgt Verletzungsgefahr."],
						],
					],
					[
						"Ein zu langer Griff birgt ",
						[
							["Platz- und Überlastungsrisiken.", "", true],
							["gar keine Hebelwirkung.", "Sie wirken als Hebel, brauchen aber Platz und sichere Kontrolle."],
							["mehr Masse der Last.", "Die Last bleibt gleich, aber Handling und Platz werden schwieriger."],
						],
					],
				],
				"Alle Sicherheitsregeln sitzen!",
			),
			talk(
				"Immer den allerlängsten Griff nehmen?",
				"Timo möchte in der Werkstatt jeden Schraubenschlüssel mit einem riesigen Rohr verlängern.",
				"timo",
				"nele",
				[
					[
						"Längerer Hebel heißt weniger Kraft – also ist der allerlängste Griff doch immer am gesündesten!",
						[
							["Vorsicht! Zu lange Griffe brauchen viel Bewegungsraum, können abrutschen oder Schrauben und Werkzeug überlasten.", "", true],
							["Ja, je länger das Rohr, desto sicherer wird jede Arbeit.", "Fremde Verlängerungen können abrutschen, brechen oder zu viel Kraft auf das Werkstück bringen."],
							["Längere Griffe sparen überhaupt keine Kraft.", "Sie sparen zwar Kraft, haben aber klare Sicherheits- und Platzgrenzen."],
						],
					],
					[
						"Worauf achte ich stattdessen, wenn ich ein passendes Werkzeug wähle?",
						[
							["Passend zur Aufgabe, unbeschädigt, sicherer Halt und fachgerechte Einweisung.", "", true],
							["Hauptsache es liegt ganz oben in der Kiste.", "Sicherheit und Passung zur Aufgabe sind entscheidend."],
							["Immer das älteste Werkzeug mit lockerem Griff nehmen.", "Beschädigtes Werkzeug sofort melden und nicht benutzen!"],
						],
					],
				],
				"Stimmt – Hebelwissen UND Sicherheit gehören zusammen!",
				"Verantwortungsbewusst beurteilt!",
			),
		],
		tip: "Suche die Lösung, die Kraftaufwand senkt, sicher bleibt und den Körper schont!",
		slips: [
			"Der allerlängste Griff ist oft unhandlich, braucht viel Platz und kann zu Überlastung oder Unfällen führen.",
			"Last weit weg vom Körper verlängert den *Lastarm*, nicht den Kraftarm – das erhöht die Rückenbelastung drastisch!",
		],
		practice: [
			choice(
				"p1",
				"Welche drei Kriterien gehören zu einer guten Werkzeugauswahl?",
				"Passung zur Aufgabe, sicherer Zustand und sachgerechte Handhabung.",
				[
					["Möglichst langer Griff, möglichst hoher Preis und bunte Lackierung.", "Aussehen und Preis sagen nichts über Sicherheit und Eignung."],
					["Immer dasselbe Werkzeug für jede beliebige Aufgabe benutzen.", "Unpassendes Werkzeug erhöht Kraftaufwand und Unfallgefahr."],
				],
				"*Passung zur Aufgabe*, *sicherer Zustand* und *sachgerechte Handhabung* bestimmen eine gute Wahl.",
				"Überlege: Auf welche drei Prüfpunkte achtest du, bevor du ein Werkzeug auswählst?",
			),
			choice(
				"p2",
				"Was ist bei einer sehr schweren oder unhandlichen Last die klügste Entscheidung?",
				"Geeignete Transporthilfe oder Unterstützung organisieren.",
				[
					["Die Last ganz allein mit gestreckten Armen weit weg vom Körper tragen.", "Ein langer Lastarm belastet den Rücken unnötig stark."],
					["Eine beschädigte Sackkarre mit klemmendem Rad benutzen.", "Beschädigte Hilfsmittel sind unsicher."],
				],
				"Eine *geeignete Transporthilfe* (nach Einweisung) oder *Unterstützung* schont den Körper.",
				"Was schont deinen Rücken am besten, wenn eine Kiste zu schwer für dich allein ist?",
			),
			choice(
				"p3",
				"Warum ist ein übermäßig verlängerter Griff nicht automatisch gesünder?",
				"Er braucht mehr Bewegungsraum und birgt Kontroll- oder Überlastungsrisiken.",
				[
					["Weil ein längerer Griff immer einen längeren Lastarm erzeugt.", "Er verlängert den Kraftarm – bringt aber Platz- und Sicherheitsrisiken mit."],
					["Weil Hebel in einer Schulwerkstatt physikalisch nicht funktionieren.", "Hebelgesetze gelten überall, aber Sicherheitsgrenzen gelten ebenfalls."],
				],
				"Kraftersparnis kann mit *größerem Bewegungsraum* und *Überlastungsrisiken* einhergehen.",
				"Denke an einen engen Flur oder das Abrutschen eines aufgesteckten Rohrs!",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Warum spürst du im unteren Rücken viel weniger Zug, wenn du einen vollen Wasserkasten nah am Bauch statt mit ausgestreckten Armen hältst?",
				"Nah am Körper ist der Lastarm für deinen Rücken deutlich kürzer.",
				[
					["Weil der Wasserkasten nah am Bauch plötzlich nur noch halb so viel Masse hat.", "Die Masse bleibt gleich – der Hebelarm (Lastarm) wird kürzer!"],
					["Weil die Erdanziehungskraft in Bauchnähe ausgeschaltet wird.", "Die Gewichtskraft bleibt gleich; entscheidend ist der kürzere Lastarm."],
				],
				"Nach dem Hebelwissen verringert ein *kürzerer Lastarm* die nötige Haltekraft der Rückenmuskulatur deutlich.",
			),
			bonusTap(
				"b2",
				"Vor dem Transport von Bücherkisten im Schulhaus planst du den Ablauf. Tippe die zwei sicheren Maßnahmen an.",
				[
					"Unbeschädigte Sackkarre nach Einweisung verwenden",
					"Zu schwere Kisten zu zweit tragen oder aufteilen",
					"Einen gesplitterten Besenstiel als improvisierten Hebel nutzen",
					"Die Kisten mit weit vorgestreckten Armen tragen",
				],
				[0, 1],
				"Geprüfte *Transporthilfen*, *Aufteilen* und *Unterstützung* schützen vor Überlastung und Unfällen.",
				"Welche zwei Maßnahmen verbinden Sicherheit mit Körperschonung?",
			),
		],
		jobs: [
			"Begründe zwei Kriterien für ein körperschonendes Werkzeug und eine passende Handlung bei einer unhandlichen Last.",
			"Extra: Eine Person will jeden Griff verlängern, weil das immer gesünder sei. Beurteile die Aussage mit dem Hebelwissen.",
		],
		starts: [
			"Ein körperschonendes Werkzeug erkenne ich an …",
			"Bei einer unhandlichen oder schweren Last handle ich so: …",
		],
		topic: "Werkzeuge sicher auswählen und den Körper schonen",
		note: "Passend, unbeschädigt, nach Einweisung · Lastarm kurz halten.",
	},
];
