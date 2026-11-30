import { fmt } from "../exercises/format";
import { ADDICTION_STAGES, OBSERVATIONS, STRATEGIES, STRESSORS, SUBSTANCE_FACTS, SUBSTANCE_VIEWS } from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const stagesLab: LabDefinition = {
	kind: "addiction",
	title: "Der Weg in die Abhängigkeit",
	intro: "Gehe die Stufen vom Probieren bis zur Abhängigkeit durch. Schutzfaktoren wie Freunde, Hobbys und Selbstvertrauen machen es weniger wahrscheinlich, dass man weiterrutscht.",
	params: [slider("stage", "Stufe", 0, 3, 0, ""), select("protect", "Schutzfaktoren", ["wenige", "viele"])],
	readouts: [
		{ key: "name", label: "Stufe", emphasis: true, compute: (v) => ADDICTION_STAGES[v.stage].name },
		{ key: "text", label: "Was passiert", compute: (v) => ADDICTION_STAGES[v.stage].text },
		{ key: "risk", label: "Risiko, weiterzurutschen", compute: (v) => (v.stage === 3 ? "Hilfe von außen nötig" : v.protect ? "geringer" : "höher") },
	],
	goals: [
		goal("tolerance", "Zeige die Stufe, in der man für dieselbe Wirkung mehr braucht.", (v) => v.stage === 1),
		goal("dependence", "Zeige die Stufe mit Entzugserscheinungen und Kontrollverlust.", (v) => v.stage === 3),
		goal("protect", "Zeige, wie Schutzfaktoren beim Probieren das Risiko senken.", (v) => v.stage === 0 && v.protect === 1),
	],
};

const substancesLab: LabDefinition = {
	kind: "substances",
	title: "Alkohol, Nikotin und Tabak",
	intro: "Wähle ein Suchtmittel und eine Sicht: Was passiert sofort, was auf lange Sicht, und wen gefährdet es außer dir?",
	params: [select("s", "Suchtmittel", SUBSTANCE_FACTS.map((f) => f.name)), select("view", "Sicht", SUBSTANCE_VIEWS)],
	readouts: [
		{ key: "fact", label: "Fakten", emphasis: true, compute: (v) => [SUBSTANCE_FACTS[v.s].acute, SUBSTANCE_FACTS[v.s].long, SUBSTANCE_FACTS[v.s].others][v.view] },
		{ key: "law", label: "Jugendschutz", compute: (v) => (v.s === 0 ? "Bier, Wein und Sekt erst ab 16, Schnaps und andere Spirituosen erst ab 18 (Jugendschutzgesetz)." : "Tabak, E-Zigaretten und Vapes werden nicht an unter 18-Jährige verkauft.") },
	],
	goals: [
		goal("others", "Finde eine Gefahr von Alkohol für andere Menschen.", (v) => v.s === 0 && v.view === 2),
		goal("long", "Finde die Langzeitschäden des Rauchens.", (v) => v.s === 1 && v.view === 1),
		goal("acute", "Finde die akute Wirkung von Nikotin auf Herz und Gefäße.", (v) => v.s === 1 && v.view === 0),
	],
};

const behaviourLab: LabDefinition = {
	kind: "behaviour-addiction",
	title: "Warnzeichen erkennen",
	intro: "Nicht nur Stoffe machen abhängig. Wähle eine Beobachtung und prüfe, ob sie ein Warnzeichen für eine stoffungebundene Sucht ist.",
	params: [select("o", "Beobachtung", OBSERVATIONS.map((o) => o.name))],
	readouts: [
		{ key: "warn", label: "Warnzeichen?", emphasis: true, compute: (v) => (v.o === 0 ? "–" : OBSERVATIONS[v.o].warning ? "ja" : "nein") },
		{ key: "form", label: "mögliche Form", compute: (v) => OBSERVATIONS[v.o].form || "–" },
		{ key: "why", label: "Begründung", compute: (v) => OBSERVATIONS[v.o].why || "–" },
	],
	goals: [
		goal("control", "Finde ein Zeichen für Kontrollverlust beim Zocken.", (v) => v.o === 2),
		goal("eating", "Finde ein Warnzeichen für eine Essstörung.", (v) => v.o === 4),
		goal("normal", "Finde ein Verhalten, das kein Warnzeichen ist.", (v) => v.o > 0 && !OBSERVATIONS[v.o].warning),
	],
};

const copingLab: LabDefinition = {
	kind: "coping",
	title: "Was hilft, wenn es zu viel wird?",
	intro: "Wähle eine Belastung und eine Strategie. Manche Strategien helfen wirklich, andere schaden auf Dauer.",
	params: [select("st", "Belastung", STRESSORS), select("s", "Strategie", STRATEGIES.map((s) => s.name))],
	readouts: [
		{ key: "helps", label: "Hilft das?", emphasis: true, compute: (v) => (STRATEGIES[v.s].helps ? "ja" : "nein, auf Dauer schädlich") },
		{ key: "note", label: "Warum", compute: (v) => STRATEGIES[v.s].note },
	],
	goals: [
		goal("exam", "Finde eine hilfreiche Strategie gegen Prüfungsstress, die du selbst planen kannst.", (v) => v.st === 0 && v.s === 2),
		goal("harm", "Erkenne eine Strategie, die Probleme nur verschiebt und süchtig machen kann.", (v) => v.s === 3),
		goal("help", "Finde professionelle Hilfe für den Fall, dass Sorgen in der Familie zu viel werden.", (v) => v.st === 2 && v.s === 5),
	],
};

