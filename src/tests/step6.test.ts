import { describe, expect, it } from 'vitest';
import { YEAR } from '../data/year';
import { normalise, skyAt } from '../apps/browser/address';
import { applyFilter, autoLevels, brighten, dateLabel, FILTERS, LAYOUT, SHOT_H, SHOT_W } from '../apps/camera/photo';

describe('Browser addresses', () => {
  it('forgives how an address is typed', () => {
    expect(normalise('  HTTPS://www.Museum.bugs/ ')).toBe('museum.bugs');
    expect(normalise('')).toBe('news.2026');
  });
  it('names the sky for every hour', () => {
    expect(skyAt(2).name).toBe('Night');
    expect(skyAt(6).name).toBe('Sunrise');
    expect(skyAt(12).name).toBe('Day');
    expect(skyAt(18).name).toBe('Sunset');
  });
});

describe('Last Photo', () => {
  it('keeps the picture inside every frame', () => {
    for (const L of Object.values(LAYOUT)) {
      expect(L.x + SHOT_W).toBeLessThanOrEqual(L.w);
      expect(L.y + SHOT_H).toBeLessThanOrEqual(L.h);
    }
  });
  it('limits Gameboy to four greens and leaves alpha alone', () => {
    const d = new Uint8ClampedArray([0, 0, 0, 255, 255, 255, 255, 255, 120, 40, 200, 255, 90, 90, 90, 255]);
    applyFilter(d, 2, 'Gameboy');
    for (let i = 0; i < d.length; i += 4) {
      expect([15, 48, 139, 155]).toContain(d[i]);
      expect(d[i + 3]).toBe(255);
    }
  });
  it('leaves Original as it is and every other filter opaque', () => {
    for (const f of FILTERS) {
      const d = new Uint8ClampedArray([10, 120, 240, 255, 200, 90, 30, 255]);
      applyFilter(d, 2, f);
      expect([d[3], d[7]]).toEqual([255, 255]);
      if (f === 'Original') expect([...d]).toEqual([10, 120, 240, 255, 200, 90, 30, 255]);
    }
  });
  it('stretches a dim picture and brightens in steps', () => {
    const d = new Uint8ClampedArray([60, 60, 60, 255, 140, 140, 140, 255]);
    autoLevels(d);
    expect(d[4]! - d[0]!).toBeGreaterThan(80);
    const e = new Uint8ClampedArray([100, 100, 100, 255]);
    brighten(e, 2);
    expect(e[0]).toBe(148);
  });
  it('writes the date with two digits', () => { expect(dateLabel(new Date(2027, 0, 5))).toBe('05.01.2027') });
});

describe('Inbox attachments', () => {
  it('attaches each story to at most one mail', () => {
    for (const kind of ['memory', 'january'] as const) expect(YEAR.mail.filter((m) => m.attach === kind).length).toBeLessThanOrEqual(1);
  });
});
