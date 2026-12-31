import { drawing, repeat, text } from "./art";

type Frame = "viereck" | "dreieck";
const span = 204;
const folds = 4;
const halfPitch = 10;
const height = 13;
const ink = "#243f52";

// Oblique projection. Only the width coordinate changes the fold height.
// Each ridge runs the whole span from the near book to the far book.
function point(along: number, across: number, up = 0) {
	return `${36 + along + across},${(74 - along * 0.19 + across * 0.4 - up).toFixed(2)}`;
}

function book(start: number) {
	return `<g transform="translate(${point(start, -10)})" stroke-width="1.5" fill="#5678ac">
		<path d="M-2 38l100 40 41-6-100-40Z" fill="#62411c" opacity=".14" stroke="none"/>
		<path d="M0 0l34-6.46 100 40-34 6.46Z"/>
		<path d="M0 0l100 40v36L0 36Z" fill="#fff3cd"/>
		<path d="M0 0l100 40v4L0 4ZM0 32l100 40v4L0 36Z"/>
		<path d="M5 14l76 30.4M22 28.8l72 28.8" stroke="#d3ae7b" stroke-width="1.3"/>
		<path d="M100 40l34-6.46v36L100 76Z"/>
		<path d="M105 44v26m23-30.37v26" stroke="#ffdf91" stroke-width="2.5"/>
	</g>`;
}

function profileLine(path: string) {
	return `<path d="${path}" stroke="${ink}" stroke-width="4.6"/>
		<path d="${path}" stroke="#ffbe47" stroke-width="2.4"/>`;
}

function foldedSheet() {
	const edge = (along: number, i: number) => point(along, i * halfPitch, i % 2 ? height : 0);
	const facets = repeat(
		2 * folds,
		(i) =>
			`<polygon points="${edge(0, i)} ${edge(span, i)} ${edge(span, i + 1)} ${edge(0, i + 1)}"
			fill="${i % 2 ? "#87daca" : "#329889"}" stroke="#145967" stroke-width="1.6"/>`,
	);
	const end = repeat(2 * folds + 1, (i) => `${edge(0, i)} `);
	return facets + profileLine(`M${end}`);
}

const sag = 26;
function flatSheet() {
	// Keep the paper flat on the books and under the block.
	const side = (across: number, reverse: boolean) => {
		const p = (along: number, down = 0) => point(reverse ? span - along : along, across, -down);
		return `L${p(22)} C${p(47, 18)} ${p(62, sag)} ${p(85, sag)}
			L${p(119, sag)} C${p(142, sag)} ${p(157, 18)} ${p(182)} L${p(span)}`;
	};
	return (
		`<path d="M${point(0, -9)} ${side(-9, false)} L${point(span, 89)} ${side(89, true)}Z"
		fill="#a2e3d6" stroke="#145967" stroke-width="2"/>` + profileLine(`M${point(0, -9)}L${point(0, 89)}`)
	);
}

function block(bottom: number) {
	return `<g transform="translate(${point(85, 21, bottom)})" stroke-width="1.8">
		<path d="M0 0l38 15.2 34-6.46 4 3-35 7Z" stroke="none" fill="#153e4c" opacity=".24"/>
		<path d="M0 0v-26l38 15.2v26Z" fill="#ff8750"/>
		<path d="M0-26l34-6.46 38 15.2-34 6.46Z" fill="#ffcf77"/>
		<path d="M38-10.8l34-6.46v26l-34 6.46Z" fill="#c95338"/>
		<path transform="translate(19 -5.4) skewY(21.8)" d="M0-9l2.7 5.7 6.3.8-4.6 4.4 1.1 6.3L0 5.2l-5.5 3 1.1-6.3L-9-2.5l6.3-.8Z" fill="#fff6cd" stroke="none"/>
	</g>`;
}

function railing(frame: Frame) {
	return `<g transform="translate(${point(10, 0)}) matrix(1 -.19 0 1 0 0)" stroke="#464889" stroke-width="3.5">
		<path d="M0 0v-32h184V0M0-8h184M46-8v-24m46 24v-24m46 24v-24"/>
		${frame === "dreieck" ? '<path d="M0-8l46-24 46 24 46-24 46 24" stroke="#bb482b"/>' : ""}
	</g>`;
}

export function paperBridge(folded: boolean, frame?: Frame) {
	const end = folded ? "M255 151" + repeat(folds, () => "l10-17 10 17") : "M245 142h98";
	const target = folded ? point(48, halfPitch, height) : point(18, 44);
	const description = folded
		? "Die vier oberen Faltkanten laufen von Buch zu Buch. Am kurzen Ende siehst du ein Zickzack. Der Bauklotz liegt auf den Falten."
		: "Ein flaches Blatt liegt auf zwei Büchern. Unter dem Bauklotz hängt es in der Mitte durch.";
	const side =
		frame === "dreieck"
			? " Diagonalstreben bilden Dreiecke."
			: frame
				? " Das Geländer hat offene Vierecke."
				: "";
	return drawing(
		`<g stroke="${ink}">
			${book(span - 22)}${book(-12)}
			${frame ? railing(frame) : ""}
			${folded ? foldedSheet() : flatSheet()}
			${block(folded ? height : -sag)}
			<rect x="162" y="126" width="188" height="32" rx="10" fill="#fffcf3" stroke="#dbbf87" stroke-width="1.4"/>
			${text(206, 147, "Von vorn", 14)}
			${profileLine(end)}
			${
				frame
					? ""
					: `${text(58, 24, folded ? "Längsfalte" : "Flaches Blatt", 14)}
				<path d="M58 31v9L${target}" stroke-width="1.8"/>
				<circle transform="translate(${target})" r="3" fill="#ffbe47" stroke-width="1.5"/>`
			}
		</g>`,
		description + side,
	);
}
