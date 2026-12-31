import { describe, expect, it } from 'vitest';
import { yearEnded } from '../os/yearEnd';

describe('the end of 2026', () => {
  it('has not passed until midnight', () => { expect(yearEnded(new Date(2026, 11, 31, 23, 59, 59))).toBe(false) });
  it('has passed from midnight on', () => { expect(yearEnded(new Date(2027, 0, 1))).toBe(true) });
});
