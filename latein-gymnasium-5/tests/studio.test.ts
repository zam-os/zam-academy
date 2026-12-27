import { describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import {
	completion,
	freshProgress,
	isComplete,
	loadProgress,
	type Progress,
	parseProgress,
	recordGoal,
	recordTask,
	STORAGE_KEY,
	saveProgress,
	setPartnerRecitation,
	writingKey,
} from "../src/storage/progress";
import { type CityState, cityHtml } from "../src/studio/city";
import { STUDIO } from "../src/studio/content";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	markSegment,
	optionsOf,
	placeCard,
	type RoundState,
	roundDone,
	solves,
	startRound,
	tapTarget,
} from "../src/studio/engine";
import {
	conjugate,
	conjugateIrregular,
	decline,
	IRREGULAR,
	NOUNS,
	nameNoun,
	nameVerb,
	type Noun,
	split,
	VERBS,
	type Verb,
} from "../src/studio/forms";
import { LESSON_TABLES, TABLES } from "../src/studio/tables";
import { mosaic } from "../src/studio/mosaic";
import { FIXED } from "../src/studio/scenes/forum";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import { SITES } from "../src/studio/sites";
import {
	bonusKey,
	bonusTasks,
	isBonus,
	practiceTasks,
	requiredTasks,
	starsOf,
} from "../src/studio/stars";
import type {
	Control,
	Explore,
	Round,
	TuneRound,
} from "../src/studio/types";
import type { Lesson } from "../src/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const rounds = STUDIO.flatMap((s) =>
	s.rounds.map((round, i) => ({ name: `${s.id} ${i + 1}`, round })),
);

/** Every combination of the stops of some controls. */
const settings = (controls: Control[]): number[][] =>
	controls.reduce<number[][]>(
		(all, control) =>
			all.flatMap((start) => control.stops.map((_, i) => [...start, i])),
		[[]],
	);
const lookOf = (
	way: { controls: Control[]; look?: (setting: number[]) => string },
	setting: number[],
): string =>
	way.look?.(setting) ??
	way.controls.map((control, i) => `${control.id}${setting[i]}`).join(" ");

/** Plays a round with right moves only, as a witness that its goal exists. */
function play(round: Round): RoundState[] {
	const states: RoundState[] = [startRound(round)];
	const last = () => states[states.length - 1];
	if (round.kind === "place")
		for (const card of round.cards.filter((c) => c.zone)) {
			const state = last();
			if (state.kind !== "place") throw new Error("state");
			states.push(placeCard(round, state, card.id, card.zone).state);
		}
	if (round.kind === "mark")
		round.segments.forEach((segment, i) => {
			const state = last();
			if (state.kind !== "mark") throw new Error("state");
			if (segment.target && !roundDone(round, state))
				states.push(markSegment(round, state, i).state);
		});
	if (round.kind === "mixer")
		round.lines.forEach((line, i) => {
			const state = last();
			if (state.kind !== "mixer") throw new Error("state");
			const strong = line.options.findIndex((o) => o.strong);
			states.push(chooseOption(round, state, i, strong).state);
		});
	if (round.kind === "tune")
		for (const order of round.orders) {
			const state = last();
			if (state.kind !== "tune") throw new Error("state");
			const setting = settings(round.controls).find(order.fits);
			if (!setting) throw new Error(`No setting for ${order.text}`);
			states.push(checkOrder(round, { ...state, setting }).state);
		}
	if (round.kind === "spot")
		for (const call of round.calls) {
			const state = last();
			if (state.kind !== "spot") throw new Error("state");
			states.push(tapTarget(round, state, call.target).state);
		}
	if (round.kind === "talk")
		for (const turn of round.turns) {
			const state = last();
			if (state.kind !== "talk") throw new Error("state");
			const right = turn.options.findIndex((o) => o.strong);
			states.push(answerTalk(round, state, right).state);
		}
	return states;
}

