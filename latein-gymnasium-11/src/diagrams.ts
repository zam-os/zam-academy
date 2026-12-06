import { esc } from "./practice";
import type { DiagramNode, Geography, Lesson } from "./types";

function renderVerse(latin: string): string {
	return latin
		.split("‖")
		.map(
			(half) =>
				`<span class="meter-half">${half
					.split("|")
					.map((foot) => `<span class="verse-foot">${esc(foot.trim())}</span>`)
					.join("")}</span>`,
		)
		.join('<span class="verse-break" aria-label="Einschnitt">‖</span>');
}

function renderNode(node: DiagramNode, meter: boolean): string {
	return `<button type="button" class="diagram-node" data-diagram-node="${esc(node.id)}" aria-pressed="false" aria-controls="diagram-detail">
		<span class="node-badge">${esc(node.badge)}</span>
		<strong>${esc(node.label)}</strong>
		${node.latin ? `<span class="node-latin" lang="la">${meter && node.latin.includes("|") ? renderVerse(node.latin) : esc(node.latin)}</span>` : ""}
	</button>`;
}

function splitBadge(badge: string, maxChars = 19): [string, string] {
	const clean = badge.trim();
	if (clean.length <= maxChars) return [clean, ""];
	const mid = clean.indexOf("·");
	if (mid > 0) {
		return [clean.slice(0, mid + 1).trim(), clean.slice(mid + 1).trim()];
	}
	const space = clean.lastIndexOf(" ", maxChars);
	if (space > 4) {
		return [clean.slice(0, space).trim(), clean.slice(space + 1).trim()];
	}
	return [clean.slice(0, maxChars - 1) + "…", ""];
}

function svgTextLines(
	x: number,
	y: number,
	text: string,
	cls: string,
	maxChars = 19,
	anchor: "middle" | "start" = "middle",
): string {
	const [line1, line2] = splitBadge(text, maxChars);
	if (!line2) {
		return `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${esc(line1)}</text>`;
	}
	return `<text x="${x}" y="${y - 6}" text-anchor="${anchor}" class="${cls}">${esc(line1)}<tspan x="${x}" dy="14">${esc(line2)}</tspan></text>`;
}

function mapGeographySvg(geo: Geography): string {
	const land: Record<Geography["shape"], string> = {
		italia:
			'<path class="svg-map-land" d="M120,24 L250,18 L345,30 L328,54 L270,58 L315,105 L368,142 L348,166 L310,145 L286,162 L272,150 L278,125 L235,96 L195,72 L152,62 L112,48 Z M245,168 L280,164 L272,184 L240,178 Z"/>',
		mittelmeer:
			'<path class="svg-map-land" d="M88,26 L160,22 L195,52 L175,92 L145,86 L120,60 Z M265,24 L375,20 L405,65 L365,100 L315,96 L282,76 Z M460,28 L570,32 L575,95 L485,92 L450,65 Z M310,146 L425,144 L420,162 L314,164 Z"/>',
		griechenland:
			'<path class="svg-map-land" d="M110,26 L220,22 L275,48 L242,78 L282,92 L255,116 L216,108 L205,142 L166,138 L156,102 L120,76 Z M435,28 L565,24 L575,128 L465,134 L445,86 Z M295,148 L395,146 L390,164 L300,164 Z"/>',
	};
	const pins: Record<Geography["shape"], [[number, number], [number, number], [number, number]]> = {
		italia: [
			[248, 86],
			[205, 52],
			[318, 128],
		],
		mittelmeer: [
			[365, 152],
			[440, 118],
			[148, 62],
		],
		griechenland: [
			[505, 82],
			[242, 92],
			[128, 52],
		],
	};
	return `${land[geo.shape]}
		<polyline class="svg-map-route" points="${pins[geo.shape].map(([x, y]) => `${x},${y}`).join(" ")}" fill="none"/>`;
}

