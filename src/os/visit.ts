import { KEY } from '../engine/config';

/* Things remembered for this visit only (sessionStorage). */
export function visitGet(name: string): string | null {
  try { return sessionStorage.getItem(KEY + name) } catch { return null }
}
export function visitSet(name: string, value = '1') {
  try { sessionStorage.setItem(KEY + name, value) } catch { /* private mode */ }
}
export function visitClear(...names: string[]) {
  try { names.forEach((n) => sessionStorage.removeItem(KEY + n)) } catch { /* private mode */ }
}