/** Lesson, round, and for each place the cards that belong there. */
const GRAMMAR: [string, number, Record<string, string[]>][] = [
	["l5-aussprache-betonung", 0, { "vorletzte Silbe": ["a-mī-cus", "se-nā-tor", "fe-nes-tra"], "drittletzte Silbe": ["do-mi-nus", "fā-bu-la", "ta-bu-la"] }],
	["l5-vortrag-stellungnahme", 1, { "vorletzte Silbe betont": ["a-mā-mus", "nā-tū-ra", "ma-gis-tra"], "drittletzte Silbe betont": ["fā-bu-la", "do-mi-nus", "fē-mi-na"] }],
	["l5-grundwortschatz-lernen", 0, { "greift an": ["Mīles hostem petit.", "Leō gladiātōrem petit."], "steuert an, sucht auf": ["Nauta īnsulam petit.", "Mercātor forum petit."], "bittet um": ["Senātor pācem petit.", "Cīvis auxilium petit."] }],
	["l5-wortbildung-kontext", 0, { Feldherr: ["tor"], Freiheit: ["tās"], Schifffahrt: ["tiō"], gefährlich: ["ōsus"] }],
	["l5-wortbildung-kontext", 1, { zurückrufen: ["revocāre"], herbeirufen: ["advocāre"], vorrücken: ["prōcēdere"], hinausgehen: ["excēdere"] }],
	["l5-wendungen-sentenzen", 0, { "etc.": ["et cētera"], "P. S.": ["post scrīptum"], "A. D.": ["annō Dominī"], "R. I. P.": ["requiēscat in pāce"] }],
	["l5-a-o-deklination", 0, { "Die Herrin kommt.": ["a"], "das Haus der Herrin": ["ae"], "Ich danke der Herrin.": ["ae"], "Ich sehe die Herrin.": ["am"], "mit der Herrin": ["ā"] }],
	["l5-a-o-deklination", 1, { "Die Sklaven arbeiten.": ["ī"], "die Arbeit der Sklaven": ["ōrum"], "Ich rufe die Sklaven.": ["ōs"], "Die Tempel sind groß.": ["a"], "Ich sehe die Tempel.": ["a"] }],
	["l5-dritte-deklination", 0, { "mīles, mīlitis": ["mīlit-"], "corpus, corporis": ["corpor-"], "nōmen, nōminis": ["nōmin-"], "vōx, vōcis": ["vōc-"], "pater, patris": ["patr-"] }],
	["l5-dritte-deklination", 1, { "Ich höre den Senator.": ["em"], "die Stimme des Königs": ["is"], "mit dem Vater": ["e"], "die Rechte der Bürger": ["ium"], "Ich lese die Namen.": ["a"] }],
	["l5-u-e-deklination", 0, { "wie amīcus, amīcī": ["dominus, dominī", "gladius, gladiī", "populus, populī"], "wie manus, manūs": ["senātus, senātūs", "exercitus, exercitūs", "magistrātus, magistrātūs"] }],
	["l5-u-e-deklination", 1, { "Er dankt dem Senat.": ["uī"], "die Macht des Senats": ["ūs"], "Ich lobe den Tag.": ["em"], "die Zahl der Tage": ["ērum"], "über die Sache (dē …)": ["ē"] }],
	["l5-adjektive-kng", 1, { "puellae (viele)": ["pulchrae"], rēgem: ["iūstum"], "in urbe": ["magnā"], dōna: ["grāta"], "cum amīcō": ["bonō"] }],
	["l5-pronomina", 2, { du: ["tū"], dich: ["tē"], "wir und uns": ["nōs"], "mit mir": ["mēcum"], "er, dieser": ["is"] }],
	["l5-numeralia", 2, { "der Erste": ["prīmus"], "der Dritte": ["tertius"], "der Fünfte": ["quīntus"], "der Achte": ["octāvus"], "der Zehnte": ["decimus"] }],
	["l5-praesens-konjugationen", 0, { "sie tragen": ["ant"], "sie haben": ["ent"], "sie lesen": ["unt"], "sie kommen": ["iunt"], "sie machen": ["iunt"] }],
	["l5-esse-posse-velle", 0, { "ich kann": ["sum"], "du kannst": ["es"], "er kann": ["est"], "ihr könnt": ["estis"], "sie können": ["sunt"] }],
	["l5-imperfekt-futur1", 0, { Imperfekt: ["portābat", "mittēbant"], Präsens: ["audit", "mittit"], "Futur I": ["portābunt", "mittet"] }],
	["l5-imperfekt-futur1", 1, { "sie trugen": ["bant"], "sie werden tragen": ["bunt"], "er schickte": ["ēbat"], "er wird schicken": ["et"], "ich werde hören": ["am"] }],
	["l5-perfektbildung", 0, { "ein v oder u": ["laudāvī", "tacuī"], "ein s oder x": ["scrīpsī", "dīxī"], "langer Vokal oder verdoppelt": ["vīdī", "cucurrī"] }],
	["l5-perfektbildung", 1, { "facere (machen)": ["fēcī"], "mittere (schicken)": ["mīsī"], "venīre (kommen)": ["vēnī"], "habēre (haben)": ["habuī"], "esse (sein)": ["fuī"] }],
	["l5-plusquamperfekt-futur2", 0, { "ich hatte gerufen": ["eram"], "du hattest gehört": ["erās"], "sie hatten gesehen": ["erant"], "ich werde gerufen haben": ["erō"], "sie werden gesehen haben": ["erint"] }],
	["l5-imperfekt-perfekt-gebrauch", 0, { "Bühnenbild: Imperfekt": ["Sōl lūcēbat.", "Cīvēs in forō stābant.", "Puerī saepe lūdēbant."], "Handlung: Perfekt": ["Subitō nūntius vēnit.", "Tum omnēs tacuērunt.", "Cōnsul surrēxit."] }],
	["l5-satzglieder-abfrage", 0, { Prädikat: ["dat"], Subjekt: ["Iūlia"], Akkusativobjekt: ["flōrēs"], Dativobjekt: ["amīcae"], "Adverbiale: Wann?": ["hodiē"] }],
	["l5-rektion-wortstellung", 0, { "mit Ablativ": ["cum", "dē", "sine"], "mit Akkusativ": ["ad", "per", "trāns"] }],
	["l5-kasus-gen-dat-akk", 1, { "Wessen?": ["vōx rēgis", "vīlla dominī"], "Wie lange?": ["multōs annōs", "duōs diēs"], "Wer hat etwas?": ["Iūliae soror est.", "Rēgī urbs est."] }],
	["l5-ablativ-funktionen", 0, { "Womit?": ["Gladiō pugnat.", "Oculīs vidēmus."], "Warum?": ["Īrā clāmat."], "Wovon?": ["Servum labōre līberat."], "Wann?": ["Nocte dormīmus.", "Secundō annō vēnit."] }],
	["l5-ablativ-funktionen", 2, { "aus Furcht": ["timōre"], "mit dem Schild": ["scūtō"], "in der dritten Stunde": ["tertiā hōrā"], "von der Gefahr (befreien)": ["perīculō"], "mit dem Vater": ["cum patre"] }],
	["l5-satzarten-nebensaetze", 1, { "offen: Ja oder Nein": ["Estne pater in vīllā?", "Audīsne mē?"], "erwartet: Ja": ["Nōnne venīs?", "Nōnne Rōma magna est?"], "erwartet: Nein": ["Num hostēs amās?", "Num canis legit?"] }],
	["l5-aci", 0, { Kopfverb: ["sciunt"], "wird „dass der …“": ["ducem"], "wird Prädikat": ["dormīre"], "Subjekt im Hauptsatz": ["Mīlitēs"] }],
	["l5-thermen-aquaedukt-ostia", 0, { umziehen: ["apodytērium"], "Sport treiben": ["palaestra"], lauwarm: ["tepidārium"], heiß: ["caldārium"], "zuletzt kalt": ["frīgidārium"] }],
	["l5-kalender-zeit", 1, { "Iden am 13.": ["Iānuārius", "Aprīlis", "December"], "Iden am 15.": ["Māius", "Iūlius", "Octōber"] }],
	["l5-olympier", 1, { "Zeus: Himmel und Blitz": ["Iuppiter"], "Hera: Ehe und Familie": ["Iūnō"], "Poseidon: Meer": ["Neptūnus"], "Ares: Krieg": ["Mārs"], "Demeter: Ernte": ["Cerēs"] }],
];
/** Singular, then plural, in the usual order of the cases. */
const NOUN_TABLE: Record<keyof typeof NOUNS, [string, string]> = {
	amica: ["amīca amīcae amīcae amīcam amīcā", "amīcae amīcārum amīcīs amīcās amīcīs"],
	amicus: ["amīcus amīcī amīcō amīcum amīcō", "amīcī amīcōrum amīcīs amīcōs amīcīs"],
	donum: ["dōnum dōnī dōnō dōnum dōnō", "dōna dōnōrum dōnīs dōna dōnīs"],
	rex: ["rēx rēgis rēgī rēgem rēge", "rēgēs rēgum rēgibus rēgēs rēgibus"],
	civis: ["cīvis cīvis cīvī cīvem cīve", "cīvēs cīvium cīvibus cīvēs cīvibus"],
	nomen: ["nōmen nōminis nōminī nōmen nōmine", "nōmina nōminum nōminibus nōmina nōminibus"],
	manus: ["manus manūs manuī manum manū", "manūs manuum manibus manūs manibus"],
	dies: ["diēs diēī diēī diem diē", "diēs diērum diēbus diēs diēbus"],
};
/** The same six tenses; "_" stands for a space inside a form. */
const IRREGULAR_TABLE: Record<keyof typeof IRREGULAR, string[]> = {
	esse: [
		"sum es est sumus estis sunt",
		"eram erās erat erāmus erātis erant",
		"erō eris erit erimus eritis erunt",
		"fuī fuistī fuit fuimus fuistis fuērunt",
		"fueram fuerās fuerat fuerāmus fuerātis fuerant",
		"fuerō fueris fuerit fuerimus fueritis fuerint",
	],
	posse: [
		"possum potes potest possumus potestis possunt",
		"poteram poterās poterat poterāmus poterātis poterant",
		"poterō poteris poterit poterimus poteritis poterunt",
		"potuī potuistī potuit potuimus potuistis potuērunt",
		"potueram potuerās potuerat potuerāmus potuerātis potuerant",
		"potuerō potueris potuerit potuerimus potueritis potuerint",
	],
	velle: [
		"volō vīs vult volumus vultis volunt",
		"volēbam volēbās volēbat volēbāmus volēbātis volēbant",
		"volam volēs volet volēmus volētis volent",
		"voluī voluistī voluit voluimus voluistis voluērunt",
		"volueram voluerās voluerat voluerāmus voluerātis voluerant",
		"voluerō volueris voluerit voluerimus volueritis voluerint",
	],
	nolle: [
		"nōlō nōn_vīs nōn_vult nōlumus nōn_vultis nōlunt",
		"nōlēbam nōlēbās nōlēbat nōlēbāmus nōlēbātis nōlēbant",
		"nōlam nōlēs nōlet nōlēmus nōlētis nōlent",
		"nōluī nōluistī nōluit nōluimus nōluistis nōluērunt",
		"nōlueram nōluerās nōluerat nōluerāmus nōluerātis nōluerant",
		"nōluerō nōlueris nōluerit nōluerimus nōlueritis nōluerint",
	],
	malle: [
		"mālō māvīs māvult mālumus māvultis mālunt",
		"mālēbam mālēbās mālēbat mālēbāmus mālēbātis mālēbant",
		"mālam mālēs mālet mālēmus mālētis mālent",
		"māluī māluistī māluit māluimus māluistis māluērunt",
		"mālueram māluerās māluerat māluerāmus māluerātis māluerant",
		"māluerō mālueris māluerit māluerimus mālueritis māluerint",
	],
};
/** Present, imperfect, future, perfect, pluperfect, future perfect. */
const VERB_TABLE: Record<keyof typeof VERBS, string[]> = {
	vocare: [
		"vocō vocās vocat vocāmus vocātis vocant",
		"vocābam vocābās vocābat vocābāmus vocābātis vocābant",
		"vocābō vocābis vocābit vocābimus vocābitis vocābunt",
		"vocāvī vocāvistī vocāvit vocāvimus vocāvistis vocāvērunt",
		"vocāveram vocāverās vocāverat vocāverāmus vocāverātis vocāverant",
		"vocāverō vocāveris vocāverit vocāverimus vocāveritis vocāverint",
	],
	videre: [
		"videō vidēs videt vidēmus vidētis vident",
		"vidēbam vidēbās vidēbat vidēbāmus vidēbātis vidēbant",
		"vidēbō vidēbis vidēbit vidēbimus vidēbitis vidēbunt",
		"vīdī vīdistī vīdit vīdimus vīdistis vīdērunt",
		"vīderam vīderās vīderat vīderāmus vīderātis vīderant",
		"vīderō vīderis vīderit vīderimus vīderitis vīderint",
	],
	audire: [
		"audiō audīs audit audīmus audītis audiunt",
		"audiēbam audiēbās audiēbat audiēbāmus audiēbātis audiēbant",
		"audiam audiēs audiet audiēmus audiētis audient",
		"audīvī audīvistī audīvit audīvimus audīvistis audīvērunt",
		"audīveram audīverās audīverat audīverāmus audīverātis audīverant",
		"audīverō audīveris audīverit audīverimus audīveritis audīverint",
	],
	mittere: [
		"mittō mittis mittit mittimus mittitis mittunt",
		"mittēbam mittēbās mittēbat mittēbāmus mittēbātis mittēbant",
		"mittam mittēs mittet mittēmus mittētis mittent",
		"mīsī mīsistī mīsit mīsimus mīsistis mīsērunt",
		"mīseram mīserās mīserat mīserāmus mīserātis mīserant",
		"mīserō mīseris mīserit mīserimus mīseritis mīserint",
	],
	capere: [
		"capiō capis capit capimus capitis capiunt",
		"capiēbam capiēbās capiēbat capiēbāmus capiēbātis capiēbant",
		"capiam capiēs capiet capiēmus capiētis capient",
		"cēpī cēpistī cēpit cēpimus cēpistis cēpērunt",
		"cēperam cēperās cēperat cēperāmus cēperātis cēperant",
		"cēperō cēperis cēperit cēperimus cēperitis cēperint",
	],
};
describe("the forms behind the machines and tables", () => {
	it("declines all eight model nouns like the table written by hand", () => {
		for (const [id, numbers] of Object.entries(NOUN_TABLE))
			numbers.forEach((line, n) =>
				expect(
					[0, 1, 2, 3, 4].map((k) => decline(NOUNS[id as "rex"], n, k)).join(" "),
				).toBe(line),
			);
	});
	it("conjugates all five model verbs in six tenses like the table written by hand", () => {
		for (const [id, tenses] of Object.entries(VERB_TABLE))
			tenses.forEach((line, t) =>
				expect(
					[0, 1, 2, 3, 4, 5]
						.map((p) => conjugate(VERBS[id as "vocare"], t, p))
						.join(" "),
				).toBe(line),
			);
	});
	it("conjugates esse, posse, velle, nōlle and mālle like the table written by hand", () => {
		for (const [id, lines] of Object.entries(IRREGULAR_TABLE))
			lines.forEach((line, t) =>
				expect(
					[0, 1, 2, 3, 4, 5]
						.map((p) => conjugateIrregular(IRREGULAR[id as "esse"], t, p))
						.join("|"),
				).toBe(line.replaceAll(" ", "|").replaceAll("_", " ")),
			);
	});
	it("offers every form that the curriculum asks for on a memo card", () => {
		// L5-17: all declensions, the pronouns, 1 to 12 and the irregular verbs.
		const used = Object.values(LESSON_TABLES).flat();
		expect(new Set(used)).toEqual(new Set(Object.keys(TABLES)));
		for (const id of Object.keys(LESSON_TABLES))
			expect(LESSONS.some((l) => l.id === id)).toBe(true);
		for (const { title, heads, rows } of Object.values(TABLES)) {
			for (const row of rows) expect(row, title).toHaveLength(heads.length + 1);
			expect(rows.flat().join(" "), title).not.toMatch(/undefined|_/);
		}
		const row = (id: "is" | "qui" | "personal", k: number) => TABLES[id].rows[k].slice(1).join(" ");
		expect(row("personal", 2)).toBe("mihi tibi nōbīs vōbīs sibi");
		expect(row("is", 1)).toBe("eius eius eius eōrum eārum eōrum");
		expect(row("qui", 3)).toBe("quem quam quod quōs quās quae");
	});
	it("names a form with its case or its tense", () => {
		expect(nameNoun([NOUNS.rex as Noun])([0, 1, 1])).toBe("*rēgum* · Genitiv Plural");
		expect(nameVerb([VERBS.mittere as Verb], [2])([0, 2, 0])).toBe("*mittet* · er / sie / es · Futur I");
		expect(split(VERBS.audire, 1, 2).join("-")).toBe("audiē-bat");
	});
	it("shows only right forms at every setting of every machine", () => {
		const known = new Set(
			[...Object.values(NOUN_TABLE), ...Object.values(VERB_TABLE)]
				.flat()
				.flatMap((line) => line.split(" ")),
		);
		let seen = 0;
		for (const s of STUDIO)
			for (const way of [s.explore, ...s.rounds])
				if (way.kind === "tune")
					for (const setting of settings(way.controls)) {
						const form = /^\*([^* ]+)\* · /.exec(way.read(setting))?.[1];
						if (!form) continue;
						seen++;
						expect([...known]).toContain(form);
					}
		expect(seen).toBeGreaterThan(200);
	});
});

