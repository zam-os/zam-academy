// Mixed German and French texts. French words get their own language mark,
// so a screen reader pronounces them properly and the eye finds them quickly.
import { esc } from "../practice";

/** French sets a space before ! ? : and ; that must not become a line break. */
const joined = (text: string): string =>
	esc(text).replace(/ (?=[!?:;»])/g, "\u00a0").replace(/« /g, "«\u00a0");

/** German text with French words between asterisks. */
export const rich = (text: string): string =>
	/^\*[^*]+\*$/.test(text)
		? `<span lang="fr">${joined(text.slice(1, -1))}</span>`
		: joined(text).replace(/\*([^*]+)\*/g, '<b class="fr" lang="fr">$1</b>');

/** The same text without marks, as it can be read on the page. */
export const plain = (text: string): string => text.replace(/\*/g, "");

/** A card, chip, option or segment: French unless it starts with a tilde. */
export const isGerman = (text: string): boolean => text.startsWith("~");
export const bare = (text: string): string => text.replace(/^~/, "");
export const langOf = (text: string): string =>
	isGerman(text) ? "" : ' lang="fr"';

/** The part a card is about may stand between double asterisks. */
export const word = (text: string): string =>
	joined(bare(text)).replace(/\*\*([^*]+)\*\*/g, "<u>$1</u>");

/** Long German words get a soft hyphen so 320 px screens never break mid-syllable. */
const BREAKS: [RegExp, string][] = [
	[/Wegbeschreibung/g, "Weg\u00adbe\u00adschrei\u00adbung"],
	[/Demonstrativbegleiter/g, "De\u00admons\u00adtra\u00adtiv\u00adbe\u00adglei\u00adter"],
	[/Possessivbegleiter/g, "Pos\u00adses\u00adsiv\u00adbe\u00adglei\u00adter"],
	[/Objektpronomen/g, "Ob\u00adjekt\u00adpro\u00adno\u00admen"],
	[/Subjektpronomen/g, "Sub\u00adjekt\u00adpro\u00adno\u00admen"],
	[/Veranstaltungsplakat/g, "Ver\u00adan\u00adstal\u00adtungs\u00adpla\u00adkat"],
	[/Sehenswürdigkeiten/g, "Se\u00adhens\u00adwür\u00addig\u00adkei\u00adten"],
	[/Geburtstagseinladung/g, "Ge\u00adburts\u00adtags\u00adein\u00adla\u00addung"],
	[/Wiederholungsfragen/g, "Wie\u00adder\u00adho\u00adlungs\u00adfra\u00adgen"],
	[/Verkehrsmittel/g, "Ver\u00adkehrs\u00admit\u00adtel"],
	[/Sprachmittlung/g, "Sprach\u00admitt\u00adlung"],
	[/Verabschiedung/g, "Ver\u00adab\u00adschie\u00addung"],
	[/Einkaufsliste/g, "Ein\u00adkaufs\u00adlis\u00adte"],
	[/Sonderzeichen/g, "Son\u00adder\u00adzei\u00adchen"],
	[/Klassenzimmer/g, "Klas\u00adsen\u00adzim\u00admer"],
	[/Bildbeschreibung/g, "Bild\u00adbe\u00adschrei\u00adbung"],
	[/Rechtschreibung/g, "Recht\u00adschrei\u00adbung"],
	[/Entscheidungsfrage/g, "Ent\u00adschei\u00addungs\u00adfra\u00adge"],
	[/Intonationsfrage/g, "In\u00adto\u00adna\u00adtions\u00adfra\u00adge"],
	[/Inversionsfrage/g, "In\u00adver\u00adsions\u00adfra\u00adge"],
	[/Höflichkeitsform/g, "Höf\u00adlich\u00adkeits\u00adform"],
	[/Orientierungspunkt/g, "Ori\u00aden\u00adtie\u00adrungs\u00adpunkt"],
	[/Zusammengezogen/g, "Zu\u00adsam\u00admen\u00adge\u00adzo\u00adgen"],
	[/zusammengezogen/g, "zu\u00adsam\u00admen\u00adge\u00adzo\u00adgen"],
	[/Fremdsprache/g, "Fremd\u00adspra\u00adche"],
	[/Anweisungen/g, "An\u00adwei\u00adsun\u00adgen"],
	[/Mengenangaben/g, "Men\u00adgen\u00adan\u00adga\u00adben"],
	[/Mengenangabe/g, "Men\u00adgen\u00adan\u00adga\u00adbe"],
	[/Sprechblasen/g, "Sprech\u00adbla\u00adsen"],
	[/Sprechblase/g, "Sprech\u00adbla\u00adse"],
	[/Postkarten-Album/g, "Post\u00adkar\u00adten-Al\u00adbum"],
	[/Vokabelheft/g, "Vo\u00adka\u00adbel\u00adheft"],
	[/Begrüßungen/g, "Be\u00adgrü\u00adßun\u00adgen"],
	[/Reihenfolge/g, "Rei\u00adhen\u00adfol\u00adge"],
	[/Satzstellung/g, "Satz\u00adstel\u00adlung"],
	[/Verneinungen/g, "Ver\u00adnei\u00adnun\u00adgen"],
	[/Verneinung/g, "Ver\u00adnei\u00adnung"],
	[/Verbindung/g, "Ver\u00adbin\u00addung"],
	[/Schreibweise/g, "Schreib\u00adwei\u00adse"],
	[/Einzelheiten/g, "Ein\u00adzel\u00adhei\u00adten"],
	[/Möglichkeit/g, "Mög\u00adlich\u00adkeit"],
	[/Unterschiede/g, "Un\u00adter\u00adschie\u00adde"],
	[/Unterschied/g, "Un\u00adter\u00adschied"],
	[/Wiederholung/g, "Wie\u00adder\u00adho\u00adlung"],
	[/Gegenwart/g, "Ge\u00adgen\u00adwart"],
	[/Zukunftspläne/g, "Zu\u00adkunfts\u00adplä\u00adne"],
	[/Ausgangspunkt/g, "Aus\u00adgangs\u00adpunkt"],
	[/Nachrichten/g, "Nach\u00adrich\u00adten"],
	[/Kurznachricht/g, "Kurz\u00adnach\u00adricht"],
	[/Verbendungen/g, "Verb\u00aden\u00addun\u00adgen"],
	[/Verbendung/g, "Verb\u00aden\u00addung"],
	[/Aufforderung/g, "Auf\u00adfor\u00adde\u00adrung"],
	[/Satzanfänge/g, "Satz\u00adan\u00adfän\u00adge"],
	[/Alltagsprodukte/g, "All\u00adtags\u00adpro\u00adduk\u00adte"],
];

export const narrow = (text: string): string => {
	let out = rich(text);
	for (const [pattern, soft] of BREAKS) out = out.replace(pattern, soft);
	return out;
};

/** A lesson title in which "-s" never breaks across two lines. */
export const title = (text: string): string =>
	joined(text).replace(
		/(^|[\s(])(-\w+)/g,
		'$1<span class="whole">$2</span>',
	);

/** One tappable place in a text; a tiny word gets a wider button. */
export const segmentClass = (text: string, marked = false): string =>
	`segment${bare(text).trim().length < 3 ? " tiny" : ""}${marked ? " marked" : ""}`;

/** A speaker button. It is shown only when a local French voice exists. */
export const hear = (text: string): string =>
	`<button type="button" class="hear" data-hear="${esc(plain(bare(text)))}" aria-label="Anhören"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4.5V4.5L7 9Z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
