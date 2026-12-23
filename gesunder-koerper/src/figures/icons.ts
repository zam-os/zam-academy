import type { IconName } from "../model/types";

const PATHS: Record<IconName, string> = {
  compass:
    '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" fill="currentColor"/>',
  check:
    '<path d="M5 12.5 9.5 17 19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  circle: '<circle cx="12" cy="12" r="5" fill="currentColor"/>',
  pen: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  info: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="12" y1="10.5" x2="12" y2="16.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="7.5" r="1.1" fill="currentColor"/>',
  shield:
    '<path d="M12 3.5 19 6.5v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  spark:
    '<path d="M12 3 14.3 9.7 21 12 14.3 14.3 12 21 9.7 14.3 3 12 9.7 9.7Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  lab: '<path d="M9 3h6M10 3v5.5L5.2 17.4A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-3.1L14 8.5V3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5H6.5A2.5 2.5 0 0 0 4 22Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 5.5v16" stroke="currentColor" stroke-width="1.8"/>',
  layers:
    '<polygon points="12,4 21,8.5 12,13 3,8.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 13l9 4.5 9-4.5M3 17l9 4.5 9-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  alert:
    '<path d="M12 4 21 19.5H3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="12" y1="10" x2="12" y2="14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1" fill="currentColor"/>',
  walk:
    '<circle cx="13.5" cy="4.2" r="2.1" fill="currentColor"/><path d="M12.6 8.2 10.4 14 13.6 16.6 12.4 21.4M10.4 14 7.4 19.6M12.6 8.2 8.4 10 7.2 13M12.6 8.2 15.4 11.4 18.6 11.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  strength:
    '<path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  spine:
    '<path d="M13.5 3c-3.4 3.6-3.4 6.4-.8 9s2.4 5.4-1 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8.6 5.6h5M8 9.4h5.2M10.4 13.2h5.4M9.6 17h5.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  sun:
    '<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  heart:
    '<path d="M12 20 4.6 12.6a4.7 4.7 0 0 1 0-6.6 4.6 4.6 0 0 1 6.6 0l.8.9.8-.9a4.6 4.6 0 0 1 6.6 0 4.7 4.7 0 0 1 0 6.6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.4 11.6h2.4l1.4-2.4 1.8 4.4 1.2-2h2.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  moon:
    '<path d="M19.5 14.8A7.5 7.5 0 0 1 9.2 4.5a7.5 7.5 0 1 0 10.3 10.3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
};

export function svgIcon(name: IconName, size = 18): string {
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${PATHS[name]}</svg>`;
}