describe("workshop rounds", () => {
	it("gives every lesson of the package exactly one step-by-step form", () => {
		expect(STUDIO.map((s) => s.id).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
	});
	it.each(rounds)("$name: open at the start, reachable at the end", ({
		round,
	}) => {
		const states = play(round);
		expect(roundDone(round, states[0])).toBe(false);
		// Not a single step earlier than the last one.
		for (const state of states.slice(0, -1))
			expect(roundDone(round, state)).toBe(false);
		expect(roundDone(round, states[states.length - 1])).toBe(true);
	});
	it.each(rounds)("$name: a wrong move explains itself and changes nothing", ({
		round,
	}) => {
		const start = startRound(round);
		if (round.kind === "place" && start.kind === "place")
			for (const card of round.cards)
				for (const zone of round.zones) {
					const result = placeCard(round, start, card.id, zone.id);
					// Two cards with the same words are interchangeable.
					const fits = round.cards.some(
						(c) => c.text === card.text && c.zone === zone.id,
					);
					expect(result.ok).toBe(fits);
					if (result.ok) continue;
					expect(result.state).toEqual(start);
					expect(result.say.length).toBeGreaterThan(10);
				}
		if (round.kind === "mark" && start.kind === "mark")
			round.segments.forEach((segment, i) => {
				const result = markSegment(round, start, i);
				expect(result.ok).toBe(segment.target);
				expect(result.say.length).toBeGreaterThan(10);
			});
		if (round.kind === "mixer" && start.kind === "mixer")
			round.lines.forEach((line, i) => {
				expect(line.options.filter((o) => o.strong)).toHaveLength(1);
				line.options.forEach((option, k) => {
					const result = chooseOption(round, start, i, k);
					expect(result.ok).toBe(option.strong);
					expect(result.say.length).toBeGreaterThan(10);
				});
			});
		if (round.kind === "tune" && start.kind === "tune")
			round.orders.forEach((order, done) => {
				expect(order.hint.length).toBeGreaterThan(10);
				for (const setting of settings(round.controls)) {
					const now = { ...start, setting, done };
					const result = checkOrder(round, now);
					expect(result.ok).toBe(order.fits(setting));
					if (!result.ok) expect(result.state).toEqual(now);
				}
			});
		if (round.kind === "spot" && start.kind === "spot")
			for (const target of round.targets) {
				const result = tapTarget(round, start, target.id);
				expect(result.ok).toBe(target.id === round.calls[0].target);
				if (!result.ok) expect(result.state).toEqual(start);
			}
		if (round.kind === "talk")
			round.turns.forEach((turn, said) => {
				const now = { kind: "talk" as const, said };
				expect(turn.options.filter((o) => o.strong)).toHaveLength(1);
				turn.options.forEach((option, k) => {
					const result = answerTalk(round, now, k);
					expect(result.ok).toBe(option.strong);
					expect(result.say.length).toBeGreaterThan(10);
					if (!result.ok) expect(result.state).toEqual(now);
				});
			});
	});
	it("fills every place and never needs more finds than there are", () => {
		for (const { round } of rounds) {
			if (round.kind === "place")
				expect(
					round.zones.filter((z) => !round.cards.some((c) => c.zone === z.id)),
				).toEqual([]);
			if (round.kind === "spot")
				for (const call of round.calls) {
					expect(round.targets.map((t) => t.id)).toContain(call.target);
					expect(call.hint.length).toBeGreaterThan(10);
				}
			if (round.kind === "mark")
				expect(
					round.segments.filter((s) => s.target).length,
				).toBeGreaterThanOrEqual(round.need);
		}
	});
	it("accepts a card only where Latin grammar allows it", () => {
		const cards = (id: string, i: number) => {
			const round = STUDIO.find((s) => s.id === id)?.rounds[i];
			if (round?.kind !== "place") throw new Error(`No cards in ${id} ${i}`);
			return Object.fromEntries(
				round.zones.map((zone) => [
					zone.label.replace(/\*/g, ""),
					round.cards
						.filter((c) => c.zone === zone.id)
						.map((c) => c.text.replace(/\*/g, ""))
						.sort(),
				]),
			);
		};
		// Written down a second time on purpose: a swapped card must fail here.
		for (const [id, i, expected] of GRAMMAR)
			expect(cards(id, i), `${id} ${i}`).toEqual(
				Object.fromEntries(
					Object.entries(expected).map(([zone, texts]) => [
						zone,
						[...texts].sort(),
					]),
				),
			);
	});
	it("puts Nones and Ides on the right day of every month", () => {
		// Only March, May, July and October have the later days.
		expect(FIXED).toEqual([
			[1, 5, 13], // Iānuārius
			[1, 5, 13], // Aprīlis
			[1, 7, 15], // Iūlius
		]);
	});
});

describe("practice tasks", () => {
	const tasks = STUDIO.map((s) => ({
		id: s.id,
		lesson: lessonOf(s.id),
		list: practiceTasks(lessonOf(s.id)),
	}));
	it.each(tasks)("$id: one row of five different tasks (3 with tip + 2 bonus)", ({
		list,
	}) => {
		expect(list).toHaveLength(5);
		expect(new Set(list.map((t) => t.id)).size).toBe(list.length);
		expect(new Set(list.map((t) => t.question)).size).toBe(list.length);
	});
	it.each(tasks)("$id: accepts only the right answer", ({
		id,
		list,
	}) => {
		for (const task of list) {
			if (task.kind === "choice") {
				expect(solves(task, task.answer)).toBe(true);
				for (const wrong of task.wrong) expect(solves(task, wrong)).toBe(false);
				const options = optionsOf(id + task.id, task.answer, task.wrong);
				expect(new Set(options).size).toBe(task.wrong.length + 1);
				if (task.hints) expect(task.hints).toHaveLength(task.wrong.length);
			} else if (task.kind === "type") {
				for (const answer of task.answers)
					expect(solves(task, ` ${answer.toUpperCase()}. `)).toBe(true);
				for (const wrong of ["", "xyz"])
					expect(solves(task, wrong)).toBe(false);
			} else {
				expect(solves(task, task.answers)).toBe(true);
				task.segments.forEach((_, i) => {
					expect(solves(task, [i])).toBe(
						task.answers.length === 1 && task.answers[0] === i,
					);
				});
				expect(solves(task, task.segments.map((_, i) => i))).toBe(false);
			}
		}
	});
	it("gives tips only to the required tasks and none to the bonus tasks", () => {
		for (const { lesson, list } of tasks)
			list.forEach((task, page) => {
				expect(Boolean(task.tip)).toBe(!isBonus(lesson, page));
			});
	});
	it("does not always put the right answer first", () => {
		const first = tasks.flatMap(({ id, list }) =>
			list.flatMap((t) =>
				t.kind === "choice"
					? [optionsOf(id + t.id, t.answer, t.wrong)[0] === t.answer]
					: [],
			),
		);
		expect(first).toContain(true);
		expect(first).toContain(false);
	});
});

describe("pictures", () => {
	const drawn = STUDIO;
	/** Every look the first step can produce. */
	const looksOf = (way: Explore): string[] => {
		if (way.kind === "beats")
			return Array.from({ length: way.calls.length + 1 }, (_, i) => `${i}`);
		if (way.kind === "choose") return ["0", ...way.options.map((_, i) => `${i + 1}`)];
		if (way.kind === "slide") return way.stops.map((_, i) => `${i}`);
		if (way.kind === "tune")
			return [
				...new Set(settings(way.controls).map((setting) => lookOf(way, setting))),
			];
		if (way.kind === "finds")
			return way.spots.map((_, i) =>
				["0", ...way.spots.slice(0, i + 1).map((s) => s.id)].join(" "),
			);
		return way.slots
			.filter((slot) => Array.isArray(slot))
			.reduce<string[]>(
				(looks, slot, i) =>
					looks.flatMap((look) =>
						(slot as string[]).map((_, k) => `${look} ${"abcd"[i]}${k}`.trim()),
					),
				[""],
			);
	};
	const partsOf = (art: string): string[] =>
		[...art.matchAll(/data-(?:when|at)="([^"]*)"/g)].flatMap((m) =>
			m[1]
				.split(" ")
				.flatMap((entry) => entry.split(":")[0].split("+"))
				.map((part) => part.replace("!", "")),
		);
	it("draws an own one for every lesson", () => {
		expect(new Set(drawn.map((s) => s.picture.art)).size).toBe(drawn.length);
		expect(new Set(drawn.map((s) => s.picture.label)).size).toBe(drawn.length);
	});
	it.each(drawn)("$id: every part belongs to a look that can appear", ({
		picture,
		explore,
		finalLook,
		pieces,
		rounds,
	}) => {
		const looks = looksOf(explore);
		const spots = rounds.flatMap((r) => (r.kind === "spot" ? [r] : []));
		const own = spots.filter((r) => !r.picture);
		const tunes = rounds.flatMap((r) => (r.kind === "tune" ? [r] : []));
		const every = (r: TuneRound) =>
			settings(r.controls).map((setting) => lookOf(r, setting));
		const used = [
			finalLook,
			...pieces.map((p) => (p.kind === "text" ? p.look : undefined)),
			...rounds.flatMap((r) => (r.kind === "mixer" ? (r.looks ?? []) : [])),
			...own.map((r) => r.look),
			...tunes.filter((r) => !r.picture).flatMap(every),
		].filter((look): look is string => look !== undefined);
		expect(finalLook).toBeTruthy();
		const known = new Set(
			[...looks, ...used, ...own.flatMap((r) => r.targets.map((t) => t.id))].flatMap(
				(look) => look.split(" "),
			),
		);
		// "from the third beat on" is written with all digits up to nine.
		const parts = partsOf(picture.art).filter((part) => !/^\d$/.test(part));
		expect(parts.filter((part) => !known.has(part))).toEqual([]);
		for (const { picture: other, look, targets } of spots)
			for (const part of partsOf(other?.art ?? ""))
				expect([...look.split(" "), ...targets.map((t) => t.id)]).toContain(part);
		for (const round of tunes) {
			const reach = new Set(every(round).flatMap((look) => look.split(" ")));
			for (const part of partsOf(round.picture?.art ?? ""))
				expect([...reach]).toContain(part);
		}
		// A look the child cannot reach alone is an extra one with its own drawing.
		const seen = looks.map((look) => pictureHtml(picture, look));
		const reachable = new Set(looks.flatMap((look) => look.split(" ")));
		for (const look of used)
			if (!look.split(" ").every((part) => reachable.has(part)))
				expect(seen).not.toContain(pictureHtml(picture, look));
		// The picture answers: the first touch already changes what is shown.
		expect(new Set(seen).size).toBe(looks.length);
	});
	const drawings: { id: string; picture: Picture }[] = drawn.flatMap((s) => [
		{ id: s.id, picture: s.picture },
		...s.rounds.flatMap((r, i) =>
			(r.kind === "spot" || r.kind === "tune") && r.picture
				? [{ id: `${s.id}, round ${i + 1}`, picture: r.picture }]
				: [],
		),
	]);
	it("shows something next to every explanation", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(
					piece.kind === "recite" || Boolean(piece.chips?.length || piece.look),
					`${s.id}: ${piece.title}`,
				).toBe(true);
	});
	it("letters its drawings large enough for a small phone", () => {
		// 40 units are more than 14 pixels in a picture 288 pixels wide.
		for (const { id, picture } of drawings)
			for (const [, size] of picture.art.matchAll(/font-size="([\d.]+)"/g))
				expect(Number(size), id).toBeGreaterThanOrEqual(34);
	});
	it.each(drawings)("$id: a well-formed drawing without broken numbers", ({
		picture,
	}) => {
		const { art, label } = picture;
		expect(art).not.toMatch(/NaN|undefined|null|\[object/);
		expect(label).not.toMatch(/[<>"]/);
		const open: string[] = [];
		for (const [, close, tag, self] of art.matchAll(
			/<(\/?)([a-z][\w-]*)[^>]*?(\/?)>/gi,
		)) {
			if (close) expect(open.pop()).toBe(tag);
			else if (!self) open.push(tag);
		}
		expect(open).toEqual([]);
	});
	it.each(drawn)("$id: the first step can be finished and every place reached", ({
		explore,
		rounds,
	}) => {
		if (explore.kind === "beats")
			expect(explore.captions).toHaveLength(explore.calls.length + 1);
		if (explore.kind === "choose")
			expect(explore.options.length).toBeGreaterThanOrEqual(2);
		if (explore.kind === "slide") {
			expect(explore.goal).toBeGreaterThan(0);
			expect(explore.goal).toBeLessThan(explore.stops.length);
		}
		const targets = rounds.flatMap((r) => (r.kind === "spot" ? r.targets : []));
		for (const spot of explore.kind === "finds"
			? [...explore.spots, ...targets]
			: targets) {
				const r = spot.r ?? 52;
				expect(spot.x - (spot.w ?? r)).toBeGreaterThanOrEqual(-12);
				expect(spot.x + (spot.w ?? r)).toBeLessThanOrEqual(812);
				expect(spot.y - r).toBeGreaterThanOrEqual(-12);
				expect(spot.y + r).toBeLessThanOrEqual(412);
			}
		if (explore.kind === "words") {
			const looks = looksOf(explore);
			expect(looks).toContain(explore.goal);
			expect(looks[0]).not.toBe(explore.goal);
			for (const look of Object.keys(explore.also ?? {}))
				expect(looks).toContain(look);
		}
		if (explore.kind === "tune") {
			expect(explore.goal(explore.start)).toBe(false);
			expect(settings(explore.controls).some(explore.goal)).toBe(true);
			for (const setting of settings(explore.controls))
				expect(explore.read(setting)).not.toMatch(/undefined|NaN/);
		}
	});
});

describe("text rules", () => {
	// The drawing itself holds coordinates; its words are checked by the picture.
	const strings = (value: unknown, key = ""): string[] =>
		key === "art"
			? []
			: typeof value === "string"
				? [value]
				: value && typeof value === "object"
					? Object.entries(value).flatMap(([k, v]) => strings(v, k))
					: [];
	it("writes numbers with a decimal comma", () => {
		for (const s of STUDIO)
			for (const text of [
				...strings(s),
				...[...s.picture.art.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]),
			]) {
				expect(text).not.toMatch(/\d\.\d/);
				expect(text).not.toMatch(/[<>]|undefined|NaN/);
			}
	});
	it("marks Latin words in German sentences in pairs", () => {
		for (const text of strings(STUDIO))
			expect((text.match(/\*/g) ?? []).length % 2).toBe(0);
	});
	it("keeps the words before the first action short", () => {
		for (const s of STUDIO)
			expect(s.hook.split(/\s+/).length).toBeLessThanOrEqual(20);
	});
	it("gives every lesson five tasks of at least two kinds", () => {
		for (const lesson of LESSONS) {
			const tasks = practiceTasks(lesson);
			expect(tasks).toHaveLength(5);
			expect(
				new Set(tasks.map((task) => task.kind)).size,
				lesson.id,
			).toBeGreaterThan(1);
		}
	});
	it("puts a card for a German word on the right shelf", () => {
		const cards = STUDIO.flatMap((s) => [
			...s.rounds.flatMap((r) =>
				r.kind === "place"
					? r.cards.map((c) => c.text)
					: r.kind === "talk"
						? r.turns.flatMap((t) => t.options.map((o) => o.text))
						: r.kind === "mixer"
							? r.lines.flatMap((l) => l.options.map((o) => o.text))
							: [],
			),
			...s.bonus.flatMap((t) =>
				t.kind === "choice"
					? [t.answer, ...t.wrong]
					: t.kind === "tap"
						? t.segments
						: [],
			),
		]);
		// Only a German card may hold Latin words between single asterisks.
		for (const card of cards)
			if (!card.startsWith("~")) expect(card.replaceAll("**", "")).not.toContain("*");
		// A German card without its mark would be read out as Latin.
		const german = /(?<!\p{L})(?:und|nicht|der|das|ist|ein|eine|kein|weil|für|wir|sie)(?!\p{L})|[äöüßÄÖÜ]|ck|[a-z]sch/u;
		for (const card of cards)
			if (german.test(card)) expect(card).toMatch(/^~/);
	});
	it("leaves out grammar and topics of grade 6", () => {
		const text = strings(STUDIO).join("\n");
		expect(text).not.toMatch(
			/Passiv|Konjunktiv|Partizip|Pompeji|Vesuv|Hannibal|Ovid|Plinius|Deponens/,
		);
		// Passive endings, then forms of īre, hic, ille, iste, idem and ipse.
		expect(text.replace(/futur/gi, "")).not.toMatch(/[āēīiu](?:tur|ntur|minī)(?!\p{L})/u);
		expect(text).not.toMatch(
			/(?<!\p{L})(?:eunt|ībat|ībant|iit|hic|haec|hoc|hunc|hanc|huius|ille|illa|illud|illum|illam|iste|ista|istud|idem|eadem|eōdem|ipse|ipsa|ipsum)(?!\p{L})/iu,
		);
	});
	it("keeps the forms out that an earlier review corrected", () => {
		expect(strings(STUDIO).join("\n")).not.toMatch(
			/colloquē|viderī|\bdūx(?![-īe])|Audīō|Scīō|Tītus|pā-ter|hominibūs|narrā|\bparēre\b/,
		);
	});
	it("keeps every explanation to a few sentences", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(piece.text.split(/\s+/).length).toBeLessThanOrEqual(32);
	});
});

