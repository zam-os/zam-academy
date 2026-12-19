import type { StageIconId } from "./types";

/**
 * Inline SVG icons for the six stages and hero banner.
 * Uses currentColor and theme CSS variables so light and dark modes stay crisp
 * without any external font or network requests.
 */
export function stageIconSvg(id: StageIconId): string {
	const paths: Record<StageIconId, string> = {
		politik:
			'<path d="M3.5 9.5 12 4.5l8.5 5M5.5 9.5v8.5M9.8 9.5v8.5M14.2 9.5v8.5M18.5 9.5v8.5M3.5 18h17M2.5 20.5h19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
		mythos:
			'<path d="M7.5 19.5c-2.8-2.3-4-5.7-3-9.2 1.8.8 3.2 2 4 3.6M16.5 19.5c2.8-2.3 4-5.7 3-9.2-1.8.8-3.2 2-4 3.6M9 7.5c1-2.2 2-3.5 3-4 1 .5 2 1.8 3 4M8.5 19.5h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="11.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
		denken:
			'<path d="M5 14.5h11a3 3 0 0 1 3 3H7.5A3.5 3.5 0 0 1 4 14v-1.5h1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 14.5h2.5a2 2 0 0 1 2 2M12 5.5c1.5 1.8 1.8 3.3.8 4.6-.8 1-2.4.6-2.4-.8 0-1.3.7-2.6 1.6-3.8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
		woerter:
			'<path d="M4 6.5C4 5.7 4.7 5 5.5 5H11c1 0 1 1 1 2v12c0-1-1-1.5-2-1.5H5.5c-.8 0-1.5-.7-1.5-1.5V6.5Zm16 0c0-.8-.7-1.5-1.5-1.5H13c-1 0-1 1-1 2v12c0-1 1-1.5 2-1.5h4.5c.8 0 1.5-.7 1.5-1.5V6.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
		satz:
			'<rect x="8.5" y="3.5" width="7" height="4" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5v3.5m0 0H5.5v3m6.5-3h6.5v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="3" y="14" width="5" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="9.5" y="14" width="5" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="16" y="14" width="5" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/>',
		methode:
			'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8.8 12.2 2.2 2.3 4.4-4.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
	};
	return `<svg class="stage-svg" data-stage-icon="${id}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">${paths[id]}</svg>`;
}

export function heroBannerSvg(): string {
	return `<svg class="hero-banner-svg" viewBox="0 0 380 128" role="img" aria-label="Aufbau von Latein 11: Politik in Krisenzeiten, Mythos und Verwandlung sowie Philosophie auf der Basis von Wortschatz, Satzlehre und Methodik">
		<rect x="6" y="6" width="368" height="116" rx="14" class="banner-bg"/>
		<polygon points="34,42 190,14 346,42" class="banner-pediment"/>
		<text x="190" y="35" text-anchor="middle" class="banner-motto">L11 · LINGUA LATINA</text>
		<rect x="34" y="42" width="312" height="6" rx="2" class="banner-beam"/>
		<g class="banner-pillars">
			<rect x="44" y="51" width="90" height="36" rx="6"/>
			<rect x="145" y="51" width="90" height="36" rx="6"/>
			<rect x="246" y="51" width="90" height="36" rx="6"/>
		</g>
		<text x="89" y="67" text-anchor="middle" class="banner-label">Politik</text>
		<text x="89" y="80" text-anchor="middle" class="banner-sub">Sallust · Cicero</text>
		<text x="190" y="67" text-anchor="middle" class="banner-label">Mythos</text>
		<text x="190" y="80" text-anchor="middle" class="banner-sub">Ovid · Hexameter</text>
		<text x="291" y="67" text-anchor="middle" class="banner-label">Denken</text>
		<text x="291" y="80" text-anchor="middle" class="banner-sub">Cicero · Erasmus</text>
		<rect x="30" y="92" width="320" height="20" rx="5" class="banner-base"/>
		<text x="190" y="106" text-anchor="middle" class="banner-base-label">Wortschatz · Satzlehre · Methodik &amp; Wissenschaftswoche</text>
	</svg>`;
}
