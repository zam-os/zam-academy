import type { IconName } from "../model/types";

const PATHS: Record<IconName, string> = {
  leaf:
    '<path d="M5 19c0-7 5-13 14-14-1 9-6 14-14 14Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 19c3-3 6-6 10-9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  drop:
    '<path d="M12 3.5c-3.8 5-6.5 8.1-6.5 11a6.5 6.5 0 0 0 13 0c0-2.9-2.7-6-6.5-11Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  tag:
    '<path d="M20 12.5 11.5 21 3 12.5V4h8.5L20 12.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.5" cy="8.5" r="1.3" fill="currentColor"/>',
  cart:
    '<path d="M3 5h2.5l2.2 10h10.8l2-7H6.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19" r="1.4" fill="currentColor"/><circle cx="17" cy="19" r="1.4" fill="currentColor"/>',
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
  heart:
    '<path d="M12 20s-7-4.5-8.5-8.8C2.4 8 4.4 5 7.4 5c1.8 0 3.3 1 4.6 2.5C13.3 6 14.8 5 16.6 5c3 0 5 3 3.9 6.2C19 15.5 12 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  users:
    '<circle cx="9" cy="8.5" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="16.8" cy="9.5" r="2.3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15.8 14.6c2.1.3 3.8 1.8 4.4 4.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  sun:
    '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  moon:
    '<path d="M19.5 14.8A7.5 7.5 0 0 1 9.2 4.5a7.5 7.5 0 1 0 10.3 10.3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
};

export function svgIcon(name: IconName, size = 18): string {
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${PATHS[name]}</svg>`;
}