function solveRequired(progress: Progress, lesson: Lesson): void {
	for (const task of requiredTasks(lesson))
		recordTask(progress, lesson.id, task.id, false);
}
function solveBonus(progress: Progress, lesson: Lesson): void {
	for (const task of bonusTasks(lesson))
		recordTask(progress, lesson.id, task.id, true);
}
describe("stars and stored progress", () => {
	const story = lessonOf("l5-kalender-zeit");
	const speaking = lessonOf("l5-vortrag-stellungnahme");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		for (const goal of [1, 2]) recordGoal(progress, story.id, goal);
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		recordGoal(progress, story.id, 3);
		expect(starsOf(progress, story)).toEqual([true, false, false]);
		expect(isComplete(progress, story.id)).toBe(false);
		solveRequired(progress, story);
		expect(starsOf(progress, story)).toEqual([true, true, false]);
		expect(isComplete(progress, story.id)).toBe(true);
		solveBonus(progress, story);
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});
	it("asks for a text only where an own opinion is the competence", () => {
		expect(STUDIO.filter((s) => s.ownText).map((s) => s.id)).toEqual([speaking.id]);
		const progress = freshProgress();
		for (const goal of [1, 2, 3]) recordGoal(progress, speaking.id, goal);
		solveRequired(progress, speaking);
		setPartnerRecitation(progress, speaking.id, true);
		expect(isComplete(progress, speaking.id)).toBe(false);
		const key = writingKey(speaking.id, 1);
		progress.drafts[key] = "Ich finde den Frieden wichtig, weil Krieg alles zerstört.";
		progress.writingDone.push(key);
		expect(isComplete(progress, speaking.id)).toBe(true);
	});
	it("asks for reading aloud where that is the competence", () => {
		const read = STUDIO.filter((s) => s.pieces.some((p) => p.kind === "recite"));
		expect(read.map((s) => s.id)).toEqual(
			LESSONS.filter((l) => l.recitation).map((l) => l.id),
		);
		const progress = freshProgress();
		for (const goal of [1, 2, 3]) recordGoal(progress, speaking.id, goal);
		solveRequired(progress, speaking);
		progress.drafts[writingKey(speaking.id, 1)] = "Ich finde den Frieden wichtig, weil Krieg alles zerstört.";
		progress.writingDone.push(writingKey(speaking.id, 1));
		expect(isComplete(progress, speaking.id)).toBe(false);
		setPartnerRecitation(progress, speaking.id, true);
		expect(isComplete(progress, speaking.id)).toBe(true);
	});
	it("keeps every mark and text stored before the redesign", () => {
		const text = "Der Tempel hat Säulen, und der Altar steht davor.";
		const ids = LESSONS.map((l) => l.id);
		const old = {
			schema: 1,
			resetAt: 0,
			activeLessonId: ids[3],
			level: 2,
			includeFoundations: false,
			quizDone: ids,
			practiceDone: ids,
			workshopDone: ids,
			writingDone: ids.map((id) => writingKey(id, 1)),
			drafts: Object.fromEntries(ids.map((id) => [writingKey(id, 1), text])),
			recitation: Object.fromEntries(
				LESSONS.filter((l) => l.recitation).map((l) => [
					l.id,
					{ synthetic: false, partner: true },
				]),
			),
		};
		const progress = parseProgress(JSON.stringify(old));
		const { level: _ignored, ...expected } = old;
		expect(progress).toEqual({ ...expected, goals: [], solved: [] });
		for (const lesson of LESSONS) {
			expect(isComplete(progress, lesson.id)).toBe(true);
			// Workshop, quick check and short answers already earn two stars.
			expect(starsOf(progress, lesson)).toEqual([true, true, false]);
		}
	});
	it("counts a lesson complete once required tasks and workshop are done (bonus stays voluntary)", () => {
		const progress = freshProgress();
		for (const goal of [1, 2, 3]) recordGoal(progress, story.id, goal);
		solveRequired(progress, story);
		expect(isComplete(progress, story.id)).toBe(true);
		expect(completion(progress).completed).toBe(1);
	});
	it("drops unknown goals and tasks from a damaged state", () => {
		const { id } = story;
		const progress = parseProgress(
			JSON.stringify({
				goals: [`${id}:1`, `${id}:1`, `${id}:4`, "x:1", 7],
				// t2 is a kept bonus ID on l5-kalender-zeit; t1 was retired and is dropped.
				solved: [`${id}:2:t2`, `${id}:2:t1`, `${id}:3:t1`, "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual([`${id}:1`]);
		expect(progress.solved).toEqual([bonusKey(id, "t2")]);
	});
	it("merges goals and tasks from two open tabs", () => {
		const stored = new Map<string, string>();
		vi.stubGlobal("localStorage", {
			getItem: (key: string) => stored.get(key) ?? null,
			setItem: (key: string, value: string) => void stored.set(key, value),
		});
		const one = loadProgress();
		const two = loadProgress();
		const start = freshProgress();
		recordGoal(one, story.id, 1);
		saveProgress(one, start);
		recordGoal(two, story.id, 2);
		recordTask(two, story.id, "t2", true);
		saveProgress(two, start);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([
			`${story.id}:1`,
			`${story.id}:2`,
		]);
		expect(merged.solved).toEqual([bonusKey(story.id, "t2")]);
		vi.unstubAllGlobals();
	});
});

describe("the city", () => {
	const page = (done: string[], more: Partial<CityState> = {}) =>
		cityHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => done.includes(id),
			begun: done.length > 0,
			stars: () => "",
			next: LESSONS[0],
			open: STAGES[0].id,
			notice: "",
			...more,
		});
	const count = (html: string, part: string) => html.split(part).length - 1;
	it("lists every lesson once and opens one site", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(count(html, `data-lesson="${lesson.id}"`)).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, '" hidden>')).toBe(STAGES.length - 1);
		expect(Object.keys(SITES)).toEqual(STAGES.map((s) => s.id));
	});
	it("introduces the two companions once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Lucia");
		expect(first).toContain("ich bin Marcus");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Lucia");
		expect(later).toContain("Weiter");
	});
	it("lays one mosaic and builds one house for every finished lesson", () => {
		const roof = '<path d="M-11-11L0-19 11-11Z"';
		const html = page(LESSONS.map((l) => l.id));
		expect(count(page([]), 'class="mosaic"')).toBe(0);
		expect(count(html, 'class="mosaic"')).toBe(LESSONS.length);
		expect(count(page([]), roof)).toBe(0);
		expect(count(html, roof)).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
	});
	it("shows the new mosaic on arrival and says when a building is finished", () => {
		const own = LESSONS.filter((l) => l.stage === STAGES[0].id);
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain("Rom wächst!");
		expect(one).toContain('class="laid"');
		const last = own[own.length - 1];
		expect(page(own.map((l) => l.id), { arrival: last })).toContain("fertig gebaut!");
	});
	it("lays every mosaic at the site of its lesson", () => {
		for (const studio of STUDIO) {
			const lesson = lessonOf(studio.id);
			const html = mosaic(lesson, studio);
			expect(html).toContain(SITES[lesson.stage].name);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.card[0].split(/\s+/).length).toBeLessThanOrEqual(12);
			expect(studio.card[1].split(/\s+/).length).toBeLessThanOrEqual(20);
		}
	});
});
