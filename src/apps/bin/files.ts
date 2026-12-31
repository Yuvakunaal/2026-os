import { KEY } from '../../engine/config';
import { YEAR, type BinItem } from '../../data/year';

/* Files a visitor adds stay in their own browser. */
const STORE = KEY + 'bin';
export const MAX_NAME = 30, MAX_ADDED = 6;

export function loadAdded(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(STORE) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').map((x) => x.slice(0, MAX_NAME)).slice(0, MAX_ADDED) : [];
  } catch { return [] }
}
export function saveAdded(files: string[]) {
  try { localStorage.setItem(STORE, JSON.stringify(files)) } catch { /* private mode */ }
}

export interface Junk extends BinItem { own?: boolean }
export const junk = (added: string[], emptied: boolean): Junk[] => [
  ...(emptied ? [] : YEAR.bin),
  ...added.map((file) => ({ file, line: 'Yours. It stays on this device until you empty the bin.', own: true })),
];
