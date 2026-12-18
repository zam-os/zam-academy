/**
 * Small crisp inline SVG icons used for orientation, steps and controls.
 * All icons inherit currentColor so they adapt to light and dark themes
 * and Lernbereich accent colours without any external asset requests.
 */

export function svgIcon(name: IconName, size = 18): string {
  const paths: Record<IconName, string> = {
    crest:
      '<path d="M5 10V5h2v2h2V5h2v2h2V5h2v5l-1 1v8H6v-8l-1-1Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/><path d="M10 19v-4a2 2 0 1 1 4 0v4" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M4 19h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    book:
      '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v15H6.5A2.5 2.5 0 0 0 4 21.5v-15Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/><path d="M20 6.5A2.5 2.5 0 0 0 17.5 4H12v15h5.5a2.5 2.5 0 0 1 2.5 2.5v-15Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>',
    layers:
      '<path d="M12 3 3 8l9 5 9-5-9-5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/><path d="m3 12 9 5 9-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="m3 16 9 5 9-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    pen:
      '<path d="M12 20h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>',
    check:
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="m8.5 12.2 2.4 2.4 4.8-5.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    circle:
      '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.6" fill="none"/>',
    info:
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 11v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1" fill="currentColor"/>',
    theme:
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 3a9 9 0 0 0 0 18V3Z" fill="currentColor"/>',
    cards:
      '<rect x="3" y="6" width="14" height="12" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3H19a2 2 0 0 1 2 2v9.5a1.5 1.5 0 0 1-1.5 1.5H17" stroke="currentColor" stroke-width="1.6" fill="none"/>',
    compass:
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>',
    shield:
      '<path d="M12 3 5 6v6c0 4.6 3.1 7.9 7 9 3.9-1.1 7-4.4 7-9V6l-7-3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/><path d="m9.2 12.2 1.9 1.9 3.7-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  };
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name]}</svg>`;
}

export type IconName =
  | "crest"
  | "book"
  | "layers"
  | "pen"
  | "check"
  | "circle"
  | "info"
  | "theme"
  | "cards"
  | "compass"
  | "shield";
