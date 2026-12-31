import { F, glyphs } from '../../engine/font';

/** The floppy, in art pixels. The preview and the downloaded PNG are the same drawing. */
export const DISK_W = 84, DISK_H = 90;
export const COLOURS = [['Blue', '#4f86c6'], ['Teal', '#24706a'], ['Red', '#cf4d63'], ['Gold', '#e0a84e']] as const;
const LINE = 13; // letters that fit across the label

/** Keep only what the pixel font can draw. `dropped` is true if something had to go. */
export function printable(text: string): { text: string; dropped: boolean } {
  const plain = text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...');
  const kept = [...plain].filter((c) => c === ' ' || F[c] || F[c.toUpperCase()]).join('');
  return { text: kept, dropped: kept.length !== plain.length };
}

export function wrap(text: string, max = LINE): string[] {
  const lines: string[] = [];
  let line = '';
  for (let word of text.trim().split(/\s+/).filter(Boolean)) {
    if (line && line.length + 1 + word.length <= max) { line += ' ' + word; continue }
    if (line) lines.push(line);
    while (word.length > max) { lines.push(word.slice(0, max)); word = word.slice(max) }
    line = word;
  }
  if (line) lines.push(line);
  return lines;
}

export function drawDisk(g: CanvasRenderingContext2D, colour: string, text: string, scale: number) {
  const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(x * scale, y * scale, w * scale, h * scale) };
  g.clearRect(0, 0, DISK_W * scale, DISK_H * scale);
  // shell, with the cut corner of a real disk
  R(1, 0, 78, 1, '#070a16'); R(0, 1, 1, 88, '#070a16'); R(1, 89, 82, 1, '#070a16'); R(83, 5, 1, 84, '#070a16');
  for (let i = 0; i < 5; i++) { R(1, 1 + i, 78 + i, 1, colour); R(79 + i, 1 + i, 1, 1, '#070a16') }
  R(1, 6, 82, 83, colour); R(1, 1, 78, 1, '#ffffff55'); R(1, 87, 82, 2, '#00000033');
  // metal shutter
  R(19, 0, 46, 23, '#070a16'); R(20, 1, 44, 21, '#c5c8e8'); R(50, 4, 9, 15, '#070a16'); R(21, 2, 2, 19, '#ffffff99');
  // label
  R(2, 27, 80, 61, '#070a16'); R(3, 28, 78, 59, '#fbf3e4');
  const centre = (s: string, y: number, c: string) => {
    g.fillStyle = c;
    g.save(); g.scale(scale, scale); glyphs(g, s, Math.round(42 - (s.length * 6 - 1) / 2), y, 1); g.restore();
  };
  const lines = wrap(text).slice(0, 5);
  const top = 29 + Math.max(0, Math.floor((46 - lines.length * 9) / 2)) + 1;
  lines.forEach((l, i) => centre(l, top + i * 9, '#1f2747'));
  centre('2026', 77, '#24706a');
}
