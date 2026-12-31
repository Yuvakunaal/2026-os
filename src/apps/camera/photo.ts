import { glyphs } from '../../engine/font';
import { wrap } from '../backup/disk';

/** The picture inside a frame, in art pixels. A camera shot keeps twice as many each way. */
export const SHOT_W = 96, SHOT_H = 80, FINE = 2;
export const FRAMES = ['Polaroid', 'Film', 'Floppy', 'Window', 'None'] as const;
export const FILTERS = ['Original', 'Pixel', 'Warm', 'Cool', 'Dusk', 'Sunset', 'Vapor', 'Noir', 'Mono', 'Gameboy', 'CRT'] as const;
export const STICKERS = ['None', 'Sparkles', 'Hearts', 'Confetti', '2027'] as const;
export type Frame = (typeof FRAMES)[number];
export type Filter = (typeof FILTERS)[number];
export type Sticker = (typeof STICKERS)[number];
export const MAX_CAPTION = 24;
const LINE = 16; // letters that fit across the picture

/** Frame size and where the picture sits in it. */
export const LAYOUT: Record<Frame, { w: number; h: number; x: number; y: number }> = {
  None: { w: SHOT_W, h: SHOT_H, x: 0, y: 0 },
  Polaroid: { w: 112, h: 124, x: 8, y: 8 },
  Film: { w: 112, h: 136, x: 8, y: 14 },
  Floppy: { w: 112, h: 132, x: 8, y: 16 },
  Window: { w: 104, h: 132, x: 4, y: 16 },
};

/* 4 x 4 ordered dither, -0.5 to 0.5 */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + .5) / 16 - .5);
const PALETTES: Partial<Record<Filter, number[][]>> = {
  Gameboy: [[15, 56, 15], [48, 98, 48], [139, 172, 15], [155, 188, 15]],
  Noir: [[7, 10, 22], [48, 54, 78], [128, 134, 156], [238, 242, 255]],
  Sunset: [[27, 16, 53], [106, 27, 77], [209, 73, 91], [247, 164, 64], [255, 233, 168]],
  Vapor: [[36, 16, 85], [123, 47, 247], [241, 91, 181], [0, 187, 249], [210, 255, 240]],
};
const light = (r: number, g: number, b: number) => r * .3 + g * .59 + b * .11;

/** Changes pixels in place. `w` is the row length in pixels. */
export function applyFilter(d: Uint8ClampedArray, w: number, filter: Filter) {
  if (filter === 'Original') return;
  const palette = PALETTES[filter];
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i]!, g = d[i + 1]!, b = d[i + 2]!, p = i / 4, x = p % w, y = Math.floor(p / w);
    const dither = BAYER[(y % 4) * 4 + x % 4]!;
    const step = (v: number, size: number) => Math.round((v + dither * size * .7) / size) * size;
    let out: number[];
    if (palette) {
      const at = light(r, g, b) / 255 * (palette.length - 1) + dither * .9;
      out = palette[Math.max(0, Math.min(palette.length - 1, Math.round(at)))]!;
    } else if (filter === 'Mono') { const v = step(light(r, g, b), 36); out = [v, v, v] }
    else if (filter === 'Warm') out = [step(r * 1.1 + 12, 24), step(g * 1.01 + 3, 24), step(b * .82, 24)];
    else if (filter === 'Cool') out = [step(r * .84, 24), step(g * 1.01 + 4, 24), step(b * 1.12 + 16, 24)];
    else if (filter === 'Dusk') out = [step(r * 1.02 + 30, 30), step(g * .74 + 8, 30), step(b * .8 + 48, 30)];
    else if (filter === 'CRT') {
      const dim = y % 2 ? .72 : 1.08;
      out = [step(r * dim * (x % 3 === 0 ? 1.18 : .96), 20), step(g * dim * (x % 3 === 1 ? 1.18 : .96), 20), step(b * dim * (x % 3 === 2 ? 1.18 : .96), 20)];
    } else out = [step(r, 36), step(g, 36), step(b, 36)];
    d[i] = out[0]!; d[i + 1] = out[1]!; d[i + 2] = out[2]!;
  }
}

