// Stop 7: Avignon (Feste & Mittwochsvergleich, Schulplakat, Comic in drei Bildern).
import { affiche, bd, calendrier } from "../scenes/avignon";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	c,
	mixer,
	place,
	reqChoice,
	spot,
	talk,
} from "./make";

export const CULTURE: StudioLesson[] = [
	{
		id: "f6-1-calendrier",
		picture: calendrier,
		explore: {
			kind: "choose",
			options: [
				{
					text: "la rentrée",
					say: "*La rentrée* ist der Schulbeginn nach den Sommerferien.",
				},
				{
					text: "la galette des rois",
					say: "Im Januar teilt Jade eine *galette des rois* – ihre Schwester findet die *fève*!",
				},
				{
					text: "Pâques",
					say: "An *Pâques* (Ostern) sucht Ben Schokoladeneier (*des œufs en chocolat*).",
				},
				{
					text: "Mercredi (Jade & Ben)",
					say: "Jade endet um 12 Uhr, Ben um 15 Uhr – beide haben mittwochs Unterricht. Konkret statt pauschal!",
				},
			],
		},
		finalLook: "2",
		hook: "Schau dir in Avignon drei Feste und die Mittwoche von Jade und Ben an. Was haben beide gemeinsam?",
		found: "Nenne bei Bräuchen Anlass, Zeit und Gegenstand – und vergleiche konkrete Personen statt ganze Länder.",
		pieces: [
			{
				kind: "text",
				title: "Rentrée, galette und Pâques",
				look: "2",
				text: "*La rentrée* ist der Schulbeginn nach den Sommerferien. Im Januar gehört *la galette des rois* mit einer kleinen Figur (*la fève*) zum Dreikönigsfest. *Pâques* heißt Ostern (*des œufs en chocolat*).",
				chips: [
					[c("time", "la rentrée", "Schulbeginn"), c("object", "la galette & la fève", "Januar"), c("time", "Pâques", "Ostern")],
				],
			},
			{
				kind: "text",
				title: "Traditionen genau erklären",
				look: "3",
				text: "Nenne immer drei Punkte: Zeitpunkt, Handlung und Gegenstand – zum Beispiel: *En janvier, Jade partage une galette. Sa sœur trouve la fève.*",
				chips: [
					[c("time", "En janvier,"), c("verb", "partage"), c("object", "une galette / la fève")],
				],
			},
			{
				kind: "text",
				title: "Fair vergleichen ohne Verallgemeinerung",
				look: "4",
				text: "Der Mittwoch ist je nach Schule verschieden. Im Beispiel endet Jades Unterricht um 12 Uhr, Bens um 15 Uhr – beide haben mittwochs Unterricht und machen nachmittags etwas mit anderen. Nenne konkrete Personen und auch Gemeinsamkeiten!",
				chips: [
					[c("subject", "Jade : 12 h"), c("subject", "Ben : 15 h"), c("helper", "~Gemeinsam: Unterricht & Freizeit")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Anlass, Zeit und Gegenstand",
				"Ordne jedes Wort dem passenden Anlass zu.",
				[
					["ren", "la rentrée", "time"],
					["gal", "la galette des rois", "object"],
					["paq", "Pâques", "time"],
					["mer", "Mercredi (Beispiel)", "helper"],
				],
				[
					["~Schulbeginn nach dem Sommer", "ren", "*La rentrée* ist der Schulbeginn."],
					["la fève (en janvier)", "gal", "Die kleine Figur *fève* steckt im Dreikönigskuchen."],
					["des œufs en chocolat", "paq", "An Ostern (*Pâques*) werden oft Schokoladeneier gesucht."],
					["Jade (12 h) et Ben (15 h)", "mer", "Konkrete Mittwochszeiten zweier Schüler."],
				],
				"Alle Feste und das Mittwochsbeispiel sicher zugeordnet!",
				{ look: "0" },
			),
			mixer(
				"Feste richtig beschreiben",
				"Wähle zu jedem Satz die passende Ergänzung.",
				["0", "1", "2", "3"],
				[
					[
						"Après les vacances d’été, c’est ",
						[
							["la rentrée", "Genau: *la rentrée* ist der Schulbeginn.", true],
							["Pâques", "*Pâques* ist Ostern im Frühjahr."],
						],
						".",
					],
					[
						"En janvier, Jade partage une galette et sa sœur trouve ",
						[
							["la fève", "Richtig: *la fève* ist die kleine Figur im Kuchen.", true],
							["les œufs", "Schokoladeneier gehören zu *Pâques*."],
						],
						".",
					],
					[
						"À ",
						[
							["Pâques", "Genau: an Ostern sucht Ben Schokoladeneier.", true],
							["la rentrée", "Schokoladeneier gehören zu *Pâques*."],
						],
						", Ben cherche des œufs en chocolat.",
					],
				],
				"Zeitpunkt, Handlung und Gegenstand stimmen bei jedem Fest!",
			),
			talk(
				"Ohne Vorurteil vergleichen",
				"Erkläre Emma den Vergleich zwischen Jade und Ben anhand der Balkengrafik.",
				"emma",
				"lina",
				[
					[
						"~Haben eigentlich alle Schulen in Frankreich mittwochs frei?",
						[
							["~Nein, das hängt von Schule und Plan ab: Im Beispiel endet Jade um 12 Uhr, Ben um 15 Uhr.", "Sehr sauber: konkret verglichen statt verallgemeinert!", true],
							["~Ja, in ganz Frankreich hat jedes Kind mittwochs komplett frei.", "Im Material haben sowohl Jade als auch Ben mittwochs Unterricht."],
							["~Nein, in Frankreich hat niemand mittwochs frei.", "Auch diese Verallgemeinerung über alle Schulen stimmt nicht."],
						],
					],
					[
						"~Und was haben Jade und Ben am Mittwoch gemeinsam?",
						[
							["~Beide haben Unterricht und machen nachmittags etwas mit anderen.", "Toll – Gemeinsamkeiten gehören zu einem guten Vergleich!", true],
							["~Beide gehen punkt 12 Uhr nach Hause.", "Nur Jade endet um 12 Uhr, Ben erst um 15 Uhr."],
							["~Beide suchen am Mittwoch Schokoladeneier.", "Das gehört zu *Pâques*, nicht zum normalen Mittwoch."],
						],
					],
				],
				"~Danke, so ein konkreter Vergleich ist viel genauer!",
				"Stark verglichen – ganz ohne Klischees!",
				{ look: "4" },
			),
		],
		tips: [
			"Welcher Kuchen im Januar enthält eine kleine Figur (*fève*)?",
			"Wie heißt „Schulbeginn“ nach *la ___*?",
			"Wie heißt „Ostern“ auf Französisch (mit Akzent)?",
		],
		slips: [
			"*La rentrée* ist der Schulbeginn nach den Sommerferien.",
			"An *Pâques* (Ostern) werden Schokoladeneier gesucht, keine *fève*.",
		],
		extra: reqChoice(
			"p3",
			"Welche drei Punkte nennst du, wenn du eine Tradition genau erklärst?",
			"~Zeitpunkt, Handlung und Gegenstand.",
			[
				["~Nur den Namen des Landes.", "Ein Landesname allein erklärt den Brauch noch nicht."],
				["~Die Stundenpläne aller Schulen.", "Stundenpläne haben nichts mit einem einzelnen Brauch zu tun."],
			],
			"Mit Zeitpunkt, Handlung und Gegenstand wird eine Tradition konkret und nachvollziehbar.",
			"Denk an den Dreiklang: Wann passiert es, was tut man und womit?",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie vergleichst du zwei Mittwochspläne fair, ohne über ein ganzes Land zu verallgemeinern?",
				"~Konkrete Personen, ihre Zeiten und Gemeinsamkeiten nennen.",
				[
					["~Aus einem Beispiel auf alle Schulen im Land schließen.", "Ein Stundenplan steht nie für alle Schulen."],
					["~Nur Unterschiede nennen und Gemeinsamkeiten weglassen.", "Zu einem fairen Vergleich gehören auch Gemeinsamkeiten."],
				],
				"Ein sauberer Vergleich benennt die konkreten Personen oder Schulen, Unterschiede und Gemeinsamkeiten.",
			),
			bonusChoice(
				"b2",
				"Welche Aussage stimmt für Jade und Ben am Mittwoch?",
				"Tous les deux ont cours le mercredi.",
				[
					["Tous les deux finissent les cours à midi.", "Nur Jade endet um 12 Uhr, Ben hat bis 15 Uhr Unterricht."],
					["Aucun des deux n’a cours le mercredi.", "Beide haben laut Material mittwochs Unterricht."],
				],
				"Sowohl Jade als auch Ben haben mittwochs Unterricht – nur die Endzeit unterscheidet sich.",
			),
		],
		again: "Text zu *La rentrée, Pâques et la galette* lesen",
		jobs: [
			"Vergleiche die Mittwoche von Jade und Ben auf Französisch mit einer Gemeinsamkeit.",
			"Extra: Erkläre eine der Traditionen und vergleiche sie mit einer, die du kennst (*Dans ma famille…*).",
		],
		starts: [
			"Jade finit à midi, mais Ben",
			"Tous les deux ont",
			"En janvier, on partage",
		],
		topic: "Feste und Schultage fair vergleichen",
		card: "En janvier, on partage la galette des rois.",
	},

	{
		id: "f6-1-affiche",
		picture: affiche,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "titre",
					x: 316,
					y: 64,
					r: 72,
					label: "~Titel und Termin",
					ask: "Thema, Termin & Ort",
					answer: "*FESTIVAL DU COLLÈGE* (erfundenes Beispiel) · *Sam. 18 mai · 14 h · Cour du collège*.",
				},
				{
					id: "bd",
					x: 400,
					y: 198,
					r: 72,
					label: "~Atelier BD und Pflicht",
					ask: "Workshop & Bedingung",
					answer: "*Atelier BD · 15 h* – *Inscription obligatoire* (Anmeldung Pflicht!).",
				},
				{
					id: "concert",
					x: 242,
					y: 278,
					r: 58,
					label: "~Konzert",
					ask: "Konzert",
					answer: "*Concert · 16 h.*",
				},
				{
					id: "gratuit",
					x: 242,
					y: 340,
					r: 58,
					label: "~Eintritt frei",
					ask: "Eintritt & Fahrräder",
					answer: "*Entrée gratuite* (Eintritt frei); Fahrräder bleiben am Eingang.",
				},
			],
		},
		finalLook: "all",
		hook: "Lies das erfundene Schulplakat in Avignon wie ein Profi: Tippe auf Titel, Workshop, Konzert und Eintritt!",
		found: "Zuerst Thema, Termin und Ort scannen – danach genau auf Pflichtwörter wie *gratuit* und *inscription obligatoire* achten.",
		pieces: [
			{
				kind: "text",
				title: "Erst die drei W-Fragen",
				look: "titre",
				text: "Suche auf einem Plakat immer zuerst Thema (Was?), Termin (Wann?) und Ort (Wo?): *Festival du collège*, *Samedi 18 mai · 14 h*, *cour du collège*.",
				chips: [
					[c("subject", "~Was? Thema"), c("time", "~Wann? Termin"), c("place", "~Wo? Ort")],
				],
			},
			{
				kind: "text",
				title: "Regeln und Bedingungen finden",
				look: "bd gratuit",
				text: "*Entrée gratuite* = Eintritt frei. *Inscription obligatoire* = Anmeldung erforderlich (hier für das *Atelier de BD* um 15 Uhr). Fahrräder bleiben am Eingang (*à l’entrée*).",
				chips: [
					[c("helper", "inscription obligatoire", "Anmeldung Pflicht")],
					[c("verb", "entrée gratuite", "Eintritt frei")],
				],
			},
			{
				kind: "text",
				title: "Spuren nutzen und echt prüfen",
				look: "concert",
				text: "Ähnliche Wörter wie *festival* oder *concert* (wie im Englischen) und Symbole helfen beim Einstieg, ersetzen aber nie die Uhrzeit. Bei echten Terminen prüfst du Datum und Veranstalter direkt bei der Quelle; dieses Plakat ist erfunden.",
				chips: [
					[c("time", "Atelier BD · 15 h"), c("time", "Concert · 16 h")],
				],
			},
		],
		rounds: [
			spot(
				"Details auf dem Plakat antippen",
				"Tippe auf dem Plakat genau die gesuchte Angabe an.",
				"0",
				[
					["titre", 316, 64, "~Titel des Fests", 72],
					["bd", 400, 198, "~Atelier BD mit Anmeldung", 72],
					["concert", 242, 278, "~Konzert um 16 Uhr", 58],
					["gratuit", 242, 340, "~Eintritt frei", 58],
				],
				[
					["Où est le titre du festival ?", "titre", "Der Titel steht ganz oben im blauen Balken."],
					["Pour quelle activité l’inscription est-elle obligatoire ?", "bd", "Lies die Zeile zum *Atelier BD* bei 15 h."],
					["À quelle heure commence le concert ?", "concert", "Die blaue Zeile nennt *Concert · 16 h*."],
					["Combien coûte l’entrée ?", "gratuit", "Unten links steht *Entrée gratuite*."],
				],
				"Alle Plakat-Informationen blitzschnell gefunden!",
			),
			place(
				"rows",
				"Plakat-Begriffe zuordnen",
				"Ordne jede Angabe vom Plakat ihrer Bedeutung zu.",
				[
					["wann", "Termin & Ort", "time"],
					["pflicht", "An\u00admeldung Pflicht", "helper"],
					["frei", "Eintritt frei", "verb"],
					["musik", "Musik um 16 Uhr", "object"],
				],
				[
					["Samedi 18 mai · 14 h · cour", "wann", "Das sind Datum, Startzeit und Ort."],
					["Atelier BD · inscription obligatoire", "pflicht", "Für den Comic-Workshop ist eine Anmeldung Pflicht."],
					["Entrée gratuite", "frei", "*Gratuite* heißt kostenlos."],
					["Concert · 16 h", "musik", "Das Konzert startet um 16 Uhr."],
				],
				"Jedes Detail richtig zugeordnet!",
				{ look: "0" },
			),
			talk(
				"Ein Gast kommt später",
				"Ben schafft es erst um 15:30 Uhr zum Fest. Schau auf das Plakat und berate ihn!",
				"ben",
				"noe",
				[
					[
						"~Ich komme am Samstag erst um 15:30 Uhr an. Was kann ich sicher noch sehen?",
						[
							["~Das Konzert um 16 Uhr! Der Comic-Workshop fängt schon um 15 Uhr an.", "Perfekt vom Plakat abgelesen!", true],
							["~Den Comic-Workshop ab 16 Uhr ohne Anmeldung.", "Der Workshop ist schon um 15 Uhr und braucht eine Anmeldung."],
							["~Gar nichts, das Konzert ist schon um 14 Uhr vorbei.", "Um 14 Uhr beginnt das Fest, das Konzert startet um 16 Uhr."],
						],
					],
					[
						"~Muss ich Eintritt bezahlen oder darf ich mein Fahrrad mit in den Hof nehmen?",
						[
							["~Der Eintritt ist frei, aber Fahrräder bleiben am Eingang.", "Beide Bedingungen vom Plakat genau getroffen!", true],
							["~Der Eintritt kostet 15 Euro, Fahrräder stehen vor der Bühne.", "Auf dem Plakat steht *Entrée gratuite* und Fahrrad am Eingang."],
							["~Für das Konzert ist eine Anmeldung um 14 Uhr Pflicht.", "*Inscription obligatoire* gilt für das *Atelier BD*."],
						],
					],
				],
				"~Super, dann schließe ich das Rad am Eingang an und komme zum Konzert!",
				"Plakat vollständig verstanden und sinnvoll vermittelt!",
				{ look: "all" },
			),
		],
		tips: [
			"Suche auf dem Plakat die Worte *inscription obligatoire*.",
			"Lies die Uhrzeit neben *Concert* ab.",
			"Wie heißt „kostenlos“ in weiblicher Form zu *l’entrée*?",
		],
		slips: [
			"Der Eintritt ist ausdrücklich frei (*entrée gratuite*).",
			"Fahrräder bleiben draußen am Eingang – das ist keine Pflicht für den Workshop.",
		],
		extra: reqChoice(
			"p3",
			"Wo bleiben beim Schulfest laut Plakat die Fahrräder?",
			"~Am Eingang.",
			[
				["~Im Comic-Atelier.", "Im Atelier findet der Workshop statt; Fahrräder bleiben draußen."],
				["~Direkt vor der Bühne.", "Fahrräder werden am Eingang abgestellt (*à l’entrée*)."],
			],
			"Auf dem Plakat steht *Vélos à l’entrée* (im Text: *Les vélos restent à l’entrée* – Fahrräder bleiben am Eingang).",
			"Schau unten rechts auf das Fahrradsymbol auf dem Plakat.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche drei Angaben suchst du auf einem Veranstaltungsplakat immer zuerst?",
				"~Thema, Termin und Ort.",
				[
					["~Schriftart, Farbe und Anzahl der Bilder.", "Das hilft noch nicht beim Planen des Besuchs."],
					["~Jeden einzelnen Satz im Kleingedruckten.", "Zuerst verschaffst du dir mit Was, Wann und Wo einen Überblick."],
				],
				"Titel, Termin und Ort beantworten sofort die drei Grundfragen Was, Wann und Wo.",
			),
			bonusChoice(
				"b2",
				"Ein Gast kommt erst um 15:30 Uhr. Welches Angebot auf dem Plakat kann er noch sicher besuchen?",
				"~Das Konzert um 16 Uhr – der Workshop startet um 15 Uhr.",
				[
					["~Das Atelier BD ohne Anmeldung ab 15:30 Uhr.", "Der Workshop beginnt um 15 Uhr und erfordert eine Anmeldung."],
					["~Keines mehr, denn das Fest endet um 15 Uhr.", "Um 16 Uhr beginnt noch das Konzert."],
				],
				"Um 15:30 Uhr läuft der Workshop schon; das Konzert beginnt erst um 16 Uhr.",
			),
		],
		again: "Schulplakat (*Une affiche au collège*) lesen",
		jobs: [
			"Schreib eine französische Kurznachricht mit Ort, Zeit und Anmeldepflicht für den Workshop.",
			"Extra: Erkläre auf Deutsch, was ein Gast um 15:30 Uhr noch sieht und was man bei echten Terminen prüft.",
		],
		starts: [
			"Salut ! Atelier de BD dans la",
			"À quinze heures, l’inscription est",
			"L’entrée est gratuite et le concert",
		],
		topic: "Ein Plakat gezielt erschließen",
		card: "Entrée gratuite · inscription obligatoire.",
	},

	{
		id: "f6-1-bd",
		picture: bd,
		explore: {
			kind: "beats",
			calls: [
				"Case 1 öffnen",
				"Case 2 öffnen",
				"Case 3 öffnen",
			],
			captions: [
				"Ein kurzer Such-Comic hat drei Einstellungen. Öffne *Case 1*!",
				"*Case 1* (Problem): Jade sucht ihr Ticket – *« Où est mon billet ? »*",
				"*Case 2* (Suche + Bildunterschrift *Plus tard…*): Malik schaut in die Tasche – *« Il n’est pas ici. »*",
				"*Case 3* (Lösung): Jade zeigt ihre Jackentasche – *« Ah, je l’ai trouvé ! »*",
			],
		},
		finalLook: "3",
		hook: "Decke Jades Comic in Avignon Bild für Bild auf! Wie teilen sich Problem, Suche und Lösung auf?",
		found: "Eine Handlung pro Bild, gesprochene Worte in die Sprechblase, Übergänge in die Bildunterschrift – und ein klarer Schluss.",
		pieces: [
			{
				kind: "text",
				title: "Drei Schritte für einen Such-Comic",
				look: "3",
				text: "Teile die Geschichte in drei Bilder: Case 1 = Problem (*Où est mon billet ?*), Case 2 = Suche (*Il n’est pas ici.*), Case 3 = Lösung (*Ah, je l’ai trouvé !*).",
				chips: [
					[c("helper", "Case 1", "Problem"), c("verb", "Case 2", "Suche"), c("object", "Case 3", "Lösung")],
				],
			},
			{
				kind: "text",
				title: "Sprechblase und Bildunterschrift",
				look: "2",
				text: "In die Sprechblase kommt genau das, was die Figur spricht. Eine kleine Bildunterschrift ergänzt Ort, Zeit oder einen Übergang wie *Plus tard…*",
				chips: [
					[c("subject", "~Sprechblase", "gesprochene Worte"), c("time", "Plus tard…", "Bildunterschrift")],
				],
			},
			{
				kind: "text",
				title: "Meinung sagen und szenisch lesen",
				look: "3",
				text: "Reagiere kurz: *Ça me plaît*, *C’est drôle*, *Je préfère la dernière case parce que…* Mit Pausen und Lautstärke wird beim Vorlesen sofort hörbar, wer überrascht ist.",
				chips: [
					[c("verb", "Ça me plaît !"), c("verb", "C’est drôle !"), c("helper", "Je préfère…")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Den Comic zusammenbauen",
				"Ordne die drei Bilder in die richtige Dramaturgie.",
				[
					["c1", "Case 1 · Problem", "helper"],
					["c2", "Case 2 · Suche", "verb"],
					["c3", "Case 3 · Lösung", "object"],
				],
				[
					["Jade : « Où est mon billet ? »", "c1", "Am Anfang fehlt die Fahrkarte – das Problem."],
					["Plus tard… Malik : « Il n’est pas ici. »", "c2", "Im zweiten Bild sucht Malik in der Tasche."],
					["Jade : « Ah, je l’ai trouvé ! »", "c3", "Am Schluss findet Jade ihr Ticket in ihrer Tasche."],
				],
				"Problem, Suche und Lösung greifen perfekt ineinander!",
				{ look: "3" },
			),
			place(
				"boxes",
				"Sprechblase oder Bildunterschrift?",
				"Ordne die vier Comic-Bausteine an ihren richtigen Platz.",
				[
					["bubble", "Sprechblase", "subject"],
					["caption", "Bild\u00adunterschrift", "time"],
				],
				[
					["Où est mon billet ?", "bubble", "Das spricht Jade laut aus → Sprechblase."],
					["Ah, je l’ai trouvé !", "bubble", "Das ruft Jade am Ende → Sprechblase."],
					["Plus tard…", "caption", "Ein Zeitsprung gehört in die Bildunterschrift."],
					["À la gare, à neuf heures…", "caption", "Ort und Zeit gehören in die Bildunterschrift."],
				],
				"Sprechblase und Bildunterschrift sauber getrennt!",
				{ look: "2" },
			),
			talk(
				"Über den Comic sprechen",
				"Malik fragt nach deiner Meinung zur kleinen Comic-Geschichte.",
				"malik",
				"jade",
				[
					[
						"Alors, elle te plaît notre petite BD en trois cases ?",
						[
							["Oui, c’est drôle ! Je préfère la dernière case parce que je trouve le billet.", "Klasse Meinung mit Begründung!", true],
							["La gare est à gauche du café.", "Das ist eine Wegbeschreibung, keine Reaktion auf den Comic."],
							["Le train part voie quatre.", "Malik fragt nach deiner Meinung zur BD."],
						],
					],
					[
						"Et qu’est-ce qu’on met dans le petit cadre au-dessus de la case 2 ?",
						[
							["On met « Plus tard… » pour montrer le passage du temps.", "Genau: die Bildunterschrift nennt Zeit oder Übergang!", true],
							["On met tout le dialogue des deux personnages.", "Gesprochene Worte gehören in die Sprechblasen."],
							["On laisse la case vide sans dessin.", "Case 2 zeigt die Suche mit Malik."],
						],
					],
				],
				"Super, on la lit à voix haute !",
				"Comic-Struktur und Meinung voll im Griff!",
				{ look: "3" },
			),
		],
		tips: [
			"Lies Case 3 genau: Was bedeutet *sa poche*?",
			"Wie lautet das Partizip von *trouver* hinter *je l’ai*?",
			"Wohin schaut Malik in Case 2 (*dans le ___*)?",
		],
		slips: [
			"Im Rucksack (*le sac*) findet Malik in Case 2 gerade nichts.",
			"Ein Schalter kommt in den drei Bildern nicht vor.",
		],
		extra: reqChoice(
			"p3",
			"Was gehört in die Sprechblase einer Comic-Figur?",
			"~Ihre gesprochenen Worte.",
			[
				["~Ein Zeitsprung wie „Plus tard…“.", "Übergänge, Ort oder Zeit stehen in der Bildunterschrift."],
				["~Nur die Nummer des Bildes.", "Die Bildnummer steht außerhalb der Sprechblase."],
			],
			"Die Sprechblase enthält genau das, was die Figur sagt.",
			"Schau in Case 1 auf die gelbe Blase über Jade.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Was kann eine Bildunterschrift wie *Plus tard…* im Comic ergänzen?",
				"~Ort, Zeit oder einen Übergang.",
				[
					["~Die gesprochenen Rufe der Figuren.", "Gesprochener Text steht in der Sprechblase."],
					["~Eine Liste aller Verbformen.", "Ein Comic-Kästchen beschreibt die Szene kurz und knapp."],
				],
				"Bildunterschriften geben knapp Ort, Zeit oder einen Übergang zwischen zwei Bildern an.",
			),
			bonusChoice(
				"b2",
				"Welche drei Schritte strukturieren einen kurzen Such-Comic am klarsten?",
				"~Problem, Suche und Lösung.",
				[
					["~Vorspeise, Hauptgericht und Nachtisch.", "Das sind die Gänge eines Menüs."],
					["~Abfahrt, Gleiswechsel und Ankunft.", "Das sind Angaben einer Bahndurchsage."],
				],
				"In drei Bildern trägt jedes Feld eine klare Funktion: Problem, Suche und Lösung.",
			),
		],
		again: "Comic-Szene (*Une BD en trois cases*) lesen",
		jobs: [
			"Plane drei Comic-Kästchen mit je einer kurzen französischen Sprechblase.",
			"Extra: Ändere das Ende und schreib einen französischen Satz dazu, welche Version dir besser gefällt.",
		],
		starts: [
			"Case 1 : Où est mon",
			"Case 2 : Plus tard… Regarde",
			"Case 3 : Ah, je l’ai",
		],
		topic: "Kurzen Comic in drei Bildern planen",
		card: "Ah, je l’ai trouvé !",
	},
];