export const STAGE_SUCHT = makeStage(
	{
		id: "sucht",
		stageNumber: 9,
		title: "Genussmittel, Drogen und Abhängigkeit",
		subtitle: "Wie Sucht entsteht, was sie anrichtet und was hilft",
		icon: "🚭",
		accent: "#57534e",
		badgeTitle: "Stark ohne Sucht",
		lehrplanLabel: "NT8 · 3.3 Genussmittel und Drogen, Abhängigkeit",
	},
	[
		{
			id: "sucht-entstehung",
			title: "Wie Sucht entsteht",
			subtitle: "Charakterisiere Ursachen und Formen von Sucht und leite Maßnahmen zur Prävention ab.",
			section: "3.3",
			why: "Niemand nimmt sich vor, süchtig zu werden. Wer weiß, wie Abhängigkeit entsteht, erkennt die Gefahr früher und kann sich und anderen helfen.",
			text: [
				"Eine <strong>Sucht</strong> (Abhängigkeit) liegt vor, wenn man ein Verhalten oder einen Stoff nicht mehr kontrollieren kann, obwohl man sich selbst oder anderen schadet. Abhängigkeit entwickelt sich oft in Stufen: Probieren, <strong>Gewöhnung</strong> (man braucht mehr für dieselbe Wirkung), Missbrauch (zum Verdrängen von Problemen) und <strong>Abhängigkeit</strong> mit Entzugserscheinungen.",
				"<strong>Ursachen</strong> wirken meist zusammen: die Wirkung des Stoffes und körperliche Gewöhnung, persönliche Probleme und Stress, aber auch <strong>gesellschaftliche Faktoren</strong> wie Werbung, Gruppendruck und leichte Verfügbarkeit.",
				"Man unterscheidet <strong>körperliche</strong> Abhängigkeit (der Körper reagiert auf Entzug, z. B. mit Zittern) und <strong>psychische</strong> Abhängigkeit (starkes Verlangen). <strong>Stoffgebundene</strong> Süchte hängen an Alkohol, Nikotin oder Drogen, <strong>stoffungebundene</strong> an Verhalten wie Zocken, Glücksspiel oder Essen. Sucht hat <strong>soziale Folgen</strong>: Streit, Einsamkeit, Probleme in Schule und Beruf. <strong>Prävention</strong> heißt: Nein sagen können, Probleme ansprechen, Hobbys und Freundschaften pflegen.",
			],
			example: "Jan raucht auf Partys mit, weil es alle tun (Gruppendruck). Bald raucht er jeden Tag und wird unruhig, wenn er keine Zigarette hat: Gewöhnung und psychische Abhängigkeit. Sein Freund Ali sagt Nein; ihm hilft, dass er im Fußballverein Anerkennung bekommt.",
			rule: "Sucht entsteht schrittweise aus Wirkung, persönlichen und gesellschaftlichen Ursachen. Man unterscheidet körperliche und psychische, stoffgebundene und stoffungebundene Abhängigkeit. Schutzfaktoren beugen vor.",
			formulas: [
				{ name: "Stufen", html: "Probieren → Gewöhnung → Missbrauch → Abhängigkeit", quantities: "Abhängigkeit: Kontrollverlust und Entzug" },
				{ name: "Formen", html: "körperlich · psychisch · stoffgebunden · stoffungebunden", quantities: "Prävention: Nein sagen, reden, Hobbys, Freunde" },
			],
			quiz: { q: "Was ist ein Zeichen von Gewöhnung?", right: "Für dieselbe Wirkung braucht man mehr.", wrong: ["Man hört jederzeit ohne Probleme auf.", "Man probiert etwas zum ersten Mal."], why: "Der Körper passt sich an den Stoff an." },
			lab: stagesLab,
			exercises: [
				choicePool("formen", "Körperlich oder psychisch, stoffgebunden oder nicht", [
					{ q: "Welche Sucht ist stoffungebunden?", right: "Spielsucht", wrong: ["Alkoholsucht", "Nikotinsucht"], why: "Sie hängt an einem Verhalten, nicht an einem Stoff." },
					{ q: "Was ist ein Zeichen körperlicher Abhängigkeit?", right: "Zittern und Schwitzen beim Entzug", wrong: ["Freude an einem Hobby", "Neugier"], why: "Der Körper reagiert auf das Fehlen des Stoffes." },
					{ q: "Was ist ein gesellschaftlicher Faktor für Sucht?", right: "Werbung und Gruppendruck", wrong: ["Die Augenfarbe", "Die Schuhgröße"], why: "Das Umfeld beeinflusst Verhalten." },
				], [
					{ q: "Lea denkt ständig an ihr Handy und wird nervös ohne es. Welche Form von Abhängigkeit zeigt sich?", right: "Psychische Abhängigkeit, stoffungebunden", wrong: ["Körperliche Abhängigkeit, stoffgebunden", "Keine, das ist immer normal"], why: "Starkes Verlangen nach einem Verhalten." },
					{ q: "Warum ist Sucht nie nur das Problem der betroffenen Person?", right: "Sie hat soziale Folgen für Familie, Freunde und Schule.", wrong: ["Weil Sucht ansteckend ist.", "Weil andere immer schuld sind."], why: "Beziehungen und Verpflichtungen leiden." },
					{ q: "Warum reicht es nicht, einem Menschen mit einer Sucht zu sagen: „Hör einfach auf“?", right: "Abhängigkeit bedeutet gerade, dass man die Kontrolle verloren hat.", wrong: ["Weil Menschen mit einer Sucht nicht zuhören wollen.", "Weil Aufhören verboten ist."], why: "Oft braucht es fachliche Hilfe." },
				]),
				choicePool("praevention", "Nein sagen, reden, Halt im Leben", [
					{ q: "Was schützt vor Sucht?", right: "Hobbys, gute Freundschaften und Selbstvertrauen", wrong: ["Gruppendruck nachgeben", "Probleme verdrängen"], why: "Schutzfaktoren stärken." },
					{ q: "Wie reagierst du, wenn dir jemand eine Zigarette anbietet und du nicht willst?", right: "Klar Nein sagen; ein Grund ist nicht nötig.", wrong: ["Mitmachen, damit man dazugehört", "Wegrennen und nie mehr hingehen"], why: "Nein sagen ist eine Stärke." },
					{ q: "Was ist Suchtprävention?", right: "Maßnahmen, die verhindern, dass eine Sucht entsteht", wrong: ["Eine Droge", "Ein Entzug im Krankenhaus"], why: "Vorbeugen ist besser als heilen." },
				], [
					{ q: "Warum ist es sinnvoll, Probleme früh anzusprechen?", right: "Dann ist die Gefahr kleiner, sie mit Suchtmitteln zu verdrängen.", wrong: ["Weil Probleme dadurch größer werden.", "Weil man dann nicht mehr reden muss."], why: "Verdrängen ist ein Weg in den Missbrauch." },
					{ q: "Was ist eine sinnvolle Maßnahme einer Schule zur Suchtprävention?", right: "Projekte, die stärken: Sport, Musik, Gesprächsangebote", wrong: ["Rauchen auf dem Schulhof erlauben", "Gar nicht darüber reden"], why: "Schutzfaktoren lassen sich fördern." },
					{ q: "Welche Aussage über Werbung für Alkohol ist sachlich?", right: "Werbung kann beeinflussen, wie normal Alkohol wirkt.", wrong: ["Werbung ist immer gelogen.", "Alkoholwerbung ist toll."], why: "Gesellschaftliche Faktoren wirken auf Verhalten." },
				]),
				{
					id: "geld",
					make: (rng, level) => {
						if (level === 1) {
							const perDay = rng.pick([5, 8, 10]);
							const price = rng.pick([0.4, 0.45, 0.5]);
							const week = perDay * price * 7;
							return numberTask(level, {
								prompt: `Jemand raucht ${perDay} Zigaretten am Tag, eine kostet etwa ${fmt(price, 2)} €. Wie viel Geld gibt er in einer Woche dafür aus?`,
								given: [`${perDay} pro Tag`, `${fmt(price, 2)} € pro Zigarette`, "7 Tage"],
								hint: "Anzahl pro Tag · Preis · 7",
								answer: week,
								unit: "€",
								digits: 2,
								steps: ["Pro Tag: Anzahl · Preis", `${perDay} · ${fmt(price, 2)} € · 7`, `<strong>${fmt(week, 2)} €</strong>`],
							});
						}
						const perWeek = rng.pick([20, 25, 30, 35]);
						return numberTask(level, {
							prompt: `Eine Jugendliche gibt jede Woche ${perWeek} € für Vapes aus. Wie viel Geld ist das in einem Jahr (52 Wochen)?`,
							given: [`${perWeek} € pro Woche`, "52 Wochen"],
							hint: "",
							answer: perWeek * 52,
							unit: "€",
							digits: 0,
							steps: ["Multipliziere mit 52.", `${perWeek} € · 52`, `<strong>${fmt(perWeek * 52, 0)} €</strong>`],
							slips: [{ value: perWeek * 12, hint: "Ein Jahr hat 52 Wochen, nicht 12." }],
						});
					},
				},
			],
			done: "Du erklärst, wie Sucht entsteht, unterscheidest ihre Formen und kennst Wege der Prävention.",
		},
		{
			id: "suchtmittel",
			title: "Alkohol und Nikotin",
			subtitle: "Beschreibe akute Wirkungen, Langzeitschäden und Gefahren für andere.",
			section: "3.3",
			why: "Alkohol und Nikotin sind legal und überall zu haben, und gerade deshalb werden ihre Gefahren oft unterschätzt.",
			text: [
				"<strong>Alkohol</strong> gelangt schnell ins Blut und ins Gehirn. <strong>Akut</strong> verlangsamt er Reaktion und Urteilsvermögen und enthemmt; zu viel führt zu Erbrechen und einer lebensgefährlichen Alkoholvergiftung. <strong>Langfristig</strong> schädigt er Leber, Gehirn und Herz und kann abhängig machen. Für Jugendliche ist er besonders schädlich, weil ihr Gehirn noch wächst.",
				"<strong>Nikotin</strong> aus Zigaretten, E-Zigaretten und Vapes macht sehr schnell abhängig. <strong>Akut</strong> schlägt das Herz schneller und die Blutgefäße verengen sich. Der Tabakrauch enthält zudem viele giftige und krebserregende Stoffe. <strong>Langfristig</strong> drohen Lungenkrebs, Herzinfarkt, Schlaganfall und Raucherhusten.",
				"Beide gefährden auch <strong>andere</strong>: Alkohol am Steuer verursacht Unfälle, unter Alkohol kommt es häufiger zu Streit und Gewalt. <strong>Passivrauchen</strong> schädigt Mitmenschen, besonders Kinder. Das Jugendschutzgesetz schränkt deshalb Verkauf und Konsum für Jugendliche ein; Tabak und Vapes dürfen nicht an unter 18-Jährige verkauft werden.",
			],
			example: "Nach drei Bier glaubt Tim, noch gut Fahrrad fahren zu können. Tatsächlich reagiert er langsamer und schätzt Abstände schlechter ein. Er übersieht ein Auto und stürzt: Die akute Wirkung des Alkohols gefährdet ihn und andere.",
			rule: "Alkohol beeinträchtigt sofort Reaktion und Urteil und schädigt langfristig Leber, Gehirn und Herz. Nikotin macht schnell abhängig; Rauchen verursacht Krebs und Herz-Kreislauf-Krankheiten. Beide gefährden auch andere.",
			formulas: [
				{ name: "Alkohol", html: "akut: langsamere Reaktion, Enthemmung · langfristig: Leber, Gehirn, Herz", quantities: "Gefahr für andere: Unfälle, Gewalt" },
				{ name: "Nikotin und Rauch", html: "akut: Herzrasen, enge Gefäße · langfristig: Krebs, Herzinfarkt", quantities: "Passivrauchen schadet anderen" },
			],
			quiz: { q: "Warum ist Alkohol für Jugendliche besonders schädlich?", right: "Ihr Gehirn ist noch in der Entwicklung.", wrong: ["Weil Jugendliche keinen Alkohol schmecken.", "Weil Alkohol bei Jugendlichen nicht wirkt."], why: "Alkohol stört die Reifung des Gehirns." },
			lab: substancesLab,
			exercises: [
				choicePool("wirkung", "Akut, langfristig, für andere", [
					{ q: "Welche akute Wirkung hat Alkohol?", right: "Die Reaktionszeit wird länger.", wrong: ["Man reagiert schneller.", "Man sieht schärfer."], why: "Alkohol dämpft das Gehirn." },
					{ q: "Welches Organ schädigt Alkohol auf Dauer besonders?", right: "Die Leber", wrong: ["Die Zähne", "Die Haare"], why: "Die Leber baut Alkohol ab." },
					{ q: "Welche Krankheit wird durch Rauchen häufiger?", right: "Lungenkrebs", wrong: ["Fußpilz", "Kurzsichtigkeit"], why: "Tabakrauch enthält krebserregende Stoffe." },
				], [
					{ q: "Warum ist Passivrauchen gefährlich?", right: "Auch wer nicht raucht, atmet die Giftstoffe des Rauchs ein.", wrong: ["Weil Passivrauch harmlos riecht.", "Weil Passivrauch nur Erwachsenen schadet."], why: "Besonders Kinder sind betroffen." },
					{ q: "Warum gelten Vapes nicht als harmlos?", right: "Sie enthalten meist Nikotin, das schnell abhängig macht.", wrong: ["Weil sie gut schmecken.", "Weil sie keine Wirkung haben."], why: "Nikotin wirkt unabhängig vom Gerät." },
					{ q: "Welche Gefahr von Alkohol trifft andere Menschen?", right: "Unfälle durch Fahren unter Alkohol", wrong: ["Leberschäden beim Trinkenden", "Kopfschmerzen am nächsten Morgen"], why: "Andere Verkehrsteilnehmer werden gefährdet." },
				]),
				choicePool("jugendschutz", "Gesetze schützen Jugendliche.", [
					{ q: "Ab welchem Alter dürfen Tabak und Vapes verkauft werden?", right: "Ab 18 Jahren", wrong: ["Ab 12 Jahren", "Ab 14 Jahren"], why: "Das Jugendschutzgesetz verbietet den Verkauf an Jüngere." },
					{ q: "Warum gibt es ein Jugendschutzgesetz für Alkohol?", right: "Alkohol schadet dem wachsenden Körper und Gehirn besonders.", wrong: ["Weil Alkohol für Erwachsene verboten ist.", "Weil Jugendliche keinen Durst haben."], why: "Es schützt Kinder und Jugendliche." },
					{ q: "Wer darf Schnaps kaufen?", right: "Nur Erwachsene ab 18", wrong: ["Alle ab 14", "Alle ab 16"], why: "Branntwein ist erst ab 18 erlaubt." },
				], [
					{ q: "Warum macht Nikotin besonders schnell abhängig?", right: "Es wirkt innerhalb von Sekunden im Gehirn und löst Wohlgefühl aus.", wrong: ["Weil es schlecht schmeckt.", "Weil es nur langsam wirkt."], why: "Schnelle Belohnung verstärkt die Gewohnheit." },
					{ q: "Welche Aussage ist sachlich?", right: "Rauchen erhöht das Risiko für Herzinfarkt.", wrong: ["Rauchen ist cool.", "Wer raucht, ist erwachsener."], why: "Das ist in Studien belegt." },
					{ q: "Welches Verhalten zeigt Verantwortung auf einer Party?", right: "Niemanden zum Trinken drängen und Hilfe holen, wenn jemand zu viel getrunken hat", wrong: ["Mit Betrunkenen um die Wette trinken", "Einen Betrunkenen allein nach Hause fahren lassen"], why: "Eine Alkoholvergiftung kann lebensgefährlich sein." },
				]),
				{
					id: "jahre",
					make: (rng, level) => {
						if (level === 1) {
							const start = rng.pick([14, 15, 16]);
							const now = rng.pick([30, 35, 40]);
							return numberTask(level, {
								prompt: `Jemand hat mit ${start} Jahren zu rauchen begonnen und ist heute ${now}. Wie viele Jahre raucht er schon?`,
								given: [`Beginn: ${start} Jahre`, `heute: ${now} Jahre`],
								hint: "heute − Beginn",
								answer: now - start,
								unit: "Jahre",
								digits: 0,
								steps: ["Bilde die Differenz.", `${now} − ${start}`, `<strong>${now - start} Jahre</strong>`],
							});
						}
						const per = rng.pick([10, 15, 20]);
						const years = rng.pick([5, 10]);
						return numberTask(level, {
							prompt: `Wie viele Zigaretten raucht jemand in ${years} Jahren, wenn er jeden Tag ${per} raucht (1 Jahr = 365 Tage)?`,
							given: [`${per} pro Tag`, `${years} Jahre`],
							hint: "",
							answer: per * 365 * years,
							unit: "",
							digits: 0,
							label: "Zigaretten",
							steps: [`Pro Jahr: ${per} · 365 = ${fmt(per * 365, 0)}`, `${fmt(per * 365, 0)} · ${years}`, `<strong>${fmt(per * 365 * years, 0)}</strong>`],
						});
					},
				},
			],
			done: "Du beschreibst akute Wirkungen, Langzeitschäden und Gefahren von Alkohol und Nikotin.",
		},
		{
			id: "verhaltenssucht",
			title: "Sucht ohne Stoff",
			subtitle: "Erkenne Abhängigkeitszeichen bei Essstörungen, schädlicher Mediennutzung und Spielsucht.",
			section: "3.3",
			why: "Handy, Games, Glücksspiel und Essen können süchtig machen, ganz ohne Droge. Die Warnzeichen ähneln denen anderer Süchte.",
			text: [
				"Bei <strong>stoffungebundenen Süchten</strong> wird ein Verhalten zum Zwang. Typische <strong>Warnzeichen</strong> sind: Man kann nicht aufhören, obwohl man will (<strong>Kontrollverlust</strong>); die Gedanken kreisen ständig darum; Schule, Schlaf, Freunde und Hobbys werden vernachlässigt; man wird gereizt, wenn es nicht geht; man verheimlicht das Verhalten.",
				"<strong>Schädliche Mediennutzung</strong>: Zocken oder soziale Medien bestimmen den Tag. <strong>Spielsucht</strong>: Bei Glücksspiel oder Lootboxen wird immer mehr Geld eingesetzt, oft um Verluste zurückzuholen. <strong>Essstörungen</strong> wie Magersucht oder Bulimie: Das Denken dreht sich ums Essen und um den Körper, man sieht sich zu dick, obwohl man es nicht ist.",
				"Nicht jedes häufige Verhalten ist eine Sucht. Wer am Wochenende mit Freunden zockt und aufhören kann, ist nicht abhängig. Entscheidend sind Kontrollverlust und schädliche Folgen. Bei Essstörungen ist früh ärztliche Hilfe wichtig, weil sie lebensgefährlich werden können. Tipps für eine gesunde Mediennutzung gibt <a href=\"https://www.ins-netz-gehen.de/\" target=\"_blank\" rel=\"noopener\">ins-netz-gehen.de</a>.",
			],
			example: "Emil will nur „eine Runde“ spielen und sitzt dann bis zwei Uhr nachts. Er schläft schlecht, seine Noten sinken, mit Freunden trifft er sich kaum noch. Wenn seine Eltern das WLAN abschalten, wird er wütend. Mehrere Warnzeichen zusammen deuten auf eine schädliche Mediennutzung.",
			rule: "Warnzeichen einer stoffungebundenen Sucht: Kontrollverlust, ständige Gedanken daran, Vernachlässigung von Pflichten und Freunden, Gereiztheit, Verheimlichen.",
			formulas: [
				{ name: "Warnzeichen", html: "Kontrollverlust · ständige Gedanken · Vernachlässigung · Gereiztheit · Verheimlichen", quantities: "mehrere Zeichen zusammen ernst nehmen" },
				{ name: "Formen", html: "schädliche Mediennutzung · Spielsucht · Essstörungen", quantities: "stoffungebunden" },
			],
			quiz: { q: "Was ist das wichtigste Warnzeichen einer Sucht?", right: "Man kann nicht aufhören, obwohl man es will.", wrong: ["Man macht etwas gern.", "Man spielt am Wochenende mit Freunden."], why: "Kontrollverlust kennzeichnet Abhängigkeit." },
			lab: behaviourLab,
			exercises: [
				choicePool("zeichen", "Kontrollverlust und Vernachlässigung", [
					{ q: "Welches Verhalten ist ein Warnzeichen?", right: "Wegen des Handys regelmäßig zu wenig schlafen", wrong: ["Abends eine Folge einer Serie schauen", "Mit Freunden ein Spiel spielen"], why: "Pflichten und Gesundheit werden vernachlässigt." },
					{ q: "Was ist ein Zeichen von Spielsucht?", right: "Immer mehr Geld einsetzen, um Verluste zurückzuholen", wrong: ["Einmal im Jahr Lotto spielen", "Ein Brettspiel gewinnen wollen"], why: "Verlusten hinterherjagen ist typisch." },
					{ q: "Was gehört zu einer Essstörung?", right: "Sich zu dick finden, obwohl man untergewichtig ist", wrong: ["Gern Pizza essen", "Beim Sport Hunger bekommen"], why: "Das Körperbild ist gestört." },
				], [
					{ q: "Warum gilt ein einzelnes Zeichen noch nicht als Sucht?", right: "Erst mehrere Zeichen und schädliche Folgen zusammen deuten auf eine Abhängigkeit.", wrong: ["Weil Sucht nur bei Erwachsenen vorkommt.", "Weil es keine Warnzeichen gibt."], why: "Häufiges Verhalten allein ist keine Sucht." },
					{ q: "Warum sind Lootboxen in Spielen umstritten?", right: "Sie funktionieren wie Glücksspiel und können zu Spielsucht führen.", wrong: ["Weil sie das Spiel langsamer machen.", "Weil sie kostenlos sind."], why: "Man zahlt für einen zufälligen Gewinn." },
					{ q: "Warum muss eine Essstörung früh ärztlich behandelt werden?", right: "Sie kann den Körper schwer schädigen und lebensgefährlich werden.", wrong: ["Weil sie ansteckend ist.", "Weil sie von selbst verschwindet."], why: "Mangelernährung schädigt Organe." },
				]),
				{
					id: "bildschirm",
					make: (rng, level) => {
						if (level === 1) {
							const perDay = rng.pick([2, 3, 4, 5]);
							return numberTask(level, {
								prompt: `Jemand verbringt jeden Tag ${perDay} Stunden in sozialen Medien. Wie viele Stunden sind das in einer Woche?`,
								given: [`${perDay} h pro Tag`, "7 Tage"],
								hint: "Stunden pro Tag · 7",
								answer: perDay * 7,
								unit: "h",
								digits: 0,
								steps: ["Multipliziere mit 7.", `${perDay} h · 7`, `<strong>${perDay * 7} h</strong>`],
							});
						}
						const perDay = rng.pick([3, 4, 6]);
						const awake = 16;
						return numberTask(level, {
							prompt: `Ein Jugendlicher ist etwa ${awake} Stunden am Tag wach und davon ${perDay} Stunden am Handy. Wie viel Prozent seiner wachen Zeit sind das?`,
							given: [`wach: ${awake} h`, `Handy: ${perDay} h`],
							hint: "",
							answer: (perDay / awake) * 100,
							unit: "%",
							digits: 1,
							steps: ["Teile die Handyzeit durch die wache Zeit.", `${perDay} : ${awake} · 100 %`, `<strong>${fmt((perDay / awake) * 100, 1)} %</strong>`],
							slips: [{ value: (perDay / 24) * 100, hint: "Gefragt ist der Anteil an der wachen Zeit, nicht am ganzen Tag." }],
						});
					},
				},
				choicePool("umgang", "Grenzen setzen, Hilfe annehmen", [
					{ q: "Was hilft gegen zu viel Bildschirmzeit?", right: "Feste Handy-Pausen, z. B. kein Handy beim Essen und in der Nacht", wrong: ["Das Handy immer neben dem Bett laden und nachts checken", "Mehr Apps installieren"], why: "Klare Regeln helfen, die Kontrolle zu behalten." },
					{ q: "Ein Freund zockt jede Nacht und kommt müde in die Schule. Was kannst du tun?", right: "Ihn ansprechen und zuhören, ohne ihn bloßzustellen", wrong: ["Ihn auslachen", "So tun, als hättest du nichts bemerkt"], why: "Ein offenes Gespräch ist ein erster Schritt." },
					{ q: "An wen kann sich jemand mit Essstörung wenden?", right: "An Ärztin, Schulpsychologin oder eine Beratungsstelle", wrong: ["Nur an Influencer", "An niemanden"], why: "Fachleute können helfen." },
				], [
					{ q: "Warum ist Verheimlichen ein Warnzeichen?", right: "Wer etwas verheimlicht, spürt oft selbst, dass es außer Kontrolle gerät.", wrong: ["Weil Geheimnisse immer verboten sind.", "Weil es zeigt, dass alles in Ordnung ist."], why: "Scham deutet auf ein Problem hin." },
					{ q: "Welche Maßnahme ist sachlich sinnvoll gegen Spielsucht?", right: "Ausgaben begrenzen und keine Glücksspiele mit echtem Geld spielen", wrong: ["Noch mehr einsetzen, um Verluste auszugleichen", "Heimlich Geld leihen"], why: "Verlusten hinterherjagen verstärkt die Sucht." },
					{ q: "Was zeigt, dass jemand Medien gesund nutzt?", right: "Er kann jederzeit aufhören und hat genug Zeit für Schlaf, Schule und Freunde.", wrong: ["Er ist ständig online.", "Er wird wütend ohne Handy."], why: "Kontrolle und Ausgleich sind entscheidend." },
				]),
			],
			done: "Du erkennst Warnzeichen von Essstörungen, schädlicher Mediennutzung und Spielsucht.",
		},
		{
			id: "hilfe",
			title: "Mit Belastungen umgehen, Hilfe finden",
			subtitle: "Nutze Bewältigungsstrategien und kenne Hilfsangebote staatlicher Stellen.",
			section: "3.3",
			why: "Stress, Streit und Sorgen gehören zum Leben. Wer gute Strategien kennt und weiß, wo es Hilfe gibt, muss nicht zu Suchtmitteln greifen.",
			text: [
				"Belastungen wie Prüfungen, Streit oder Sorgen in der Familie können sehr anstrengend sein. Hilfreiche <strong>Bewältigungsstrategien</strong> sind: mit einer Vertrauensperson reden, Sport und Bewegung, Lernzeiten und Pausen planen, ausreichend schlafen, etwas tun, das Freude macht. <strong>Schädlich</strong> sind Strategien, die Probleme nur verdrängen, zum Beispiel Alkohol trinken oder sich stundenlang ins Zocken zurückziehen.",
				"Wird es zu viel, gibt es <strong>Hilfe</strong>, oft kostenlos und anonym. In der Schule helfen Beratungslehrkräfte und Schulpsychologinnen der <a href=\"https://www.schulberatung.bayern.de/\" target=\"_blank\" rel=\"noopener\">Staatlichen Schulberatung in Bayern</a>. Das Kinder- und Jugendtelefon der <a href=\"https://www.nummergegenkummer.de/\" target=\"_blank\" rel=\"noopener\">Nummer gegen Kummer</a> ist unter 116 111 erreichbar.",
				"Zu Drogen und Sucht informiert und berät <a href=\"https://www.drugcom.de/\" target=\"_blank\" rel=\"noopener\">drugcom.de</a> des Bundesinstituts für Öffentliche Gesundheit. Das <a href=\"https://www.stmgp.bayern.de/vorsorge/sucht/\" target=\"_blank\" rel=\"noopener\">Bayerische Gesundheitsministerium</a> nennt Beratungsstellen in der Nähe. Wer sich Hilfe holt, ist nicht schwach, sondern handelt klug.",
			],
			example: "Mia hat Angst vor der Abschlussprüfung und schläft schlecht. Sie macht mit ihrer Lehrerin einen Lernplan, geht abends joggen und erzählt ihrer Freundin von ihrer Angst. Als die Sorgen zu Hause dazukommen, ruft sie bei der Nummer gegen Kummer an. Das Gespräch tut ihr gut.",
			rule: "Hilfreich: reden, Bewegung, Planung, Schlaf. Schädlich: Probleme mit Alkohol oder Rückzug verdrängen. Bei Überforderung Hilfe holen: Schulberatung, Nummer gegen Kummer (116 111), Suchtberatung.",
			formulas: [
				{ name: "Bewältigung", html: "reden · bewegen · planen · schlafen", quantities: "nicht: Alkohol, Rückzug, endloses Zocken" },
				{ name: "Hilfe", html: "Schulberatung · Nummer gegen Kummer 116 111 · drugcom.de · Suchtberatungsstellen", quantities: "kostenlos, oft anonym" },
			],
			quiz: { q: "Welche Strategie hilft bei Prüfungsstress?", right: "Einen Lernplan mit Pausen machen", wrong: ["Alkohol trinken, um sich zu entspannen", "Die ganze Nacht zocken"], why: "Planung macht Aufgaben überschaubar." },
			lab: copingLab,
			exercises: [
				choicePool("strategie", "Reden, bewegen, planen", [
					{ q: "Was ist eine hilfreiche Strategie bei Streit mit Freunden?", right: "In Ruhe miteinander oder mit einer Vertrauensperson reden", wrong: ["Sich mit Alkohol trösten", "Alle Kontakte abbrechen und nur noch zocken"], why: "Reden kann Konflikte lösen." },
					{ q: "Warum hilft Sport gegen Stress?", right: "Bewegung baut Stresshormone ab und hebt die Stimmung.", wrong: ["Weil man dann keine Zeit für Probleme hat.", "Weil Sport müde und traurig macht."], why: "Der Körper entspannt sich." },
					{ q: "Welche Strategie verschiebt Probleme nur?", right: "Alkohol trinken", wrong: ["Einen Plan machen", "Mit Eltern reden"], why: "Die Probleme bleiben und neue kommen dazu." },
				], [
					{ q: "Warum ist es ungünstig, Sorgen mit Zocken zu verdrängen?", right: "Die Sorgen bleiben, und das Zocken kann zur Gewohnheit werden.", wrong: ["Weil Zocken immer verboten ist.", "Weil Sorgen dadurch verschwinden."], why: "Verdrängen ist ein Schritt in Richtung Missbrauch." },
					{ q: "Was macht eine Vertrauensperson aus?", right: "Man kann ihr offen erzählen, sie hört zu und hält sich an Abmachungen.", wrong: ["Sie verrät alles weiter.", "Sie lacht über Probleme."], why: "Vertrauen ist die Grundlage für Hilfe." },
					{ q: "Welche Aussage zeigt eine gesunde Haltung?", right: "Hilfe holen ist klug, nicht schwach.", wrong: ["Starke Menschen brauchen nie Hilfe.", "Über Sorgen spricht man nicht."], why: "Jeder kommt einmal an Grenzen." },
				]),
				choicePool("stellen", "Hilfe von staatlichen und anerkannten Stellen", [
					{ q: "Welche Nummer hat das Kinder- und Jugendtelefon der Nummer gegen Kummer?", right: "116 111", wrong: ["110", "112"], why: "110 und 112 sind Notrufnummern." },
					{ q: "Wer hilft an der Schule bei großen Sorgen?", right: "Beratungslehrkräfte und Schulpsychologinnen", wrong: ["Nur der Hausmeister", "Niemand"], why: "Sie gehören zur Staatlichen Schulberatung." },
					{ q: "Was bietet drugcom.de?", right: "Informationen und Beratung zu Drogen und Sucht", wrong: ["Werbung für Alkohol", "Spiele ohne Altersgrenze"], why: "Es ist ein Angebot des Bundesinstituts für Öffentliche Gesundheit." },
				], [
					{ q: "Was bedeutet „anonyme Beratung“?", right: "Man muss seinen Namen nicht nennen.", wrong: ["Die Beratung kostet viel Geld.", "Die Eltern werden sofort informiert."], why: "Das macht den ersten Schritt leichter." },
					{ q: "Wann wählst du 112 statt einer Beratungsnummer?", right: "Wenn jemand in akuter Lebensgefahr ist, z. B. bei einer Alkoholvergiftung", wrong: ["Wenn man Hausaufgabenhilfe braucht", "Wenn man Langeweile hat"], why: "112 ist der Notruf für Rettungsdienst und Feuerwehr." },
					{ q: "Wie findest du eine Suchtberatungsstelle in deiner Nähe?", right: "Über die Seiten des Bayerischen Gesundheitsministeriums oder die Schulberatung", wrong: ["Gar nicht, die gibt es nicht", "Nur über Freunde in Chats"], why: "Staatliche Stellen nennen geprüfte Angebote." },
				]),
				{
					id: "woche",
					make: (rng, level) => {
						if (level === 1) {
							const minutes = rng.pick([20, 30, 45]);
							const days = rng.pick([3, 4, 5]);
							return numberTask(level, {
								prompt: `Gegen Stress nimmt sich Anna vor, an ${days} Tagen pro Woche je ${minutes} Minuten zu joggen. Wie viele Minuten sind das in der Woche?`,
								given: [`${days} Tage`, `${minutes} min pro Tag`],
								hint: "Tage · Minuten pro Tag",
								answer: days * minutes,
								unit: "min",
								digits: 0,
								steps: ["Multipliziere.", `${days} · ${minutes} min`, `<strong>${days * minutes} min</strong>`],
							});
						}
						const learn = rng.pick([25, 30, 45]);
						const pause = rng.pick([5, 10]);
						const blocks = rng.pick([3, 4]);
						const total = blocks * learn + (blocks - 1) * pause;
						return numberTask(level, {
							prompt: `Für einen Lernnachmittag plant Ben ${blocks} Lernblöcke zu je ${learn} Minuten und dazwischen je ${pause} Minuten Pause. Wie lange dauert der Nachmittag insgesamt?`,
							given: [`${blocks} Blöcke à ${learn} min`, `Pausen à ${pause} min dazwischen`],
							hint: "",
							answer: total,
							unit: "min",
							digits: 0,
							steps: [`Zwischen ${blocks} Blöcken liegen ${blocks - 1} Pausen.`, `${blocks} · ${learn} + ${blocks - 1} · ${pause}`, `<strong>${total} min</strong>`],
							slips: [{ value: blocks * (learn + pause), hint: "Nach dem letzten Block kommt keine Pause mehr." }],
						});
					},
				},
			],
			done: "Du kennst hilfreiche Bewältigungsstrategien und weißt, wo es Hilfe gibt.",
		},
	],
);
