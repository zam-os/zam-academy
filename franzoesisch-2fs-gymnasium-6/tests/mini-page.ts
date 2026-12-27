// A small page for tests: it parses the HTML the app writes and answers the
// few selectors and events the app uses. It adds no dependency. Real rendering
// is checked separately in a browser (scripts/verify-browser.mjs).

const VOID = new Set(["input", "br", "img", "link", "meta"]);
const decode = (text: string): string =>
	text
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&amp;/g, "&");
const encode = (text: string): string =>
	text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
const box = { left: 0, top: 0, width: 100, height: 40 };

export class PageNode extends EventTarget {
	readonly attributes = new Map<string, string>();
	children: (PageNode | string)[] = [];
	parent: PageNode | null = null;
	checked = false;
	selectionStart: number | null = null;
	selectionEnd: number | null = null;
	readonly style = {
		transform: "",
		left: "",
		top: "",
		pointerEvents: "",
		setProperty: () => {},
	};
	readonly offsetWidth = 100;
	private written: string | null = null;
	constructor(readonly tag: string) {
		super();
	}

	/* ---------- attributes ---------- */
	getAttribute(name: string): string | null {
		return this.attributes.get(name) ?? null;
	}
	hasAttribute(name: string): boolean {
		return this.attributes.has(name);
	}
	setAttribute(name: string, value: string): void {
		this.attributes.set(name, String(value));
	}
	removeAttribute(name: string): void {
		this.attributes.delete(name);
	}
	toggleAttribute(name: string, on: boolean): void {
		if (on) this.attributes.set(name, "");
		else this.attributes.delete(name);
	}
	readonly dataset = new Proxy({} as Record<string, string | undefined>, {
		get: (_, key: string) => this.attributes.get(`data-${key}`),
		set: (_, key: string, value: string) => {
			this.attributes.set(`data-${key}`, value);
			return true;
		},
		deleteProperty: (_, key: string) => {
			this.attributes.delete(`data-${key}`);
			return true;
		},
	});
	get className(): string {
		return this.attributes.get("class") ?? "";
	}
	set className(value: string) {
		this.attributes.set("class", value);
	}
	private get classes(): string[] {
		return this.className.split(/\s+/).filter(Boolean);
	}
	readonly classList = {
		contains: (name: string) => this.classes.includes(name),
		add: (name: string) => this.classList.toggle(name, true),
		remove: (name: string) => this.classList.toggle(name, false),
		replace: (from: string, to: string) => {
			this.classList.remove(from);
			this.classList.add(to);
		},
		toggle: (name: string, on = !this.classes.includes(name)) => {
			const rest = this.classes.filter((c) => c !== name);
			this.className = (on ? [...rest, name] : rest).join(" ");
			return on;
		},
	};
	get disabled(): boolean {
		return this.attributes.has("disabled");
	}
	set disabled(on: boolean) {
		this.toggleAttribute("disabled", on);
	}
	get hidden(): boolean {
		return this.attributes.has("hidden");
	}
	set hidden(on: boolean) {
		this.toggleAttribute("hidden", on);
	}
	get open(): boolean {
		return this.attributes.has("open");
	}
	set open(on: boolean) {
		this.toggleAttribute("open", on);
	}
	get maxLength(): number {
		const raw = this.attributes.get("maxlength");
		return raw === undefined ? -1 : Number(raw);
	}
	get value(): string {
		if (this.written !== null) return this.written;
		if (this.tag === "textarea") return this.textContent;
		if (this.tag === "select")
			return this.querySelector("option[selected]")?.value ?? "";
		return this.attributes.get("value") ?? "";
	}
	set value(value: string) {
		this.written = value;
		this.selectionStart = value.length;
		this.selectionEnd = value.length;
	}
	setRangeText(
		replacement: string,
		start = this.selectionStart ?? this.value.length,
		end = this.selectionEnd ?? start,
		_mode = "end",
	): void {
		const cur = this.value;
		this.value = cur.slice(0, start) + replacement + cur.slice(end);
		this.selectionStart = start + replacement.length;
		this.selectionEnd = this.selectionStart;
	}

