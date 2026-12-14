/**
 * Reads the official LehrplanPLUS page for Englisch 12 at the Berufsoberschule.
 *
 * The page nests its Lernbereiche as <h2>, the sections 1.1 and 1.2 as <h3>
 * and the sub-groups (Hör- und Hörsehverstehen, Wortschatz, …) as <h4>. Every
 * competence block is a <div class="thema_absch"> whose heading says whether
 * it holds competence expectations or the topic list. Advisory <dialog>
 * elements inside a list item are not part of the expectation.
 */
const BLOCK = /<div class="thema_absch[^"]*"\s*>([\s\S]*?)<\/div>/gi;
const HEADER = /<div class="header" id="\d+">\s*<h([234])>([\s\S]*?)<\/h\1>/gi;
const ENTITIES = {
	nbsp: " ",
	amp: "&",
	quot: '"',
	apos: "'",
	lt: "<",
	gt: ">",
	ndash: "–",
	mdash: "—",
	hellip: "…",
	laquo: "«",
	raquo: "»",
	shy: "\u00ad",
};

/** Plain text of a fragment, whitespace normalised. */
export function cleanText(fragment) {
	return fragment
		.replace(/<[^>]+>/g, " ")
		.replace(/&#(x[\da-f]+|\d+);/gi, (_, code) =>
			String.fromCodePoint(
				code[0].toLowerCase() === "x" ? parseInt(code.slice(1), 16) : Number(code),
			),
		)
		.replace(/&([a-z]+);/gi, (entity, name) => ENTITIES[name] ?? entity)
		.replace(/\s+/g, " ")
		.trim();
}

/** The advisory overlays of the page, which repeat headings and buttons. */
export function stripAdvisories(html) {
	return html.replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
}

/**
 * Areas, competence expectations and the topic list, in source order.
 * `position` counts inside a section, so the ids stay stable and unique.
 */
export function extractCurriculum(html) {
	const source = stripAdvisories(html);
	const marks = [];
	for (const match of source.matchAll(HEADER)) {
		const spans = [...match[2].matchAll(/<span[^>]*>([\s\S]*?)<\/span>/g)].map((entry) =>
			cleanText(entry[1]),
		);
		marks.push({ at: match.index, level: Number(match[1]), spans });
	}
	for (const match of source.matchAll(BLOCK)) {
		marks.push({ at: match.index, level: 0, block: match[1] });
	}
	marks.sort((left, right) => left.at - right.at);

	const areas = [];
	const expectations = [];
	const topics = [];
	const positions = new Map();
	let area = null;
	let section = null;
	let group = null;
	for (const mark of marks) {
		if (mark.level === 0) {
			const heading = cleanText(
				mark.block.match(/<h[345][^>]*>([\s\S]*?)<\/h[345]>/i)?.[1] ?? "",
			);
			const items = [...mark.block.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(
				(entry) => cleanText(entry[1]),
			);
			if (/^Inhalte zu den Kompetenzen/.test(heading)) {
				topics.push(...items);
				continue;
			}
			if (!/^Kompetenzerwartungen/.test(heading) || !section) continue;
			for (const competence of items) {
				const position = (positions.get(section) ?? 0) + 1;
				positions.set(section, position);
				expectations.push({
					id: `${section}.${position}`,
					lb: area.lb,
					section,
					group,
					position,
					competence,
				});
			}
			continue;
		}
		const [first, second] = mark.spans;
		if (mark.level === 2) {
			area = { lb: Number(first), title: second, hours: null };
			areas.push(area);
			section = first;
			group = null;
		} else if (mark.level === 3) {
			section = first;
			group = null;
		} else {
			group = first ?? null;
		}
	}
	return { areas, expectations, topics };
}