/** Evens out a dim or flat webcam picture: the darkest and brightest hundredth set the range. */
export function autoLevels(d: Uint8ClampedArray) {
  const count = new Array<number>(256).fill(0), pixels = d.length / 4;
  for (let i = 0; i < d.length; i += 4) count[Math.round(light(d[i]!, d[i + 1]!, d[i + 2]!))]!++;
  const at = (share: number) => { let seen = 0, v = 0; while (v < 255 && (seen += count[v]!) < pixels * share) v++; return v };
  const low = Math.min(at(.01), 70), high = Math.max(at(.99), 185), k = 255 / (high - low);
  for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) d[i + c] = (d[i + c]! - low) * k;
}

/** Brighter (above 0) or darker (below), in even steps. */
export function brighten(d: Uint8ClampedArray, steps: number) {
  if (steps) for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) d[i + c] = d[i + c]! + steps * 24;
}

/** The stage the character poses on, with him in the middle. `him` is the 28 x 36 sprite canvas. */
export function drawStage(g: CanvasRenderingContext2D, him: CanvasImageSource) {
  const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(x, y, w, h) };
  g.imageSmoothingEnabled = false;
  R(0, 0, SHOT_W, 52, '#8fd3e8'); R(0, 52, SHOT_W, SHOT_H - 52, '#37806e');
  for (const [x, y] of [[5, 5], [15, 10], [25, 15], [35, 5], [45, 10], [55, 15], [65, 5], [85, 15]] as const) R(x, y, 2, 2, '#ffffff');
  for (let j = -7; j <= 7; j++) { const w = Math.round(Math.sqrt(52 - j * j)); R(80 - w, 12 + j, w * 2, 1, '#ffd166') }
  g.drawImage(him, 20, 6, 56, 72);
}

/** Little pictures around the edges, clear of the middle where the face is. */
function stick(g: CanvasRenderingContext2D, sticker: Sticker) {
  const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(x, y, w, h) };
  const art = (rows: string[], x: number, y: number, c: string) => rows.forEach((row, j) => [...row].forEach((v, i) => { if (v !== '.') R(x + i, y + j, 1, 1, v === 'o' ? '#070a16' : c) }));
  if (sticker === 'Sparkles') {
    const star = ['...o...', '..oxo..', '.oxxxo.', 'oxxxxxo', '.oxxxo.', '..oxo..', '...o...'];
    for (const [x, y, c] of [[5, 6, '#ffd166'], [83, 10, '#ffffff'], [8, 50, '#ffffff'], [82, 46, '#ffd166'], [74, 3, '#7ff0cc']] as const) art(star, x, y, c);
  }
  if (sticker === 'Hearts') {
    const heart = ['.oo.oo.', 'oxxoxxo', 'oxxxxxo', '.oxxxo.', '..oxo..', '...o...'];
    for (const [x, y, c] of [[4, 5, '#ff6b6b'], [84, 8, '#f27ba0'], [7, 45, '#f27ba0'], [83, 52, '#ff6b6b'], [72, 2, '#ff6b6b']] as const) art(heart, x, y, c);
  }
  if (sticker === 'Confetti') {
    const colours = ['#ff6b6b', '#ffd166', '#7ff0cc', '#8a6fc7', '#4f86c6'];
    for (let i = 0; i < 60; i++) {
      const x = (i * 37) % 94, y = (i * 23 + (i % 7) * 3) % 70;
      if (x > 26 && x < 68 && y > 12) continue;
      R(x, y, i % 3 ? 2 : 1, i % 3 === 1 ? 1 : 2, colours[i % 5]!);
    }
  }
  if (sticker === '2027') {
    R(62, 3, 31, 13, '#070a16'); R(63, 4, 29, 11, '#ffd166');
    g.fillStyle = '#070a16'; glyphs(g, '2027', 66, 6, 1);
  }
}