function renderDiagramSvg(lesson: Lesson): string {
	const { kind, parts, geography } = lesson.diagram;
	const [p1, p2, p3] = parts;

	if (kind === "timeline") {
		const xs = [115, 320, 525];
		return `<svg class="diagram-svg" viewBox="0 0 640 156" data-kind="timeline" data-active="" aria-hidden="true">
			<line x1="48" y1="80" x2="582" y2="80" class="svg-axis"/>
			<polygon points="582,74 596,80 582,86" class="svg-arrow-head"/>
			${parts
				.map(
					(p, i) => `<g class="svg-part" data-svg-part="${esc(p.id)}" data-active="false">
				<rect x="${xs[i] - 88}" y="16" width="176" height="44" rx="10" class="svg-node-box"/>
				${svgTextLines(xs[i], 42, p.badge, "svg-badge", 20)}
				<line x1="${xs[i]}" y1="60" x2="${xs[i]}" y2="80" class="svg-stem"/>
				<circle cx="${xs[i]}" cy="80" r="13" class="svg-pin"/>
				<text x="${xs[i]}" y="84" text-anchor="middle" class="svg-pin-num">${i + 1}</text>
				${svgTextLines(xs[i], 116, p.label, "svg-label", 22)}
			</g>`,
				)
				.join("")}
		</svg>`;
	}

	if (kind === "comparison") {
		return `<svg class="diagram-svg" viewBox="0 0 640 164" data-kind="comparison" data-active="" aria-hidden="true">
			<line x1="252" y1="54" x2="388" y2="54" class="svg-axis"/>
			<polygon points="320,60 308,78 332,78" class="svg-fulcrum"/>
			<text x="320" y="45" text-anchor="middle" class="svg-versus">vs.</text>
			<g class="svg-part" data-svg-part="${esc(p1.id)}" data-active="false">
				<rect x="20" y="16" width="232" height="76" rx="12" class="svg-node-box"/>
				<circle cx="42" cy="36" r="11" class="svg-pin"/><text x="42" y="40" text-anchor="middle" class="svg-pin-num">1</text>
				${svgTextLines(144, 42, p1.badge, "svg-badge", 20)}
				${svgTextLines(136, 72, p1.label, "svg-label", 26)}
			</g>
			<g class="svg-part" data-svg-part="${esc(p2.id)}" data-active="false">
				<rect x="388" y="16" width="232" height="76" rx="12" class="svg-node-box"/>
				<circle cx="410" cy="36" r="11" class="svg-pin"/><text x="410" y="40" text-anchor="middle" class="svg-pin-num">2</text>
				${svgTextLines(512, 42, p2.badge, "svg-badge", 20)}
				${svgTextLines(504, 72, p2.label, "svg-label", 26)}
			</g>
			<g class="svg-part" data-svg-part="${esc(p3.id)}" data-active="false">
				<rect x="110" y="102" width="420" height="50" rx="12" class="svg-node-box"/>
				<circle cx="136" cy="127" r="11" class="svg-pin"/><text x="136" y="131" text-anchor="middle" class="svg-pin-num">3</text>
				${svgTextLines(332, 121, p3.badge, "svg-badge", 34)}
				${svgTextLines(332, 141, p3.label, "svg-label", 44)}
			</g>
		</svg>`;
	}

	if (kind === "map" && geography) {
		const coords: Record<
			Geography["shape"],
			{ pin: [number, number]; tag: [number, number] }[]
		> = {
			italia: [
				{ pin: [238, 92], tag: [144, 92] },
				{ pin: [266, 152], tag: [356, 134] },
				{ pin: [316, 62], tag: [432, 62] },
			],
			mittelmeer: [
				{ pin: [358, 152], tag: [224, 126] },
				{ pin: [448, 114], tag: [534, 102] },
				{ pin: [154, 62], tag: [258, 48] },
			],
			griechenland: [
				{ pin: [512, 82], tag: [418, 46] },
				{ pin: [236, 96], tag: [348, 96] },
				{ pin: [136, 54], tag: [220, 44] },
			],
		};
		const pts = coords[geography.shape];
		return `<svg class="diagram-svg" viewBox="0 0 640 198" data-kind="map" data-active="" aria-hidden="true">
			<rect x="10" y="10" width="620" height="178" rx="14" class="svg-map-sea"/>
			${mapGeographySvg(geography)}
			<g class="svg-compass">
				<circle cx="42" cy="40" r="17" class="svg-compass-ring"/>
				<text x="42" y="44" text-anchor="middle" class="svg-compass-label">↑ N</text>
			</g>
			<text x="26" y="176" class="svg-map-water">${esc(geography.water)}</text>
			<rect x="412" y="152" width="206" height="28" rx="7" class="svg-map-region-box"/>
			<text x="515" y="170" text-anchor="middle" class="svg-map-region">${esc(geography.region)}</text>
			${parts
				.map((p, i) => {
					const [cx, cy] = pts[i].pin;
					const [tx, ty] = pts[i].tag;
					return `<g class="svg-part" data-svg-part="${esc(p.id)}" data-active="false">
						<line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" class="svg-stem"/>
						<circle cx="${cx}" cy="${cy}" r="14" class="svg-pin"/>
						<text x="${cx}" y="${cy + 4}" text-anchor="middle" class="svg-pin-num">${i + 1}</text>
						<rect x="${tx - 66}" y="${ty - 11}" width="132" height="22" rx="6" class="svg-map-tag"/>
						<text x="${tx}" y="${ty + 4}" text-anchor="middle" class="svg-badge">${esc(splitBadge(p.badge, 18)[0])}</text>
					</g>`;
				})
				.join("")}
		</svg>`;
	}

	if (kind === "meter") {
		const feet = [
			{ num: "1", sym: "— ◡ ◡ / — —", sub: "", accent: false },
			{ num: "2", sym: "— ◡ ◡ / — —", sub: "", accent: false },
			{ num: "3", sym: "— ◡ ◡ / — —", sub: "", accent: false },
			{ num: "4", sym: "— ◡ ◡ / — —", sub: "", accent: false },
			{ num: "5", sym: "— ◡ ◡", sub: "Daktylus", accent: true },
			{ num: "6", sym: "— ×", sub: "", accent: false },
		];
		return `<svg class="diagram-svg" viewBox="0 0 640 184" data-kind="meter" data-active="" aria-hidden="true">
			<text x="22" y="24" class="svg-label">Daktylischer Hexameter · 6 Versfüße und Hauptzäsur (Penthemimeres ‖)</text>
			${feet
				.map((f, i) => {
					const x = 20 + i * 101;
					return `<rect x="${x}" y="34" width="93" height="58" rx="8" class="${f.accent ? "svg-meter-fifth" : "svg-node-box"}"/>
						<text x="${x + 46}" y="52" text-anchor="middle" class="svg-badge">${f.num}. Fuß</text>
						<text x="${x + 46}" y="69" text-anchor="middle" class="svg-meter-sym">${f.sym}</text>
						${f.sub ? `<text x="${x + 46}" y="84" text-anchor="middle" class="svg-badge">${f.sub}</text>` : ""}`;
				})
				.join("")}
			<line x1="256" y1="74" x2="256" y2="99" class="svg-caesura"/>
			<text x="256" y="113" text-anchor="middle" class="svg-versus">‖ Penthemimeres (nach 2½ Füßen)</text>
			${parts
				.map((p, i) => {
					const x = 20 + i * 204;
					return `<g class="svg-part" data-svg-part="${esc(p.id)}" data-active="false">
						<rect x="${x}" y="124" width="192" height="46" rx="10" class="svg-node-box"/>
						<circle cx="${x + 20}" cy="147" r="10" class="svg-pin"/><text x="${x + 20}" y="151" text-anchor="middle" class="svg-pin-num">${i + 1}</text>
						${svgTextLines(x + 110, 144, p.badge, "svg-badge", 18)}
					</g>`;
				})
				.join("")}
		</svg>`;
	}

	if (kind === "syntax") {
		const indents = [20, 68, 116];
		return `<svg class="diagram-svg" viewBox="0 0 640 176" data-kind="syntax" data-active="" aria-hidden="true">
			${parts
				.map((p, i) => {
					const x = indents[i];
					const y = 14 + i * 54;
					const w = 620 - x;
					const connector =
						i > 0
							? `<path d="M${indents[i - 1] + 18},${y - 12} V${y + 21} H${x}" fill="none" class="svg-axis"/>`
							: "";
					return `${connector}<g class="svg-part" data-svg-part="${esc(p.id)}" data-active="false">
						<rect x="${x}" y="${y}" width="${w}" height="42" rx="10" class="svg-node-box"/>
						<circle cx="${x + 22}" cy="${y + 21}" r="11" class="svg-pin"/><text x="${x + 22}" y="${y + 25}" text-anchor="middle" class="svg-pin-num">${i + 1}</text>
						<text x="${x + 44}" y="${y + 18}" class="svg-badge">${esc(p.badge)}</text>
						<text x="${x + 44}" y="${y + 34}" class="svg-label">${esc(splitBadge(p.label, 56)[0])}</text>
					</g>`;
				})
				.join("")}
		</svg>`;
	}

	// Default: "sequence" or "flow"
	const isFlow = kind === "flow";
	const xs = [20, 232, 444];
	const arrows = isFlow
		? `<path d="M196,60 Q214,34 228,58" fill="none" class="svg-axis"/><polygon points="224,52 232,61 220,62" class="svg-arrow-head"/>
		   <path d="M408,60 Q426,34 440,58" fill="none" class="svg-axis"/><polygon points="436,52 444,61 432,62" class="svg-arrow-head"/>`
		: `<line x1="196" y1="68" x2="224" y2="68" class="svg-axis"/><polygon points="221,62 232,68 221,74" class="svg-arrow-head"/>
		   <line x1="408" y1="68" x2="436" y2="68" class="svg-axis"/><polygon points="433,62 444,68 433,74" class="svg-arrow-head"/>`;

	return `<svg class="diagram-svg" viewBox="0 0 640 144" data-kind="${kind}" data-active="" aria-hidden="true">
		${arrows}
		${parts
			.map(
				(p, i) => `<g class="svg-part" data-svg-part="${esc(p.id)}" data-active="false">
			<rect x="${xs[i]}" y="18" width="176" height="106" rx="12" class="svg-node-box"/>
			<circle cx="${xs[i] + 22}" cy="40" r="11" class="svg-pin"/><text x="${xs[i] + 22}" y="44" text-anchor="middle" class="svg-pin-num">${i + 1}</text>
			${svgTextLines(xs[i] + 102, 42, p.badge, "svg-badge", 17)}
			${svgTextLines(xs[i] + 88, 88, p.label, "svg-label", 22)}
		</g>`,
			)
			.join("")}
	</svg>`;
}

