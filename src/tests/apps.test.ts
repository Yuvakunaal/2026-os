import { describe, expect, it } from 'vitest';
import { printable, wrap } from '../apps/backup/disk';
import { complete, run } from '../apps/terminal/commands';
import { processes } from '../apps/tasks/processes';
import { DAY } from '../engine/scenes/day';

const first = (c: string) => { const o = run(c).out[0]; return o?.kind === 'text' ? o.text : o?.kind };

describe('backup disk', () => {
  it('keeps every wrapped line inside the label and loses no letters', () => {
    for (const s of ['', 'My first merged PR', 'x'.repeat(40), 'aaaaaaa bbbbbbb ccccccc ddddddd eeeeeee']) {
      const lines = wrap(s);
      expect(lines.every((l) => l.length <= 13)).toBe(true);
      expect(lines.length).toBeLessThanOrEqual(5);
      expect(lines.join('').replace(/ /g, '')).toBe(s.replace(/ /g, ''));
    }
  });
  it('straightens quotes and drops what the font cannot draw', () => {
    expect(printable('“Hi” – it’s…')).toEqual({ text: '"Hi" - it\'s...', dropped: false });
    expect(printable('tea ☕')).toEqual({ text: 'tea ', dropped: true });
  });
});

describe('terminal', () => {
  it('reads tables', () => {
    expect(first('SELECT * FROM projects;')).toBe('table');
    expect(run('select name from skills limit 2').out[0]).toMatchObject({ head: ['name'], rows: [['Snowflake'], ['Advanced SQL']] });
    expect(first('select age from projects')).toMatch(/No column "age"/);
    expect(first('select * from friends')).toMatch(/No table/);
  });
  it('controls the computer', () => {
    expect(run('open game').effect).toEqual({ do: 'open', app: 'game' });
    expect(run('OPEN Recycle Bin').effect).toEqual({ do: 'open', app: 'bin' });
    expect(run('open nothing').effect).toBeUndefined();
    expect(run('time 17:30').effect).toEqual({ do: 'time', minutes: 1050 });
    expect(run('time 25:00').effect).toBeUndefined();
    expect(run('theme light').effect).toEqual({ do: 'theme', theme: 'light' });
  });
  it('refuses to delete the year', () => {
    expect(first('rm -rf 2026')).toBe('Permission denied. Try the recycle bin.');
    expect(first('<img src=x>')).toBe('<img: command not found. Type help.');
    expect(run('   ').out).toEqual([]);
  });
  it('completes with Tab', () => {
    expect(complete('neo')).toBe('neofetch ');
    expect(complete('open ga')).toBe('open game ');
    expect(complete('select * from mi')).toBe('select * from milestones ');
    expect(complete('s')).toBe('s');
    expect(complete('')).toBe('');
  });
});

describe('task manager', () => {
  const at = (now: Date, opened: number) => processes({ now, opened, apps: 9, slot: DAY[0]!, pet: 'none' });
  it('reports real percentages', () => {
    const list = at(new Date(2026, 11, 31, 12), 9);
    expect(list.map((p) => p.cpu)).toEqual([99, 50, 100, null]);
    expect(list[2]!.status).toBe('Ready');
  });
  it('stops at 100 after the year is over', () => {
    expect(at(new Date(2027, 2, 1), 0)[0]).toMatchObject({ cpu: 100, status: 'Finishing' });
  });
});