export interface Words { caption: string; date: string; sticker?: Sticker }
const captionLines = (caption: string) => wrap(caption, LINE).slice(0, 2);

/** The finished size. With no frame, the words get their own strip under the picture. */
export function sizeOf(frame: Frame, { caption, date }: Words) {
  const L = LAYOUT[frame], n = frame === 'None' ? captionLines(caption).length + (date ? 1 : 0) : 0;
  return { w: L.w, h: L.h + (n ? n * 9 + 3 : 0) };
}

/** Frame, picture, stickers and the two lines of text, at one art pixel per unit of `g`'s current scale.
    An empty line leaves no trace. */
export function drawPhoto(g: CanvasRenderingContext2D, shot: CanvasImageSource, frame: Frame, { caption, date, sticker = 'None' }: Words) {
  const L = LAYOUT[frame];
  const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(x, y, w, h) };
  const centre = (s: string, y: number, c: string) => { g.fillStyle = c; glyphs(g, s, Math.round(L.w / 2 - (s.length * 6 - 1) / 2), y, 1) };
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, L.w, sizeOf(frame, { caption, date }).h);
  if (frame === 'Polaroid') R(0, 0, L.w, L.h, '#ffffff');
  if (frame === 'Film') {
    R(0, 0, L.w, L.h, '#14100f');
    for (let x = 4; x < L.w - 5; x += 12) { R(x, 4, 6, 6, '#fbf3e4'); R(x, L.h - 10, 6, 6, '#fbf3e4') }
  }
  if (frame === 'Floppy') {
    R(0, 0, L.w, L.h, '#070a16'); R(1, 1, L.w - 2, L.h - 2, '#4f86c6');
    R(32, 1, 48, 13, '#c5c8e8'); R(62, 3, 9, 9, '#070a16');
    R(5, 99, L.w - 10, L.h - 101, '#fbf3e4');
  }
  if (frame === 'Window') {
    R(0, 0, L.w, L.h, '#070a16'); R(2, 2, L.w - 4, 12, '#2b3560'); R(L.w - 13, 4, 8, 8, '#ef5d6c');
    for (let i = 0; i < 4; i++) { R(L.w - 11 + i, 6 + i, 1, 1, '#fff'); R(L.w - 8 - i, 6 + i, 1, 1, '#fff') }
    R(2, 96, L.w - 4, L.h - 98, '#fbf3e4');
    g.fillStyle = '#eef2ff'; glyphs(g, '2026', 6, 5, 1);
  }
  g.drawImage(shot, L.x, L.y, SHOT_W, SHOT_H);
  g.save(); g.translate(L.x, L.y); stick(g, sticker); g.restore();

  const lines = captionLines(caption), when = date.slice(0, LINE);
  const ink = frame === 'Film' ? '#fbf3e4' : '#1f2747', soft = frame === 'Film' ? '#ffd166' : '#646b85';
  if (frame === 'None') {
    const all = when ? [...lines, when] : lines;
    if (all.length) {
      const top = SHOT_H;
      R(0, top, SHOT_W, all.length * 9 + 3, '#070a16');
      all.forEach((l, i) => centre(l, top + 2 + i * 9, i < lines.length ? '#ffffff' : '#ffd166'));
    }
    return;
  }
  const first = L.y + SHOT_H + 5;
  lines.forEach((l, i) => centre(l, first + i * 9, ink));
  if (when) centre(when, L.h - (frame === 'Film' ? 20 : 10), soft);
}

export const dateLabel = (d: Date) => [d.getDate(), d.getMonth() + 1].map((n) => String(n).padStart(2, '0')).join('.') + '.' + d.getFullYear();
