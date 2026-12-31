/* The game's soft CC0 effects (see AUDIO_CREDITS.md), used by the whole computer.
   One saved setting is shared with the game: localStorage 'ile-audio' = { v: volume, m: muted }. */

const files = import.meta.glob<string>('../../audio/{respawn,click,close,unlock,achieve,crumble}*.mp3', { eager: true, query: '?url', import: 'default' });

export type Effect = 'open' | 'close' | 'tick' | 'unlock' | 'saved' | 'crunch';
const CLIP: Record<Effect, string> = { open: 'respawn', close: 'close', tick: 'click', unlock: 'unlock', saved: 'achieve', crunch: 'crumble' };

const STORE = 'ile-audio', CHANGED = 'os2026sound';
const read = (): { v: number; m: boolean } => {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? 'null') as { v?: unknown; m?: unknown } | null;
    return { v: typeof s?.v === 'number' ? Math.min(1, Math.max(0, s.v)) : .8, m: !!s?.m };
  } catch { return { v: .8, m: false } }
};
let fallback: boolean | null = null; // for when storage is blocked
export const muted = () => fallback ?? read().m;
export function setMuted(m: boolean) {
  try { localStorage.setItem(STORE, JSON.stringify({ v: read().v, m })); fallback = null } catch { fallback = m }
  dispatchEvent(new Event(CHANGED));
}
/** Calls `fn` when the setting changes here or inside the game. */
export function onSound(fn: () => void) {
  addEventListener(CHANGED, fn);
  addEventListener('storage', fn);
  return () => { removeEventListener(CHANGED, fn); removeEventListener('storage', fn) };
}

let ac: AudioContext | null = null;
const clips: Record<string, AudioBuffer[]> = {};
const turn: Record<string, number> = {};
const voices: Record<string, AudioBufferSourceNode> = {};

function load() {
  for (const [path, url] of Object.entries(files)) {
    const name = path.slice(path.lastIndexOf('/') + 1).replace(/\d+\.mp3$/, '');
    fetch(url).then((r) => r.arrayBuffer()).then((b) => ac!.decodeAudioData(b))
      .then((b) => { (clips[name] ??= []).push(b) }).catch(() => { /* a missing sound is only silence */ });
  }
}

/** Browsers allow sound only after a tap or a key: call once at start. */
export function unlockSound() {
  const wake = () => {
    try {
      if (!ac) { ac = new AudioContext(); load() }
      if (ac.state !== 'running') void ac.resume();
    } catch { /* no audio on this device */ }
  };
  addEventListener('pointerdown', wake, true);
  addEventListener('keydown', wake, true);
  return () => { removeEventListener('pointerdown', wake, true); removeEventListener('keydown', wake, true) };
}

/** One voice per effect, so repeats never pile up. */
export function play(effect: Effect) {
  const name = CLIP[effect], list = clips[name];
  if (!ac || !list?.length || muted() || document.hidden) return;
  turn[name] = ((turn[name] ?? 0) + 1) % list.length;
  try { voices[name]?.stop() } catch { /* already ended */ }
  const gain = ac.createGain(), source = ac.createBufferSource();
  gain.gain.value = read().v;
  gain.connect(ac.destination);
  source.buffer = list[turn[name]]!;
  source.connect(gain);
  source.start();
  voices[name] = source;
}
