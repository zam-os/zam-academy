// French numbers, times and dates, as pure functions behind the sliders.

const UNTIL_SIXTEEN = [
	"zéro",
	"un",
	"deux",
	"trois",
	"quatre",
	"cinq",
	"six",
	"sept",
	"huit",
	"neuf",
	"dix",
	"onze",
	"douze",
	"treize",
	"quatorze",
	"quinze",
	"seize",
];
const TENS = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"];

/** 0 to 100 in the traditional spelling, as it is counted in France. */
export function numberWord(value: number): string {
	const n = Math.max(0, Math.min(100, Math.round(value)));
	if (n <= 16) return UNTIL_SIXTEEN[n];
	if (n < 20) return `dix-${UNTIL_SIXTEEN[n - 10]}`;
	if (n === 100) return "cent";
	if (n === 80) return "quatre-vingts";
	if (n > 80) return `quatre-vingt-${numberWord(n - 80)}`;
	const ten = n >= 60 ? 6 : Math.floor(n / 10);
	const rest = n - ten * 10;
	if (!rest) return TENS[ten];
	return rest === 1 || rest === 11
		? `${TENS[ten]} et ${numberWord(rest)}`
		: `${TENS[ten]}-${numberWord(rest)}`;
}

/** The building blocks of a number: 71 is 60 + 11, 81 is 4 · 20 + 1. */
export function numberParts(value: number): number[] {
	const n = Math.max(0, Math.min(100, Math.round(value)));
	if (n === 100) return [100];
	if (n >= 80) return [20, 20, 20, 20, ...(n > 80 ? [n - 80] : [])];
	if (n >= 70) return [60, n - 60];
	if (n >= 20 && n % 10) return [Math.floor(n / 10) * 10, n % 10];
	return [n];
}

const hourWord = (hour: number): string => {
	if (hour === 0) return "minuit";
	if (hour === 12) return "midi";
	const word = numberWord(hour).replace(/un$/, "une");
	return `${word} ${hour === 1 ? "heure" : "heures"}`;
};
const quarter = (minute: number): number =>
	[0, 15, 30, 45].includes(minute) ? minute : 0;

/** As on a timetable: 15:30 is "quinze heures trente". */
export function clockLabel(hour: number, minute: number): string {
	const h = Math.max(0, Math.min(23, Math.round(hour)));
	const m = quarter(minute);
	return `${hourWord(h)}${m ? ` ${m === 45 ? "quarante-cinq" : numberWord(m)}` : ""}`;
}

/** As in a talk: 15:30 is "trois heures et demie". */
export function spokenTime(hour: number, minute: number): string {
	const h = Math.max(0, Math.min(23, Math.round(hour)));
	const m = quarter(minute);
	const name = (value: number): string => {
		const day = value % 24;
		return hourWord(day > 12 ? day - 12 : day);
	};
	if (m === 45) return `${name(h + 1)} moins le quart`;
	if (m === 15) return `${name(h)} et quart`;
	if (m === 30) return `${name(h)} et ${h % 12 ? "demie" : "demi"}`;
	return name(h);
}

export const MONTHS = [
	"janvier",
	"février",
	"mars",
	"avril",
	"mai",
	"juin",
	"juillet",
	"août",
	"septembre",
	"octobre",
	"novembre",
	"décembre",
];
const DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** "le 1er juin", or nothing for a day that no calendar has. */
export const dateLabel = (day: number, month: number): string =>
	day >= 1 && day <= DAYS[month]
		? `le ${day === 1 ? "1er" : day} ${MONTHS[month]}`
		: "";
