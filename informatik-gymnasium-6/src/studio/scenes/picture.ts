// Pictures that answer to what the learner does. A picture is one drawing whose
// parts carry the looks they belong to: a beat number, the id of a find, or a
// chosen word such as "1". Changing the look shows, hides and moves parts.

export interface Picture {
  /** What the picture shows, for people who do not see it. */
  label: string;
  /** Fixed parts that follow the look, or a drawing made for each look. */
  art: string | ((look: string) => string);
}

/** Drawn only in these looks. "a0+b1" needs both, "!2" means not in 2. */
export const when = (looks: string, art: string, extra = ""): string =>
  `<g class="when ${extra}" data-when="${looks}">${art}</g>`;

/** Drawn from this beat on. */
export const since = (beat: number, art: string, extra = ""): string =>
  when(
    Array.from({ length: 10 - beat }, (_, i) => beat + i).join(" "),
    art,
    extra,
  );

/**
 * Moves with the look: "0:120,380 2:300,380,1.2,10" is x, y, scale, turn.
 * A number stays valid until the next one; the last fitting entry counts.
 */
export const move = (places: string, art: string, extra = ""): string =>
  `<g class="move ${extra}" data-at="${places}">${art}</g>`;

export const at = (
  x: number,
  y: number,
  art: string,
  scale = 1,
  turn = 0,
): string =>
  `<g transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ""}${scale === 1 ? "" : ` scale(${scale})`}">${art}</g>`;

export function shows(looks: string, look: string): boolean {
  const now = new Set(look.split(" "));
  return looks.split(" ").some((entry) =>
    entry
      .split("+")
      .every((part) =>
        part.startsWith("!") ? !now.has(part.slice(1)) : now.has(part),
      ),
  );
}

export function placeOf(places: string, look: string): string {
  const now = look.split(" ");
  const beat = Number(now[0]);
  let found = "";
  for (const entry of places.split(" ")) {
    const [key, value] = entry.split(":");
    const fits = /^\d+$/.test(key)
      ? !Number.isNaN(beat) && Number(key) <= beat
      : key.split("+").every((part) => now.includes(part));
    if (fits || !found) found = value;
  }
  const [x, y, scale = "1", turn = "0"] = found.split(",");
  return `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${scale})`;
}

const dressed = (art: string, look: string): string =>
  art
    .replace(
      /data-when="([^"]*)"/g,
      (whole, looks: string) =>
        `${whole}${shows(looks, look) ? " data-on" : ""}`,
    )
    .replace(
      /data-at="([^"]*)"/g,
      (whole, places: string) =>
        `${whole} style="transform:${placeOf(places, look)}"`,
    );

const drawn = ({ art }: Picture, look: string): string =>
  typeof art === "string" ? dressed(art, look) : art(look);

/** The picture in one look, ready to be put on the page. */
export const pictureHtml = (
  picture: Picture,
  look = "0",
  inside = "",
): string =>
  `<svg class="scene picture" viewBox="0 0 800 400" ${inside ? 'role="group"' : 'role="img"'} aria-label="${picture.label}"><g class="art">${drawn(picture, look)}</g>${inside}</svg>`;

export function setLook(
  scene: Element | null,
  picture: Picture,
  look: string,
): void {
  if (!scene) return;
  if (typeof picture.art !== "string") {
    const layer = scene.querySelector(".art");
    if (layer) layer.innerHTML = picture.art(look);
    return;
  }
  for (const part of scene.querySelectorAll<SVGElement>("[data-when]"))
    part.toggleAttribute("data-on", shows(part.dataset.when ?? "", look));
  for (const part of scene.querySelectorAll<SVGElement>("[data-at]"))
    part.style.transform = placeOf(part.dataset.at ?? "", look);
}
