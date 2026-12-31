/* The note, its paper, and how it is drawn as A4 pages. */

export const RULES = ['ruled', 'grid', 'dots', 'plain'] as const;
export const PAPERS = {
  cream: { bg: '#fbf3e4', line: '#d8c9a8', ink: '#1f2747' },
  white: { bg: '#ffffff', line: '#cfd8ea', ink: '#1f2747' },
  legal: { bg: '#fdf0a6', line: '#c9bd6a', ink: '#2a2a3a' },
  mint: { bg: '#e2f5ec', line: '#a9d8c4', ink: '#163b36' },
  night: { bg: '#171c3a', line: '#353d6e', ink: '#eef2ff' },
};
export const FONTS = {
  pixel: { label: 'Pixel', family: 'OS2026, monospace' },
  typewriter: { label: 'Typewriter', family: '"American Typewriter", "Courier New", Courier, monospace' },
  book: { label: 'Book', family: 'Georgia, "Times New Roman", serif' },
  clean: { label: 'Clean', family: 'system-ui, Helvetica, Arial, sans-serif' },
  hand: { label: 'Handwritten', family: '"Bradley Hand", "Segoe Print", "Comic Sans MS", cursive' },
};
/** `screen` is in CSS pixels, `page` in page pixels. */
export const SIZES = { S: { screen: 16, page: 34 }, M: { screen: 20, page: 42 }, L: { screen: 26, page: 54 } };
/** `null` follows the paper, so night paper gets light ink. */
export const INKS = { black: null, blue: ['#2456c9', '#8fc0ff'], red: ['#c23b4e', '#ff9aa8'], green: ['#1d7a5a', '#7fe3bd'] } as const;

export interface Note {
  title: string; text: string;
  rule: (typeof RULES)[number]; paper: keyof typeof PAPERS; font: keyof typeof FONTS; size: keyof typeof SIZES; ink: keyof typeof INKS;
  margin: boolean; date: boolean; buddy: boolean; clicks: boolean;
}
export const BLANK: Note = { title: '', text: '', rule: 'ruled', paper: 'cream', font: 'pixel', size: 'M', ink: 'black', margin: true, date: true, buddy: true, clicks: false };

const KEY = 'os2026-note';
export function loadNote(): Note {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Note> | null;
    const note = { ...BLANK, ...s };
    // anything unknown, say from an older visit, falls back
    if (!RULES.includes(note.rule)) note.rule = BLANK.rule;
    if (!(note.paper in PAPERS)) note.paper = BLANK.paper;
    if (!(note.font in FONTS)) note.font = BLANK.font;
    if (!(note.size in SIZES)) note.size = BLANK.size;
    if (!(note.ink in INKS)) note.ink = BLANK.ink;
    return note;
  } catch { return { ...BLANK } }
}
export function saveNote(n: Note) { try { localStorage.setItem(KEY, JSON.stringify(n)) } catch { /* private mode */ } }

export const inkOf = (n: Pick<Note, 'ink' | 'paper'>) => INKS[n.ink]?.[n.paper === 'night' ? 1 : 0] ?? PAPERS[n.paper].ink;
export const words = (text: string) => text.trim() ? text.trim().split(/\s+/).length : 0;

const letters = (s: string): string[] => ('Segmenter' in Intl ? Array.from(new Intl.Segmenter().segment(s), (g) => g.segment) : Array.from(s));

/** Break text into lines no wider than `width`, keeping blank lines and indents. */
export function wrap(text: string, width: number, measure: (s: string) => number): string[] {
  const out: string[] = [];
  for (const raw of text.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n')) {
    let line = '';
    for (const word of raw.split(/(?<= )/)) {
      if (measure((line + word).trimEnd()) <= width) { line += word; continue }
      if (line) { out.push(line.trimEnd()); line = '' }
      // a word longer than a whole line is cut between letters
      for (const ch of letters(word)) {
        if (line && measure(line + ch) > width) { out.push(line); line = '' }
        line += ch;
      }
    }
    out.push(line.trimEnd());
  }
  return out;
}

export const PAGE = { w: 1654, h: 2339, left: 190, right: 130, top: 190, bottom: 240 };
const HEAD_LINES = 3;

