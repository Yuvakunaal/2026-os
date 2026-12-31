export const HOME = 'news.2026';

/** Bookmark label and address, in toolbar order. */
export const PAGES = [['News', HOME], ['Bug', 'museum.bugs'], ['Joy', 'tiny.joys'], ['Sky', 'sky.tonight'], ['Past', 'wayback.this']] as const;

/** What someone typed, as the address it means. */
export function normalise(typed: string): string {
  const a = typed.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');
  return a || HOME;
}

/** The sky at an hour of the day: top colour, bottom colour, and whether stars are bright. */
export function skyAt(hour: number): { name: string; top: string; low: string; dark: boolean } {
  if (hour >= 5 && hour < 8) return { name: 'Sunrise', top: '#3d4a85', low: '#e8a07a', dark: false };
  if (hour >= 8 && hour < 17) return { name: 'Day', top: '#4f86c6', low: '#a9d8e8', dark: false };
  if (hour >= 17 && hour < 20) return { name: 'Sunset', top: '#3a2f63', low: '#d9785a', dark: false };
  return { name: 'Night', top: '#0b1022', low: '#243057', dark: true };
}
