import { glyphs } from '../../engine/font';
import { wrap } from '../backup/disk';

/** The picture inside a frame, in art pixels. */
export const SHOT_W = 96, SHOT_H = 80;
export const FRAMES = ['None', 'Polaroid', 'Floppy', 'Window'] as const;
export const FILTERS = ['Pixel', 'Dusk', 'Gameboy', 'Mono'] as const;
export type Frame = (typeof FRAMES)[number];
export type Filter = (typeof FILTERS)[number];
export const MAX_CAPTION = 24;
const LINE = 16; // letters that fit across the picture

/** Frame size and where the picture sits in it. */
export const LAYOUT: Record<Frame, { w: number; h: number; x: number; y: number }> = {
  None: { w: SHOT_W, h: SHOT_H, x: 0, y: 0 },
  Polaroid: { w: 112, h: 120, x: 8, y: 8 },
  Floppy: { w: 112, h: 128, x: 8, y: 16 },
  Window: { w: 104, h: 126, x: 4, y: 16 },
};

const GAMEBOY = [[15, 56, 15], [48, 98, 48], [139, 172, 15], [155, 188, 15]];
const BAYER = [[0, 2], [3, 1]];

/** Changes pixels in place. `w` is the row length in pixels. */
export function applyFilter(d: Uint8ClampedArray, w: number, filter: Filter) {
  const step = (v: number) => Math.round(v / 36) * 36;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i]!, g = d[i + 1]!, b = d[i + 2]!;
    if (filter === 'Pixel') { d[i] = step(r); d[i + 1] = step(g); d[i + 2] = step(b); continue }
    if (filter === 'Dusk') { d[i] = step(r * 1.02 + 30); d[i + 1] = step(g * .74 + 8); d[i + 2] = step(b * .8 + 48); continue }
    const p = i / 4, dither = (BAYER[Math.floor(p / w) % 2]![p % w % 2]! - 1.5) * 14;
    const light = Math.max(0, Math.min(255, r * .3 + g * .59 + b * .11 + dither));
    if (filter === 'Gameboy') {
      const c = GAMEBOY[Math.min(3, Math.floor(light / 64))]!;
      d[i] = c[0]!; d[i + 1] = c[1]!; d[i + 2] = c[2]!;
    } else d[i] = d[i + 1] = d[i + 2] = Math.round(light / 51) * 51;
  }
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

/** Frame, picture and caption, at one art pixel per unit of `g`'s current scale. */
export function drawPhoto(g: CanvasRenderingContext2D, shot: CanvasImageSource, frame: Frame, caption: string, date: string) {
  const L = LAYOUT[frame];
  const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(x, y, w, h) };
  const centre = (s: string, y: number, c: string) => { g.fillStyle = c; glyphs(g, s, Math.round(L.w / 2 - (s.length * 6 - 1) / 2), y, 1) };
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, L.w, L.h);
  if (frame === 'Polaroid') R(0, 0, L.w, L.h, '#ffffff');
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
  g.drawImage(shot, L.x, L.y);

  const lines = wrap(caption, LINE).slice(0, 2);
  if (frame === 'None') {
    if (lines.length) {
      const top = SHOT_H - lines.length * 9 - 3;
      R(0, top, SHOT_W, SHOT_H - top, '#070a16');
      lines.forEach((l, i) => centre(l, top + 2 + i * 9, '#ffffff'));
    }
    return;
  }
  const first = L.y + SHOT_H + 5;
  lines.forEach((l, i) => centre(l, first + i * 9, '#1f2747'));
  centre(date, L.h - 10, '#646b85');
}

export const dateLabel = (d: Date) => [d.getDate(), d.getMonth() + 1].map((n) => String(n).padStart(2, '0')).join('.') + '.' + d.getFullYear();