/** Lines per page; the first page gives some up to the title and date. */
export function paginate(lines: string[], perPage: number, head: number): string[][] {
  const pages = [lines.slice(0, perPage - head)];
  for (let i = perPage - head; i < lines.length; i += perPage) pages.push(lines.slice(i, i + perPage));
  return pages;
}

export function drawPages(n: Note, today: string, buddy: CanvasImageSource | null): HTMLCanvasElement[] {
  const paper = PAPERS[n.paper], ink = inkOf(n), size = SIZES[n.size].page, lh = Math.round(size * 1.7);
  const font = (px: number) => `${px}px ${FONTS[n.font].family}`;
  const measurer = document.createElement('canvas').getContext('2d')!;
  measurer.font = font(size);
  const width = PAGE.w - PAGE.left - PAGE.right;
  const perPage = Math.floor((PAGE.h - PAGE.top - PAGE.bottom) / lh);
  const head = n.title || n.date ? HEAD_LINES : 0;
  const pages = paginate(wrap(n.text, width, (s) => measurer.measureText(s).width), perPage, head);

  return pages.map((lines, p) => {
    const c = document.createElement('canvas');
    c.width = PAGE.w; c.height = PAGE.h;
    const g = c.getContext('2d', { willReadFrequently: true })!;
    g.fillStyle = paper.bg; g.fillRect(0, 0, PAGE.w, PAGE.h);
    g.fillStyle = paper.line;
    for (let y = PAGE.top, row = 0; row <= perPage; row++, y += lh) {
      if (n.rule === 'ruled' || n.rule === 'grid') g.fillRect(n.rule === 'ruled' ? 0 : PAGE.left % lh, y, PAGE.w, 2);
      if (n.rule === 'dots') for (let x = PAGE.left % lh; x < PAGE.w; x += lh) g.fillRect(x - 2, y - 2, 5, 5);
    }
    if (n.rule === 'grid') for (let x = PAGE.left % lh; x < PAGE.w; x += lh) g.fillRect(x, PAGE.top, 2, perPage * lh);
    if (n.margin) { g.fillStyle = '#e8707a'; g.fillRect(PAGE.left - 36, 0, 3, PAGE.h) }

    g.textBaseline = 'alphabetic';
    g.fillStyle = ink;
    const baseline = (row: number) => PAGE.top + (row + 1) * lh - Math.round(size * .42);
    if (p === 0 && head) {
      if (n.title) {
        let px = Math.round(size * 1.6);
        for (g.font = font(px); g.measureText(n.title).width > width && px > 20; g.font = font(--px)) { /* shrink to fit */ }
        g.fillText(n.title, PAGE.left, baseline(0));
      }
      if (n.date) { g.font = font(Math.round(size * .8)); g.globalAlpha = .65; g.fillText(today, PAGE.left, baseline(1)); g.globalAlpha = 1 }
    }
    g.font = font(size);
    lines.forEach((line, i) => g.fillText(line, PAGE.left, baseline(i + (p === 0 ? head : 0))));

    g.font = '30px OS2026, monospace'; g.globalAlpha = .55;
    g.fillText('2026 OS', PAGE.left, PAGE.h - 90);
    g.textAlign = 'center'; g.fillText(`${p + 1} / ${pages.length}`, PAGE.w / 2, PAGE.h - 90);
    g.textAlign = 'left'; g.globalAlpha = 1;
    if (buddy && n.buddy && p === pages.length - 1) {
      g.imageSmoothingEnabled = false;
      g.drawImage(buddy, PAGE.w - PAGE.right - 140, PAGE.h - 230, 140, 180);
    }
    return c;
  });
}

/** The page's pixels without their alpha, compressed the way PDF expects. */
export async function packPage(c: HTMLCanvasElement) {
  const rgba = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
  const rgb = new Uint8Array(c.width * c.height * 3);
  for (let i = 0, j = 0; i < rgba.length; i += 4) { rgb[j++] = rgba[i]!; rgb[j++] = rgba[i + 1]!; rgb[j++] = rgba[i + 2]! }
  const zipped = new Blob([rgb]).stream().pipeThrough(new CompressionStream('deflate'));
  return { width: c.width, height: c.height, data: new Uint8Array(await new Response(zipped).arrayBuffer()) };
}

export const fileName = (title: string) => (title.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'my-note') + '.pdf';