export function renderDiagram(lesson: Lesson): string {
	const { kind, title, caption, parts, geography } = lesson.diagram;
	const meter = kind === "meter";
	return `<figure class="diagram-card" aria-labelledby="diagram-title">
		<h3 id="diagram-title">${esc(title)}</h3>
		<figcaption class="diagram-caption">${esc(caption)}</figcaption>
		<div class="diagram-svg-wrap">${renderDiagramSvg(lesson)}</div>
		${kind === "map" && geography ? `<div class="map-meta"><span class="map-north">↑ N</span><span class="map-ocean">${esc(geography.water)}</span><span class="map-province">${esc(geography.region)}</span></div>` : ""}
		<div class="diagram-layout" data-kind="${kind}"${kind === "map" && geography ? ` data-map="${geography.shape}"` : ""}>
		${parts.map((node) => renderNode(node, meter)).join("")}
		</div>
		<div class="diagram-detail" id="diagram-detail" role="status">Wähle einen Baustein im Schaubild.</div>
	</figure>`;
}

export function bindDiagram(lesson: Lesson, container: HTMLElement): void {
	const buttons = container.querySelectorAll<HTMLButtonElement>("[data-diagram-node]");
	const svgParts = container.querySelectorAll<SVGGElement>("[data-svg-part]");
	const svg = container.querySelector<SVGElement>(".diagram-svg");
	const detail = container.querySelector<HTMLElement>("#diagram-detail");
	if (!detail) return;
	for (const button of buttons) {
		button.addEventListener("click", () => {
			const id = button.dataset.diagramNode;
			const node = lesson.diagram.parts.find((part) => part.id === id);
			if (!node) return;
			for (const other of buttons) {
				other.setAttribute("aria-pressed", String(other === button));
			}
			for (const part of svgParts) {
				part.setAttribute("data-active", String(part.dataset.svgPart === id));
			}
			if (svg && id) svg.setAttribute("data-active", id);
			detail.textContent = node.detail;
		});
	}
}
