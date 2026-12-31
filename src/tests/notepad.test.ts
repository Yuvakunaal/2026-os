import { describe, expect, it } from 'vitest';
import { buildPdf } from '../apps/notepad/pdf';
import { fileName, paginate, words, wrap } from '../apps/notepad/paper';
import { APP_KEYS, CONTROL_KEYS } from '../os/keys';

const wide = (s: string) => s.length;

describe('notepad', () => {
  it('wraps words, keeps blank lines and cuts very long words', () => {
    expect(wrap('the quick brown fox\n\nabcdefghij', 9, wide)).toEqual(['the quick', 'brown fox', '', 'abcdefghi', 'j']);
  });
  it('gives the first page less room for the title', () => {
    const pages = paginate(Array.from({ length: 25 }, (_, i) => String(i)), 10, 3);
    expect(pages.map((p) => p.length)).toEqual([7, 10, 8]);
    expect(pages.flat()).toHaveLength(25);
  });
  it('counts words and names the file', () => {
    expect(words('  one two\nthree ')).toBe(3);
    expect(fileName('My 2027 Plan!')).toBe('my-2027-plan.pdf');
    expect(fileName('  ')).toBe('my-note.pdf');
  });
  it('writes a PDF whose cross-reference table points at its objects', () => {
    const page = { width: 1, height: 1, data: new Uint8Array([120, 156, 99, 96, 96, 0, 0, 0, 4, 0, 1]) };
    const text = new TextDecoder('latin1').decode(buildPdf([page, page], 'Note'));
    const start = Number(/startxref\n(\d+)/.exec(text)![1]);
    // the header's binary comment is longer in UTF-8, which byte offsets account for
    expect(text.slice(start, start + 4)).toBe('xref');
    [...text.slice(start).matchAll(/(\d{10}) 00000 n/g)].forEach((m, i) => expect(text.slice(Number(m[1])).startsWith(i + 1 + ' 0 obj')).toBe(true));
    expect(text).toContain('/Count 2');
  });
  it('never gives two things the same key', () => {
    const all = [...Object.values(APP_KEYS), ...CONTROL_KEYS.map(([k]) => k)];
    expect(new Set(all).size).toBe(all.length);
  });
});
