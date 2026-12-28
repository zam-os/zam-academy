// Reading single English sentences aloud with a voice that is installed on
// the device. Without such a voice the speaker buttons stay hidden, and
// nothing is ever sent to a speech service.
import { readLocalScript, waitForLocalEnglishVoice } from "../listening";

let session: AbortController | undefined;

export function stopVoice(): void {
	session?.abort();
	session = undefined;
	for (const button of document.querySelectorAll(".hear.speaking"))
		button.classList.remove("speaking");
}
const available = (): boolean =>
	typeof window !== "undefined" &&
	"speechSynthesis" in window &&
	"SpeechSynthesisUtterance" in window;

/** Shows the speaker buttons once a local English voice is known. */
export async function offerVoice(): Promise<void> {
	if (!available()) return;
	const voice = await waitForLocalEnglishVoice(
		window.speechSynthesis,
		new AbortController().signal,
		6000,
	);
	if (voice) document.documentElement.dataset.voice = "local";
}

export async function readAloud(
	text: string,
	button?: Element | null,
): Promise<void> {
	const again = button?.classList.contains("speaking");
	stopVoice();
	if (again || !available()) return;
	const request = new AbortController();
	session = request;
	button?.classList.add("speaking");
	const done = () => button?.classList.remove("speaking");
	const voice = await waitForLocalEnglishVoice(
		window.speechSynthesis,
		request.signal,
	);
	if (request.signal.aborted) return;
	if (!voice) {
		done();
		return;
	}
	readLocalScript(
		window.speechSynthesis,
		(part) => new SpeechSynthesisUtterance(part),
		text,
		voice,
		request.signal,
		{ complete: done, failed: done },
	);
}
/** One listener for all speaker buttons inside the page. */
export function bindVoice(root: HTMLElement): void {
	root.addEventListener("click", (event) => {
		const button = (event.target as Element | null)?.closest?.<HTMLElement>(
			"[data-hear]",
		);
		if (button) void readAloud(button.dataset.hear ?? "", button);
	});
}