	/* ---------- content ---------- */
	get textContent(): string {
		return this.children
			.map((c) => (typeof c === "string" ? c : c.textContent))
			.join("");
	}
	set textContent(text: string) {
		this.children = text ? [text] : [];
	}
	get innerHTML(): string {
		return this.children
			.map((c) => (typeof c === "string" ? encode(c) : c.outerHTML))
			.join("");
	}
	set innerHTML(html: string) {
		for (const child of this.children)
			if (typeof child !== "string") child.parent = null;
		this.children = [];
		parse(html, this);
	}
	get outerHTML(): string {
		const attributes = [...this.attributes]
			.map(([name, value]) => ` ${name}="${encode(value)}"`)
			.join("");
		return `<${this.tag}${attributes}>${VOID.has(this.tag) ? "" : `${this.innerHTML}</${this.tag}>`}`;
	}
	get firstElementChild(): PageNode | null {
		return (
			this.children.find((c): c is PageNode => typeof c !== "string") ?? null
		);
	}
	append(node: PageNode): void {
		node.parent = this;
		this.children.push(node);
	}
	remove(): void {
		if (this.parent)
			this.parent.children = this.parent.children.filter((c) => c !== this);
		this.parent = null;
	}
	get isConnected(): boolean {
		return this.tag === "body" || (this.parent?.isConnected ?? false);
	}
	closest(selector: string): PageNode | null {
		let cur: PageNode | null = this;
		while (cur) {
			if (cur.matches(selector)) return cur;
			cur = cur.parent;
		}
		return null;
	}
	contains(other: PageNode | null): boolean {
		let cur = other;
		while (cur) {
			if (cur === this) return true;
			cur = cur.parent;
		}
		return false;
	}

	/* ---------- searching ---------- */
	private *below(): Generator<PageNode> {
		for (const child of this.children)
			if (typeof child !== "string") {
				yield child;
				yield* child.below();
			}
	}
	matches(selector: string): boolean {
		return selector.split(",").some((one) => {
			const parts = one.trim().split(/\s+/);
			if (!fits(this, parts.pop() ?? "")) return false;
			let above = this.parent;
			while (parts.length && above) {
				if (fits(above, parts[parts.length - 1])) parts.pop();
				above = above.parent;
			}
			return parts.length === 0;
		});
	}
	querySelectorAll(selector: string): PageNode[] {
		return [...this.below()].filter((node) => node.matches(selector));
	}
	querySelector(selector: string): PageNode | null {
		return this.querySelectorAll(selector)[0] ?? null;
	}

	/* ---------- acting ---------- */
	click(): void {
		if (!this.disabled)
			this.dispatchEvent(new Event("click", { cancelable: true }));
	}
	/** Types or chooses a value like a person does. */
	enter(value: string, event = "input"): void {
		this.value = value;
		this.dispatchEvent(new Event(event));
	}
	tick(on = true): void {
		this.checked = on;
		this.dispatchEvent(new Event("change"));
	}
	getBoundingClientRect = () => box;
	focus(): void {}
	scrollIntoView(): void {}
	animate(): void {}
	showModal(): void {}
	close(): void {}
	setPointerCapture(): void {}
}
function fits(node: PageNode, compound: string): boolean {
	const tokens = compound.match(/^[a-z][\w-]*|#[\w-]+|\.[\w-]+|\[[^\]]+\]/gi);
	if (!tokens || tokens.join("") !== compound)
		throw new Error(`Selector not supported by the test page: ${compound}`);
	return tokens.every((token) => {
		if (token[0] === "#") return node.getAttribute("id") === token.slice(1);
		if (token[0] === ".") return node.classList.contains(token.slice(1));
		if (token[0] !== "[") return node.tag === token;
		const [, name, value] = /^\[([\w-]+)(?:="([^"]*)")?\]$/.exec(token) ?? [];
		const found = node.getAttribute(name);
		return found !== null && (value === undefined || found === value);
	});
}
/** Reads well-formed markup and refuses anything a browser would repair. */
export function parse(html: string, root: PageNode): void {
	let open = root;
	const markup =
		/<!--[\s\S]*?-->|<(\/?)([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|[^<]+/gi;
	for (const [whole, close, name, rest] of html.matchAll(markup)) {
		if (whole.startsWith("<!--")) continue;
		if (!name) {
			open.children.push(decode(whole));
			continue;
		}
		if (close) {
			if (open === root || open.tag !== name)
				throw new Error(`Unexpected </${name}> inside <${open.tag}>`);
			open = open.parent as PageNode;
			continue;
		}
		const node = new PageNode(name);
		for (const [, key, , quoted] of rest.matchAll(/([^\s=/]+)(=("[^"]*"))?/g))
			node.setAttribute(key, decode(quoted?.slice(1, -1) ?? ""));
		node.checked = node.attributes.has("checked");
		open.append(node);
		if (!VOID.has(name) && !/\/\s*$/.test(rest)) open = node;
	}
	if (open !== root) throw new Error(`<${open.tag}> is never closed`);
}
